import {addDec29,sandProvider} from './inventory/dec29.mjs';
import { openMossProvider } from './inventory/openmoss.mjs';
import { addBenchmarkGap, benchmarkProviders } from './inventory/benchmark-gap.mjs';
import { newProviders } from './inventory/new-providers.mjs';
import { addInventory } from './inventory/index.mjs';
import { core } from './core.mjs';
import { media } from './media.mjs';
import { specialists } from './specialists.mjs';
import { expandedModels } from './expanded-models.mjs';
import { expandedMedia } from './expanded-media.mjs';

import { expandedSpecialists } from './expanded-specialists.mjs';

export const providers = [...core, ...media, ...specialists, ...expandedModels, ...expandedMedia, ...expandedSpecialists, ...newProviders, openMossProvider,sandProvider].map(addInventory).map(addDec29).map(addBenchmarkGap).concat(benchmarkProviders);
