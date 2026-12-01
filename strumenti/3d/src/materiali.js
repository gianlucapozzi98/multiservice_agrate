/*
 * Materiali "da vecchio a nuovo".
 *
 * Ogni materiale rinnovabile è un MeshStandardMaterial con un pezzo di shader in più:
 * un solo uniform, uFronte, è la posizione del fronte di luce lungo un asse del mondo.
 * Dove il fronte è passato la superficie è nuova, dove non è ancora arrivato è vecchia
 * (colore spento, macchie d'umidità procedurali, più ruvida); sul bordo brilla una
 * linea del colore del marchio. Costa una manciata di istruzioni per pixel.
 */
import { Color, MeshStandardMaterial, Vector3 } from "three";

export const MATTONE = new Color("#B4412A");

// Sui telefoni gli shader fanno meno conti (niente crepe, mattoni sotto l'intonaco e rilievo):
// la scena resta la stessa ma ogni fotogramma costa molto meno.
let LEGGERO = false;
export function impostaLeggero(v) {
  LEGGERO = !!v;
}
const prefisso = () => (LEGGERO ? "#define MS_LEGGERO\n" : "");

// Rumore 3D a valori (hash) e fbm a 3 ottave: macchie d'intonaco, polvere, dissolvenze
export const GLSL_RUMORE = /* glsl */ `
float msHash(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float msNoise(vec3 x){
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(msHash(i + vec3(0,0,0)), msHash(i + vec3(1,0,0)), f.x),
                 mix(msHash(i + vec3(0,1,0)), msHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(msHash(i + vec3(0,0,1)), msHash(i + vec3(1,0,1)), f.x),
                 mix(msHash(i + vec3(0,1,1)), msHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float msFbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * msNoise(p); p *= 2.03; a *= 0.5; } return s; }
// Quanto un dettaglio di frequenza f (cicli al metro) è ancora distinguibile sullo schermo: 1 da vicino,
// 0 quando diventa più piccolo di un pixel. Serve a spegnere i dettagli fini in lontananza, che altrimenti
// "friggono" quando la camera si muove (non ci sono texture con mipmap a filtrarli).
float msVicino(vec3 p, float f){ return clamp(1.25 - length(fwidth(p)) * f * 0.7, 0.0, 1.0); }
// corsi di mattoni sul piano del muro (metri): x = 1 sul mattone, 0 nel giunto; y = tono del singolo mattone
vec2 msMattoni(vec2 p){
  vec2 q = p / vec2(0.26, 0.075);
  q.x += 0.5 * mod(floor(q.y), 2.0);
  vec2 f = fract(q); vec2 id = floor(q);
  float m = smoothstep(0.0, 0.05, f.x) * smoothstep(1.0, 0.95, f.x) * smoothstep(0.0, 0.14, f.y) * smoothstep(1.0, 0.86, f.y);
  return vec2(m, fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453));
}
// rilievo senza texture: piega la normale secondo la pendenza di un'altezza procedurale
vec3 msRilievo(vec3 N, vec3 vp, float h, float forza){
  #ifdef MS_LEGGERO
    return N;
  #endif
  vec3 dp1 = dFdx(vp), dp2 = dFdy(vp);
  float dh1 = dFdx(h) * forza, dh2 = dFdy(h) * forza;
  vec3 r1 = cross(dp2, N), r2 = cross(N, dp1);
  float det = dot(dp1, r1);
  vec3 g = sign(det) * (dh1 * r1 + dh2 * r2);
  return normalize(abs(det) * N - g);
}
`;

/**
 * Crea un materiale che passa da `vecchio` a `nuovo` quando il fronte lo attraversa.
 * opzioni:
 *   vecchio, nuovo     colori (hex)
 *   asse               direzione del fronte nel mondo (Vector3), es. (0,1,0) = dal basso in alto
 *   da, a              posizione del fronte a uFronte=0 e a uFronte=1, lungo l'asse
 *   macchie            0..1 quanto è segnato il vecchio intonaco
 *   ruvidoVecchio/Nuovo
 *   bicolore           true: il nuovo è la finitura di facciata a due toni (grigio alla base e
 *                      nelle fasce marcapiano, chiaro sopra), come il condominio di Monza
 *   dissolvi           true: dove il fronte passa il pezzo sparisce (tramezzo che si apre)
 *   trama              0..1 leggera grana sul nuovo (intonaco fine)
 */
