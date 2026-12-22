// Copia los textos en español de i18n.js dentro de index.html, para que la web se lea sin JavaScript.
// Uso, tras cambiar textos: node tools/prerender.mjs
import fs from 'fs';
const w = {}; new Function('window', fs.readFileSync('i18n.js', 'utf8'))(w);
const es = w.I18N.es, esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), at = s => esc(s).replace(/"/g, '&quot;');
const need = k => { if (!(k in es)) throw Error('Falta la clave ' + k); return es[k]; };
let h = fs.readFileSync('index.html', 'utf8');
h = h.replace(/(<(\w+)\b[^>]*\bdata-i18n="([^"]+)"[^>]*>)[^<]*(<\/\2>)/g, (_, a, _t, k, z) => a + esc(need(k)) + z);
h = h.replace(/data-i18n-alt="([^"]+)" alt="[^"]*"/g, (_, k) => `data-i18n-alt="${k}" alt="${at(need(k))}"`);
h = h.replace(/data-i18n-aria-label="([^"]+)"(?: aria-label="[^"]*")?/g, (_, k) => `data-i18n-aria-label="${k}" aria-label="${at(need(k))}"`);
fs.writeFileSync('index.html', h);
