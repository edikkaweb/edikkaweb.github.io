import fs from 'node:fs';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));

const groups=JSON.parse(fs.readFileSync('projects.json','utf8'));
const projects=groups.flatMap(g=>g.projects);
const base='https://edikkaweb.github.io/';
const github='https://github.com/edikkaweb/';
assert.deepEqual(groups.map(g=>g.id),['actions','access','search','sources']);
assert.deepEqual(groups.map(g=>g.projects.length),[4,4,4,4]);
for (const key of ['id','slug']) {
  assert.equal(new Set(projects.map(p=>p[key])).size,projects.length,key);
  for (const p of projects) assert.match(p[key],/^[a-z0-9-]+$/);
}

for(const lang of ['fr','en']){
  const en=lang==='en';
  const suffix=en?'index-en.html':'';
  const page=fs.readFileSync('dist/'+(suffix||'index.html'),'utf8');
  assert.ok(page.includes(`<html lang="${lang}">`));
  assert.ok(page.includes(en ? 'Source code and protocols for 16 Edikka experiments' : 'Code source et protocoles des 16 expériences Edikka'));
  assert.equal((page.match(/<h1\b/g)||[]).length,1);
  assert.ok(page.includes(`rel="canonical" href="${base}${suffix}"`));
  for (const [locale,link] of [['fr',''],['en','index-en.html'],['x-default','']]) {
    assert.ok(page.includes(`hreflang="${locale}" href="${base}${link}"`));
  }
  const ids=[...page.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length,'Duplicate HTML IDs');
  for(const [,anchor] of page.matchAll(/ href="#([^"]+)"/g)) assert.ok(ids.includes(anchor),anchor);
  assert.ok(ids.includes('experiments'),'Legacy bookmark');
  for(const g of groups) assert.ok(page.includes(`href="#${g.id}"`)&&g.label[lang]);
  const cards=[...page.matchAll(/<article\b[\s\S]+?<\/article>/g)].map(m=>m[0]);
  assert.equal(cards.length,projects.length);
  const exercises=new Set();
  for(const [i,p] of projects.entries()){
    const article=cards[i];
    for(const key of ['topic','question','task']) assert.ok(p[key][lang]?.trim(),key);
    assert.ok(article.includes(`id="${p.slug}"`));
    const exercise=new URL(p.exercise[lang]);
    assert.equal(exercise.origin,'https://www.edikka.com');
    assert.match(exercise.pathname,en?/^\/en\/library\/[a-z0-9-]+$/:/^\/bibliotheque\/[a-z0-9-]+$/);
    assert.equal(exercise.hash,p.id==='video'?'#sous-titres':'#experiment');
    exercises.add(exercise.pathname);
    assert.deepEqual([...article.matchAll(/<a [^>]*href="([^"]+)"/g)].map(m=>m[1]),[
      exercise.href,base+p.slug+'/'+suffix,github+p.slug
    ],p.slug+' '+lang);
    assert.equal((article.match(/class="sr-only"/g)||[]).length,3);
  }
  assert.equal(exercises.size,projects.length);
  for(const [,asset,symbol] of page.matchAll(/(?:src|href)="(assets\/[^"#]+)(?:#([^"]+))?"/g)){
    assert.ok(fs.existsSync('dist/'+asset),asset);
    if(symbol) assert.ok(fs.readFileSync('dist/'+asset,'utf8').includes(`id="${symbol}"`),symbol);
  }
  assert.ok(fs.existsSync('dist/assets/lab-index-'+lang+'.png'));
  assert.doesNotMatch(page,/<script\b|Try it · French|undefined/);
}
console.log(`${projects.length} labs × 2 languages · exercises, results, repositories, anchors, assets and metadata verified.`);

// An adjacent profile checkout is optional. CI never needs to clone another repo.
if (process.argv[2]) {
  const profile=fs.readFileSync(process.argv[2], 'utf8');
  for(const lang of ['fr','en']){
    const directory=lang==='fr'?'':'index-en.html';
    const rows=profile.split('\n').filter(line=>line.startsWith('| [') && line.includes(lang==='fr'?'/bibliotheque/':'/en/library/'));
    assert.equal(rows.length,projects.length,'Profile '+lang);
    for(const [i,p] of projects.entries()){
      const links=[...rows[i].matchAll(/\]\((https:\/\/[^ )]+)/g)].map(m=>m[1]);
      assert.deepEqual(links,[p.exercise[lang], github+p.slug, base+p.slug+'/'+directory],p.slug+' '+lang);
    }
  }
  console.log('The profile matches the catalogue in both languages.');
}
