/*
 * Hero della home: "Un cantiere, un solo interlocutore".
 * Un condominio in sezione che si rinnova mestiere dopo mestiere mentre si scorre.
 *
 * Caricato da main.js con import() dopo il primo disegno della pagina, solo se il
 * dispositivo lo regge (niente reduced motion, niente risparmio dati, WebGL 2).
 * Esporta avvia(sezione) -> { distruggi }.
 *
 * Modalità fotogramma (per strumenti/3d/fotogrammi.mjs): /?fotogramma=0.5 rende la scena
 * ferma a quel punto, senza scroll, e segnala html[data-fotogramma="pronto"].
 */
import {
  ACESFilmicToneMapping,
  CatmullRomCurve3,
  PCFShadowMap,
  PMREMGenerator,
  Mesh,
  SphereGeometry,
  PerspectiveCamera,
  Raycaster,
  Scene,
  SRGBColorSpace,
  Vector2,
  Vector3,
  WebGLRenderer,
} from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ANCORE, applicaStato, creaScena } from "./scena.js";
import { impostaLeggero } from "./materiali.js";
import { Post } from "./post.js";

gsap.registerPlugin(ScrollTrigger);
// su telefono la barra degli indirizzi che compare e scompare non deve far ricalcolare lo scroll (le scritte tremavano)
ScrollTrigger.config({ ignoreMobileResize: true });

// Percorso della camera: [p, posizione, punto guardato, spazio per il testo a sinistra (0..1)]
const CAMERA = [
  [0.0, [20, 6.2, 35], [0, 5.3, 0], 1],
  [0.09, [18.6, 6.4, 33], [0, 5.3, 0], 1],
  [0.18, [8.5, 7.8, 21], [0.8, 5.4, -0.2], 0.25],
  [0.34, [-3.5, 5.2, 18], [-1.0, 3.4, -2.0], 0],
  [0.49, [3.5, 10.5, 15.5], [-0.2, 2.6, -0.6], 0],
  [0.62, [-7, 8.6, 18], [-0.6, 5.6, -1.2], 0],
  [0.73, [20, 6.6, 13.5], [3.2, 5.0, 0.0], 0],
  [0.85, [19, 17.5, 20], [1.0, 7.8, 0.0], 0.2],
  [1.0, [21.5, 5.4, 32], [0, 5.5, 0], 1],
];


class Percorso {
  constructor() {
    this.p = CAMERA.map((k) => k[0]);
    this.pos = new CatmullRomCurve3(CAMERA.map((k) => new Vector3(...k[1])), false, "centripetal");
    this.guarda = new CatmullRomCurve3(CAMERA.map((k) => new Vector3(...k[2])), false, "centripetal");
    this.n = CAMERA.length - 1;
    this.sposta = CAMERA.map((k) => k[3]);
    // Avanzamento lungo il percorso: una cubica monotona (Fritsch-Carlson) attraverso i punti chiave.
    // Con tratti lineari la camera cambiava velocità di colpo a ogni punto chiave, e si vedeva come uno scatto.
    const x = this.p, n = this.n;
    const sec = [];
    for (let i = 0; i < n; i++) sec.push(1 / (x[i + 1] - x[i]));
    this.m = [sec[0]];
    for (let i = 1; i < n; i++) {
      const w1 = 2 * (x[i + 1] - x[i]) + (x[i] - x[i - 1]), w2 = (x[i + 1] - x[i]) + 2 * (x[i] - x[i - 1]);
      this.m.push((w1 + w2) / (w1 / sec[i - 1] + w2 / sec[i]));
    }
    this.m.push(sec[n - 1]);
  }
  segmento(p) {
    let i = 0;
    while (i < this.n - 1 && p > this.p[i + 1]) i++;
    const h = this.p[i + 1] - this.p[i];
    return [i, Math.min(1, Math.max(0, (p - this.p[i]) / h)), h];
  }
  spazio(p) {
    const [i, u] = this.segmento(p);
    const e = u * u * u * (u * (u * 6 - 15) + 10);
    return this.sposta[i] + (this.sposta[i + 1] - this.sposta[i]) * e;
  }
  t(p) {
    const [i, u, h] = this.segmento(p);
    const u2 = u * u, u3 = u2 * u;
    const y = (2 * u3 - 3 * u2 + 1) * i + (u3 - 2 * u2 + u) * h * this.m[i] + (-2 * u3 + 3 * u2) * (i + 1) + (u3 - u2) * h * this.m[i + 1];
    return Math.min(1, Math.max(0, y / this.n));
  }
}

