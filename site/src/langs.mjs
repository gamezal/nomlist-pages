// Собирает страницы /de/, /ru/ и так далее из index.html и text.js и вписывает английский текст в сам index.html.
// Запуск из папки site: node src/langs.mjs. Повторять после любой правки index.html или text.js. Папки языков руками не править.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { T, LANGS } from '../text.js';
const HOME = 'https://nomlist.app/', esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const url = (l) => HOME + (l ? l + '/' : '');
const alt = ['<link rel="alternate" hreflang="x-default" href="' + HOME + '">', ...LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${url(l)}">`)].join('\n');
function fill(src, l, path) {
  const t = T[l], one = (re, f) => { if (!re.test(src)) throw new Error('не найдено: ' + re); src = src.replace(re, f); };
  one(/<html lang="[^"]*">/, () => `<html lang="${l}">`);
  one(/<title>[^<]*<\/title>/, () => `<title>${esc(t.title)}</title>`);
  one(/(<meta name="description" content=")[^"]*/, (_, a) => a + esc(t.desc));
  one(/(<link rel="canonical" href=")[^"]*/, (_, a) => a + url(path));
  one(/(<meta property="og:url" content=")[^"]*/, (_, a) => a + url(path));
  one(/(<meta property="og:title" content=")[^"]*/, (_, a) => a + esc(t.title));
  one(/(<meta property="og:description" content=")[^"]*/, (_, a) => a + esc(t.desc));
  one(/<!-- langs -->[\s\S]*?<!-- \/langs -->/, () => `<!-- langs -->\n${alt}\n<!-- /langs -->`);
  src = src.replace(/(<(\w+)[^>]*\sdata-t="(\w+)"[^>]*>)[^<]*(<\/\2>)/g, (m, a, _, k, z) => { if (typeof t[k] !== 'string') throw new Error(l + ': нет текста ' + k); return a + esc(t[k]) + z; });
  one(/(<div id="qs">)[\s\S]*?(<\/div>)/, (_, a, z) => a + t.Q.map(([q, x, own]) => `<details><summary>${esc(q)}</summary><p>${esc(own ? x + ' ' + own : x)}</p></details>`).join('') + z);
  return src;
}
const base = readFileSync('index.html', 'utf8');
writeFileSync('index.html', fill(base, 'en', ''));
for (const l of LANGS) { mkdirSync(l, { recursive: true }); writeFileSync(l + '/index.html', fill(base, l, l)); }
writeFileSync('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ['', ...LANGS].map((l) => `<url><loc>${url(l)}</loc></url>`).join('\n') + '\n</urlset>\n');
writeFileSync('robots.txt', 'User-agent: *\nAllow: /\nSitemap: ' + HOME + 'sitemap.xml\n');
