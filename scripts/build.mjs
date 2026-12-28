import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { categories, glossarySources, revisions, terms, verified } from '../content/catalog.mjs';
import { providers } from '../content/providers.mjs';
import { audits } from '../content/inventory/audit.mjs';
import { evaluation, gradeCounts, grades, usageFor } from '../content/usage/index.mjs';
import { tutorials } from '../content/tutorials.mjs';
import { newsCategories, newsItems } from '../content/news.mjs';
import { accessLabels, accessFor, accessCounts, pricingChecked } from '../content/access/index.mjs';

import { benchmarks } from '../content/benchmarks/index.mjs';

const site = 'AI Index';
const siteOrigin = 'https://ai-index-ti.sleekabbey34.chatgpt.site';
const sitemapPaths = new Set();
const indexable = path => path !== '/search/' && path !== '/404.html';
const root = fileURLToPath(new URL('../', import.meta.url));
const dist = join(root, 'dist');
const directory = Object.fromEntries(providers.map(p => [p.id,p]));
const groups = Object.fromEntries(categories.map(c => [c.id,c]));
const models = providers.flatMap(p => p.models.map(([id,title,family,identifier,categoryIds,access,description,refs,kind = 'Model release', lifecycle = {status:'unknown', identifiers:[]}]) =>
  ({id,title,family,identifier,categoryIds,access,description,refs,kind,lifecycle,provider:p}))).map(model=>({...model,usage:usageFor(model),pricing:accessFor(model)}));
const lifecycleLabels = {
  available:'Available', deprecated:'Deprecated', retired:'Retired',
  research:'Research release', unknown:'Status unverified',
};
const nav = [['/','Overview'],['/categories/','Categories'],['/providers/','Providers'],['/models/','Models'],['/benchmarks/','Benchmarks'],['/coverage/','Coverage'],
  ['/tutorials/','Tutorials'],['/news/','AI News'],['/glossary/','Glossary'],['/changes/','Changes'],['/contact/','Contact']];
const searchIndex = [];
const sortTitle = (a,b) => a.title.localeCompare(b.title, 'en');
const escape = value => String(value).replace(/[&<>"']/g, c => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;',
}[c]));
const slug = value => value.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const contactEmail = 'aiindex@overly.cc';
const emailLink = (subject,label) => link('mailto:' + contactEmail + '?subject=' + encodeURIComponent(subject), label);
const link = (path,label) => `<a href="${escape(path)}">${escape(label)}</a>`;
const section = (id,title,markup) => `<section><h2 id="${id}">${escape(title)}</h2>${markup}</section>`;
const para = text => `<p>${escape(text)}</p>`;
const categoryLink = id => link('/categories/' + id + '/', groups[id].title);
const providerLink = id => link('/providers/' + id + '/', directory[id].title);
const modelLink = model => link('/models/' + model.id + '/', model.title);
const date = value => `<time datetime="${value}">${new Intl.DateTimeFormat('en', {
  day:'numeric',month:'long',year:'numeric',timeZone:'UTC',
}).format(new Date(value))}</time>`;
const comma = items => items.join(', ');
const timeNote = value => `<p class="meta">Last verified ${date(value ?? verified)}</p>`;
const articleSources = record => record.sources.map(([publisher,title,url,published,checked]) =>
  [publisher,title,url,published,checked ?? record.verified ?? verified]);
const list = rows => `<ul class="entry-list">${rows.map(row =>
  `<li>${link(row.path,row.title)}${row.kind ? `<small>${escape(row.kind)}</small>` : ''}${row.description ? para(row.description) : ''}</li>`
).join('')}</ul>`;