function webgl2() {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch (e) {
    return false;
  }
}

/**
 * Avvia la scena. Restituisce subito (null se manca WebGL 2): la preparazione vera e propria è
 * spezzata in tanti passi brevi, così la pagina non si blocca mentre la scena si costruisce.
 * Se qualcosa va storto chiama opzioni.onErrore (main.js passa ai fotogrammi fissi).
 */
export function avvia(sezione, opzioni = {}) {
  if (!webgl2()) return null;
  const pronto = prepara(sezione, opzioni).catch((e) => {
    console.error(e);
    if (opzioni.onErrore) opzioni.onErrore();
  });
  return { pronto };
}

// cede il controllo al browser per un fotogramma (scroll, tocchi e disegno della pagina passano avanti)
const pausa = () => new Promise((r) => setTimeout(r, 0));

async function prepara(sezione, opzioni = {}) {
  const fotogramma = opzioni.fotogramma; // numero 0..1 in modalità fotogramma
  // con /?tempi nell'indirizzo la console riporta quanto dura ogni passo dell'avvio
  const t00 = performance.now(), cron = /[?&]tempi\b/.test(location.search);
  const T = (nome) => cron && console.log(`[hero] ${nome}: ${Math.round(performance.now() - t00)} ms`);
  const host = sezione.querySelector(".hero__canvas");
  const fasi = JSON.parse(document.getElementById("hero-fasi")?.textContent || "[]");
  const leggera = fotogramma === undefined && (window.matchMedia("(pointer: coarse)").matches || window.innerWidth < 760);

  // ---------------- renderer ----------------
  const renderer = new WebGLRenderer({ antialias: false, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: fotogramma !== undefined });
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  host.appendChild(renderer.domElement);
  const scene = new Scene();
  const camera = new PerspectiveCamera(32, 1, 0.5, 260);
  impostaLeggero(leggera);
  await pausa();
  T("renderer");
  const S = await creaScena(scene, { leggera, pausa });
  T("scena costruita");
  const post = new Post(renderer, { hdr: true, msaa: leggera ? 0 : 4 });

  // riflessi e luce d'ambiente presi dal cielo della scena (mattina e tardo pomeriggio)
  const pmrem = new PMREMGenerator(renderer);
  const ambienti = [];
  for (const sera of [0, 1]) {
    await pausa();
    const sc = new Scene();
    const mat = S.cielo.material.clone();
    mat.uniforms = { uSera: { value: sera } };
    sc.add(new Mesh(new SphereGeometry(50, 24, 12), mat));
    ambienti.push(pmrem.fromScene(sc, 0.03).texture);
  }
  pmrem.dispose();
  T("ambiente");
  scene.environment = ambienti[0];
  scene.environmentIntensity = 0.32;
  let ambienteAttivo = 0;

  // ---------------- qualità adattiva ----------------
  // 3: tutto · 2: senza profondità di campo · 1: senza bagliore · 0: senza polvere, DPR 1
  const QUALITA_INIZIALE = fotogramma !== undefined ? 3 : leggera ? 1 : 3;
  let qualita = QUALITA_INIZIALE;
  // Tetto di risoluzione: 1,5 su desktop, 1,25 sui telefoni; sale a 2 sugli schermi Retina se la scheda
  // grafica ha margine. Se invece il ritmo non tiene, dopo gli effetti si abbassa a gradini la risoluzione.
  let dprMax = leggera ? 1.25 : 1.5;
  const SCALE = [1, 0.85, 0.72, 0.6];
  let scala = 0;
  function applicaQualita() {
    post.dof = qualita >= 3 && !leggera;
    post.ao = qualita >= 2 && !leggera;
    post.bloom = qualita >= 2 || (leggera && qualita >= 1);
    S.polvereAttiva = qualita >= 1;
    const dpr = fotogramma !== undefined ? 1 : Math.min(window.devicePixelRatio || 1, dprMax) * SCALE[scala];
    if (Math.abs(renderer.getPixelRatio() - dpr) > 0.001) {
      renderer.setPixelRatio(dpr);
      dimensiona();
    }
    salta = Math.max(salta, 14); // i primi fotogrammi dopo un cambio non fanno testo
  }
  // Misura del ritmo. Attenzione: l'intervallo tra i fotogrammi non dice da solo se il dispositivo è lento.
  // Safari in "Risparmio energetico" (iPhone e Mac) disegna a 30 al secondo qualunque cosa si faccia:
  // abbassare la qualità lì non serve a niente e rende solo l'immagine sgranata. Per questo ogni
  // riduzione è una prova: se dopo averle tentate il ritmo non migliora, si torna alla qualità piena e
  // non si tocca più nulla.
  const tempi = [];
  let salta = 90, lente = 0, veloci = 0, bloccata = false;
  let riferimento = 0, riduzioni = 0, promossa = false;
  function misura(dt) {
    if (fotogramma !== undefined || bloccata) return;
    if (salta > 0) { salta--; return; }
    tempi.push(Math.min(dt, 100));
    if (tempi.length < 36) return;
    // si guarda la mediana: un singolo fotogramma lento (compilazione degli shader, altro lavoro) non conta
    const ord = tempi.slice().sort((x, y) => x - y);
    const mediana = ord[ord.length >> 1];
    tempi.length = 0;
    if (mediana > 19.5) {
      veloci = 0;
      if (++lente < 2) return; // serve una conferma: due finestre lente di fila
      lente = 0;
      if (promossa && dprMax > 1.5) {
        // la risoluzione Retina era troppo: si torna a 1,5 e non si riprova
        dprMax = 1.5;
        applicaQualita();
        return;
      }
      if (!riferimento) riferimento = mediana;
      const migliorato = mediana < riferimento * 0.88;
      if (migliorato) { riferimento = mediana; riduzioni = 0; }
      if (riduzioni >= 3 && !migliorato) {
        // tre riduzioni senza alcun effetto: il limite non è la scheda grafica (ritmo imposto dal sistema).
        // Si ripristina tutto e ci si ferma.
        qualita = QUALITA_INIZIALE;
        scala = 0;
        bloccata = true;
        applicaQualita();
        return;
      }
      if (qualita === 0 && scala === SCALE.length - 1) { bloccata = true; return; }
      if (qualita > 0) qualita--;
      else scala++;
      riduzioni++;
      applicaQualita();
    } else {
      lente = 0;
      // margine ampio a qualità piena su schermo Retina: si sale alla risoluzione piena (una volta sola)
      if (!leggera && !promossa && qualita === QUALITA_INIZIALE && scala === 0 && mediana < 10.5 && (window.devicePixelRatio || 1) > 1.5) {
        if (++veloci >= 3) {
          promossa = true;
          dprMax = 2;
          applicaQualita();
        }
      } else veloci = 0;
    }
  }

  // ---------------- dimensioni ----------------
  let W = 1, Hh = 1, aspetto = 1;
  function dimensiona() {
    W = host.clientWidth || window.innerWidth;
    Hh = host.clientHeight || window.innerHeight;
    aspetto = W / Hh;
    renderer.setSize(W, Hh, false);
    const dpr = renderer.getPixelRatio();
    post.setSize(Math.round(W * dpr), Math.round(Hh * dpr));
    camera.aspect = aspetto;
    camera.fov = aspetto < 1 ? 34 : 26;
    camera.updateProjectionMatrix();
    S.polvere.material.uniforms.uPx.value = dpr;
    sporco = true;
  }

  // ---------------- stato animato e timeline ----------------
  const st = {
    ponteggio: 0, polvere: 1, vecchiFili: 1, tramezzo: 0, porta: 0, cavi: 0, tubi: 0, quadri: 0, impiantiLuce: 1,
    posa: 0, pittura: [0, 0, 0], finVecchie: 0, finNuove: 0, chiusura: 0,
    tettoVecchio: 0, tettoNuovo: 0, cappotto: 0, arredi: 0, facciata: 0, sera: 0, luci: 0,
  };
  const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
  const a = (prop, da, a, val, ease = "power1.inOut") => tl.to(st, { [prop]: val, duration: a - da, ease }, da);
  a("tramezzo", 0.11, 0.19, 1);
  a("porta", 0.16, 0.24, 1);
  a("polvere", 0.2, 0.4, 0);
  a("vecchiFili", 0.25, 0.29, 0);
  a("cavi", 0.27, 0.38, 1);
  a("tubi", 0.29, 0.4, 1);
  a("quadri", 0.35, 0.41, 1);
  a("posa", 0.43, 0.555, 1);
  tl.to(st.pittura, { 0: 1, duration: 0.05, ease: "power1.inOut" }, 0.565);
  tl.to(st.pittura, { 1: 1, duration: 0.05, ease: "power1.inOut" }, 0.592);
  tl.to(st.pittura, { 2: 1, duration: 0.055, ease: "power1.inOut" }, 0.62);
  a("impiantiLuce", 0.56, 0.665, 0.0);
  a("finVecchie", 0.685, 0.72, 1);
  a("finNuove", 0.7, 0.745, 1);
  a("chiusura", 0.74, 0.775, 1);
  a("tettoVecchio", 0.785, 0.825, 1);
  a("tettoNuovo", 0.81, 0.865, 1);
  a("ponteggio", 0.768, 0.8, 1);
  a("cappotto", 0.835, 0.89, 1);
  a("ponteggio", 0.89, 0.915, 0);
  a("arredi", 0.87, 0.905, 1);
  a("facciata", 0.905, 0.958, 1);
  a("sera", 0.915, 1.0, 1);
  a("luci", 0.95, 1.0, 1);
  tl.to({}, { duration: 0 }, 1); // la timeline dura esattamente 1

  // ---------------- camera ----------------
  const percorso = new Percorso();
  const target = new Vector3();
  const tmp = new Vector3();
  const destra = new Vector3();
  const orbita = { az: 0, azT: 0, el: 0, elT: 0 };
  let respiro = 0;
  function posizionaCamera(p, tempo) {
    const t = percorso.t(p);
    percorso.pos.getPoint(t, camera.position);
    percorso.guarda.getPoint(t, target);
    // schermi stretti: la camera si allontana perché l'edificio entri in larghezza
    const k = (aspetto >= 1.5 ? 1 : 1 + (1.5 / aspetto - 1) * 0.32) * (aspetto < 1 ? 1.1 : 1.2);
    tmp.subVectors(camera.position, target).multiplyScalar(k);
    // a scena finita si può girare intorno trascinando
    if (orbita.az || orbita.el) {
      tmp.applyAxisAngle(new Vector3(0, 1, 0), orbita.az);
      tmp.y += orbita.el * 6;
    }
    // un respiro lento, più evidente all'inizio
    respiro = (p < 0.12 ? 1 : 0.35) * (fotogramma === undefined && !leggera ? 1 : 0);
    tmp.x += Math.sin(tempo * 0.25) * 0.35 * respiro;
    tmp.y += Math.sin(tempo * 0.19) * 0.18 * respiro;
    // su schermi larghi, all'inizio e alla fine l'edificio si sposta a destra per lasciare posto al titolo
    if (aspetto > 1.15) {
      const sp = percorso.spazio(p) * Math.min(1, (aspetto - 1.15) * 2.5) * 0.36 * tmp.length() * Math.tan((camera.fov * Math.PI) / 360) * aspetto;
      destra.set(tmp.z, 0, -tmp.x).normalize();
      target.addScaledVector(destra, -sp);
    }
    camera.position.copy(target).add(tmp);
    if (aspetto < 1) {
      // in verticale il titolo sta in alto: l'edificio scende
      target.y += 0.2 * tmp.length() * Math.tan((camera.fov * Math.PI) / 360) * percorso.spazio(p);
    }
    camera.lookAt(target);
  }

  // ---------------- interfaccia: mestieri, etichetta, fase ----------------
  const voci = Array.from(sezione.querySelectorAll("[data-servizio]"));
  const etichetta = sezione.querySelector(".hero__etichetta");
  const etTesto = etichetta && etichetta.querySelector(".hero__etichetta-testo");
  const faseNome = sezione.querySelector("[data-fase-nome]");
  const faseTesto = sezione.querySelector("[data-fase-testo]");
  const faseLink = sezione.querySelector("[data-fase-link]");
  const barra = sezione.querySelector(".hero__avanzamento span");
  let faseCorrente = -1;
  const ancora = new Vector3();
  function aggiornaUI(p) {
    let i = fasi.findIndex((f) => p >= f.da && p < f.a);
    if (i < 0) i = fasi.length - 1;
    const era = sezione.dataset.stato;
    const stato = p < (era === "intro" ? 0.08 : 0.055) ? "intro" : p > (era === "fine" ? 0.915 : 0.935) ? "fine" : "fasi";
    if (era !== stato) sezione.dataset.stato = stato;
    if (barra) barra.style.transform = `scaleX(${p.toFixed(4)})`;
    if (i !== faseCorrente) {
      faseCorrente = i;
      const f = fasi[i] || {};
      if (faseNome) faseNome.textContent = f.nome || "";
      if (faseTesto) faseTesto.textContent = f.testo || "";
      if (faseLink) {
        if (f.url) {
          faseLink.href = f.url;
          faseLink.hidden = false;
          faseLink.textContent = f.link || "Scopri il servizio";
        } else faseLink.hidden = true;
      }
      voci.forEach((v) => {
        const s = v.dataset.servizio;
        const attivo = (f.servizi || []).includes(s);
        const fatto = fasi.slice(0, i).some((g) => (g.servizi || []).includes(s)) || stato === "fine";
        v.classList.toggle("is-attivo", attivo);
        v.classList.toggle("is-fatto", fatto && !attivo);
        if (attivo) v.setAttribute("aria-current", "step");
        else v.removeAttribute("aria-current");
      });
      if (etTesto) etTesto.textContent = (f.servizi && f.servizi.length && f.etichetta) || "";
      sezione.dataset.fase = String(i);
    }
    // etichetta che segue il pezzo in lavorazione
    const f = fasi[i] || {};
    const chiave = f.servizi && f.servizi[0];
    if (etichetta && chiave && ANCORE[chiave] && stato === "fasi") {
      ancora.set(...ANCORE[chiave]).project(camera);
      const x = (ancora.x * 0.5 + 0.5) * W, y = (-ancora.y * 0.5 + 0.5) * Hh;
      const dentro = ancora.z < 1 && x > 20 && x < W - 40 && y > 40 && y < Hh - 20;
      // vicino ai bordi di fase l'etichetta si spegne
      const u = (p - f.da) / (f.a - f.da);
      const vis = dentro && u > 0.12 && u < 0.92;
      etichetta.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      etichetta.classList.toggle("is-visibile", vis);
      const aSinistra = etichetta.classList.contains("is-sinistra");
      etichetta.classList.toggle("is-sinistra", x > W * (aSinistra ? 0.55 : 0.68));
    } else if (etichetta) etichetta.classList.remove("is-visibile");
  }

  // ---------------- interazione a scena finita ----------------
  const ray = new Raycaster();
  const mouse = new Vector2();
  const suggerimento = sezione.querySelector(".hero__suggerimento");
  const nomi = Object.fromEntries(voci.map((v) => [v.dataset.servizio, { nome: v.dataset.nome || v.textContent.trim(), href: v.getAttribute("href") }]));
  let trascina = null, sotto = null;
  const fine = () => sezione.dataset.stato === "fine";
  const canvas = renderer.domElement;
  canvas.addEventListener("pointerdown", (e) => {
    if (!fine()) return;
    trascina = { x: e.clientX, y: e.clientY, az: orbita.azT, el: orbita.elT, mosso: false };
  });
  window.addEventListener("pointerup", () => {
    if (trascina && !trascina.mosso && sotto && nomi[sotto]) window.location.href = nomi[sotto].href;
    trascina = null;
  });
  canvas.addEventListener("pointermove", (e) => {
    if (!fine()) return;
    if (trascina) {
      const dx = e.clientX - trascina.x, dy = e.clientY - trascina.y;
      if (Math.abs(dx) + Math.abs(dy) > 4) trascina.mosso = true;
      orbita.azT = Math.max(-0.95, Math.min(0.6, trascina.az - dx * 0.005));
      if (e.pointerType === "mouse") orbita.elT = Math.max(-0.2, Math.min(0.5, trascina.el + dy * 0.003));
      sporco = true;
      return;
    }
    if (e.pointerType !== "mouse") return;
    const r = canvas.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    const hit = ray.intersectObjects(S.interattivi, false)[0];
    const s = hit && (hit.object.userData.servizio || hit.object.parent?.userData.servizio);
    sotto = s || null;
    canvas.style.cursor = s ? "pointer" : "grab";
    if (suggerimento) {
      if (s && nomi[s]) {
        suggerimento.textContent = nomi[s].nome;
        suggerimento.style.transform = `translate3d(${(e.clientX - r.left).toFixed(0)}px, ${(e.clientY - r.top).toFixed(0)}px, 0)`;
        suggerimento.classList.add("is-visibile");
      } else suggerimento.classList.remove("is-visibile");
    }
  });
  canvas.addEventListener("pointerleave", () => suggerimento && suggerimento.classList.remove("is-visibile"));

  // ---------------- ciclo di disegno ----------------
  let visibile = true, sporco = true, ultimoP = -1, ultimoT = 0, fermoDa = 0, spento = false;
  const t0 = performance.now();
  function disegna(ora) {
    if (spento) return;
    const tempo = (ora - t0) / 1000;
    const p = fotogramma !== undefined ? fotogramma : tl.progress();
    if (Math.abs(p - ultimoP) > 0.00001) {
      ultimoP = p;
      fermoDa = ora;
      sporco = true;
    }
    if (!fine() && (orbita.azT || orbita.elT)) { orbita.azT = 0; orbita.elT = 0; }
    orbita.az += (orbita.azT - orbita.az) * 0.08;
    orbita.el += (orbita.elT - orbita.el) * 0.08;
    if (Math.abs(orbita.azT - orbita.az) > 0.0005) sporco = true;
    // fermi da un po': se nulla si muove non si ridisegna affatto (immagine perfettamente ferma);
    // se c'è ancora polvere nell'aria o la camera "respira", bastano 30 fotogrammi al secondo
    const pigro = ora - fermoDa > 900 && !trascina;
    const vivo = (st.polvere > 0.01 && S.polvereAttiva !== false) || respiro > 0;
    if (pigro && !sporco && (!vivo || ora - ultimoT < 32)) return;
    const dt = ultimoT ? ora - ultimoT : 16;
    ultimoT = ora;
    sporco = false;
    applicaStato(S, st, tempo);
    const amb = st.sera > 0.5 ? 1 : 0;
    if (amb !== ambienteAttivo) { ambienteAttivo = amb; scene.environment = ambienti[amb]; }
    scene.environmentIntensity = 0.32 + 0.3 * st.sera;
    post.mFinale.uniforms.uSera.value = st.sera;
    posizionaCamera(p, tempo);
    aggiornaUI(p);
    post.render(scene, camera, tempo, camera.position.distanceTo(target));
    if (!pigro) misura(dt);
  }

  dimensiona();
  applicaQualita();

  // ---------------- modalità fotogramma ----------------
  if (fotogramma !== undefined) {
    tl.progress(fotogramma);
    document.documentElement.dataset.fotogramma = "carica";
    let n = 0;
    const giro = () => {
      disegna(performance.now() + 4000);
      if (++n < 4) requestAnimationFrame(giro);
      else {
        window.__msSagoma = sagoma(camera, W, Hh);
        document.documentElement.dataset.fotogramma = "pronto";
      }
    };
    requestAnimationFrame(giro);
    return { renderer };
  }

  // ---------------- scroll ----------------
  const lenis = leggera ? null : new Lenis({ lerp: 0.085, wheelMultiplier: 0.9, anchors: true, autoRaf: false });
  // Con lo scroll guidato da JavaScript un blocco "sticky" può restare indietro di un fotogramma e poi
  // scattare. Qui la scena viene fissata allo schermo (position: fixed) per tutta la durata dell'hero:
  // non si sposta mai, qualunque cosa faccia lo scroll. Sui telefoni lo scroll è nativo e resta sticky.
  let pin = "";
  const fissa = () => {
    const r = sezione.getBoundingClientRect();
    const stato = r.top > 0 ? "prima" : r.bottom < window.innerHeight ? "dopo" : "dentro";
    if (stato !== pin) {
      pin = stato;
      sezione.dataset.pin = stato;
    }
  };
  if (lenis) {
    sezione.classList.add("hero--fissata");
    fissa();
    lenis.on("scroll", () => {
      fissa();
      ScrollTrigger.update();
    });
    window.addEventListener("resize", fissa);
  }
  const tick = (t) => lenis && lenis.raf(t * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  const trigger = ScrollTrigger.create({
    trigger: sezione,
    start: "top top",
    end: "bottom bottom",
    animation: tl,
    // Lenis ammorbidisce già lo scroll: qui basta poco, altrimenti la scena insegue in ritardo
    scrub: leggera ? 0.6 : 0.35,
  });
  let compilata = false; // finché i materiali non sono pronti non si disegna (il primo disegno li compilerebbe tutti insieme)
  const loop = () => {
    if (compilata && visibile && !document.hidden) disegna(performance.now());
  };
  gsap.ticker.add(loop);

  const io = new IntersectionObserver((e) => {
    visibile = e[0].isIntersecting;
  });
  io.observe(sezione);
  const ro = new ResizeObserver(() => dimensiona());
  ro.observe(host);

  // la scena è pronta: la tela compare sopra il primo fotogramma
  // Gli shader si compilano tutti prima, in parallelo dove il browser lo consente: senza, Safari li
  // compila uno alla volta la prima volta che servono, con uno scatto a ogni nuova fase.
  const mostra = () =>
    requestAnimationFrame(() => {
      disegna(performance.now());
      T("primo disegno");
      sezione.classList.add("is-3d-pronto");
    });
  // Riscaldamento. Il browser compila davvero un materiale solo la prima volta che lo usa: lasciato a
  // sé, il primo fotogramma li compilava tutti insieme e teneva ferma la pagina per uno o due secondi
  // (di più su Safari): era quello il "blocco" prima della partenza. Qui la scena viene disegnata su una
  // tela di 32 pixel mostrando un materiale nuovo alla volta, con una pausa tra l'uno e l'altro: lo
  // stesso lavoro, ma a fette di pochi millisecondi durante le quali la pagina continua a rispondere.
  await pausa();
  const oggetti = [];
  scene.traverse((o) => {
    o.visible = true; // anche i pezzi che compaiono più avanti (applicaStato li rinasconde)
    if (o.isMesh || o.isPoints) oggetti.push(o);
  });
  oggetti.forEach((o) => (o.visible = false));
  // si usa la tela vera della scena (stesso formato e stesso antialiasing: la scheda grafica prepara i
  // materiali per quel formato preciso), solo rimpicciolita a 32 pixel per il tempo del riscaldamento
  post.setSize(32, 32);
  const visti = new Set();
  for (const o of oggetti) {
    const chiave = [].concat(o.material).map((m) => m.uuid).join() + (o.isInstancedMesh ? "i" : "") + (o.castShadow ? "o" : "");
    if (visti.has(chiave)) continue;
    visti.add(chiave);
    o.visible = true;
    renderer.setRenderTarget(post.scena);
    renderer.render(scene, camera);
    o.visible = false;
    await pausa();
  }
  renderer.setRenderTarget(null);
  // anche i passaggi di post-produzione, a scena ancora vuota
  post.render(scene, camera, 0, 20);
  await pausa();
  oggetti.forEach((o) => (o.visible = true));
  dimensiona();
  T("materiali compilati");
  await pausa();
  compilata = true;
  disegna(performance.now());
  T("primo disegno");
  sezione.classList.add("is-3d-pronto");

  // i mestieri della barra laterale portano al punto giusto della scena (con Maiusc o Ctrl: alla pagina)
  return {
    lenis,
    vaiA(p) {
      const y = trigger.start + (trigger.end - trigger.start) * p;
      if (lenis) lenis.scrollTo(y, { duration: 1.6 });
      else window.scrollTo(0, y);
    },
    distruggi() {
      spento = true;
      gsap.ticker.remove(loop);
      gsap.ticker.remove(tick);
      trigger.kill();
      if (lenis) lenis.destroy();
      sezione.classList.remove("hero--fissata");
      io.disconnect();
      ro.disconnect();
      renderer.dispose();
    },
  };
}

/** Linee dell'edificio proiettate sullo schermo (per la sagoma SVG che si traccia al caricamento). */
function sagoma(camera, W, H) {
  const P = (x, y, z) => {
    const v = new Vector3(x, y, z).project(camera);
    return `${((v.x * 0.5 + 0.5) * W).toFixed(1)} ${((-v.y * 0.5 + 0.5) * H).toFixed(1)}`;
  };
  const linee = [];
  const L = (...pts) => linee.push("M" + pts.map((p) => P(...p)).join("L"));
  const z = 3.5;
  // profilo della sezione, dal piede sinistro al colmo e giù a destra
  L([-6, 0, z], [-6, 9.9, z], [-6.6, 9.75, z + 0.35], [0, 12, z + 0.35], [6.6, 9.75, z + 0.35], [6, 9.9, z], [6, 0, z]);
  // fianco destro e tetto verso il retro
  L([6, 0, z], [6, 0, -3.5], [6, 9.9, -3.5], [6.6, 9.75, -3.85], [0, 12, -3.85], [0, 12, z + 0.35]);
  L([6.6, 9.75, z + 0.35], [6.6, 9.75, -3.85]);
  // solai e tramezzo
  [3.3, 6.3, 9.3].forEach((y) => L([-6, y, z], [6, y, z]));
  [0.3, 3.3, 6.3].forEach((y) => L([-1, y, z], [-1, y + 2.7, z]));
  // aperture sul fianco destro
  [0.3, 3.3, 6.3].forEach((y) =>
    [-1.6, 1.7].forEach((c) => L([6, y + 0.9, c - 0.65], [6, y + 2.25, c - 0.65], [6, y + 2.25, c + 0.65], [6, y + 0.9, c + 0.65], [6, y + 0.9, c - 0.65]))
  );
  // linea di terra
  L([-14, 0, z], [14, 0, z]);
  return linee.join("");
}