export function materialeRinnovo(o = {}) {
  const m = new MeshStandardMaterial({
    color: 0xffffff,
    roughness: 1,
    metalness: 0,
  });
  const u = {
    uFronte: { value: 0 },
    uAsse: { value: (o.asse || new Vector3(0, 1, 0)).clone().normalize() },
    uCorsa: { value: [o.da ?? 0, o.a ?? 1] },
    uVecchio: { value: new Color(o.vecchio ?? "#8d8a83") },
    uNuovo: { value: new Color(o.nuovo ?? "#eceeed") },
    uBordo: { value: MATTONE.clone().multiplyScalar(3.2) },
    uMacchie: { value: o.macchie ?? 0.6 },
    uRuvido: { value: [o.ruvidoVecchio ?? 0.95, o.ruvidoNuovo ?? 0.82] },
    uBicolore: { value: o.bicolore ? 1 : 0 },
    uDissolvi: { value: o.dissolvi ? 1 : 0 },
    uTrama: { value: o.trama ?? 0.04 },
    uScrostato: { value: o.mattoni ?? 0 },
    uForza: { value: o.rilievo ?? 0.022 },
  };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMsPos; varying vec3 vMsN;")
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        vec4 msW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          msW = instanceMatrix * msW;
        #endif
        vMsPos = (modelMatrix * msW).xyz;
        vMsN = normalize(mat3(modelMatrix) * objectNormal);`
      );
    sh.fragmentShader = prefisso() + sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vMsPos; varying vec3 vMsN;
        uniform float uScrostato; uniform float uForza; float msH;
        uniform float uFronte; uniform vec3 uAsse; uniform vec2 uCorsa;
        uniform vec3 uVecchio; uniform vec3 uNuovo; uniform vec3 uBordo;
        uniform float uMacchie; uniform vec2 uRuvido; uniform float uBicolore;
        uniform float uDissolvi; uniform float uTrama;
        float msT; float msD;
        ${GLSL_RUMORE}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        float msS = dot(vMsPos, uAsse);
        float msF = mix(uCorsa.x, uCorsa.y, uFronte);
        msD = msS - msF;
        float msN = msFbm(vMsPos * 1.7);
        // il fronte non è una riga perfetta: avanza con un bordo leggermente frastagliato
        float msDj = msD + (msN - 0.5) * 0.18;
        msT = 1.0 - smoothstep(-0.015, 0.015, msDj);
        if (uDissolvi > 0.5 && msT > 0.5) discard;
        // vecchio: colore spento, macchie d'umidità e colature verso il basso
        float msMacchia = smoothstep(0.42, 0.78, msFbm(vMsPos * vec3(0.9, 0.35, 0.9) + 3.1));
        float msColata = smoothstep(0.55, 0.9, msNoise(vec3(vMsPos.x * 6.0, vMsPos.y * 0.6, vMsPos.z * 6.0)));
        vec3 msOld = uVecchio * (1.0 - uMacchie * (0.32 * msMacchia + 0.14 * msColata)) * (0.92 + 0.16 * msN);
        // crepe sottili e, sulle facciate, intonaco scrostato che lascia vedere i mattoni
        float msCrepa = 0.0;
        #ifndef MS_LEGGERO
          msCrepa = (1.0 - smoothstep(0.0, 0.006, abs(msFbm(vMsPos * vec3(0.7, 0.35, 0.7) + 11.0) - 0.5))) * uMacchie * smoothstep(0.45, 0.7, msNoise(vMsPos * 0.9 + 4.0)) * msVicino(vMsPos, 40.0);
          msOld *= 1.0 - 0.3 * msCrepa;
        #endif
        float msHold = msN * 0.7 + msMacchia * 0.25 - msCrepa * 0.8;
        if (uScrostato > 0.0) {
          float sc = smoothstep(0.6 - 0.08 * uScrostato, 0.64 - 0.08 * uScrostato, msFbm(vMsPos * 0.6 + 7.0) + 0.12 * msNoise(vMsPos * 5.0)) * step(0.01, uScrostato);
          vec2 mb = msMattoni(abs(vMsN.x) > 0.5 ? vMsPos.zy : vMsPos.xy);
          mb = mix(vec2(0.82, 0.5), mb, msVicino(vMsPos, 13.0));
          vec3 mat = mix(vec3(0.4, 0.37, 0.33), mix(vec3(0.34, 0.16, 0.11), vec3(0.46, 0.24, 0.16), mb.y), mb.x);
          msOld = mix(msOld, mat * (0.85 + 0.3 * msN), sc);
          msHold = mix(msHold, mb.x * 0.9 - 1.2, sc);
        }
        // nuovo: tinta pulita con una grana appena percettibile
        vec3 msNew = uNuovo;
        if (uBicolore > 0.5) {
          float y = vMsPos.y;
          float zoccolo = 1.0 - step(2.6, y);
          // fasce marcapiano all'altezza dei solai (ogni 3 m)
          float fascia = step(fract((y + 0.12) / 3.0) * 3.0, 0.32) * step(2.0, y);
          msNew = mix(vec3(0.82, 0.82, 0.79), vec3(0.36, 0.385, 0.39), max(zoccolo, fascia));
        }
        float msGrana = mix(0.5, msNoise(vMsPos * 38.0), msVicino(vMsPos, 38.0));
        msNew *= 1.0 - uTrama + uTrama * 2.0 * msGrana;
        // una leggera ombra dove le superfici si incontrano (pavimento e soffitto)
        msH = mix(msHold, msGrana * 0.12, msT);
        diffuseColor.rgb = mix(msOld, msNew, msT);`
      )
      .replace(
        "#include <roughnessmap_fragment>",
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(uRuvido.x, uRuvido.y, msT);`
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, uForza);`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        float msAttivo = step(0.0005, uFronte) * step(uFronte, 0.9995);
        float msLinea = exp(-abs(msDj) * 26.0) * msAttivo;
        totalEmissiveRadiance += uBordo * msLinea * (uDissolvi > 0.5 ? 1.6 : 1.0);`
      );
  };
  // ogni combinazione di opzioni compila un programma diverso
  m.customProgramCacheKey = () => "rinnovo" + LEGGERO;
  return m;
}

/**
 * Materiale per pezzi istanziati (piastrelle, listelli di parquet, tegole) che si posano
 * uno alla volta: ogni istanza ha un ritardo (aRitardo, 0..1) e scende in posizione quando
 * uPosa lo supera. Con `togli: true` fa il contrario (le vecchie tegole si sollevano e spariscono).
 */
export function materialePosa(o = {}) {
  const m = new MeshStandardMaterial({
    color: o.colore ?? 0xffffff,
    roughness: o.ruvido ?? 0.6,
    metalness: 0,
  });
  const u = {
    uPosa: { value: 0 },
    uCaduta: { value: o.caduta ?? 0.7 },
    uDurata: { value: o.durata ?? 0.18 },
    uTogli: { value: o.togli ? 1 : 0 },
    uVaria: { value: o.varia ?? 0.12 },
    uVena: { value: o.venatura ?? 0 },
    uBordo: { value: MATTONE.clone().multiplyScalar(2.2) },
  };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute float aRitardo; attribute float aTono;
        uniform float uPosa; uniform float uCaduta; uniform float uDurata; uniform float uTogli;
        varying float vMsQ; varying float vMsTono; varying vec3 vMsW;`
      )
      .replace(
        "#include <project_vertex>",
        `#include <project_vertex>
        vMsW = (modelMatrix * instanceMatrix * vec4(transformed, 1.0)).xyz;`
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        float q = clamp((uPosa - aRitardo * (1.0 - uDurata)) / uDurata, 0.0, 1.0);
        if (uTogli > 0.5) q = 1.0 - q;
        // discesa morbida con un piccolo assestamento finale ("si posa come un mattone")
        float e = 1.0 - pow(1.0 - q, 3.0);
        float rimbalzo = sin(q * 3.14159) * 0.06 * (1.0 - q);
        transformed *= max(e, 0.0001);
        transformed.y += (1.0 - e) * uCaduta + rimbalzo;
        vMsQ = q; vMsTono = aTono;`
      );
    sh.fragmentShader = prefisso() + sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        uniform float uVaria; uniform vec3 uBordo; uniform float uTogli; uniform float uVena;
        varying float vMsQ; varying float vMsTono; varying vec3 vMsW; float msH;
        ${GLSL_RUMORE}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        if (vMsQ < 0.002) discard;
        diffuseColor.rgb *= 1.0 + (vMsTono - 0.5) * uVaria * 2.0;
        if (uVena > 0.5) {
          // venatura lungo il listello, diversa per ogni pezzo
          float v = mix(0.5, msNoise(vec3(vMsW.x * 1.4 + vMsTono * 37.0, vMsW.y * 3.0, vMsW.z * 55.0 + vMsTono * 19.0)), msVicino(vMsW, 50.0));
          float nodi = msNoise(vec3(vMsW.x * 6.0, vMsTono * 9.0, vMsW.z * 9.0));
          diffuseColor.rgb *= 0.8 + 0.34 * v - 0.12 * smoothstep(0.7, 0.9, nodi);
          msH = v * 0.5;
        } else {
          float u = msFbm(vMsW * 3.5 + vMsTono * 5.0);
          diffuseColor.rgb *= 0.88 + 0.24 * u;
          msH = u * 0.6;
        }`
      )
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, 0.012);`
      )
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        totalEmissiveRadiance += uBordo * smoothstep(0.0, 0.4, vMsQ) * (1.0 - smoothstep(0.55, 1.0, vMsQ)) * (1.0 - uTogli) * 0.9;`
      );
  };
  m.customProgramCacheKey = () => "posa" + LEGGERO;
  return m;
}

