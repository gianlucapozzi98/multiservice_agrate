// GET: tutti i lavori com'è ora il repository · POST: crea o modifica un lavoro · DELETE: lo elimina.
"use strict";
const L = require("./_lib.js");

module.exports = (req, res) => L.gestisci(req, res, async () => {
  if (req.method === "GET") {
    L.richiediAccesso(req);
    const lavori = await L.leggiLavori();
    return L.rispondi(res, 200, { lavori: lavori.map((l) => Object.assign({ slug: l.slug, impronta: l.impronta }, { dati: l.dati })) });
  }
  if (req.method === "POST") {
    L.richiediAccesso(req);
    const richiesta = L.corpo(req);
    const esito = await L.salva((lavori) => {
      let slug = String(richiesta.slug || "");
      let vecchio = null;
      if (slug) {
        if (!L.SLUG.test(slug)) throw new L.Errore(400, "Lavoro non valido.");
        const trovato = lavori.find((l) => l.slug === slug);
        if (!trovato) throw new L.Errore(404, "Questo lavoro non esiste più. Ricarica la pagina.");
        vecchio = trovato.dati;
      } else {
        const c = richiesta.campi || {};
        const base = L.slugify(`${c.titolo || ""} ${String(c.luogo || "").split("(")[0]}`) || "lavoro";
        slug = base;
        for (let n = 2; lavori.some((l) => l.slug === slug); n++) slug = `${base}-${n}`;
      }
      const { file, testo, scheda, numeroFoto } = L.componi(slug, vecchio, richiesta);
      if (!numeroFoto && !scheda.bozza) throw new L.Errore(400, "Aggiungi almeno una foto, oppure salva come bozza.");
      return {
        file,
        messaggio: `${vecchio ? "Lavoro modificato" : "Nuovo lavoro"}: ${scheda.titolo}, ${scheda.luogo}`,
        esito: { slug, impronta: L.impronta(testo), online: !scheda.bozza && numeroFoto > 0 },
      };
    });
    return L.rispondi(res, 200, esito);
  }
  if (req.method === "DELETE") {
    L.richiediAccesso(req);
    const slug = String(L.corpo(req).slug || "");
    if (!L.SLUG.test(slug)) throw new L.Errore(400, "Lavoro non valido.");
    await L.salva((lavori) => {
      const trovato = lavori.find((l) => l.slug === slug);
      if (!trovato) throw new L.Errore(404, "Questo lavoro non esiste più. Ricarica la pagina.");
      const file = { [`${L.CARTELLA}/${slug}.json`]: null };
      const d = trovato.dati;
      const percorsi = [];
      L.FASI.forEach((f) => (Array.isArray(d["foto_" + f]) ? d["foto_" + f] : []).forEach((p) => percorsi.push(p)));
      if (d.confronto) Object.values(d.confronto).forEach((p) => p && percorsi.push(p));
      if (d.copertina) percorsi.push(d.copertina);
      percorsi.forEach((p) => { if (L.cancellabile(slug, p)) file[String(p).replace(/^\//, "")] = null; });
      return { file, messaggio: `Lavoro eliminato: ${d.titolo || slug}`, esito: { slug } };
    });
    return L.rispondi(res, 200, { slug, eliminato: true });
  }
  res.setHeader("Allow", "GET, POST, DELETE");
  L.rispondi(res, 405, { errore: "Metodo non consentito." });
});
