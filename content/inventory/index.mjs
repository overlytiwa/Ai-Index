import { foundation } from './foundation.mjs';
import { additional } from './additional.mjs';

import { checkpoints } from './checkpoints.mjs';

export function addInventory(provider) {
  const groups = [foundation, additional, checkpoints].flatMap(inventory => inventory[provider.id] ?? []);
  const sources = [...provider.sources];
  const models = provider.models.map(model => [...model]);
  for (const [source, categoryIds, access, surface, rows] of groups) {
    let index = sources.findIndex(item => item[2] === source[2]);
    if (index === -1) {
      index = sources.push(source) - 1;
    }
    for (const [identifier, title, family, status, retired, identifiers = [], detail, dates = {}] of rows) {
      const existing = models.find(model =>
        [identifier,...identifiers].some(value => model[3].toLowerCase() === value.toLowerCase()));
      const lifecycle = {
        status, surface, retired, identifiers: [...new Set(identifiers)], ...dates,
      };
      if (existing) {
        existing[7] = [...new Set([...existing[7],index + 1])];
        const previous = existing[9];
        existing[9] = {
          ...lifecycle,
          ...(previous?.status && previous.status !== 'unknown' ? previous : {}),
          identifiers: [...new Set([...(previous?.identifiers ?? []),...identifiers,identifier])].filter(value=>value!==existing[3]),
        };
        existing[4] = [...new Set([...existing[4],...categoryIds])];
        continue;
      }
      const routeIdentifier = /^v[0-9]/i.test(identifier) && /^[a-z0-9.]+$/i.test(identifier) ? provider.id + '-' + identifier : identifier;
      const id = routeIdentifier.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      const kind = dates.kind ?? 'Model release';
      models.push([id,title,family,identifier,categoryIds,access,
        detail ?? `${title} is listed in ${source[0]}’s ${source[1].toLowerCase()}.`,
        [index + 1], kind, lifecycle]);
    }
  }
  // A separately documented checkpoint is an entry, not an alternate identifier.
  if (provider.id === 'tencent') {
    const flash = models.find(model=>model[3]==='tencent/Hy4.1-flash');
    if (flash?.[9]?.identifiers && models.some(model=>model[3]==='tencent/Hy4.1-flash-INT4')) {
      flash[9] = {...flash[9], identifiers:flash[9].identifiers.filter(id=>id!=='tencent/Hy4.1-flash-INT4')};
    }
  }
  return {...provider, sources, models, categories: [...new Set([...provider.categories,...models.flatMap(m=>m[4])])]};
}
