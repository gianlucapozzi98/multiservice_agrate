// Accesso alla pagina /gestione. GET: sono dentro? · POST: entra con la password · DELETE: esci.
"use strict";
const { gestisci, rispondi, corpo, accedi, cookieUscita, entrato } = require("./_lib.js");

module.exports = (req, res) => gestisci(req, res, async () => {
  if (req.method === "GET") return rispondi(res, 200, { entrato: entrato(req) });
  if (req.method === "POST") {
    const cookie = await accedi(req, String(corpo(req).password || ""));
    return rispondi(res, 200, { entrato: true }, { "Set-Cookie": cookie });
  }
  if (req.method === "DELETE") return rispondi(res, 200, { entrato: false }, { "Set-Cookie": cookieUscita() });
  res.setHeader("Allow", "GET, POST, DELETE");
  rispondi(res, 405, { errore: "Metodo non consentito." });
});
