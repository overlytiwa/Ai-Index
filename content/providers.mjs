import {addJan2,jan2Providers} from './inventory/jan2.mjs';
import {addJan1,jan1Providers} from './inventory/jan1.mjs';
import {addDec31, dec31Providers} from './inventory/dec31.mjs';
import {addDec29,sandProvider} from './inventory/dec29.mjs';
import {addDec30} from './inventory/dec30.mjs';
import {dec30Providers} from './inventory/dec30-providers.mjs';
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

export const providers = [...core, ...media, ...specialists, ...expandedModels, ...expandedMedia, ...expandedSpecialists, ...newProviders, ...dec30Providers, ...dec31Providers, openMossProvider,sandProvider].map(addInventory).map(addDec29).map(addDec30).map(addBenchmarkGap).concat(benchmarkProviders).map(addDec31).concat(jan1Providers).map(addJan1).concat(jan2Providers).map(addJan2);