function table(headers, rows, label) {
  return `<div class="table-scroll" role="region" aria-label="${escape(label)}" tabindex="0"><table>
    <thead><tr>${headers.map(h => `<th scope="col">${escape(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}


const modelById = new Map(models.map(m=>[m.id,m]));
const benchByCategory = new Map(categories.map(c=>[c.id,benchmarks.filter(b=>b.categories.includes(c.id)).sort(sortTitle)]));
const benchByModel = new Map();
for(const b of benchmarks) for(const row of b.rows) if(row[1] && modelById.has(row[1])) {
  const entries=benchByModel.get(row[1]) ?? [];
  entries.push({b,row}); benchByModel.set(row[1],entries);
}
// Every unmatched source label gets a separate, searchable evidence page, not a fabricated release.
const observedSystems = new Map();
const observedPath = name => '/benchmarks/systems/'+(slug(name).slice(0,85).replace(/-$/,'') || 'system')+'-'+createHash('sha256').update(name).digest('hex').slice(0,12)+'/';
for(const b of benchmarks) for(const row of b.rows) if(!row[1]) {
  const system=observedSystems.get(row[0]) ?? {title:row[0],path:observedPath(row[0]),entries:[],categoryIds:new Set()};
  system.entries.push({b,row}); b.categories.forEach(id=>system.categoryIds.add(id));
  observedSystems.set(row[0],system);
}
const observedList=[...observedSystems.values()].sort(sortTitle);
const benchmarkStats = {
  views:benchmarks.length, withResults:benchmarks.filter(b=>b.rows.length).length,
  records:benchmarks.reduce((n,b)=>n+b.rows.length,0), matchedModels:benchByModel.size,
  observedSystems:observedSystems.size, unmatchedRows:observedList.reduce((n,x)=>n+x.entries.length,0),
  checked:'2026-12-27',
};
const benchmarkLink = b => link('/benchmarks/'+b.id+'/',b.title);
const metricDirection = b => b.lower===true ? 'Lower is better' : b.lower===false ? 'Higher is better' : 'See evaluation method';
const scoreText = value => typeof value==='number' ? String(value) : String(value ?? 'Not reported');
const benchDirectory = subset => table(['Benchmark','Metric','Rows'],subset.map(b=>[
  benchmarkLink(b),escape(b.metric),b.rows.length ? escape(b.rows.length) : 'Reference only'
]),'Public benchmarks');
const categoryBenchLinks = m => comma(m.categoryIds.map(id=>link('/benchmarks/#'+id,groups[id].title)));
const formatScore = (b,row) => '<strong>'+escape(scoreText(row[2]))+'</strong> <span class="meta">'+escape(b.metric)+'</span>';
const benchEvidence = (b,row) => [escape(row[6] ?? b.kind),row[7]?escape(row[7]):'',link(row[5] ?? b.source,'Source')].filter(Boolean).join(' · ');
const benchConfig = row => escape(row[0])+(row[4] ? '<br><small>'+escape(row[4])+'</small>':'');
function modelBenchmarks(m) {
  const entries = benchByModel.get(m.id) ?? [];
  const details = entries.length ? table(['Benchmark','Result','Tested configuration','Evidence'],entries.map(({b,row})=>[
    benchmarkLink(b),formatScore(b,row),benchConfig(row),benchEvidence(b,row)
  ]),'Published results for '+m.title) : para('No published result has been matched to this entry yet. That does not mean the model has a score of zero or has never been tested.');
  return '<p class="meta">Results are source-reported, not tests performed by AI Index. A named release may have different settings or agent harnesses; check the tested configuration. Scores across different benchmarks are not directly comparable.</p>'+
    details + '<p><strong>Compare within these categories:</strong> '+categoryBenchLinks(m) + '.</p>';
}
function benchmarkRows(b) {
  const hasRank=b.rows.some(r=>r[3]!=null), hasBounds=b.rows.some(r=>r[8]!=null), hasCount=b.rows.some(r=>r[9]!=null);
  const heads=[...(hasRank?['Rank']:[]),'Tested model / system','Score',...(hasBounds?['Confidence interval']:[]),...(hasCount?['Votes / sessions']:[]),'Evidence'];
  const rows=b.rows.map(row=>[
    ...(hasRank?[escape(row[3] ?? '—')]:[]),
    (row[1] && modelById.has(row[1]) ? link('/models/'+row[1]+'/',row[0]) : link(observedPath(row[0]),row[0])+' <span class="meta">(benchmark-listed)</span>')+(row[4]?'<br><small>'+escape(row[4])+'</small>':''),
    escape(scoreText(row[2])),...(hasBounds?[row[8]?escape(row[8].join('–')):'—']:[]),...(hasCount?[escape(row[9] ?? '—')]:[]),benchEvidence(b,row)
  ]);
  return rows.length ? table(heads,rows,b.title+' results') : para('No numerical results imported for this benchmark. Follow its source for the evaluation specification or current results.');
}

function renderUsage(model, cite) {
  const {usage:u} = model;
  const {status,retired} = model.lifecycle;
  const archiveLabel = status === 'retired'
    ? '<p class="guidance"><strong>This model is retired on the documented surface.</strong> ' + (retired ? 'The recorded shutdown date is ' + date(retired) + '. ' : '') + 'Examples of former requests are for reference.</p>'
    : status === 'deprecated' ? '<p class="guidance">The provider has deprecated this version. Review the source for the retirement date and successor before starting a new integration.</p>' : '';
  const io = u.input && u.output ? `<dl class="usage-io"><dt>Input</dt><dd>${escape(u.input)}</dd><dt>Expected output</dt><dd>${escape(u.output)}</dd></dl>` : '';
  const steps = `<ol class="steps">${u.steps.map(([title,detail]) =>
    `<li><strong>${escape(title)}</strong>${para(detail)}</li>`).join('')}</ol>`;
  const example = u.example ? `<h3>${escape(u.example.label)}</h3>${u.example.code
    ? `<pre><code>${escape(u.example.text)}</code></pre>`
    : `<blockquote>${escape(u.example.text)}</blockquote>`}` : '';
  const extra = u.actionUrl ? `<p>${link(u.actionUrl,status==='retired' ? 'Official deprecations and replacements' : 'Open the exact publisher model card')}</p>` : '';
  return `${archiveLabel}<p class="meta">${escape(grades[u.grade])} · ${escape(u.reason)}</p><h3>${escape(u.title)}</h3>
    <p><strong>Prerequisites.</strong> ${escape(u.prerequisites)}${cite}</p>${extra}${io}${steps}${example}
    <p><strong>What to check.</strong> ${escape(u.check)}</p><p><strong>Limits.</strong> ${escape(u.limits)}</p>`;
}

function citations(sources) {
  const used = new Map();
  const cite = ids => ids.map(id => {
    if(!sources[id - 1]) throw new Error('Unknown source ' + id);
    const occurrences = used.get(id) ?? [];
    const anchor = `cite-${id}-${occurrences.length + 1}`;
    used.set(id,[...occurrences,anchor]);
    return `<sup class="cite"><a id="${anchor}" href="#ref-${id}" aria-label="Reference ${id}">[${id}]</a></sup>`;
  }).join('');
  function references() {
    return section('references','References',`<ol class="refs">${sources.map(([publisher,title,url,published,checked],i) => {
      const id = i + 1;
      const backlinks = (used.get(id) ?? []).map((anchor,j) =>
        `<a href="#${anchor}" aria-label="Back to citation ${id}, use ${j + 1}">${j === 0 ? 'Back' : j + 1}</a>`).join(' ');
      return `<li id="ref-${id}">${backlinks ? `<span class="backrefs">${backlinks}</span>` : ''}${escape(publisher)}. ${link(url,title)}.${published ? ' Published ' + date(published) + '.' : ''} Checked ${date(checked ?? verified)}.</li>`;
    }).join('')}</ol>`);
  }
  return {cite,references,claim:([text,ids]) => `<p>${escape(text)}${cite(ids)}</p>`};
}

function layout({ title, description, rootPath, body, crumb, sections = [], side = '', path }) {
  const search = path === '/search/';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="robots" content="${indexable(path) ? 'index, follow' : 'noindex, follow'}">
  ${indexable(path) ? '<link rel="canonical" href="' + escape(siteOrigin + path) + '">' : ''}
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="AI Index">
  <meta property="og:title" content="${escape(title === site ? site : title + ' | ' + site)}">
  <meta property="og:description" content="${escape(description)}">
  <meta property="og:url" content="${escape(siteOrigin + path)}">
  <meta property="og:image" content="${escape(siteOrigin + "/og-banner.jpg")}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="AI Index — An encyclopedia of artificial intelligence.">
  <meta name="twitter:card" content="summary_large_image">
  <title>${escape(title === site ? site : title + ' | ' + site)}</title>
  <link rel="stylesheet" href="/style.css">
  ${search ? '<script src="/search.js" defer></script>' : ''}
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="masthead">
    <div class="mastrow wrap"><a class="wordmark" href="/"><img src="/wordmark.webp" width="900" height="300" alt="AI Index" fetchpriority="high"></a>
      <form class="search-form" action="/search/" method="get" role="search">
        <label class="sr-only" for="search-input">Search the encyclopedia</label>
        <input id="search-input" name="q" type="search" maxlength="180" placeholder="Search the encyclopedia" required>
        <button type="submit">Search</button>
      </form>
    </div>
    <nav class="primary" aria-label="Encyclopedia"><ul class="wrap">${nav.map(([href,label]) =>
      `<li><a href="${href}"${rootPath === href ? ' aria-current="' + (path === href ? 'page' : 'true') + '"' : ''}>${label}</a></li>`).join('')}</ul></nav>
  </header>
  <div class="frame wrap">
    <main id="main" tabindex="-1">${crumb ? `<nav class="breadcrumb" aria-label="Breadcrumb">${crumb}</nav>` : ''}
      <h1${path === '/' ? ' class="sr-only"' : ''}>${escape(title)}</h1>${body}
    </main>
    <aside class="side">${sections.length ? `<nav aria-label="On this page"><h2>On this page</h2>
      <ul>${sections.map(([id,label]) => `<li>${link('#' + id,label)}</li>`).join('')}</ul></nav>` : ''}${side}
      <h2>About this edition</h2><p>${link('/changes/','Revision history')}<br>${link('/contact/','Suggest a model or report a correction')}</p>
    </aside>
  </div>
  <footer class="footer"><div class="wrap"><span>${site}</span><span>${link('/contact/','Contact')} · ${link('/changes/','Changes')}</span></div></footer>
</body>
</html>
`;
}

async function page(path, args, entry) {
  if (indexable(path)) sitemapPaths.add(path);
  const directory = join(dist, path);
  await mkdir(directory,{recursive:true});
  await writeFile(join(directory,'index.html'),layout({...args,path}));
  if(entry) searchIndex.push({path,title:args.title,description:args.description,keywords:'',body:'',...entry});
}

function validate() {
  const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  function unique(records) {
    if(records.some(r => !idPattern.test(r.id)) || new Set(records.map(r => r.id)).size !== records.length) {
      throw new Error('Invalid or duplicate content IDs');
    }
  }
  unique(categories); unique(providers); unique(models); unique(tutorials); unique(newsCategories); unique(newsItems); unique(benchmarks);
  for(const b of benchmarks) {
    if(!b.categories.length || b.categories.some(c=>!groups[c]) || !b.metric || !b.source.startsWith('https://')) throw new Error('Invalid benchmark '+b.id);
    for(const r of b.rows) if(r[1] && !modelById.has(r[1])) throw new Error('Unknown benchmark model '+r[1]);
  }
  const newsCategoryIds = new Set(newsCategories.map(item => item.id));
  const knownRoutes = new Set([
    '/', '/categories/', '/providers/', '/models/', '/coverage/', '/tutorials/', '/news/', '/glossary/', '/changes/', '/contact/',
    ...categories.map(item => '/categories/' + item.id + '/'),
    ...providers.map(item => '/providers/' + item.id + '/'),
    ...models.map(item => '/models/' + item.id + '/'),
    ...tutorials.map(item => '/tutorials/' + item.id + '/'),
  ]);
  for(const item of newsItems) {
    if(!newsCategoryIds.has(item.category) || !/^\d{4}-\d{2}-\d{2}$/.test(item.publishedDate) ||
      !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(item.checkedAt) || !item.summary.length || !item.sources.length ||
      item.summary.some(([,refs]) => refs.some(ref => !item.sources[ref-1]))) throw new Error('Invalid news record: ' + item.id);
    for(const [path] of item.related) if(!knownRoutes.has(path)) throw new Error('Unknown news relation ' + item.id + ': ' + path);
    for(const source of item.sources) if(new URL(source[2]).protocol !== 'https:') throw new Error('Invalid news source: ' + item.id);
  }
  for(const record of [...providers,...tutorials]) {
    if(!record.lead[1].length || record.sources.length < 2 || record.related.some(id => !directory[id]) ||
      record.categories.some(id => !groups[id])) throw new Error('Incomplete content: ' + record.id);
    for(const source of record.sources) {
      if(!source[0] || !source[1] || new URL(source[2]).protocol !== 'https:') throw new Error('Invalid citation: ' + record.id);
    }
    for(const field of [record.lead, record.background, record.technology, record.access].filter(Boolean)) {
      if(!field[0] || !field[1].length) throw new Error('Missing claim citation: ' + record.id);
    }
    if(!record.prompt || !record.check) throw new Error('Missing workflow: ' + record.id);
  }
  for(const model of models) {
    if(!Object.hasOwn(lifecycleLabels,model.lifecycle.status)) throw new Error('Invalid lifecycle: ' + model.id);
    if(model.lifecycle.retired && !/^\d{4}-\d{2}-\d{2}$/.test(model.lifecycle.retired)) throw new Error('Invalid shutdown date: ' + model.id);
    if(!model.refs.length || !model.identifier || model.categoryIds.some(id => !model.provider.categories.includes(id))) {
      throw new Error('Incomplete model: ' + model.id);
    }
  }
}
validate();
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
await copyFile(join(root,'src/style.css'),join(dist,'style.css'));
await copyFile(join(root,'src/search.js'),join(dist,'search.js'));
await copyFile(join(root,'src/wordmark.webp'),join(dist,'wordmark.webp'));
await copyFile(join(root,'src/og-banner.jpg'),join(dist,'og-banner.jpg'));

const categoryGrid = `<ul class="category-grid">${categories.map(c =>
  `<li>${categoryLink(c.id)}${para(c.description)}</li>`).join('')}</ul>`;
const priceBadge = key => `<span class="access-label access-${escape(key)}">${escape(accessLabels[key])}</span>`;
const priceBadges = m => `<a class="access-links" href="/models/${escape(m.id)}/#pricing" aria-label="Pricing and limits for ${escape(m.title)}">${[...new Set(m.pricing.map(r=>r.type))].map(priceBadge).join(' ')}</a>`;
const priceBrowse = () => `<ul class="access-filters" aria-label="Browse by pricing">${Object.entries(accessCounts(models)).map(([key,count])=>`<li>${link('/models/pricing/'+key+'/',accessLabels[key]+' ('+count+')')}</li>`).join('')}</ul>`;
const pricingLegend = `<p class="meta">Cost labels apply to a specific documented access method. Free local weights still need compute. An open-source license on a released artifact is not a claim that all training code and data are public. A model can appear under more than one label.</p>`;
const modelTable = subset => table(['Model','Provider','Family','Status','Cost'],subset.map(model =>
  [modelLink(model),providerLink(model.provider.id),escape(model.family),escape(lifecycleLabels[model.lifecycle.status]),priceBadges(model)]),'Model catalog');
const browseModels = subset => {
  const byProvider = new Map();
  for (const model of subset) {
    const set = byProvider.get(model.provider) ?? [];
    set.push(model);
    byProvider.set(model.provider, set);
  }
  return [...byProvider.entries()].sort(([a],[b])=>sortTitle(a,b)).map(([provider,set]) =>
    `<details class="catalog-group"><summary>${escape(provider.title)} <span class="meta">(${set.length})</span></summary>
      ${modelTable([...set].sort(sortTitle))}</details>`).join('');
};
const statusCounts = subset => Object.fromEntries(Object.keys(lifecycleLabels).map(key =>
  [key, subset.filter(m=>m.lifecycle.status===key).length]));
const coverageRows = [...providers].sort(sortTitle).map(p=>{
  const subset = models.filter(m=>m.provider.id===p.id);
  const entry = audits[p.id];
  return {
    provider:p.id, title:p.title, entryCount:subset.length, kindCounts:countByKind(subset),
    listedAdditionalIdentifiers:subset.reduce((total,m)=>total+m.lifecycle.identifiers.length,0),
    statuses:statusCounts(subset), tutorialCoverage:gradeCounts(subset), auditedScope:entry?.scope, sourceUrls:entry?.urls,
    outstanding:entry?.gap ?? 'Provider lifecycle audit pending.',
  };
});
function countByKind(subset) {
  return Object.fromEntries([...new Set(subset.map(m=>m.kind))].sort().map(kind =>
    [kind,subset.filter(m=>m.kind===kind).length]));
}
const lifecycleLinks = () => comma(Object.entries(lifecycleLabels).map(([key,label]) =>
  link('/models/lifecycle/' + key + '/', label + ' (' + models.filter(m=>m.lifecycle.status===key).length + ')')));
const auditLinks = urls => '<ul>' + urls.map(url => '<li>' + link(url,new URL(url).hostname + new URL(url).pathname) + '</li>').join('') + '</ul>';
const providerRows = (subset, full = false) => [...subset].sort(sortTitle).map(p =>
  [providerLink(p.id), comma(p.categories.map(categoryLink)), ...(full ? [date(p.verified ?? verified)] : [])]);
const tutorialRows = subset => subset.map(t => ({
  path:'/tutorials/' + t.id + '/',title:t.title,description:t.description,kind:t.level,
}));
const newsDate = value => date(value + 'T00:00:00Z');
const newsChecked = value => new Intl.DateTimeFormat('en-NG', {
  day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',hour12:false,timeZone:'Africa/Lagos',
}).format(new Date(value)) + ' WAT';
const newsCategory = id => newsCategories.find(category => category.id === id);
const newsCategoryLinks = active => comma(newsCategories.map(category =>
  link('/news/category/' + category.id + '/', (category.id === active ? '● ' : '') + category.title)));
const newsRows = subset => `<ol class="news-list">${[...subset].sort((a,b) =>
  b.publishedDate.localeCompare(a.publishedDate) || b.id.localeCompare(a.id)).map(item => `<li>
    <p class="meta">${escape(newsCategory(item.category).title)} · Published ${newsDate(item.publishedDate)}${item.publishedTime ? ' · ' + escape(item.publishedTime) + ' ' + escape(item.timezone ?? '') : ' · source gives no time'} · Checked ${escape(newsChecked(item.checkedAt))}</p>
    <h2>${link('/news/' + item.id + '/',item.title)}</h2><p>${escape(item.summary[0][0])}</p>
    <p class="meta">${comma(item.related.map(([path,title]) => link(path,title)))}</p>
  </li>`).join('')}</ol>`;

await page('/',{
  title:site,rootPath:'/',description:'A cited encyclopedia of AI providers, models, and practical workflows.',
  sections:[['browse','Browse by category'],['providers','Provider articles'],['start','Practical tutorials'],['news','AI News']],
  side:`<h2>Current coverage</h2><p>${providers.length} provider articles<br>${models.length} model entries<br>${categories.length} categories<br>${tutorials.length} tutorials</p>`,
  body:`<p class="lead">An encyclopedia of artificial intelligence providers, models, and practical workflows. Articles document what each system does, where it can be used, and the sources behind each entry.</p>
  <p class="meta">Latest revision · ${date(revisions.at(-1).date)}</p>
  ${section('browse','Browse by category',categoryGrid)}
  ${section('providers','Provider articles',table(['Provider','Categories'],providerRows(providers),'Provider articles'))}
  ${section('start','Practical tutorials',list(tutorialRows(tutorials)))}
  ${section('news','AI News',`<p>${link('/news/','Open the dated news archive')}</p>${newsRows(newsItems)}`)}`,
});
await page('/categories/',{
  title:'Task categories',rootPath:'/categories/',description:'Browse AI systems by the task they perform.',
  body:`<p class="lead">Browse by task. A provider can appear in several categories, with one article that brings its work together.</p>${categoryGrid}`,
});
await page('/providers/',{
  title:'Provider directory',rootPath:'/providers/',description:'Cited profiles of AI model developers and providers.',
  body:`<p class="lead">Profiles cover each provider’s relevant model families, documented access, and ways to evaluate a practical workflow.</p>
  ${table(['Provider','Categories','Last verified'],providerRows(providers,true),'Provider directory')}`,
});
await page('/models/',{
  title:'Model catalog',rootPath:'/models/',description:'Browse selected AI model releases and checkpoints.',
  body:`<p class="lead">This catalog records selected releases, checkpoints and trainable estimators. The lifecycle status applies to the source surface noted on each record. For example, retirement from a hosted API does not imply removal of downloadable weights.</p>
  <p><strong>Benchmark-listed systems.</strong> ${link('/benchmarks/systems/','Browse names awaiting a confirmed catalog match')}. These separate records represent published tests, not necessarily individually released models.</p>
  <p><strong>Browse by pricing.</strong></p>${priceBrowse()}${pricingLegend}
  <p><strong>Browse by lifecycle.</strong> ${lifecycleLinks()}</p>
  <p>${link('/coverage/','See the provider coverage audit')} for checked sources and remaining gaps.</p>
  ${browseModels(models)}`,
});
for(const [key,label] of Object.entries(accessLabels)) {
  const subset = models.filter(m=>m.pricing.some(r=>r.type===key));
  await page('/models/pricing/' + key + '/',{
    title:label + ' models',rootPath:'/models/',description:'Catalog entries with the selected documented access cost.',
    crumb:link('/models/','Models') + '<span>/</span>' + escape(label),
    body:`<p class="lead">${subset.length} model entries with this access label. Open any model to see exact pricing, the source and usage limits.</p>${priceBrowse()}${pricingLegend}${browseModels(subset)}`,
  });
}
for(const [key,label] of Object.entries(lifecycleLabels)) {
  const subset = models.filter(m=>m.lifecycle.status===key).sort(sortTitle);
  await page('/models/lifecycle/' + key + '/',{
    title:label + ' models',rootPath:'/models/',description:'Browse catalog entries by documented lifecycle status.',
    crumb:link('/models/','Models') + '<span>/</span>' + escape(label),
    body:`<p class="lead">${subset.length} catalog entries. See each model for the surface to which its status applies.</p>
      <p> ${lifecycleLinks()}</p>${browseModels(subset)}`,
  },{kind:'Model index'});
}

await page('/coverage/',{
  title:'Coverage audit',rootPath:'/coverage/',description:'Provider source coverage and remaining model catalog gaps.',
  sections:providers.map(p=>[p.id,p.title]),
  body:`<p class="lead">The audit tracks public sources, published entries and open catalog gaps. Undisclosed models, private checkpoints and inaccessible records cannot be independently verified.</p>
    <p>Counts include named releases, checkpoint repositories and other labeled entry types. Alternate names and snapshots attached to an entry are searchable and counted separately from entries.</p>
    <p>${link('/coverage-data.json','Download the coverage audit as JSON')}</p><p><strong>Pricing and license coverage.</strong> ${models.length} model pages have access records. Counts overlap for multiple access methods.</p>${priceBrowse()}${pricingLegend}
    <p><strong>Benchmark coverage.</strong> ${benchmarkStats.matchedModels} model entries have matched source results. ${link('/benchmarks/','Browse benchmark comparisons and references')}.</p>
    ${[...providers].sort(sortTitle).map(p=>{
      const scope = audits[p.id];
      const subset = models.filter(m=>m.provider.id===p.id);
      const usageSummary = comma(Object.entries(gradeCounts(subset)).filter(([,count])=>count).map(([key,count])=>grades[key] + ' ' + count));
      const statuses = comma(Object.entries(lifecycleLabels).map(([key,label])=>label + ' ' + subset.filter(m=>m.lifecycle.status===key).length));
      return section(p.id,p.title,`<p>${providerLink(p.id)} · ${subset.length} entries · ${escape(statuses)}</p><p><strong>Usage coverage.</strong> ${escape(usageSummary)}</p>
        ${scope ? `<p><strong>Source scope.</strong> ${escape(scope.scope)}</p>${auditLinks(scope.urls)}
          <p><strong>Remaining audit.</strong> ${escape(scope.gap)}</p>` : '<p>Provider lifecycle audit pending.</p>'}`);
    }).join('')}`,
},{kind:'Reference'});
await page('/tutorials/',{
  title:'Tutorials',rootPath:'/tutorials/',description:'Practical AI workflows from first prompts to evaluation.',
  sections:[['beginner','Beginner'],['advanced','Advanced']],
  body:`<p class="lead">Each tutorial defines a task, provides a worked prompt or evaluation specification, and explains how to check the result.</p>
    ${section('beginner','Beginner',list(tutorialRows(tutorials.filter(t => t.level === 'Beginner'))))}
    ${section('advanced','Advanced',list(tutorialRows(tutorials.filter(t => t.level === 'Advanced'))))}`,
});
await page('/news/',{
  title:'AI News',rootPath:'/news/',description:'Source-linked news on model releases, AI research, and industry developments.',
  sections:[['archive','Chronological archive'],['method','Update method']],
  body:`<p class="lead">A dated record of selected developments in AI models, research, and the industry. Summaries link to their sources and related encyclopedia articles. The archive is selective, not exhaustive.</p>
    <p><strong>Filter by topic.</strong> ${newsCategoryLinks()}</p>
    ${section('archive','Chronological archive',newsRows(newsItems))}
    ${section('method','Update method',`<p>Scheduled checks run four times per day. For each candidate item, compare the source’s stated publication date with the event date, prefer a primary source or established reporting, and record a stable canonical ID, category, exact publication time only when the source supplies one, and an exact UTC check timestamp. Search existing IDs and source URLs before adding a record. Summarize only claims supported by the linked source, state uncertainty, and link to relevant encyclopedia pages. Add a revised source record and run the standard versioned build and link validation before publishing. News entries are independent of encyclopedia revision history.</p><p>Publication frequency depends on material, verifiable developments; a scheduled check with no qualifying item does not create filler.</p>`)}`,
});
for(const category of newsCategories) {
  const subset = newsItems.filter(item => item.category === category.id);
  await page('/news/category/' + category.id + '/',{
    title:category.title,rootPath:'/news/',description:'AI News archive filtered by ' + category.title.toLowerCase() + '.',
    crumb:link('/news/','AI News') + '<span>/</span>' + escape(category.title),
    body:`<p class="lead">${subset.length} archived ${subset.length === 1 ? 'item' : 'items'} in this category.</p><p><strong>Filter by topic.</strong> ${newsCategoryLinks(category.id)}</p>${newsRows(subset)}`,
  },{kind:'News category'});
}
for(const item of newsItems) {
  const f = citations(articleSources(item));
  await page('/news/' + item.id + '/',{
    title:item.title,rootPath:'/news/',description:item.summary[0][0],
    crumb:link('/news/','AI News') + '<span>/</span>' + escape(newsCategory(item.category).title),
    sections:[['report','Report'],['related','Related entries'],['references','References']],
    body:`<p class="lead">${escape(newsCategory(item.category).title)} · Published ${newsDate(item.publishedDate)}${item.publishedTime ? ' at ' + escape(item.publishedTime) + ' ' + escape(item.timezone ?? '') : ' · time not specified by source'}</p>
      <p class="meta">Checked ${escape(newsChecked(item.checkedAt))}</p>
      ${section('report','Report',item.summary.map(claim => f.claim(claim)).join(''))}
      ${section('related','Related encyclopedia entries',`<p>${comma(item.related.map(([path,title])=>link(path,title)))}</p><p>${link('/news/','Return to the chronological archive')}</p>`)}${f.references()}`,
  },{kind:'AI News',keywords:[item.category,...item.related.map(([,title])=>title)].join(' '),body:item.summary.map(([text])=>text).join(' ')});
}
await page('/benchmarks/',{
  title:'Benchmarks',rootPath:'/benchmarks/',description:'Public AI model benchmark results and evaluation references by category.',
  sections:categories.map(c=>[c.id,c.title]),
  body:`<p class="lead">Compare public evaluations by task and category. Each table retains its source, evaluation method and reported scale.</p>
    <p class="meta">${benchmarkStats.views} benchmark views · ${benchmarkStats.records.toLocaleString('en')} result records · ${benchmarkStats.matchedModels} catalog entries with linked results · Checked ${date(benchmarkStats.checked)}</p>
    <p class="guidance">Scores reflect particular tests, submissions, model configurations or human preferences. Do not compare scores from unrelated tests or treat missing results as zero. Reference-only entries link to public methods without claiming numerical coverage.</p>
    <p>${link('/benchmarks/systems/','Browse '+benchmarkStats.observedSystems+' benchmark-listed systems awaiting a catalog match')}. Some labels describe checkpoints, experimental systems or agent configurations; they are not counted as verified releases.</p>
    ${categories.map(c=>section(c.id,c.title, '<p>'+categoryLink(c.id)+'</p>'+benchDirectory(benchByCategory.get(c.id)))).join('')}`,
},{kind:'Benchmark directory'});
await page('/benchmarks/systems/',{
  title:'Benchmark-listed systems',rootPath:'/benchmarks/',description:'Source-reported tested systems without a confirmed match in the model catalog.',
  crumb:link('/benchmarks/','Benchmarks'),
  sections:categories.map(c=>[c.id,c.title]),
  body:`<p class="lead">These names appear in published benchmark results but have not been matched to a confirmed model catalog entry. A label can refer to a model, checkpoint, preview, agent, or test configuration. The original label and score are preserved; a listing is not proof of release or access.</p>
    <p class="meta">${observedList.length.toLocaleString('en')} distinct tested labels · ${benchmarkStats.unmatchedRows.toLocaleString('en')} result records</p>
    ${categories.map(c=>section(c.id,c.title,table(['Source-reported name','Results'],observedList.filter(x=>x.categoryIds.has(c.id)).map(x=>[link(x.path,x.title),escape(x.entries.filter(e=>e.b.categories.includes(c.id)).length)]),'Benchmark-listed systems in '+c.title))).join('')}`,
},{kind:'Benchmark directory'});
for(const system of observedList) {
  const evidenceSources=[...new Set(system.entries.map(({b,row})=>row[5] ?? b.source))];
  await page(system.path,{
    title:system.title,rootPath:'/benchmarks/',description:'Benchmark-listed name awaiting a confirmed model catalog match.',
    crumb:link('/benchmarks/','Benchmarks')+'<span>/</span>'+link('/benchmarks/systems/','Benchmark-listed systems'),
    sections:[['details','Evidence status'],['results','Published results'],['references','Sources']],
    body:`<p class="lead">This exact name appears in public evaluation records. A separate model release, official identifier or access surface has not been confirmed.</p>
      ${section('details','Evidence status',`<div class="factbox"><dl><dt>Source label</dt><dd>${escape(system.title)}</dd><dt>Catalog status</dt><dd>Benchmark-listed; model identity or release unverified</dd><dt>Test categories</dt><dd>${comma([...system.categoryIds].map(categoryLink))}</dd><dt>Pricing / access</dt><dd>Not verified</dd></dl></div><p>Matching labels across results do not prove identical weights, versions, providers or agent harnesses. Read each source and tested configuration separately.</p>`)}
      ${section('results','Published results',table(['Benchmark','Score','Tested configuration','Evidence'],system.entries.map(({b,row})=>[benchmarkLink(b),formatScore(b,row),benchConfig(row),benchEvidence(b,row)]),'Published results for '+system.title))}
      ${section('references','Sources','<ol class="refs">'+evidenceSources.map(url=>'<li>'+link(url,url)+'</li>').join('')+'</ol>')}`,
  },{kind:'Benchmark-listed system',keywords:[...system.categoryIds].map(id=>groups[id].title).join(' ')});
}
for(const b of benchmarks) {
  await page('/benchmarks/'+b.id+'/',{
    title:b.title,rootPath:'/benchmarks/',description:b.scope,
    crumb:link('/benchmarks/','Benchmarks')+'<span>/</span>'+escape(b.title),
    sections:[['method','Evaluation method'],['results','Results'],['references','Sources']],
    body:`<p class="lead">${escape(b.scope)}</p>
      <p class="meta">${escape(b.kind)} · Checked ${date(b.checked)}${b.snapshot?' · Source snapshot '+escape(b.snapshot):''}</p>
      ${section('method','Evaluation method',`<div class="factbox"><dl><dt>Categories</dt><dd>${comma(b.categories.map(categoryLink))}</dd><dt>Metric</dt><dd>${escape(b.metric)}</dd><dt>Direction</dt><dd>${metricDirection(b)}</dd><dt>Primary source</dt><dd>${link(b.source,'Open benchmark source')}</dd><dt>Imported results</dt><dd>${b.rows.length}</dd></dl></div>`)}
      ${section('results','Published results','<p class="meta">Names and configurations are retained from the source. Links open either an identifiable catalog release or a separate benchmark-evidence record for names awaiting a catalog match. No ranking is added when the source does not publish one.</p>'+benchmarkRows(b))}
      ${section('references','Sources','<ol class="refs">'+[...new Set([b.source,...b.sources])].map(url=>'<li>'+link(url,url)+'</li>').join('')+'</ol>')}`,
  },{kind:'Benchmark',keywords:[b.metric,...b.categories.map(id=>groups[id].title)].join(' ')});
}

for(const c of categories) {
  const ps = providers.filter(p => p.categories.includes(c.id));
  const ms = models.filter(m => m.categoryIds.includes(c.id));
  const ts = tutorials.filter(t => t.categories.includes(c.id));
  await page('/categories/' + c.id + '/',{
    title:c.title,rootPath:'/categories/',description:c.description,
    crumb:link('/categories/','Categories') + '<span>/</span>' + escape(c.title),
    sections:[['providers','Providers'],['models','Catalog entries'],['benchmarks','Benchmarks'],...(ts.length ? [['tutorials','Tutorials']] : [])],

    body:`<p class="lead">${escape(c.description)}</p>
      <p><strong>How to start.</strong> ${escape(evaluation[c.id][0])}</p>
      <p>Choose a catalog entry for the documented interface, example and source links. Each entry distinguishes a detailed, historical or partial workflow.</p>
      <p class="guidance"><strong>Evaluation guidance.</strong> ${escape(c.guidance)}</p>
      ${section('providers','Providers',table(['Provider','Categories'],providerRows(ps),'Category providers'))}
      ${section('models','Catalog entries',ms.length ? modelTable(ms) : para('See the linked provider articles for documented products and access.'))}
       ${section('benchmarks','Benchmarks',benchDirectory(benchByCategory.get(c.id)))}
      ${ts.length ? section('tutorials','Tutorials',list(tutorialRows(ts))) : ''}`,
  },{kind:'Category', keywords:ps.map(p => p.title).join(' ') + ' ' + ms.map(m => m.title).join(' ')});
}
for(const p of providers) {
  const ps = models.filter(m => m.provider === p);
  const f = citations(articleSources(p));
  const lead = `<p class="lead">${escape(p.lead[0])}${f.cite(p.lead[1])}</p>`;
  const background = f.claim(p.background);
  const technology = f.claim(p.technology);
  const access = f.claim(p.access);
  const modelRows = ps.map(m => [modelLink(m),escape(m.family),escape(lifecycleLabels[m.lifecycle.status]) + f.cite(m.refs),
    priceBadges(m),link('/models/' + m.id + '/#how-to-use',grades[m.usage.grade])]);
  const guides = ps.filter(m=>m.usage.grade==='detailed').slice(0,6).map(m=>link('/models/' + m.id + '/#how-to-use',m.title));
  const attachedTutorials = tutorials.filter(t => t.related.includes(p.id));
  await page('/providers/' + p.id + '/',{
    title:p.title,rootPath:'/providers/',description:p.lead[0],
    crumb:link('/providers/','Providers') + '<span>/</span>' + escape(p.title),
    sections:[['background','Background'],['technology','Technology and families'],['access','Access and tradeoffs'],
      ['models','Model catalog'],['workflow','Practical workflow'],['related','See also'],['references','References']],
    body:`${lead}${timeNote(p.verified)}${guides.length ? `<p><strong>Model walkthroughs.</strong> ${comma(guides)}</p>` : ''}
      <div class="factbox" aria-label="Provider facts"><dl><dt>Organization</dt><dd>${escape(p.organization)}${f.cite([1])}</dd>
      <dt>Categories</dt><dd>${comma(p.categories.map(categoryLink))}</dd><dt>Model entries</dt><dd>${comma(ps.map(modelLink))}</dd></dl></div>
      ${section('background','Background',background)}
      ${section('technology','Technology and families',technology)}
      ${section('access','Access and tradeoffs',access)}
      ${section('models','Model catalog',`<p>${link('/coverage/#' + p.id,'Coverage and source gaps')}</p>` + table(['Model','Family','Status','Cost','Usage'],modelRows,'Models from ' + p.title))}
      ${section('workflow','Practical workflow',`<div class="guidance"><p><strong>Practical guidance.</strong> ${escape(p.workflow.join(' '))}</p>
        <h3>Example task</h3><blockquote>${escape(p.prompt)}</blockquote><p><strong>Check the result.</strong> ${escape(p.check)}</p></div>`)}
      ${section('related','See also',`<p>${comma(p.related.map(providerLink))}</p>${attachedTutorials.length ? list(tutorialRows(attachedTutorials)) : ''}`)}
      ${f.references()}`,
  },{kind:'Provider',keywords:[p.organization,...p.categories.map(id => groups[id].title),...ps.map(m=>m.title)].join(' '),
    body:[p.background[0],p.technology[0],p.access[0],p.prompt].join(' ')});
}
for(const m of models) {
  const modelSources = m.refs.map(id => articleSources(m.provider)[id-1]);
  const sources = [...modelSources];
  const usageRefs = m.usage.sources.map(source=>{
    const index = sources.findIndex(item=>item[2]===source[2]);
    return index >= 0 ? index + 1 : sources.push(source);
  });
  const pricingRefs = m.pricing.map(r=>r.sources.map(source=>{
    const index=sources.findIndex(item=>item[2]===source[2]);
    return index>=0?index+1:sources.push(source);
  }));
  const f = citations(sources);
  const siblings = models.filter(item=>item.provider === m.provider && item !== m && item.family === m.family).slice(0,8);
  const {status,surface,retired,identifiers,recordUrl,registryDate,publisherTask,publisherLibrary} = m.lifecycle;
  const code = value => `<code>${escape(value)}</code>`;
  await page('/models/' + m.id + '/',{
    title:m.title,rootPath:'/models/',description:m.description,
    crumb:link('/models/','Models') + '<span>/</span>' + escape(m.title),
    sections:[['details','Model details'],['pricing','Pricing and limits'],['how-to-use','How to use'],['benchmarks','Benchmarks'],['related','See also'],['references','References']],
    body:`<p class="lead">${escape(m.description)}${f.cite(modelSources.map((_,i)=>i+1))}</p>${timeNote(m.provider.verified)}
      ${section('details','Model details',`<div class="factbox"><dl><dt>Provider</dt><dd>${providerLink(m.provider.id)}</dd>
        <dt>Entry type</dt><dd>${escape(m.kind)}</dd><dt>Model family</dt><dd>${escape(m.family)}</dd><dt>Identifier</dt><dd><code>${escape(m.identifier)}</code></dd>
        <dt>Cost</dt><dd>${priceBadges(m)}</dd><dt>Access</dt><dd>${escape(m.access)}</dd><dt>Status applies to</dt><dd>${escape(surface ?? m.access)}</dd>
        <dt>Lifecycle</dt><dd>${escape(lifecycleLabels[status])}</dd>
        ${retired ? `<dt>Shutdown date</dt><dd>${date(retired)}</dd>` : ''}
        ${identifiers.length ? `<dt>Other identifiers</dt><dd>${comma(identifiers.map(code))}</dd>` : ''}${recordUrl ? `<dt>Repository</dt><dd>${link(recordUrl,'Publisher model card')}</dd>` : ''}
        ${registryDate ? `<dt>Repository created</dt><dd>${date(registryDate)}</dd>` : ''}
        ${publisherTask ? `<dt>Publisher task label</dt><dd>${code(publisherTask)}</dd>` : ''}
        ${publisherLibrary ? `<dt>Publisher library label</dt><dd>${code(publisherLibrary)}</dd>` : ''}
        <dt>Categories</dt><dd>${comma(m.categoryIds.map(categoryLink))}</dd></dl></div>`)}
      ${section('pricing','Pricing and limits',`<p class="meta">Last checked ${date(pricingChecked)}. Each row refers to its named access method, not other providers or deployments.</p>
        ${m.pricing.map((r,i)=>`<div class="pricing-record" data-access="${escape(r.type)}"><h3>${escape(r.surface)} ${priceBadge(r.type)}</h3><dl><dt>Cost</dt><dd>${escape(r.price)}${f.cite(pricingRefs[i])}</dd><dt>Limits</dt><dd>${escape(r.limits)}</dd><dt>License / terms</dt><dd>${escape(r.license)}</dd></dl></div>`).join('')}`)}
      ${section('how-to-use','How to use',renderUsage(m,f.cite(usageRefs)))}
      ${section('benchmarks','Benchmarks',modelBenchmarks(m))}
      ${section('related','See also',`<p>${link('/providers/' + m.provider.id + '/#workflow','Provider workflow and example')}${siblings.length ? ' · ' + comma(siblings.map(modelLink)) : ''}</p>`)}
      ${f.references()}`,
  },{kind:m.kind, identifiers:[m.identifier,...identifiers], keywords:[m.family,m.identifier,...identifiers,lifecycleLabels[status],grades[m.usage.grade],...m.pricing.map(r=>accessLabels[r.type]),m.provider.title,...m.categoryIds.map(id=>groups[id].title)].join(' ')});
}
for(const t of tutorials) {
  const f = citations(articleSources(t));
  const guides = models.filter(m=>m.usage.grade==='detailed' && t.related.includes(m.provider.id) &&
    m.categoryIds.some(id=>t.categories.includes(id))).slice(0,6);
  await page('/tutorials/' + t.id + '/', {
    title:t.title,rootPath:'/tutorials/',description:t.description,
    crumb:link('/tutorials/','Tutorials') + '<span>/</span>' + escape(t.level),
    sections:[['steps','Steps'],['example','Worked example'],['related','See also'],['references','References']],
    body:`<p class="lead">${escape(t.description)}</p>${timeNote(t.verified)}${f.claim(t.lead)}
      ${section('steps','Steps',`<ol class="steps">${t.steps.map(([title,detail])=>`<li><strong>${escape(title)}</strong>${para(detail)}</li>`).join('')}</ol>`)}
      ${section('example','Worked example',`<div class="guidance"><p><strong>Practical guidance.</strong></p>
        <blockquote>${escape(t.prompt)}</blockquote><p><strong>Check the result.</strong> ${escape(t.check)}</p></div>`)}
      ${section('related','See also',`<p>${comma([...t.related.map(providerLink),...t.categories.map(categoryLink)])}</p>
        ${guides.length ? `<p><strong>Model walkthroughs.</strong> ${comma(guides.map(m=>link('/models/' + m.id + '/#how-to-use',m.title)))}</p>` : ''}`)}
      ${f.references()}`,
  },{kind:'Tutorial',keywords:[t.level,...t.categories.map(id=>groups[id].title)].join(' '),body:t.steps.flat().join(' ')});
}
const glossary = citations(glossarySources);
const glossaryRefs = [[],[2],[],[5],[4],[],[1],[],[2],[2],[2],[],[5],[4],[4],[3],[1]];
await page('/glossary/',{
  title:'Glossary',rootPath:'/glossary/',description:'Common terms in AI model documentation and evaluation.',
  body:`<p class="lead">Definitions used across the encyclopedia.</p><dl class="glossary">${terms.map(([term,def],i)=>
    `<dt id="${slug(term)}">${escape(term)}</dt><dd>${escape(def)}${glossary.cite(glossaryRefs[i] ?? [])}</dd>`).join('')}</dl>${glossary.references()}`,
});
for(const [title,description] of terms) searchIndex.push({title,description,path:'/glossary/#' + slug(title),kind:'Glossary',keywords:'',body:''});
await page('/changes/',{
  title:'Revision history',rootPath:'/changes/',description:'Dated changes to the AI Index encyclopedia.',
  body:`<p class="lead">Material changes to the encyclopedia are recorded here.</p>${[...revisions].reverse().map(r =>
    `<section><h2>${escape(r.title)}</h2><p class="meta">${date(r.date)}</p>${para(r.detail)}${r.links?.length ? `<p>${comma(r.links.map(([path,title])=>link(path,title)))}</p>` : ''}</section>`).join('')}`,
},{kind:'Reference'});
await page('/contact/',{
  title:'Contact',rootPath:'/contact/',description:'Suggest a missing AI model, report incorrect information, or request a change by email.',
  sections:[['models','Suggest a model'],['corrections','Report a correction']],
  body:`<p class="lead">AI Index is read-only for visitors. To suggest an addition or change, email ${link('mailto:' + contactEmail,contactEmail)}. Suggestions are reviewed before publication.</p>
    ${section('models','Suggest a model',`<p>Include the model name, provider, official model card or release announcement, and any relevant information about availability or pricing.</p><p>${emailLink('AI Index: Model suggestion','Email a model suggestion')}</p>`)}
    ${section('corrections','Report a correction',`<p>Include a link to the AI Index page, the information that should change, and a reliable source supporting the correction.</p><p>${emailLink('AI Index: Correction','Email a correction')}</p>`)}`,
},{kind:'Reference'});
await page('/search/',{
  title:'Search',description:'Search AI Index by provider, model, capability, or term.',
  body:'<p id="search-status" role="status">Enter a provider, model, capability, or term in the search box.</p><ul id="search-results" class="entry-list"></ul><noscript><p>Search requires JavaScript. The navigation above opens the full directories.</p></noscript>',
});
await writeFile(join(dist,'404.html'),layout({
  title:'Page not found',description:'The requested page could not be found.',path:'/404.html',
  body:`<p>Browse the ${link('/categories/','categories')} or return to the ${link('/','overview')}.</p>`,
}));
await writeFile(join(dist,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
await writeFile(join(dist,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...sitemapPaths].sort().map(path => '  <url><loc>' + escape(siteOrigin + path) + '</loc></url>').join('\n')}\n</urlset>\n`);
await writeFile(join(dist,'search-index.json'),JSON.stringify(searchIndex));
await writeFile(join(dist,'coverage-data.json'),JSON.stringify({
  checked:verified, providers:providers.length, entries:models.length, categories:categories.length,
  statuses:statusCounts(models), kindCounts:countByKind(models), audits:coverageRows,
  tutorialCoverage:gradeCounts(models),
  benchmarkCoverage:benchmarkStats,
  accessCoverage:{checked:pricingChecked,models:models.length,labels:accessCounts(models),unverified:models.filter(m=>m.pricing.some(r=>r.type==='unknown')).map(m=>m.id)},
  articleAudit:{
    providers:providers.map(p=>({id:p.id, scope:'Cited profile and worked practical example',
      workflowCoverage:gradeCounts(models.filter(model=>model.provider===p))})),
    categories:categories.map(c=>({id:c.id,scope:'Task definition and evaluation method',
      tutorials:tutorials.filter(t=>t.categories.includes(c.id)).map(t=>t.id)})),
    tutorials:tutorials.map(t=>({id:t.id,sources:t.sources.map(r=>r[2]),steps:t.steps.length})),
  },
  nextTutorialBatches:coverageRows.map(row=>({
    provider:row.provider, outstanding:row.tutorialCoverage.partial+row.tutorialCoverage.incomplete,
  })).filter(row=>row.outstanding).sort((a,b)=>b.outstanding-a.outstanding),
  tutorialGaps:models.filter(model=>['partial','incomplete'].includes(model.usage.grade)).map(model=>({
    provider:model.provider.id, model:model.id, grade:model.usage.grade, reason:model.usage.reason,
  })),
},null,2));

console.log(`Built ${providers.length} providers, ${models.length} models, ${categories.length} categories, ${tutorials.length} tutorials, ${newsItems.length} news items, and ${searchIndex.length} searchable entries.`);
