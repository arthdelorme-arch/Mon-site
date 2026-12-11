const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.resolve(__dirname,'..');
const data=vm.runInNewContext(fs.readFileSync(path.join(root,'projets.js'),'utf8')+'\n'+fs.readFileSync(path.join(root,'descriptions-indesign.js'),'utf8')+'\n({projets,descriptionsInDesign})');
const slugs=['wood-and-volume','generique-laylow','bic-brosse','exposition-tarantino','couloir-53','ravage','pochette-dvd','stay-house','playtime','anatomie-du-geste'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const index=fs.readFileSync(path.join(root,'index.html'),'utf8');const origin='https://delormeproduction.com';
for(let i=0;i<slugs.length;i++){
 const p=data.projets[i],slug=slugs[i],desc=data.descriptionsInDesign[i].join(' '),url=`${origin}/projets/${slug}.html`;
 const short=desc.length>155?desc.slice(0,152).replace(/\s+\S*$/,'')+'…':desc;
 const title=`${p.nom} — Delorme Production | Arthur Delorme`;
 const image=`${origin}/moodboards/projet-${String(i+1).padStart(2,'0')}.jpg`;
 const schema=JSON.stringify({'@context':'https://schema.org','@type':'CreativeWork',name:p.nom,description:desc,url,image,creator:{'@type':'Person',name:'Arthur Delorme',url:origin+'/'} }).replace(/</g,'\\u003c');
 let html=index.replace('<head>','<head><base href="../">')
  .replace(/<title>[^<]*<\/title>/,`<title>${esc(title)}</title>`)
  .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${esc(short)}">`)
  .replace(/<link rel="canonical" href="[^"]*">/,`<link rel="canonical" href="${url}">`)
  .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="${esc(title)}">`)
  .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="${esc(short)}">`)
  .replace(/<meta property="og:url" content="[^"]*">/,`<meta property="og:url" content="${url}">`)
  .replace(/<meta property="og:image" content="[^"]*">/,`<meta property="og:image" content="${image}">`)
  .replace(/<script type="application\/ld\+json">.*?<\/script>/,`<script type="application/ld+json">${schema}</script>`)
  .replace('<body>',`<body data-project="${slug}"><noscript><article><h1>${esc(p.nom)}</h1>${data.descriptionsInDesign[i].map(t=>`<p>${esc(t)}</p>`).join('')}</article></noscript>`);
 fs.writeFileSync(path.join(root,'projets',slug+'.html'),html);
}
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[origin+'/',...slugs.map(s=>`${origin}/projets/${s}.html`)].map(u=>`  <url><loc>${u}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`${slugs.length} pages de projet et sitemap générés.`);
