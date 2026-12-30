import { readFileSync } from 'node:fs';
import { brand, brandFa, museum, museumUrl, shows } from './collection.ts';
import type { Show } from './collection.ts';

const dims = JSON.parse(readFileSync(new URL('./dimensions.json', import.meta.url), 'utf8')) as Record<string,[number,number]>;
const nav:[string,string][] = [['exhibitions','Exhibitions'],['artists','Artists'],['projects','Projects'],['about','About'],['open-calls','Open calls'],['contact','Contact']];
export const routes = ['', ...nav.map(n=>n[0]), ...shows.map(s=>'exhibitions/'+s.slug), 'credits'];

const AI = 'AI-generated study';
const chevron = '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m9 4 8 8-8 8"/></svg>';
// Temporary browser icon. Replace when the logo is approved.
export const mark = '<svg class="mark" aria-hidden="true" viewBox="0 0 40 40" fill="currentColor"><path d="M4 34C6 20 14 10 28 6c-2 14-10 24-24 28Z"/><ellipse cx="33" cy="15" rx="2.2" ry="3.6" transform="rotate(40 33 15)"/><ellipse cx="29" cy="24" rx="2" ry="3.2" transform="rotate(50 29 24)"/><ellipse cx="21" cy="32" rx="1.8" ry="2.8" transform="rotate(64 21 32)"/></svg>';

