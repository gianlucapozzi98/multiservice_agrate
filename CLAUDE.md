# Istruzioni per Claude in questo repository

## Pubblicazione

Il proprietario (Gian Luca Pozzi) ha chiesto che **ogni modifica venga pubblicata su `main` in automatico**,
senza chiedere conferma ogni volta, **tranne quando dice esplicitamente di non pubblicare**.

Come si pubblica:

1. Si lavora e si fa commit sul ramo `redesign-wow`, poi push del ramo.
2. Si unisce in `main` con un commit di merge (`--no-ff`) **a nome del proprietario**
   (`Gian Luca Pozzi <254709783+gianlucapozzi98@users.noreply.github.com>`, la stessa identità usata
   dalla GitHub Action), con il trailer `Co-Authored-By` di Claude. Serve perché sul piano Hobby Vercel
   pubblica solo i commit del proprietario del progetto: quelli a nome "Claude" restano bloccati.
3. Push di `main`. La Action "Aggiorna il sito" rigenera `public/` se serve; Vercel pubblica.

Prima di pubblicare: `python3 build.py` senza errori né avvisi nuovi. Dopo: dire all'utente cosa è andato
online e ricordare che la pubblicazione su Vercel va verificata dalla scheda Deployments (da qui non si vede).

## Da sapere

- Sito statico generato da `build.py` (vedi `README.md`). `public/` si committa.
- La scena 3D si compila da `strumenti/3d/` (`npm run build`) e il risultato `src/assets/js/3d/hero.js` si committa.
- Dati mancanti: non inventarli. Segnaposto evidente e voce nel README.
