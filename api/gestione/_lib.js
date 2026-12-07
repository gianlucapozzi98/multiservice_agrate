/**
 * Motore della pagina /gestione: accesso con password e salvataggio dei lavori su GitHub.
 * Ogni salvataggio è UN commit sul ramo del sito (scheda del lavoro + foto insieme): la GitHub Action
 * "Aggiorna il sito" rigenera public/ e Vercel pubblica. Nessuna dipendenza.
 *
 * Variabili d'ambiente (Vercel → Settings → Environment Variables, ambiente Production):
 *   GESTIONE_PASSWORD  password dell'impresa, almeno 8 caratteri (cambiarla fa uscire tutti i dispositivi)
 *   GITHUB_TOKEN       token "fine-grained" con permesso Contents: Read and write SOLO su questo repository
 *   GITHUB_REPO        facoltativa, predefinita gianlucapozzi98/multiservice_agrate
 *   GITHUB_BRANCH      facoltativa, predefinita main
 *
 * I file che iniziano con "_" non diventano funzioni Vercel: questo è solo una libreria.
 */
"use strict";
const crypto = require("crypto");

const CARTELLA = "contenuti/lavori";
const FOTO = "foto/lavori";
const COOKIE = "ms_gestione";
const DURATA = 60 * 60 * 24 * 30; // 30 giorni
const FOTO_MAX = 3 * 1024 * 1024; // per foto, già rimpicciolita dal dispositivo
const FOTO_PER_LAVORO = 40;
const FASI = ["dopo", "durante", "prima", "altre"];

const env = (k) => (process.env[k] || "").trim() || undefined;
const repo = () => env("GITHUB_REPO") || "gianlucapozzi98/multiservice_agrate";
const ramo = () => env("GITHUB_BRANCH") || "main";

class Errore extends Error {
  constructor(stato, messaggio) { super(messaggio); this.stato = stato; }
}

function rispondi(res, stato, corpo, intestazioni) {
  res.statusCode = stato;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  Object.entries(intestazioni || {}).forEach(([k, v]) => res.setHeader(k, v));
  res.end(JSON.stringify(corpo));
}

/** Esegue la funzione e trasforma qualunque errore in un messaggio comprensibile per chi usa la pagina. */
async function gestisci(req, res, fn) {
  try {
    await fn();
  } catch (e) {
    if (e instanceof Errore) return rispondi(res, e.stato, { errore: e.message });
    console.error("[gestione]", e && e.message);
    rispondi(res, 500, { errore: "Qualcosa è andato storto. Riprova tra un minuto; se continua, avvisa chi cura il sito." });
  }
}

function corpo(req) {
  let b = req.body;
  if (typeof b === "string") { try { b = JSON.parse(b); } catch (e) { b = null; } }
  if (!b || typeof b !== "object") throw new Errore(400, "Richiesta non valida.");
  return b;
}

// ——— Accesso ———
function password() {
  const p = env("GESTIONE_PASSWORD");
  if (!p || p.length < 8) throw new Errore(503, "La pagina di gestione non è ancora attiva: manca la password (GESTIONE_PASSWORD) su Vercel.");
  return p;
}
const firma = (scadenza) => crypto.createHmac("sha256", password()).update("gestione:" + scadenza).digest("hex");
function uguali(a, b) {
  const x = Buffer.from(String(a)), y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}