export function renderPage(path:string){
  const root = path ? '../'.repeat(path.split('/').length) : './';
  const to = (d='')=>root+(d?d+'/':'');
  const img = (k:string,alt:string,first=false)=>`<img src="${root}art/${k}.webp" width="${dims[k][0]}" height="${dims[k][1]}" alt="${alt}" ${first?'fetchpriority="high"':'loading="lazy"'}>`;
  const link = (d:string,t:string)=>`<a class="link" href="${to(d)}">${t}</a>`;
  const button = (d:string,t:string)=>`<a class="btn" href="${to(d)}">${t}</a>`;
  const logo = `<a class="logo" href="${root}" aria-label="${brand}, home"><bdi lang="fa" dir="rtl">${brandFa}</bdi><span>${brand}</span></a>`;
  const links = nav.map(([s,t])=>`<a href="${to(s)}"${path.split('/')[0]===s?' aria-current="page"':''}>${t}</a>`).join('');
  const zoom = (k:string,title:string,credit:string,alt:string,first=false)=>`<button class="zoom" data-title="${title}" data-credit="${credit}" aria-label="Enlarge ${title}">${img(k,alt,first)}</button>`;
  const intro = (t:string,d:string)=>`<div class="intro wrap"><h1>${t}</h1><p>${d}</p></div>`;
  const part = (t:string,b:string)=>`<section class="part"><h2>${t}</h2><div>${b}</div></section>`;
  const tint = (s:Show)=>`--show:${s.colour};--on:${s.on}`;
  const card = (s:Show)=>`<a class="card" style="${tint(s)}" href="${to('exhibitions/'+s.slug)}">${img(s.cover,s.coverAlt)}<div><h3>${s.title}</h3><p>${s.theme}</p></div></a>`;

  let title = '', body = '';
  const show = shows.find(s=>'exhibitions/'+s.slug===path);

  if(path===''){
    title = 'Art from the Middle East and South Asia, in London';
    body = `<section class="hero"><div><p class="fa" lang="fa" dir="rtl">${brandFa}</p><h1>We carry art across borders.</h1><p>A new London gallery for independent artists from the Middle East and South Asia, made to show their work in the UK and Europe.</p>${button('exhibitions','See the exhibition ideas')}<small>Pictured: Point of Balance, an AI-generated study</small></div>${img('weight',shows[0].coverAlt,true)}</section>
    <section class="legend"><div class="wrap"><h2>In Persian legend, Chamrosh gathers the seeds that fall from the tree of life and scatters them across the world.</h2><p>We took our name from that bird. An artist’s work often stays close to where it was made. We help it travel.</p>${link('about','About the gallery')}</div></section>
    <section class="programme"><div class="wrap bar"><div><h2>Exhibition ideas</h2><p>Five studies for shows we’d like to make, illustrated with AI-generated images.</p></div><div class="steps"><button id="prev" aria-label="Previous exhibitions">${chevron}</button><button id="next" aria-label="Next exhibitions">${chevron}</button></div></div><div class="strip" id="strip" tabindex="0" role="region" aria-label="Exhibition ideas">${[...shows.slice(1),shows[0]].map(card).join('')}</div></section>
    <section class="room">${img('gallery','A visitor looking at three small framed paintings in a large, sunlit imagined gallery')}<div><h2>A gallery without a fixed address</h2><p>We choose the room to suit the work: an art fair, a partner gallery or a space we borrow for a week. When an artist can’t travel, we stand beside the work for them.</p>${link('projects','How we work')}<small>Imagined interior, AI-generated</small></div></section>
    <section class="call"><div class="wrap"><h2>Are you an artist?</h2><p>We’re preparing our first group of artists. See what we do for the people we represent.</p>${button('artists','For artists')}</div></section>`;
  } else if(show){
    title = show.title;
    const next = shows[(shows.indexOf(show)+1)%shows.length];
    body = `<div class="cover">${zoom(show.cover,show.title,AI,show.coverAlt,true)}</div>
    <section class="showhead" style="${tint(show)}"><div class="wrap"><div><h1>${show.title}</h1><p>${show.theme}</p></div><div class="note"><p>${show.note}</p><p>${show.story}</p><small>Exhibition idea. ${show.focus}. The images are AI-generated studies, not works for sale.</small></div></div></section>
    <section class="plates wrap" aria-label="Six studies">${show.plates.map((p,i)=>{const k=show.series+'-'+(i+1);const [w,h]=dims[k];return `<figure class="${w/h>1.15?'wide':'tall'}">${zoom(k,p.title,AI,p.alt)}<figcaption><h2>${p.title}</h2><p>${p.caption}</p></figcaption></figure>`}).join('')}</section>
    ${show.museum.length?`<section class="dialogue"><div class="wrap"><h2>Historical references</h2><p>Museum works that informed this idea. No loan or partnership is implied.</p><div class="refs">${show.museum.map(k=>`<figure>${zoom(k,museum[k].title,museum[k].credit+'. The Met, Open Access',museum[k].alt)}<figcaption><h3>${museum[k].title}</h3><p>${museum[k].credit}. <a href="${museumUrl(k)}">The Met</a></p></figcaption></figure>`).join('')}</div></div></section>`:''}
    <a class="nextshow" style="${tint(next)}" href="${to('exhibitions/'+next.slug)}"><div><p>Next exhibition idea</p><h2>${next.title}</h2></div>${img(next.cover,next.coverAlt)}</a>`;
  } else {
    title = nav.find(n=>n[0]===path)?.[1] ?? 'Credits';
    const pages:Record<string,string> = {
      exhibitions: intro('Exhibitions','Five ideas for future shows. Each has six AI-generated studies that sketch the mood of the exhibition before real artists are invited to answer it.')+`<div class="wall wrap">${shows.map(card).join('')}</div>`,
      artists: intro('Artists','We’re preparing our first group of artists. Their names and work will appear here once each agreement is signed.')+`<div class="wrap">${
        part('What we do for artists','<ul><li>Look through your portfolio with you and agree which works to show</li><li>Find suitable fairs, galleries and open calls in the UK and Europe</li><li>Prepare the proposal, the texts and the price list</li><li>Arrange transport, installation and the return of unsold work</li><li>Stand beside your work in person when you can’t travel, where the organiser allows it</li></ul>')+
        part('Who we want to meet','<p>Independent painters, photographers, sculptors, printmakers and performers. Our first connections are in the Middle East and South Asia, and artists from elsewhere are welcome too.</p>')+
        part('How it starts','<p>A conversation about your work comes first. If we’re a good match, we agree one exhibition together before talking about anything longer. The commission, costs and responsibilities are written down before a work leaves your studio.</p>'+link('open-calls','Open calls'))}</div>`,
      projects: intro('Projects','A project can begin with a single work, an invitation from a gallery, or a question shared by artists in different cities.')+`<div class="wrap">${
        part('Solo and group shows','<p>A solo show gives one artist a room of their own. A group show brings one or two pieces from each artist into a single idea.</p>'+link('exhibitions','Exhibition ideas'))+
        part('Art fairs','<p>For each fair, we choose works that hold together on one stand. Where the organiser allows it, we attend for artists who can’t travel and follow up with visitors afterwards.</p>')+
        part('Gallery partnerships','<p>A host gallery brings a room and its local audience. We bring the exhibition proposal, work with the artists on the selection, and coordinate transport, installation and texts.</p>')+
        part('Commissions','<p>We can invite artists to make new work in answer to a question, leaving the medium and the approach to them.</p>'+link('open-calls','See an example'))}</div>`,
      about: intro('About','An independent gallery in London without a fixed address, working with artists from the Middle East and South Asia.')+`<div class="cover">${img('garden-6','A great bird with streaming feathers flies above animals and flowering trees',true)}</div><p class="wrap credit">The Simurgh’s Shadow, an AI-generated study from Gardens of Memory</p><div class="wrap">${
        part('The name',`<p>Chamrosh, <bdi lang="fa" dir="rtl">${brandFa}</bdi> in Persian, is a bird from ancient Iranian legend. It lives beneath a tree that holds the seeds of every plant. When the seeds fall, Chamrosh gathers them and scatters them across the world, and new things grow where they land.</p>`)+
        part('Why we exist','<p>Many artists can’t travel to show their work. Visas, cost and distance decide who gets seen. We want those things to matter less.</p><p>We look for the right opportunity, prepare the proposal and represent the artist in person.</p>')+
        part('What we show','<p>Original work by independent artists, at prices that suit new collectors as well as experienced ones. We work across traditional and contemporary practice, and let artists define their own subjects.</p>')+
        part('Who runs it','<p>Chamrosh Gallery is a project of Epoch Ltd, London. This website is a preview of the programme.</p>'+link('contact','Contact'))}</div>`,
      'open-calls': intro('Open calls','No call is open at the moment. This example shows how one could work.')+`<div class="wrap">${
        part('Example: Ten cities','<p>Which place would you recognise without its landmarks? Choose a detail of your city that a visitor might overlook, and answer with one work in any medium.</p><p>The exhibition would bring together ten artists from ten cities.</p>')+
        part('What we’d ask for','<ul><li>A short account of your idea</li><li>Three to five examples of your work</li><li>Anything we’d need to know to show it</li></ul>')+
        part('What we’d tell you first','<p>Every call will state who pays for what, how works are chosen, what rights you keep and how unsold work gets home, before you apply.</p><p class="closed">Applications are closed</p>')}</div>`,
      contact: intro('Contact','This is a preview, so enquiries aren’t open yet. Contact details will appear here when the gallery launches.')+`<div class="wrap">${
        part('Artists','<p>When we open, send a portfolio link, a few lines about yourself and where your work is now.</p>'+link('artists','What we do for artists'))+
        part('Galleries and fairs','<p>Tell us about your programme, your dates, the space and the audience you’d like to reach.</p>'+link('projects','How we work'))+
        part('Collectors and press','<p>Please mention the artist or exhibition you’re interested in.</p>')}</div>`,
      credits: intro('Credits','Where the images on this site come from.')+`<div class="wrap">${
        part('AI-generated images','<p>The exhibition covers, the thirty studies and the gallery interior were made with OpenAI. They illustrate ideas for exhibitions. They aren’t photographs of real shows, and they aren’t for sale.</p>')+
        part('The Met',`<p>Public-domain images from The Metropolitan Museum of Art, New York, through its <a href="https://www.metmuseum.org/hubs/open-access">Open Access programme</a>.</p><ul>${Object.keys(museum).map(k=>`<li><a href="${museumUrl(k)}">${museum[k].title}</a>. ${museum[k].credit}</li>`).join('')}</ul>`)+
        part('Typefaces','<p>Hanken Grotesk and Vazirmatn, both under the SIL Open Font Licence.</p>')}</div>`
    };
    body = pages[path];
  }

  return `<!doctype html>
<html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${path===''?`${brand}: ${title}`:`${title} | ${brand}`}</title>
<meta name="description" content="A new London gallery for independent artists from the Middle East and South Asia, made to show their work in the UK and Europe.">
<meta name="robots" content="noindex"><meta name="theme-color" content="${show?.colour ?? '#ffffff'}">
<link rel="icon" href="${root}mark.svg"><link rel="preload" href="${root}fonts/hanken.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="${root}style.css"><script defer src="${root}interact.js"></script></head>
<body><a class="skip" href="#main">Skip to content</a>
<header>${logo}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button><nav id="nav" aria-label="Main">${links}</nav></header>
<main id="main">${body}</main>
<footer><div class="wrap">${logo}<nav aria-label="Footer">${links}<a href="${to('credits')}">Credits</a></nav><p>Website preview. © 2026 Epoch Ltd</p></div></footer>
<dialog id="viewer" aria-label="Artwork"><button id="close" aria-label="Close">Close</button><img alt=""><p><b></b><span></span></p></dialog>
</body></html>`;
}
