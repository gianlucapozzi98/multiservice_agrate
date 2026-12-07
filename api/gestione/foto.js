// POST: mette da parte una foto (già rimpicciolita dal dispositivo) e ne restituisce l'identificativo.
// Non pubblica nulla: la foto entra nel sito solo quando si salva il lavoro.
"use strict";
const { gestisci, rispondi, corpo, richiediAccesso, caricaFoto } = require("./_lib.js");

module.exports = (req, res) => gestisci(req, res, async () => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return rispondi(res, 405, { errore: "Metodo non consentito." }); }
  richiediAccesso(req);
  rispondi(res, 201, { sha: await caricaFoto(corpo(req).dati) });
});