/**
 * Cavi e tubi luminosi: si tracciano lungo la loro lunghezza (uv.x della TubeGeometry).
 */
export function materialeTraccia(colore) {
  const m = new MeshStandardMaterial({ color: 0x111111, roughness: 0.5, emissive: new Color(colore) });
  const u = { uTraccia: { value: 0 }, uLuce: { value: 1 } };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying float vMsL;")
      .replace("#include <uv_vertex>", "#include <uv_vertex>\nvMsL = uv.x;");
    sh.fragmentShader = prefisso() + sh.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vMsL; uniform float uTraccia; uniform float uLuce;")
      .replace(
        "#include <emissivemap_fragment>",
        `#include <emissivemap_fragment>
        if (vMsL > uTraccia) discard;
        float testa = exp(-(uTraccia - vMsL) * 40.0);
        totalEmissiveRadiance *= (1.3 + testa * 5.0) * uLuce;`
      );
  };
  m.customProgramCacheKey = () => "traccia";
  return m;
}

/**
 * Materiali procedurali "a tinta": sezioni tagliate (mattoni, calcestruzzo), asfalto, marciapiede,
 * prato, terreno, chiome, tavolato, facciate delle case vicine. Colore, ruvidità e rilievo sono
 * calcolati dalla posizione nel mondo: nessuna texture da scaricare.
 */
