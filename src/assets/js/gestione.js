/* Pagina /gestione: l'impresa aggiunge e modifica i lavori da sola, dal telefono.
   Le foto vengono rimpicciolite qui (max 2000 px, JPEG, senza i dati di posizione) e messe da parte una
   alla volta; il salvataggio scrive scheda e foto in un solo commit. Poi la pagina aspetta che il sito
   sia stato rigenerato e lo dice. Niente dipendenze, niente stili inline (CSP). */
(function () {
  "use strict";
  var cfg = JSON.parse(document.getElementById("g-config").textContent);
  var API = "/api/gestione/";
  var FASI = [["prima", "Prima dei lavori"], ["durante", "Durante il cantiere"], ["dopo", "A lavori finiti"], ["altre", "Altre foto"]];
  var LATO_MAX = 2000, QUALITA = 0.82, MAX_FOTO = 40;

  function $(s, c) { return (c || document).querySelector(s); }
  function el(tag, attr, figli) {
    var n = document.createElement(tag);
    Object.keys(attr || {}).forEach(function (k) {
      if (k === "testo") n.textContent = attr[k];
      else if (k === "su") Object.keys(attr.su).forEach(function (ev) { n.addEventListener(ev, attr.su[ev]); });
      else if (attr[k] === true) n.setAttribute(k, "");
      else if (attr[k] !== false && attr[k] != null) n.setAttribute(k, attr[k]);
    });
    (figli || []).forEach(function (f) { if (f) n.appendChild(typeof f === "string" ? document.createTextNode(f) : f); });
    return n;
  }
  var viste = { accesso: $("#g-accesso"), elenco: $("#g-elenco"), modulo: $("#g-modulo"), attesa: $("#g-attesa") };
  function mostra(nome) {
    Object.keys(viste).forEach(function (k) { viste[k].hidden = k !== nome; });
    $("#g-esci").hidden = nome === "accesso";
    window.scrollTo(0, 0);
  }
  var avviso = $("#g-avviso");
  function avvisa(testo, tipo) {
    avviso.textContent = testo || "";
    avviso.className = "g-avviso" + (testo ? " is-visibile" : "") + (tipo ? " g-avviso--" + tipo : "");
    if (testo) avviso.scrollIntoView({ block: "nearest" });
  }

  function chiama(percorso, opz) {
    opz = opz || {};
    return fetch(API + percorso + "/", {
      method: opz.method || "GET",
      headers: opz.body ? { "Content-Type": "application/json", Accept: "application/json" } : { Accept: "application/json" },
      body: opz.body ? JSON.stringify(opz.body) : undefined,
      credentials: "same-origin",
      cache: "no-store"
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) {
        if (r.status === 401 && percorso !== "accesso") { mostra("accesso"); }
        if (!r.ok) { var e = new Error(j.errore || "Non riesco a contattare il sito. Controlla la connessione e riprova."); e.stato = r.status; throw e; }
        return j;
      });
    }, function () { throw new Error("Non riesco a contattare il sito. Controlla la connessione e riprova."); });
  }

  /* ---------- Accesso ---------- */
  $("#g-form-accesso").addEventListener("submit", function (e) {
    e.preventDefault();
    var btn = $("button", e.target);
    btn.disabled = true;
    avvisa("");
    chiama("accesso", { method: "POST", body: { password: $("#g-password").value } }).then(function () {
      $("#g-password").value = "";
      return caricaElenco();
    }).catch(function (err) { avvisa(err.message, "errore"); }).then(function () { btn.disabled = false; });
  });
  $("#g-esci").addEventListener("click", function () {
    chiama("accesso", { method: "DELETE" }).catch(function () {}).then(function () { avvisa(""); mostra("accesso"); });
  });

  /* ---------- Elenco, raggruppato per servizio ---------- */
  var lavori = [], filtro = "tutti";
  function miniatura(p) {
    // foto già pubblicata: si usa la versione piccola generata dal sito
    return String(p).replace(/^\/foto\//, "/assets/img/").replace(/\.[a-z0-9]+$/i, "-480.webp");
  }
  function copertinaDi(d) {
    return d.copertina || (d.foto_dopo || [])[0] || (d.foto_altre || [])[0] || (d.foto_durante || [])[0] || (d.foto_prima || [])[0] || "";
  }
  function contaFoto(d) {
    return ["foto_dopo", "foto_durante", "foto_prima", "foto_altre"].reduce(function (n, k) { return n + (d[k] || []).length; }, 0);
  }
  function nomeServizio(slug) {
    var s = cfg.servizi.filter(function (x) { return x.slug === slug; })[0];
    return s ? s.nome : slug;
  }
  function immagine(src, alt) {
    var im = el("img", { src: src, alt: alt || "", loading: "lazy", decoding: "async" });
    im.addEventListener("error", function () { im.replaceWith(el("span", { class: "g-foto__attesa", testo: "in pubblicazione" })); });
    return im;
  }
  function schedaElenco(l) {
    var d = l.dati, cop = copertinaDi(d);
    return el("li", { class: "g-lavoro" }, [
      el("button", { type: "button", class: "g-lavoro__apri", su: { click: function () { apriModulo(l); } } }, [
        el("span", { class: "g-lavoro__img" }, [cop ? immagine(miniatura(cop)) : el("span", { class: "g-foto__attesa", testo: "senza foto" })]),
        el("span", { class: "g-lavoro__testo" }, [
          el("strong", { testo: d.titolo || l.slug }),
          el("span", { testo: [d.luogo, d.anno].filter(Boolean).join(" · ") }),
          el("span", { class: "g-lavoro__info", testo: contaFoto(d) + " foto" + (d.confronto ? " · prima e dopo" : "") })
        ]),
        d.bozza ? el("span", { class: "g-etichetta", testo: "Bozza" }) : null
      ])
    ]);
  }
  function disegnaElenco() {
    var cont = $("#g-gruppi");
    cont.innerHTML = "";
    // filtri: un pulsante per ogni servizio che ha almeno un lavoro
    var filtri = $("#g-filtri");
    filtri.innerHTML = "";
    var conta = {};
    lavori.forEach(function (l) { (l.dati.servizi && l.dati.servizi.length ? l.dati.servizi : ["_"]).forEach(function (s) { conta[s] = (conta[s] || 0) + 1; }); });
    var voci = [["tutti", "Tutti", lavori.length]].concat(cfg.servizi.filter(function (s) { return conta[s.slug]; }).map(function (s) { return [s.slug, s.nome, conta[s.slug]]; }));
    if (conta._) voci.push(["_", "Senza servizio", conta._]);
    voci.forEach(function (v) {
      filtri.appendChild(el("button", { type: "button", class: "g-filtro", "aria-pressed": String(filtro === v[0]), su: { click: function () { filtro = v[0]; disegnaElenco(); } } }, [v[1] + " ", el("span", { testo: String(v[2]) })]));
    });
    if (!lavori.length) { cont.appendChild(el("p", { class: "g-vuoto", testo: "Non c'è ancora nessun lavoro. Tocca «Aggiungi un lavoro» per cominciare." })); return; }
    var gruppi = filtro === "tutti" ? cfg.servizi.map(function (s) { return s.slug; }).concat(["_"]) : [filtro];
    gruppi.forEach(function (slug) {
      var del = lavori.filter(function (l) {
        var s = l.dati.servizi || [];
        return slug === "_" ? !s.length : s.indexOf(slug) >= 0;
      });
      if (!del.length) return;
      cont.appendChild(el("section", { class: "g-gruppo" }, [
        el("h2", { testo: slug === "_" ? "Senza servizio" : nomeServizio(slug) }),
        el("ul", { class: "g-lavori" }, del.map(schedaElenco))
      ]));
    });
  }
  function caricaElenco() {
    return chiama("lavori").then(function (r) {
      lavori = r.lavori.sort(function (a, b) {
        return (Number(b.dati.anno) || 0) - (Number(a.dati.anno) || 0) || String(b.dati.inserito || "").localeCompare(String(a.dati.inserito || ""));
      });
      disegnaElenco();
      mostra("elenco");
    });
  }
  $("#g-nuovo").addEventListener("click", function () { apriModulo(null); });

  /* ---------- Modulo ---------- */
  var corrente = null;      // lavoro in modifica (null = nuovo)
  var foto = {};            // fase -> [{ id, p | sha, src, stato }]
  var copertina = "", cfPrima = "", cfDopo = "";
  var form = $("#g-form");

  function riempiScelte() {
    var cat = form.elements.categoria;
    cat.innerHTML = "";
    cat.appendChild(el("option", { value: "", testo: "Scegli…" }));
    cfg.categorie.forEach(function (c) { cat.appendChild(el("option", { value: c.slug, testo: c.nome })); });
    var box = $("#g-servizi");
    box.innerHTML = "";
    cfg.servizi.forEach(function (s) {
      box.appendChild(el("label", { class: "g-spunta" }, [el("input", { type: "checkbox", name: "servizi", value: s.slug }), el("span", { testo: s.nome })]));
    });
    var dl = $("#g-luoghi");
    dl.innerHTML = "";
    cfg.luoghi.forEach(function (l) { dl.appendChild(el("option", { value: l })); });
  }
  riempiScelte();

  function apriModulo(l) {
    corrente = l;
    var d = l ? l.dati : {};
    avvisa("");
    form.reset();
    $("#g-modulo-titolo").textContent = l ? "Modifica il lavoro" : "Nuovo lavoro";
    form.elements.titolo.value = d.titolo || "";
    form.elements.titolo.readOnly = false;
    form.elements.luogo.value = d.luogo || "";
    form.elements.anno.value = d.anno || new Date().getFullYear();
    form.elements.categoria.value = d.categoria || "";
    form.elements.tipologia.value = d.tipologia || "";
    form.elements.sommario.value = d.sommario || "";
    form.elements.testo.value = Array.isArray(d.testo) ? d.testo.join("\n\n") : (d.testo || "");
    form.elements.interventi.value = (d.interventi || []).join("\n");
    Array.prototype.forEach.call(form.elements.servizi, function (c) { c.checked = (d.servizi || []).indexOf(c.value) >= 0; });
    form.elements.bozza.checked = !!d.bozza;
    foto = {};
    FASI.forEach(function (f) {
      foto[f[0]] = (d["foto_" + f[0]] || []).map(function (p) { return { id: p, p: p, src: miniatura(p), stato: "ok" }; });
    });
    copertina = d.copertina || "";
    cfPrima = (d.confronto && d.confronto.prima) || "";
    cfDopo = (d.confronto && d.confronto.dopo) || "";
    // una foto usata solo nel confronto o come copertina resta nel suo gruppo
    [[cfPrima, "prima"], [cfDopo, "dopo"], [copertina, "altre"]].forEach(function (c) {
      if (c[0] && !tutteLeFoto().some(function (x) { return x.id === c[0]; })) foto[c[1]].push({ id: c[0], p: c[0], src: miniatura(c[0]), stato: "ok" });
    });
    $("#g-elimina").hidden = !l;
    $("#g-vedi").hidden = !l || !!d.bozza;
    if (l) $("#g-vedi").href = "/lavori/" + l.slug + "/";
    disegnaFoto();
    mostra("modulo");
  }
  function tutteLeFoto() { return FASI.reduce(function (a, f) { return a.concat(foto[f[0]] || []); }, []); }

  // Trascinamento (su PC): file dal computer dentro un gruppo, oppure una foto sopra un'altra per riordinare
  var presa = null; // { fase, voce } della foto che si sta trascinando
  function haFile(e) { return e.dataTransfer && Array.prototype.indexOf.call(e.dataTransfer.types || [], "Files") >= 0; }
  function sposta(faseA, indice) {
    if (!presa) return;
    var da = foto[presa.fase], i = da.indexOf(presa.voce);
    if (i < 0) return;
    da.splice(i, 1);
    var a = foto[faseA];
    if (indice == null || indice > a.length) indice = a.length;
    a.splice(indice, 0, presa.voce);
    // una foto del confronto che cambia gruppo non vale più per il confronto
    if (presa.fase !== faseA) { if (cfPrima === presa.voce.id) cfPrima = ""; if (cfDopo === presa.voce.id) cfDopo = ""; }
    presa = null;
    disegnaFoto();
  }

  function disegnaFoto() {
    var cont = $("#g-foto");
    cont.innerHTML = "";
    FASI.forEach(function (f) {
      var fase = f[0], lista = foto[fase];
      var griglia = el("ul", { class: "g-griglia" }, lista.map(function (v, i) {
        var azioni = [];
        if (i > 0) azioni.push(el("button", { type: "button", "aria-label": "Sposta prima", testo: "←", su: { click: function () { lista.splice(i - 1, 0, lista.splice(i, 1)[0]); disegnaFoto(); } } }));
        if (i < lista.length - 1) azioni.push(el("button", { type: "button", "aria-label": "Sposta dopo", testo: "→", su: { click: function () { lista.splice(i + 1, 0, lista.splice(i, 1)[0]); disegnaFoto(); } } }));
        azioni.push(el("button", { type: "button", class: "g-togli", "aria-label": "Togli la foto", testo: "Togli", su: { click: function () {
          lista.splice(i, 1);
          if (copertina === v.id) copertina = "";
          if (cfPrima === v.id) cfPrima = "";
          if (cfDopo === v.id) cfDopo = "";
          disegnaFoto();
        } } }));
        var segni = [];
        if (copertina === v.id) segni.push("Copertina");
        if (cfPrima === v.id || cfDopo === v.id) segni.push("Confronto");
        var su = {
          dragstart: function (e) { presa = { fase: fase, voce: v }; e.dataTransfer.effectAllowed = "move"; try { e.dataTransfer.setData("text/plain", "foto"); } catch (err) {} e.currentTarget.classList.add("is-presa"); },
          dragend: function (e) { e.currentTarget.classList.remove("is-presa"); },
          dragover: function (e) { if (presa && presa.voce !== v) { e.preventDefault(); e.currentTarget.classList.add("is-bersaglio"); } },
          dragleave: function (e) { e.currentTarget.classList.remove("is-bersaglio"); },
          drop: function (e) { if (presa && !haFile(e)) { e.preventDefault(); e.stopPropagation(); sposta(fase, foto[fase].indexOf(v)); } }
        };
        return el("li", { class: "g-foto" + (v.stato !== "ok" ? " is-" + v.stato : ""), draggable: v.stato === "ok" ? "true" : null, su: su }, [
          el("span", { class: "g-foto__img" }, [v.stato === "carica" ? el("span", { class: "g-foto__attesa", testo: "carico…" }) : immagine(v.src, "Foto " + (i + 1) + ", " + f[1].toLowerCase())]),
          segni.length ? el("span", { class: "g-foto__segno", testo: segni.join(" · ") }) : null,
          el("span", { class: "g-foto__azioni" }, azioni)
        ]);
      }));
      var input = el("input", { type: "file", accept: "image/*", multiple: true, class: "sr-only", id: "g-file-" + fase, su: { change: function (e) { aggiungiFoto(fase, e.target.files); e.target.value = ""; } } });
      cont.appendChild(el("fieldset", { class: "g-fase", su: {
        dragover: function (e) { if (haFile(e) || presa) { e.preventDefault(); e.currentTarget.classList.add("is-sopra"); } },
        dragleave: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.classList.remove("is-sopra"); },
        drop: function (e) {
          e.preventDefault();
          e.currentTarget.classList.remove("is-sopra");
          if (haFile(e)) aggiungiFoto(fase, Array.prototype.filter.call(e.dataTransfer.files, function (x) { return /^image\//.test(x.type); }));
          else sposta(fase, null);
        }
      } }, [
        el("legend", { testo: f[1] + (lista.length ? " (" + lista.length + ")" : "") }),
        griglia,
        input,
        el("label", { class: "btn btn--secondario g-aggiungi", for: "g-file-" + fase }, [el("span", { class: "btn__testo", testo: "Aggiungi foto" })]),
        el("span", { class: "g-solo-pc g-trascina", testo: "oppure trascinale qui" })
      ]));
    });
    disegnaScelte();
  }
  function disegnaScelte() {
    function scelta(id, etichetta, lista, valore, cambia, vuoto) {
      var sel = el("select", { id: id, su: { change: function () { cambia(sel.value); disegnaFoto(); } } }, [el("option", { value: "", testo: vuoto })].concat(lista.map(function (v, i) {
        return el("option", { value: v.id, testo: v.nome || ("Foto " + (i + 1)), selected: v.id === valore });
      })));
      return el("div", { class: "g-campo" }, [el("label", { for: id, testo: etichetta }), sel]);
    }
    var pronte = function (fase) { return (foto[fase] || []).filter(function (v) { return v.stato === "ok"; }); };
    var tutte = FASI.reduce(function (a, f) { return a.concat(pronte(f[0]).map(function (v, i) { return { id: v.id, nome: f[1] + " · foto " + (i + 1) }; })); }, []);
    var box = $("#g-scelte");
    box.innerHTML = "";
    box.appendChild(scelta("g-copertina", "Foto di copertina (quella che si vede negli elenchi)", tutte, copertina, function (v) { copertina = v; }, "La prima a lavori finiti"));
    if (pronte("prima").length && pronte("dopo").length) {
      box.appendChild(el("p", { class: "g-nota", testo: "Confronto prima e dopo: scegli due foto scattate dallo stesso punto. Sul sito diventano il confronto da trascinare." }));
      box.appendChild(scelta("g-cf-prima", "Confronto: foto del prima", pronte("prima"), cfPrima, function (v) { cfPrima = v; }, "Nessun confronto"));
      box.appendChild(scelta("g-cf-dopo", "Confronto: foto del dopo", pronte("dopo"), cfDopo, function (v) { cfDopo = v; }, "Nessun confronto"));
    }
  }

  /* ---------- Foto: rimpicciolite sul dispositivo e caricate una alla volta ---------- */
  function riduci(file) {
    var carica = window.createImageBitmap
      ? createImageBitmap(file, { imageOrientation: "from-image" }).catch(function () { return createImageBitmap(file); })
      : new Promise(function (ok, no) { var im = new Image(); im.onload = function () { ok(im); }; im.onerror = no; var fr = new FileReader(); fr.onload = function () { im.src = fr.result; }; fr.onerror = no; fr.readAsDataURL(file); });
    return carica.then(function (bmp) {
      var k = Math.min(1, LATO_MAX / Math.max(bmp.width, bmp.height));
      var c = document.createElement("canvas");
      c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
      c.getContext("2d").drawImage(bmp, 0, 0, c.width, c.height);
      // ridisegnando la foto spariscono anche i dati nascosti (posizione GPS, modello del telefono)
      var grande = c.toDataURL("image/jpeg", QUALITA);
      var m = document.createElement("canvas"), km = 360 / Math.max(c.width, c.height);
      m.width = Math.round(c.width * km); m.height = Math.round(c.height * km);
      m.getContext("2d").drawImage(c, 0, 0, m.width, m.height);
      return { dati: grande.split(",")[1], mini: m.toDataURL("image/jpeg", 0.7) };
    });
  }
  var coda = Promise.resolve(), inCarico = 0;
  function aggiungiFoto(fase, files) {
    Array.prototype.slice.call(files || []).forEach(function (file) {
      if (tutteLeFoto().length >= MAX_FOTO) { avvisa("Al massimo " + MAX_FOTO + " foto per lavoro.", "errore"); return; }
      var voce = { id: "t" + Math.random().toString(36).slice(2), src: "", stato: "carica" };
      foto[fase].push(voce);
      inCarico++;
      coda = coda.then(function () {
        return riduci(file).then(function (r) {
          voce.src = r.mini;
          return chiama("foto", { method: "POST", body: { dati: r.dati } });
        }).then(function (r) {
          voce.sha = r.sha; voce.id = r.sha; voce.stato = "ok";
        }).catch(function (err) {
          var i = foto[fase].indexOf(voce);
          if (i >= 0) foto[fase].splice(i, 1);
          avvisa(err && err.stato ? err.message : "Non riesco a leggere «" + file.name + "». Prova con un'altra foto (JPG o PNG).", "errore");
        }).then(function () { inCarico--; disegnaFoto(); });
      });
    });
    disegnaFoto();
  }

  /* ---------- Salva, elimina, attesa della pubblicazione ---------- */
  function raccogli() {
    var E = form.elements;
    return {
      slug: corrente ? corrente.slug : null,
      campi: {
        titolo: E.titolo.value, luogo: E.luogo.value, anno: Number(E.anno.value), categoria: E.categoria.value,
        tipologia: E.tipologia.value, sommario: E.sommario.value, testo: E.testo.value,
        interventi: E.interventi.value.split(/\n|,/).map(function (s) { return s.trim(); }).filter(Boolean),
        servizi: Array.prototype.filter.call(E.servizi, function (c) { return c.checked; }).map(function (c) { return c.value; }),
        bozza: E.bozza.checked
      },
      foto: FASI.reduce(function (o, f) { o[f[0]] = foto[f[0]].map(function (v) { return v.p ? { p: v.p } : { sha: v.sha }; }); return o; }, {}),
      copertina: copertina,
      confronto: { prima: cfPrima, dopo: cfDopo }
    };
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (inCarico) { avvisa("Aspetta che finiscano di caricarsi le foto.", "errore"); return; }
    if (!form.reportValidity()) return;
    var r = raccogli();
    if ((r.confronto.prima && !r.confronto.dopo) || (!r.confronto.prima && r.confronto.dopo)) { avvisa("Per il confronto servono due foto: una del prima e una del dopo.", "errore"); return; }
    var btn = $("#g-salva");
    btn.disabled = true;
    avvisa("Salvo…");
    chiama("lavori", { method: "POST", body: r }).then(function (esito) {
      avvisa("");
      aspetta(esito, r.campi.titolo);
    }).catch(function (err) { avvisa(err.message, "errore"); }).then(function () { btn.disabled = false; });
  });
  $("#g-annulla").addEventListener("click", function () { avvisa(""); mostra("elenco"); });
  $("#g-elimina").addEventListener("click", function () {
    if (!corrente || !window.confirm("Eliminare «" + (corrente.dati.titolo || corrente.slug) + "» e le sue foto? Non si può annullare.\n\nPer nasconderlo senza cancellarlo usa «Bozza».")) return;
    avvisa("Elimino…");
    chiama("lavori", { method: "DELETE", body: { slug: corrente.slug } }).then(function () {
      avvisa("");
      aspetta({ slug: corrente.slug, impronta: null, online: false }, corrente.dati.titolo, true);
    }).catch(function (err) { avvisa(err.message, "errore"); });
  });

  // Dopo il salvataggio il sito viene rigenerato (un paio di minuti). build.py scrive in /gestione/stato.json
  // l'impronta di ogni scheda pubblicata: quando coincide con quella appena salvata, è online.
  var giro = null;
  function aspetta(esito, titolo, eliminato) {
    mostra("attesa");
    var testo = $("#g-attesa-testo"), azioni = $("#g-attesa-azioni"), barra = $("#g-attesa-barra");
    $("#g-attesa-titolo").textContent = eliminato ? "Sto togliendo il lavoro dal sito…" : "Sto aggiornando il sito…";
    testo.textContent = "«" + titolo + "» è stato salvato. Di solito servono 2 o 3 minuti: puoi anche chiudere questa pagina, la pubblicazione va avanti da sola.";
    azioni.hidden = true;
    barra.classList.add("is-attiva");
    var inizio = Date.now();
    clearInterval(giro);
    function fine(titoloFinale, messaggio) {
      clearInterval(giro);
      barra.classList.remove("is-attiva");
      $("#g-attesa-titolo").textContent = titoloFinale;
      testo.textContent = messaggio;
      azioni.hidden = false;
      var vedi = $("#g-attesa-vedi");
      vedi.hidden = !esito.online;
      vedi.href = "/lavori/" + esito.slug + "/";
    }
    giro = setInterval(function () {
      fetch("/gestione/stato.json?" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (stato) {
        var ora = stato.lavori ? stato.lavori[esito.slug] : undefined;
        if (eliminato ? ora === undefined : ora === esito.impronta) {
          fine(eliminato ? "Tolto dal sito" : esito.online ? "È online!" : "Salvato come bozza",
            eliminato ? "Il lavoro non compare più sul sito." : esito.online ? "Il lavoro è visibile sul sito." : "Il lavoro è salvato ma non si vede sul sito. Quando è pronto, togli la spunta «Bozza» e salva.");
        } else if (Date.now() - inizio > 8 * 60000) {
          fine("Ci sta mettendo più del solito", "Il lavoro è salvato. Se tra dieci minuti non lo vedi sul sito, avvisa chi cura il sito.");
        }
      }).catch(function () {});
    }, 6000);
  }
  $("#g-attesa-elenco").addEventListener("click", function () { clearInterval(giro); caricaElenco().catch(function (err) { avvisa(err.message, "errore"); }); });

  ["dragover", "drop"].forEach(function (ev) {
    window.addEventListener(ev, function (e) { if (haFile(e)) e.preventDefault(); });
  });

  /* ---------- Avvio ---------- */
  chiama("accesso").then(function (r) {
    if (r.entrato) return caricaElenco();
    mostra("accesso");
  }).catch(function (err) { mostra("accesso"); avvisa(err.message, "errore"); });
})();
