import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { mark, renderPage, routes } from '../src/site.ts';
rmSync('docs', { recursive: true, force: true });
cpSync('public', 'docs', { recursive: true });
writeFileSync('docs/.nojekyll', '');
writeFileSync('docs/mark.svg', mark.replace('<svg class="mark" aria-hidden="true"', '<svg xmlns="http://www.w3.org/2000/svg" color="#c93a22"'));
for (const r of routes) { mkdirSync('docs/' + r, { recursive: true }); writeFileSync(`docs/${r ? r + '/' : ''}index.html`, renderPage(r)); }
console.log(routes.length + ' pages written to docs/');