const TIPI = {
  taglioMuro: `vec2 mb = mix(vec2(0.82, 0.5), msMattoni(vMsPos.xy + vec2(0.07, 0.02)), msVicino(vMsPos, 13.0));
    c = mix(vec3(0.42, 0.4, 0.36), mix(vec3(0.38, 0.17, 0.11), vec3(0.5, 0.25, 0.16), mb.y), mb.x) * (0.8 + 0.36 * n);
    h = mb.x; r = 0.92;`,
  taglioSolaio: `float gh = smoothstep(0.7, 0.78, msNoise(vMsPos * 42.0)) * msVicino(vMsPos, 42.0);
    c = vec3(0.3, 0.3, 0.285) * (0.75 + 0.45 * msFbm(vMsPos * 5.0)) + gh * 0.06;
    h = n + gh; r = 0.95;`,
  asfalto: `float toppe = msFbm(vMsPos * vec3(0.35, 1.0, 0.35));
    c = vec3(0.105, 0.108, 0.112) * (0.7 + 0.6 * toppe) + smoothstep(0.76, 0.84, msNoise(vMsPos * 55.0)) * 0.035 * msVicino(vMsPos, 55.0);
    h = msNoise(vMsPos * 48.0) * msVicino(vMsPos, 48.0); r = 0.62 + 0.3 * toppe;`,
  marciapiede: `vec2 g = fract(vMsPos.xz / 0.4); vec2 id = floor(vMsPos.xz / 0.4);
    float giunto = smoothstep(0.0, 0.04, g.x) * smoothstep(1.0, 0.96, g.x) * smoothstep(0.0, 0.04, g.y) * smoothstep(1.0, 0.96, g.y);
    float tono = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
    c = vec3(0.34, 0.33, 0.31) * (0.85 + 0.2 * tono) * (0.55 + 0.45 * mix(0.9, giunto, msVicino(vMsPos, 5.0))) * (0.85 + 0.3 * msFbm(vMsPos * 2.0));
    h = giunto + n * 0.4; r = 0.9;`,
  prato: `float f1 = msFbm(vMsPos * 0.7);
    c = mix(vec3(0.05, 0.09, 0.03), vec3(0.13, 0.18, 0.06), f1) * (0.7 + 0.6 * mix(0.5, msNoise(vMsPos * 28.0), msVicino(vMsPos, 28.0)));
    h = msNoise(vMsPos * 30.0) * 2.0 * msVicino(vMsPos, 30.0); r = 1.0;`,
  terra: `float f1 = msFbm(vMsPos * 0.06);
    c = mix(vec3(0.09, 0.11, 0.06), vec3(0.17, 0.16, 0.11), f1) * (0.8 + 0.4 * msNoise(vMsPos * 3.0));
    h = n; r = 1.0;`,
  chioma: `float f1 = msFbm(vMsPos * 1.3);
    float foglie = msFbm(vMsPos * 6.0);
    c = mix(vec3(0.018, 0.045, 0.014), vec3(0.085, 0.14, 0.04), f1 * 0.55 + foglie * 0.6);
    h = foglie * 4.0; r = 0.8;`,
  legno: `float v = msNoise(vec3(vMsPos.x * 30.0, vMsPos.y * 30.0, vMsPos.z * 0.9));
    float asse = smoothstep(0.0, 0.06, fract(vMsPos.z / 0.22));
    c = vec3(0.36, 0.25, 0.16) * (0.7 + 0.5 * v) * (0.5 + 0.5 * asse);
    h = v + asse; r = 0.8;`,
  tronco: `float v = msNoise(vec3(vMsPos.x * 22.0, vMsPos.y * 2.5, vMsPos.z * 22.0));
    c = vec3(0.2, 0.15, 0.11) * (0.6 + 0.8 * v); h = v * 3.0; r = 1.0;`,
  // case vicine: intonaco, finestre a passo regolare con vetri scuri, tetto in cotto
  vicini: `if (vMsN.y > 0.5) { c = vec3(0.42, 0.2, 0.13) * (0.75 + 0.5 * msFbm(vMsPos * 2.0)); h = fract(vMsPos.x / 0.3); r = 0.85; }
    else {
      vec2 pw = abs(vMsN.x) > 0.5 ? vMsPos.zy : vMsPos.xy;
      vec2 cella = fract(pw / vec2(2.6, 3.0));
      float fin = step(0.3, cella.x) * step(cella.x, 0.7) * step(0.34, cella.y) * step(cella.y, 0.8) * step(0.4, pw.y);
      float tapp = step(0.62, fract(sin(dot(floor(pw / vec2(2.6, 3.0)), vec2(41.3, 17.7))) * 4375.5));
      vec3 muro = uTinta * 0.62 * (0.82 + 0.3 * msFbm(vMsPos * 0.8)) * (1.0 - 0.25 * smoothstep(0.55, 0.9, msNoise(vec3(vMsPos.x * 5.0, vMsPos.y * 0.5, vMsPos.z * 5.0))));
      c = mix(muro, mix(vec3(0.03, 0.045, 0.06), vec3(0.3, 0.3, 0.27), tapp), fin);
      h = n * 0.5 - fin * 2.0; r = mix(0.95, mix(0.12, 0.8, tapp), fin);
    }`,
};

