const results = document.querySelector('#search-results');
const status = document.querySelector('#search-status');
const input = document.querySelector('#search-input');
const query = new URLSearchParams(location.search).get('q')?.trim() ?? '';
input.value = query;
const normalized = value => value.normalize('NFKC').toLocaleLowerCase().replace(/[‐‑–—]/g, '-');

function show(entries) {
  results.replaceChildren();
  const phrase = normalized(query);
  const words = phrase.split(/\s+/u);
  const matches = entries.map(entry => {
    const title = normalized(entry.title);
    const alias = normalized(entry.keywords);
    const body = normalized(entry.description);
    const text = title + ' ' + alias + ' ' + body + ' ' + normalized(entry.body);
    const exactIdentifier = (entry.identifiers ?? []).some(id => normalized(id) === phrase);
    const score = words.every(word => text.includes(word))
      ? 1 + 35 * Number(exactIdentifier) + 20 * Number(title === phrase) + 8 * Number(title.includes(phrase))
          + 4 * Number(alias.includes(phrase)) + 2 * Number(body.includes(phrase))
      : 0;
    return {entry, score};
  }).filter(match => match.score > 0).sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title));

  status.textContent = matches.length
    ? `${matches.length} ${matches.length === 1 ? 'result' : 'results'} for “${query}”`
    : `No entries match “${query}”. Try a provider, task, model identifier, or glossary term.`;
  for (const {entry} of matches) {
    const li = document.createElement('li');
    const link = document.createElement('a');
    link.href = entry.path;
    link.textContent = entry.title;
    const kind = document.createElement('small');
    kind.textContent = entry.kind;
    const description = document.createElement('p');
    description.textContent = entry.description;
    li.append(link, kind, description);
    results.append(li);
  }
}

if (query) {
  status.textContent = 'Searching the encyclopedia…';
  fetch('/search-index.json').then(response => {
    if (!response.ok) throw new Error('Search index unavailable');
    return response.json();
  }).then(show).catch(() => {
    status.textContent = 'Search is temporarily unavailable. Browse the Categories or Providers directory.';
  });
}
