import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));

const groups = JSON.parse(fs.readFileSync('projects.json', 'utf8'));
const projects = groups.flatMap(group => group.projects);
const count = projects.length;
const base = 'https://edikkaweb.github.io/';
const github = 'https://github.com/edikkaweb';
const edikka = 'https://www.edikka.com';
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const arrow = id => `<svg class="arrow" aria-hidden="true" focusable="false"><use href="assets/arrows.svg#${id}"></use></svg>`;
const diagonal = arrow('icon-arrow-short-up-right');
const two = n => String(n).padStart(2,'0');
const flask = fs.readFileSync('assets/flask.svg', 'utf8');
const icon = {
  actions: '<circle cx="10" cy="10" r="7"/><path d="M10 6v8M6 10h8M16 17l3 3m-1-8h4m-10 6v4"/>',
  access: '<circle cx="12" cy="4.3" r="2.1"/><path d="M3 8q9 3 18 0M12 9.5V14m0 0-5.5 7m5.5-7 5.5 7"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5M7 11h2l2-4 2 6 1-2h1"/>',
  sources: '<path d="M3 4h13v6M3 4v13h6m-2-9h5m-5 4h2"/><circle cx="16.5" cy="16.5" r="5.6"/><path d="m14 16.5 1.7 1.7 3.4-3.6"/>'
};

function render(lang) {
  const en = lang === 'en';
  const t = (fr,english) => en ? english : fr;
  const alt = en ? 'fr' : 'en';
  const library = edikka + t('/bibliotheque','/en/library');
  const lab = library + t('/labo','/lab');
  const path = en ? 'index-en.html' : '';
  const canonical = base + path;
  const title = t(`Code source et protocoles des ${count} expériences Edikka`, `Source code and protocols for ${count} Edikka experiments`);
  const description = t(`Accédez aux dépôts GitHub, aux protocoles et aux relevés des ${count} expériences Edikka. Suivez les étapes pour reproduire un test et comparer les résultats.`,`Find the GitHub repositories, protocols and test records for all ${count} Edikka experiments. Follow the steps to reproduce a test and compare your results.`);
  const label = t('Le laboratoire ouvert','The open lab');
  const strip = groups.map(group=>`<a href="#${group.id}">
      <svg class="icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">${icon[group.id]}</svg>
      <span>${esc(group.label[lang])}</span>${arrow('arrow-long-bottom')}</a>`).join('\n');

  const card = p => {
    const topic = esc(p.topic[lang]);
    const suffix = `<span class="sr-only"> · ${topic}</span>`;
    return `<article class="project" id="${p.slug}" aria-labelledby="q-${p.id}">
      <p class="topic">${topic}</p>
      <h3 id="q-${p.id}">${esc(p.question[lang])}</h3>
      <p class="task">${esc(p.task[lang])}</p>
      <div class="links">
        <a class="try" href="${esc(p.exercise[lang])}">${t('Essayer','Try it')}${suffix}${diagonal}</a>
        <a class="inline" href="${base}${p.slug}/${path}">${t('Preuves','Evidence')}${suffix}</a>
        <a class="inline" href="${github}/${p.slug}">Code${suffix}</a>
      </div>
    </article>`;
  };
  const sections = groups.map((group,i)=>`<section class="collection" aria-labelledby="${group.id}">
    <h2 tabindex="-1" id="${group.id}"><span class="number" aria-hidden="true">${two(i+1)}</span>${esc(group.label[lang])}</h2>
    <div class="grid">${group.projects.map(card).join('\n    ')}</div>
  </section>`).join('\n');
  return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#09171f">
  <link rel="canonical" href="${canonical}">
  <link rel="alternate" hreflang="fr" href="${base}">
  <link rel="alternate" hreflang="en" href="${base}index-en.html">
  <link rel="alternate" hreflang="x-default" href="${base}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${canonical}">
  <meta property="og:locale" content="${t('fr_FR','en_GB')}">
  <meta property="og:image" content="${base}assets/lab-index-${lang}.png">
  <meta property="og:image:alt" content="${t('Labo Edikka · Que voulez-vous vérifier ?','Edikka Lab · What would you like to check?')}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="assets/style.css">
</head>
<body>
<a class="skip" href="#main">${t('Aller au contenu','Skip to content')}</a>
<header class="shell mast" id="top">
  <a class="logo" href="${edikka}/${en?'en':''}"><img width="212" height="20" src="assets/edikka.svg" alt="${t('Edikka · Accueil de l’agence','Edikka agency homepage')}"></a>
  <nav aria-label="${t('Navigation principale','Main navigation')}">
    <a class="inline" href="${lab}">${t('Labo Edikka','Edikka Lab')}</a>
    <a class="inline" href="${github}">GitHub${diagonal}</a>
    <a class="language" lang="${alt}" hreflang="${alt}" href="${t('index-en.html','./')}" aria-label="${t('EN · English version','FR · Version française')}">${alt.toUpperCase()}</a>
  </nav>
</header>
<main id="main">
  <div class="cover">
    <div class="shell">
      <div class="hero">
        <div class="intro">
          <p class="kicker">${label}</p>
          <h1>${t(`${count} expériences.<br><em>Code et méthodes.</em>`,`${count} experiments.<br><em>Code and methods.</em>`)}</h1>
          <p>${t('Choisissez une expérience. Ouvrez les preuves pour consulter le protocole et les résultats, ou le dépôt pour reproduire le test. L’essai se déroule sur Edikka.', 'Choose an experiment. Open the evidence for the protocol and results, or the repository to reproduce the test. Try the interactive version on Edikka.')}</p>
        </div>
        <div class="vessel" aria-hidden="true">${flask}</div>
      </div>
      <nav class="paths" aria-label="${t('Choisir un parcours','Choose a topic')}">${strip}</nav>
    </div>
  </div>
  <div class="shell" id="experiments">${sections}
    <aside class="resources" aria-labelledby="more">
      <div><p class="kicker">${t('Bibliothèque Edikka','Edikka library')}</p>
      <h2 id="more">${t('À vous de vérifier.','Run your own checks.')}</h2></div>
      <p>${t('Retrouvez les protocoles, les grilles d’audit et les fichiers d’exemple pour appliquer ces contrôles à votre site.', 'Use the protocols, audit checklists and sample files to apply these checks to your site.')}</p>
      <a class="try" href="${library}">${t('Ouvrir la bibliothèque','Open the library')}${arrow('arrow-long-right')}</a>
    </aside>
  </div>
</main>
<footer class="shell footer">
  <a class="inline" href="${edikka}/${t('agence','en/agency')}/bertrand-morel">Edikka · Bertrand Morel</a>
  <a class="inline" href="${edikka}/${en?'en/':''}contact">${t('Parlons de votre projet','Discuss your project')}</a>
  <a class="inline" href="#top">${t('Haut de page','Back to top')}${arrow('arrow-long-top')}</a>
</footer>
</body></html>
`;
}

fs.rmSync('dist', {recursive:true,force:true});
fs.mkdirSync('dist');
fs.cpSync('assets','dist/assets',{recursive:true});
for (const lang of ['fr','en']) {
  fs.writeFileSync(`dist/${lang==='en'?'index-en.html':'index.html'}`,render(lang));
}
fs.writeFileSync('dist/.nojekyll','');
fs.writeFileSync('dist/robots.txt',`User-agent: *\nAllow: /\nSitemap: ${base}sitemap.xml\n`);
fs.writeFileSync('dist/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${base}</loc></url><url><loc>${base}index-en.html</loc></url></urlset>`);
console.log(`Built ${count} projects in French and English.`);