function leggiCookie(req) {
  const m = String(req.headers.cookie || "").match(new RegExp("(?:^|;\\s*)" + COOKIE + "=([^;]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}
function entrato(req) {
  const [s, f] = leggiCookie(req).split(".");
  const scadenza = Number(s);
  return Boolean(f && scadenza > Date.now() / 1000 && uguali(f, firma(scadenza)));
}
// Freno ai tentativi a caso: per ogni istanza, al massimo 10 password sbagliate ogni 15 minuti per IP
const tentativi = new Map();
async function accedi(req, provata) {
  const ip = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim() || "sconosciuto";
  const ora = Date.now(), t = tentativi.get(ip);
  if (t && ora - t.da < 15 * 60000 && t.n >= 10) throw new Errore(429, "Troppi tentativi. Riprova tra un quarto d'ora.");
  if (!uguali(provata, password())) {
    tentativi.set(ip, t && ora - t.da < 15 * 60000 ? { n: t.n + 1, da: t.da } : { n: 1, da: ora });
    await new Promise((r) => setTimeout(r, 800));
    throw new Errore(401, "Password sbagliata.");
  }
  tentativi.delete(ip);
  const scadenza = Math.floor(ora / 1000) + DURATA;
  return `${COOKIE}=${scadenza}.${firma(scadenza)}; HttpOnly; Secure; SameSite=Strict; Path=/api/gestione; Max-Age=${DURATA}`;
}
const cookieUscita = () => `${COOKIE}=; HttpOnly; Secure; SameSite=Strict; Path=/api/gestione; Max-Age=0`;

/** Da chiamare all'inizio di ogni richiesta protetta. */
function richiediAccesso(req) {
  if (!entrato(req)) throw new Errore(401, "Accesso scaduto: inserisci di nuovo la password.");
  // le modifiche devono partire dalla pagina del sito, non da altri siti
  const origine = req.headers.origin;
  if (req.method !== "GET" && origine) {
    let host = "";
    try { host = new URL(origine).host; } catch (e) { host = ""; }
    if (host !== (req.headers["x-forwarded-host"] || req.headers.host)) throw new Errore(403, "Richiesta non consentita.");
  }
}

// ——— GitHub ———
async function gh(percorso, opzioni = {}) {
  const token = env("GITHUB_TOKEN");
  if (!token) throw new Errore(503, "La pagina di gestione non è ancora attiva: manca il collegamento a GitHub (GITHUB_TOKEN) su Vercel.");
  const r = await fetch(`https://api.github.com/repos/${repo()}${percorso}`, {
    method: opzioni.method || "GET",
    headers: Object.assign({
      Authorization: `Bearer ${token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "multiservice-gestione",
    }, opzioni.body ? { "Content-Type": "application/json" } : {}),
    body: opzioni.body ? JSON.stringify(opzioni.body) : undefined,
  });
  if (!r.ok) {
    const testo = await r.text();
    const negato = r.status === 401 || r.status === 403;
    const err = new Errore(negato ? 503 : r.status === 404 ? 404 : 502,
      negato ? "Il collegamento a GitHub non funziona (token scaduto o senza permessi). Avvisa chi cura il sito."
        : "GitHub non risponde come dovrebbe. Riprova tra un minuto.");
    err.github = r.status;
    console.error("[gestione] GitHub", r.status, percorso, testo.slice(0, 200));
    throw err;
  }
  return r.json();
}

const testa = async () => (await gh(`/git/ref/heads/${ramo()}`)).object.sha;

/** Tutti i lavori com'è ADESSO il repository (può essere più avanti del sito pubblicato). */
async function leggiLavori(commit) {
  const sha = commit || (await testa());
  const albero = await gh(`/git/trees/${sha}:${CARTELLA}`);
  const file = albero.tree.filter((v) => v.type === "blob" && v.path.endsWith(".json"));
  const lavori = await Promise.all(file.map(async (v) => {
    const b = await gh(`/git/blobs/${v.sha}`);
    const testo = Buffer.from(b.content, "base64").toString("utf8");
    let dati = null;
    try { dati = JSON.parse(testo); } catch (e) { dati = null; }
    return { slug: v.path.replace(/\.json$/, ""), dati, impronta: impronta(testo) };
  }));
  return lavori.filter((l) => l.dati && typeof l.dati === "object");
}

const impronta = (testo) => crypto.createHash("sha1").update(Buffer.from(testo, "utf8")).digest("hex").slice(0, 12);

/** Carica una foto come "blob" su GitHub: non crea commit, serve solo a metterla da parte per il salvataggio. */
async function caricaFoto(base64) {
  const buf = Buffer.from(String(base64 || ""), "base64");
  if (!buf.length) throw new Errore(400, "La foto è vuota.");
  if (buf.length > FOTO_MAX) throw new Errore(413, "La foto è troppo grande. Riprova: la pagina la rimpicciolisce da sola.");
  if (!(buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff)) throw new Errore(400, "Il file non è una foto valida.");
  const blob = await gh("/git/blobs", { method: "POST", body: { content: buf.toString("base64"), encoding: "base64" } });
  return blob.sha;
}

/**
 * Applica una modifica in un unico commit. `modifica(lavori)` restituisce
 * { file: { percorso: testo | {sha} | null }, messaggio }. Se nel frattempo il ramo è andato avanti
 * (un altro salvataggio, la Action che rigenera il sito) rilegge e riprova, così non si perde niente.
 */
async function salva(modifica) {
  for (let prova = 0; prova < 4; prova++) {
    const padre = await testa();
    const commitPadre = await gh(`/git/commits/${padre}`);
    const { file, messaggio, esito } = await modifica(await leggiLavori(padre));
    const voci = [];
    for (const [path, contenuto] of Object.entries(file)) {
      if (contenuto === null) voci.push({ path, mode: "100644", type: "blob", sha: null });
      else if (typeof contenuto === "string") {
        const b = await gh("/git/blobs", { method: "POST", body: { content: contenuto, encoding: "utf-8" } });
        voci.push({ path, mode: "100644", type: "blob", sha: b.sha });
      } else voci.push({ path, mode: "100644", type: "blob", sha: contenuto.sha });
    }
    const albero = await gh("/git/trees", { method: "POST", body: { base_tree: commitPadre.tree.sha, tree: voci } });
    const commit = await gh("/git/commits", {
      method: "POST",
      body: { message: `${messaggio}\n\nDalla pagina /gestione del sito.`, tree: albero.sha, parents: [padre] },
    });
    try {
      await gh(`/git/refs/heads/${ramo()}`, { method: "PATCH", body: { sha: commit.sha, force: false } });
      return esito;
    } catch (e) {
      if (e.github === 422 && prova < 3) continue;
      throw e;
    }
  }
  throw new Errore(409, "Il sito era occupato con un altro salvataggio. Riprova.");
}

// ——— Lavori ———
function slugify(testo) {
  return String(testo).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 70).replace(/-+$/, "");
}
const SLUG = /^[a-z0-9][a-z0-9-]{0,80}$/;
const riga = (v, max) => String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, max);
const paragrafi = (v, max) => String(v == null ? "" : v).replace(/\r/g, "").replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim().slice(0, max);

/** Controlla i campi del modulo e li riporta nella forma dei file dei lavori. */
function leggiCampi(c) {
  c = c && typeof c === "object" ? c : {};
  const titolo = riga(c.titolo, 80), luogo = riga(c.luogo, 60), anno = Number(c.anno);
  if (titolo.length < 3) throw new Errore(400, "Scrivi il titolo del lavoro.");
  if (luogo.length < 2) throw new Errore(400, "Scrivi il comune.");
  if (!Number.isInteger(anno) || anno < 2000 || anno > 2100) throw new Errore(400, "L'anno non è valido.");
  const categoria = riga(c.categoria, 40);
  if (!SLUG.test(categoria)) throw new Errore(400, "Scegli la tipologia del lavoro.");
  const sommario = riga(c.sommario, 220);
  if (sommario.length < 10) throw new Errore(400, "Scrivi una descrizione breve (una o due frasi).");
  const elenco = (v, max, n) => (Array.isArray(v) ? v : []).map((x) => riga(x, max)).filter(Boolean).slice(0, n);
  return {
    titolo, luogo, anno, categoria,
    tipologia: riga(c.tipologia, 40),
    sommario,
    testo: paragrafi(c.testo, 3000),
    interventi: elenco(c.interventi, 60, 12),
    servizi: elenco(c.servizi, 60, 12).filter((s) => SLUG.test(s)),
    bozza: c.bozza === true,
  };
}

/**
 * Costruisce la scheda del lavoro e l'elenco dei file da scrivere o togliere.
 * foto: { dopo: [voce], durante: [...], prima: [...], altre: [...] } dove voce è
 *   { p: "/foto/lavori/<slug>/x.jpg" }  foto già sul sito, oppure  { sha: "<blob>" }  foto appena caricata.
 * copertina / confronto: l'identificativo della voce (il suo p oppure il suo sha).
 */
function componi(slug, vecchio, richiesta) {
  const campi = leggiCampi(richiesta.campi);
  const file = {};
  const mappa = new Map(); // identificativo → percorso pubblico
  const elenchi = {};
  let n = 0;
  const gia = new Set();
  FASI.forEach((f) => (Array.isArray(vecchio && vecchio["foto_" + f]) ? vecchio["foto_" + f] : []).forEach((p) => gia.add(String(p))));
  if (vecchio && vecchio.confronto) Object.values(vecchio.confronto).forEach((p) => p && gia.add(String(p)));
  if (vecchio && vecchio.copertina) gia.add(String(vecchio.copertina));
  const tenute = new Set();
  for (const fase of FASI) {
    const voci = Array.isArray(richiesta.foto && richiesta.foto[fase]) ? richiesta.foto[fase] : [];
    elenchi[fase] = [];
    for (const v of voci) {
      if (++n > FOTO_PER_LAVORO) throw new Errore(400, `Al massimo ${FOTO_PER_LAVORO} foto per lavoro.`);
      if (v && typeof v.p === "string") {
        if (!gia.has(v.p)) throw new Errore(400, "Una delle foto non appartiene a questo lavoro.");
        elenchi[fase].push(v.p);
        tenute.add(v.p);
        mappa.set(v.p, v.p);
      } else if (v && /^[0-9a-f]{40}$/.test(String(v.sha))) {
        const nome = `${fase}-${String(v.sha).slice(0, 10)}.jpg`;
        const percorso = `/${FOTO}/${slug}/${nome}`;
        file[`${FOTO}/${slug}/${nome}`] = { sha: v.sha };
        elenchi[fase].push(percorso);
        mappa.set(v.sha, percorso);
      } else throw new Errore(400, "Una delle foto non è valida.");
    }
  }
  // foto tolte: dal repository si cancellano solo quelle caricate da questa pagina (vedi cancellabile).
  // Le foto messe a mano restano nel repository, perché possono essere usate anche in altre pagine.
  gia.forEach((p) => {
    if (!tenute.has(p) && cancellabile(slug, p)) file[String(p).replace(/^\//, "")] = null;
  });
  const scheda = Object.assign({}, vecchio || {}, campi, {
    foto_dopo: elenchi.dopo, foto_durante: elenchi.durante, foto_prima: elenchi.prima, foto_altre: elenchi.altre,
  });
  const cop = mappa.get(String(richiesta.copertina || ""));
  if (cop) scheda.copertina = cop; else delete scheda.copertina;
  const cf = richiesta.confronto || {};
  const prima = mappa.get(String(cf.prima || "")), dopo = mappa.get(String(cf.dopo || ""));
  if (prima && dopo) scheda.confronto = { prima, dopo }; else delete scheda.confronto;
  if (!scheda.inserito) scheda.inserito = new Date().toISOString().slice(0, 10);
  // le descrizioni scritte a mano valgono solo per le foto rimaste
  if (scheda.descrizioni && typeof scheda.descrizioni === "object") {
    const d = {};
    Object.keys(scheda.descrizioni).forEach((k) => { if (tenute.has(k)) d[k] = scheda.descrizioni[k]; });
    scheda.descrizioni = d;
  }
  const testo = JSON.stringify(scheda, null, 2) + "\n";
  file[`${CARTELLA}/${slug}.json`] = testo;
  return { file, testo, scheda, numeroFoto: n };
}

/** Una foto si può cancellare dal repository solo se l'ha caricata questa pagina: sta nella cartella del
 *  lavoro e ha il nome che le dà componi() (fase-impronta.jpg). */
function cancellabile(slug, percorso) {
  const rel = String(percorso).replace(/^\//, "");
  return rel.startsWith(`${FOTO}/${slug}/`) && /^(dopo|durante|prima|altre)-[0-9a-f]{10}\.jpg$/.test(rel.slice(`${FOTO}/${slug}/`.length));
}

module.exports = {
  cancellabile,
  Errore, rispondi, gestisci, corpo, accedi, cookieUscita, entrato, richiediAccesso,
  leggiLavori, caricaFoto, salva, componi, slugify, impronta, SLUG, CARTELLA, FOTO, FASI,
};