export function materialeProc(tipo, o = {}) {
  const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 1, metalness: 0 });
  const u = { uTinta: { value: new Color(o.tinta ?? "#b8b0a2") }, uForza: { value: o.rilievo ?? 0.02 } };
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace("#include <common>", "#include <common>\nvarying vec3 vMsPos; varying vec3 vMsN;")
      .replace(
        "#include <worldpos_vertex>",
        `#include <worldpos_vertex>
        vec4 msW = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          msW = instanceMatrix * msW;
        #endif
        vMsPos = (modelMatrix * msW).xyz;
        vMsN = normalize(mat3(modelMatrix) * objectNormal);`
      );
    sh.fragmentShader = prefisso() + sh.fragmentShader
      .replace(
        "#include <common>",
        `#include <common>
        varying vec3 vMsPos; varying vec3 vMsN; uniform vec3 uTinta; uniform float uForza;
        float msH; float msR;
        ${GLSL_RUMORE}`
      )
      .replace(
        "#include <color_fragment>",
        `#include <color_fragment>
        { vec3 c; float h; float r; float n = msNoise(vMsPos * 9.0);
          ${TIPI[tipo]}
          diffuseColor.rgb = c; msH = h; msR = r; }`
      )
      .replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nroughnessFactor = msR;")
      .replace(
        "#include <normal_fragment_maps>",
        `#include <normal_fragment_maps>
        normal = msRilievo(normal, -vViewPosition, msH, uForza);`
      );
  };
  m.customProgramCacheKey = () => "proc-" + tipo + LEGGERO;
  return m;
}
