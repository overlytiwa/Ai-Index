import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { providers } from '../content/providers.mjs';
import { categories, terms } from '../content/catalog.mjs';
import { tutorials } from '../content/tutorials.mjs';
import { newsCategories, newsItems } from '../content/news.mjs';

import { benchmarks } from '../content/benchmarks/index.mjs';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
async function walk(path) {
  const entries = await readdir(path,{withFileTypes:true});
  const files = await Promise.all(entries.map(entry => {
    const next = join(path,entry.name);
    return entry.isDirectory() ? walk(next) : next;
  }));
  return files.flat();
}
const all = await walk(dist);
const html = new Map(await Promise.all(all.filter(file=>file.endsWith('.html')).map(async file =>
  ['/' + relative(dist,file),await readFile(file,'utf8')])));
for(const [page,markup] of html) {
  assert.equal((markup.match(/<h1(?:\s[^>]*)?>/g) ?? []).length,1,page + ' should have one h1');
  const ids = [...markup.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1]);
  assert.equal(ids.length,new Set(ids).size,page + ' contains duplicate IDs');
  assert.match(markup,/<html lang="en">/);
  assert.match(markup,/name="viewport"/);
  assert.ok(markup.includes('src="/wordmark.webp"') && markup.includes('alt="AI Index"'),page+' missing masthead logo');
  assert.ok(markup.includes('og-banner.jpg'),page+' missing OG banner metadata');
  for(const [,href] of markup.matchAll(/\shref="([^"]+)"/g)) {
    if(!href.startsWith('/') && !href.startsWith('#')) continue;
    const [pathname, fragment] = href.split('#');
    const file = pathname.endsWith('/') ? pathname + 'index.html' : pathname || page;
    if(fragment) assert.ok(html.get(file)?.includes(`id="${fragment}"`),`${page}: missing anchor ${href}`);
    else assert.ok(all.includes(join(dist,file)),`${page}: missing target ${href}`);
  }
}
const origin = 'https://ai-index-ti.sleekabbey34.chatgpt.site';
const sitemap = await readFile(join(dist,'sitemap.xml'),'utf8');
assert.match(sitemap, /<urlset xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9">/);
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m=>m[1]);
assert.equal(new Set(sitemapUrls).size,sitemapUrls.length,'duplicate sitemap URLs');
const indexableUrls = new Set();
for (const [path, markup] of html) {
  if (path === '/search/index.html' || path === '/404.html') {
    assert.match(markup, /<meta name="robots" content="noindex, follow">/, path);
    assert.doesNotMatch(markup, /rel="canonical"/, path);
    continue;
  }
  const url=origin+path.replace(/index\.html$/,'');
  indexableUrls.add(url);
  assert.match(markup, /<meta name="robots" content="index, follow">/, path);
  assert.ok(markup.includes('<link rel="canonical" href="'+url+'">'),path+' missing canonical');
  assert.doesNotMatch(markup, /<meta name="robots" content="[^"]*noindex/,path);
}
assert.deepEqual(new Set(sitemapUrls),indexableUrls,'Sitemap must include every indexable page only');
const robots = await readFile(join(dist,'robots.txt'),'utf8');
assert.equal(robots,'User-agent: *\nAllow: /\nSitemap: '+origin+'/sitemap.xml\n');
assert.ok(all.includes(join(dist,'wordmark.webp')) && all.includes(join(dist,'og-banner.jpg')));
const countModels = providers.reduce((sum,p)=>sum+p.models.length,0);
assert.ok(html.get('/index.html').includes(`${providers.length} provider articles`));
assert.match(html.get('/index.html'), /<h1 class="sr-only">AI Index<\/h1>/);
assert.doesNotMatch(html.get('/index.html'), /<h1>AI Index<\/h1>/);
assert.match(html.get('/providers/openai/index.html'), /<h1>OpenAI<\/h1>/);
assert.match(html.get('/categories/video/index.html'),/Runway/);
const article = html.get('/providers/openai/index.html');
assert.match(article,/Example task/);
assert.match(article,/href="#ref-1"/);
assert.match(article,/https:\/\/openai\.com\/about\//);
assert.match(html.get('/models/gpt-5-4/index.html'),/Hosted API/);
assert.match(html.get('/models/gpt-image-2/index.html'),/Published|April 21, 2026/);
assert.match(html.get('/models/h2o-gbm/index.html'),/Trainable estimator/);
assert.match(html.get('/tutorials/backtest-a-forecast/index.html'),/Worked example/);
assert.ok(!html.has('/editorial/index.html'));
const contact = html.get('/contact/index.html');
assert.match(contact,/read-only for visitors/);
assert.match(contact,/mailto:aiindex@overly\.cc\?subject=AI%20Index%3A%20Model%20suggestion/);
assert.match(contact,/mailto:aiindex@overly\.cc\?subject=AI%20Index%3A%20Correction/);
for (const [path, markup] of html) {
  assert.ok(markup.includes('href="/contact/"'), path + ' missing contact navigation');
  assert.doesNotMatch(markup, /href="\/editorial\/"/i, path);
  assert.doesNotMatch(markup, /<form[^>]+method=["']post["']|\scontenteditable(?:\s|=|>)/i, path);
}
assert.ok(newsItems.length >= 4);
assert.equal(new Set(newsItems.map(n=>n.id)).size,newsItems.length);
for (const item of newsItems) assert.ok(html.get("/news/"+item.id+"/index.html"),item.id);
assert.match(html.get('/news/index.html'),/Chronological archive/);
assert.match(html.get('/news/category/models/index.html'),/GPT-Ada/);
assert.match(html.get('/news/openai-voyager-gpt-ada-2026-12-22/index.html'),/Introducing OpenAI Voyager/);
assert.match(html.get('/news/ai-firms-us-rules-reuters-2026-12-22/index.html'),/Reuters/);
assert.match(html.get('/index.html'),/AI News/);

const audit = JSON.parse(await readFile(join(dist,'coverage-data.json'),'utf8'));
assert.equal(audit.providers,providers.length);
assert.equal(audit.entries,countModels);
assert.equal(audit.accessCoverage.models,countModels);
assert.ok(audit.accessCoverage.labels.open>0 && audit.accessCoverage.labels.paid>0 && audit.accessCoverage.labels.limited>0);
for(const p of providers) for (const model of p.models) {
  const path='/models/'+model[0]+'/index.html';
  const markup=html.get(path);
  assert.ok(markup?.includes('id="pricing"') && markup.includes('data-access=') && markup.includes('License / terms'),path+' missing access details');
  assert.ok(markup.includes('<dt>Limits</dt>'),path+' missing limits');
  assert.doesNotMatch(markup, /No usage allowance assumed|no historical rate or allowance is assumed|No hosted free quota is inferred|No hosted request quota is implied/i, path+' contains unclear pricing wording');
  assert.ok(markup.includes('id="benchmarks"'),path+' missing benchmarks');
}
for(const type of ['open','free','limited','paid','unknown','retired']) {
  assert.ok(html.get('/models/pricing/'+type+'/index.html'),type+' access directory missing');
}
assert.match(html.get('/models/gpt-oss-20b/index.html'),/Free · Open-source license/);
assert.match(html.get('/models/gemini-3-8-flash/index.html'),/Free with limits/);
assert.match(html.get('/models/gemini-4-carbon/index.html'),/data-access="paid"/);
assert.match(html.get('/models/v6-mini/index.html'),/50 song credits\/day/);
assert.match(html.get('/models/deepgram-nova-3/index.html'),/US\$200/);
assert.match(html.get('/models/flux-2-klein-4b/index.html'),/data-access="open"[\s\S]*data-access="paid"/);
assert.match(html.get('/models/open-mixtral-8x7b/index.html'),/data-access="open"[\s\S]*data-access="retired"/);

assert.equal(Object.values(audit.tutorialCoverage).reduce((sum,count)=>sum+count,0),countModels);
assert.equal(audit.tutorialGaps.length,audit.tutorialCoverage.partial+audit.tutorialCoverage.incomplete);
for(const [path,markup] of html) {
  if (/^\/models\/(?!lifecycle\/)[^/]+\/index\.html$/.test(path)) {
    assert.ok(markup.includes('id="how-to-use"') && markup.includes('Prerequisites.'),path);
  }
}
assert.match(html.get('/models/gpt-5/index.html'),/Archived|Historical request body/);
assert.match(html.get('/models/claude-opus-4-6/index.html'),/client.messages.create/);
for (const id of ['tencent-hy4-1-flash','tencent-hy4-1-flash-int4','hunyuan3d-dit-v2-1','hunyuan3d-paint-v2-1']) {
  assert.ok(html.get('/models/'+id+'/index.html'),id);
  assert.ok(!audit.tutorialGaps.some(g=>g.id===id),id+' still has a tutorial gap');
}

assert.equal(audit.audits.reduce((sum,row)=>sum+row.entryCount,0),countModels);
assert.ok(audit.audits.every(row=>row.sourceUrls?.length && row.outstanding));
const entries = JSON.parse(await readFile(join(dist,'search-index.json'),'utf8'));
assert.equal(entries.length,providers.length+countModels+categories.length+tutorials.length+terms.length+8+newsCategories.length+newsItems.length+1+benchmarks.length+1+audit.benchmarkCoverage.observedSystems);
assert.equal(audit.benchmarkCoverage.views,benchmarks.length);
assert.equal(audit.benchmarkCoverage.observedSystems,new Set(benchmarks.flatMap(b=>b.rows.filter(row=>!row[1]).map(row=>row[0]))).size);
assert.ok(html.has('/benchmarks/systems/index.html'));
assert.equal([...html.keys()].filter(path=>/^\/benchmarks\/systems\/[^/]+\/index.html$/.test(path)).length,audit.benchmarkCoverage.observedSystems);
for(const b of benchmarks) assert.ok(html.has('/benchmarks/'+b.id+'/index.html'));
for(const c of categories) { assert.ok(html.get('/benchmarks/index.html').includes('id="'+c.id+'"')); assert.ok(html.get('/categories/'+c.id+'/index.html').includes('id="benchmarks"')); }
assert.match(html.get('/models/gpt-6-3-astra/index.html'),/Text Arena/);
for (const id of ['gemini-4-argon','muse-spark-1-3','mimo-v2-6-pro','moonshotai-kimi-k3-2-flash','gpt-5-5-instant']) {
  assert.ok(html.has('/models/'+id+'/index.html'),id+' missing after benchmark reconciliation');
  assert.match(html.get('/models/'+id+'/index.html'),/Text Arena/);
}
assert.ok(html.has('/providers/xiaomi/index.html'));
assert.match(html.get('/benchmarks/arena-text/index.html'),/href="\/models\/gemini-4-argon\/"/);
assert.match(html.get('/benchmarks/arena-text/index.html'),/href="\/benchmarks\/systems\//);

for(const entry of entries) {
  const [path,fragment] = entry.path.split('#');
  const target = html.get(path+'index.html');
  assert.ok(target,entry.path);
  if(fragment) assert.ok(target.includes(`id="${fragment}"`),entry.path);
}
const search = await readFile(join(dist,'search.js'),'utf8');

async function searchFor(query) {
  const node = () => ({
    children:[], append(...parts) { this.children.push(...parts); },
    replaceChildren() { this.children = []; },
  });
  const results = node();
  const status = node();
  const input = node();
  const elements = {'#search-results':results,'#search-status':status,'#search-input':input};
  await runInNewContext(search,{
    URLSearchParams,
    document:{querySelector:selector=>elements[selector], createElement:node},
    location:{search:'?q='+encodeURIComponent(query)},
    fetch:async () => ({ok:true,json:async () => entries}),
  });
  return {status:status.textContent, hits:results.children.map(row=>row.children[0].href)};
}
assert.equal((await searchFor('Claude Opus 4.6')).hits[0],'/models/claude-opus-4-6/');
assert.equal((await searchFor('qwen/qwen3-8b')).hits[0],'/models/qwen3-8b/');
assert.ok((await searchFor('retrieval')).hits.includes('/categories/retrieval/'));
assert.equal((await searchFor('GPT Image 2')).hits[0],'/models/gpt-image-2/');
assert.equal((await searchFor('Kling 4.0')).hits[0],'/models/kling-4-0/');
assert.equal((await searchFor('GPT-Ada')).hits[0],'/news/openai-voyager-gpt-ada-2026-12-22/');
assert.equal((await searchFor('gpt-5-2025-08-07')).hits[0],'/models/gpt-5/');
assert.match(html.get('/models/gpt-5/index.html'),/Retired/);
assert.match(html.get('/coverage/index.html'),/Remaining audit/);
assert.match(html.get('/models/lifecycle/retired/index.html'),/GPT-5/);
assert.match((await searchFor('<not a real term>')).status,/No entries match/);
console.log(`Verified ${html.size} HTML pages, links and citation anchors, and search behavior for ${entries.length} indexed entries.`);
