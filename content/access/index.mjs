import {jan2Prices} from './jan2.mjs';
import {jan1Prices} from './jan1.mjs';
import {december31Prices} from './dec31.mjs';
import { repositoryAccess, registryChecked, recentRegistry, december31Registry, january1Registry, january2Registry } from './registry.mjs';
import { customTerms } from './custom-terms.mjs';

// Access describes the specific surface, not a blanket claim about a provider.
// License identifiers are publisher-declared metadata, not a full-source audit.
export const accessLabels = {
  free: 'Free',
  open: 'Free · Open-source license',
  limited: 'Free with limits',
  paid: 'Paid',
  unknown: 'Not verified',
  retired: 'Retired / unavailable',
};
export const pricingChecked = '2026-12-27';
const source = (publisher,title,url,checked=pricingChecked) => [publisher,title,url,null,checked];
const row = (type,surface,price,limits,license,sources) => ({type,surface,price,limits,license,sources});
const src = {
  openai: source('OpenAI','API pricing','https://developers.openai.com/api/docs/pricing'),
  openaiLimits: source('OpenAI','API rate limits','https://developers.openai.com/api/docs/guides/rate-limits'),
  moderation: source('OpenAI','Moderation guide','https://developers.openai.com/api/docs/guides/moderation'),
  oss: source('OpenAI','Open-weight models','https://help.openai.com/en/articles/11870455-openai-open-weight-models-gpt-oss'),
  whisper: source('OpenAI','Whisper code and weight license','https://github.com/openai/whisper'),
  claude: source('Anthropic','API pricing','https://platform.claude.com/docs/en/about-claude/pricing'),
  claudeLimits: source('Anthropic','API rate limits','https://platform.claude.com/docs/en/api/rate-limits'),
  gemini: source('Google','Gemini Developer API pricing','https://aistudio.google.com/docs/pricing'),
  geminiLimits: source('Google','Gemini API rate limits','https://aistudio.google.com/docs/rate-limits'),
  gemma: source('Google','Gemma terms of use','https://ai.google.dev/gemma/terms'),
  deepseek: source('DeepSeek','Models and pricing','https://api-docs.deepseek.com/quick_start/pricing/'),
  mistral: source('Mistral AI','Usage and rate limits','https://docs.mistral.ai/admin/billing-usage/usage-limits/'),
  mistralBilling: source('Mistral AI','Billing and usage','https://docs.mistral.ai/admin/billing-usage'),
  deepgram: source('Deepgram','API pricing, credits and concurrency','https://deepgram.com/pricing'),
  eleven: source('ElevenLabs','Plans and credits','https://elevenlabs.io/pricing'),
  elevenApi: source('ElevenLabs','API per-use pricing','https://elevenlabs.io/pricing/api'),
  cohere: source('Cohere','Trial, production and evaluation API limits','https://docs.cohere.com/v2/docs/rate-limits'),
  voyage: source('Voyage AI','API pricing and free allocations','https://docs.voyageai.com/docs/pricing'),
  runway: source('Runway','Developer API credit pricing','https://docs.dev.runwayml.com/guides/pricing/'),
  runwaySetup: source('Runway','API setup and funding','https://docs.dev.runwayml.com/guides/setup/'),
  bfl: source('Black Forest Labs','FLUX.2 family API and local licenses','https://docs.bfl.ai/flux_2/flux2_overview'),
  bflSetup: source('Black Forest Labs','API and self-hosting surfaces','https://docs.bfl.ai/quick_start/introduction'),
  midjourney: source('Midjourney','Subscription plans','https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans'),
  midjourneyTrial: source('Midjourney','Free trials','https://docs.midjourney.com/hc/en-us/articles/27870399340173-Free-Trials'),
  suno: source('Suno','Current music model access by plan','https://help.suno.com/en/articles/13924737-current-models-v6'),
  sunoFree: source('Suno','Free plan credits and rights','https://help.suno.com/en/articles/9601601'),
  sunoV6: source('Suno','v6 FAQ and generation costs','https://help.suno.com/en/articles/13924481'),
  udio: source('Udio','Credits and credit limits','https://help.udio.com/en/articles/10739134-credits-and-credit-limits'),
  meshy: source('Meshy','API pricing','https://docs.meshy.ai/en/api/pricing'),
  meshyWeb: source('Meshy','Web app prices and credits','https://docs.meshy.ai/en/webapp/pricing'),
  meshyCli: source('Meshy','CLI free-plan limits','https://docs.meshy.ai/en/api/cli'),
  tripo: source('Tripo','Developer API pricing','https://developers.tripo3d.ai/en/pricing'),
  tripoBilling: source('Tripo','Separate product and API billing','https://www.tripo3d.ai/help/api-plugins/tripo-studiotripo-api'),
  ideo: source('Ideogram','API billing setup','https://developer.ideogram.ai/v2/ideogram-api/api-setup'),
  ideoModels: source('Ideogram','API models and pricing','https://developer.ideogram.ai/ideogram-api/models'),
  luma: source('Luma AI','Luma Agents pricing','https://docs.agents.lumalabs.ai/guides/pricing/','2027-01-02'),
  lumaMigration: source('Luma AI','Legacy Ray migration','https://docs.agents.lumalabs.ai/guides/videos/migration/','2027-01-02'),
  lumaUni: source('Luma AI','Uni training disclosure','https://lumalabs.ai/legal/training-content-summary-uni','2027-01-02'),
  lumaModels: source('Luma AI','Luma Agents model catalog','https://docs.agents.lumalabs.ai/guides/model/','2027-01-02'),
  minimax: source('MiniMax','Paid API service terms','https://platform.minimax.io/protocol/paid-agreement'),
  aws: source('AWS','Bedrock pricing','https://aws.amazon.com/bedrock/pricing/'),
  nova: source('AWS','Nova usage pricing','https://aws.amazon.com/nova/pricing/'),
  grok: source('SpaceXSI','Grok model catalog and pricing','https://docs.grok.com/developers/models'),
  grokLocal: source('xAI','Grok-1 code and weights','https://github.com/xai-org/grok-1'),
  happyshrimp: source('Alibaba Cloud','HappyShrimp 2.0 model pricing','https://help.aliyun.com/zh/model-studio/happyshrimp-2-0'),
  h2o: source('H2O.ai','H2O-3 OSS repository and Apache license','https://github.com/h2oai/h2o-3'),
  stability: source('Stability AI','Community license conditions','https://stability.ai/license'),
  nvidia: source('NVIDIA','Open Model License','https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/'),
};
const permissive = {
  'apache-2.0':'Apache 2.0','mit':'MIT','bsd-3-clause':'BSD 3-Clause','bsd-2-clause':'BSD 2-Clause',
};
const common = 'Local use requires your own computing resources. Hosted service costs and limits are separate.';
const noHosted = 'Hosted access and pricing are separate.';
function checkpoint(m) {
  const url=m.lifecycle.recordUrl;
  if(!url?.startsWith('https://huggingface.co/')) return null;
  const key = new URL(url).pathname.slice(1);
  const data=repositoryAccess[key];
  const recordChecked=january2Registry[key]?'2027-01-02':january1Registry[key]?'2027-01-01':december31Registry[key]?'2026-12-31':recentRegistry[key]?'2026-12-29':m.provider.id==='openmoss'?'2026-12-28':registryChecked;
  const card=source(m.provider.title,'Publisher model card and access terms',url,recordChecked);
  if(!data) return row('unknown','Checkpoint repository','Price and download access not confirmed.','Download requirements and license terms are not confirmed. '+noHosted,'Not verified',[card]);
  let [license,name,gate]=data;
  if(typeof license !== 'string') license=null;
  const actual = name && name!=='other' ? name : license;
  const readable = permissive[license] || (license==='other' ? name || 'Custom / other' : license) || 'Not declared';
  const sources=[card,source('Hugging Face','Exact model registry metadata','https://huggingface.co/api/models/'+key,recordChecked)];
  const gateNote = gate==='manual' ? 'Manual approval is required before download. ' : gate==='auto' ? 'Sign in and accept the repository access conditions. ' : gate===false ? 'The model card lists no download approval requirement. ' : 'Download approval requirements not confirmed. ';
  const local='Publisher checkpoint (local / self-hosted)';
  if(permissive[license] && (!name || name===license)) return row(gate ? 'limited' : 'open',local,'No license fee for use under the declared '+readable+' terms.',gateNote+'The license covers the published model files. '+common,readable,sources);
  if(license==='cc-by-4.0' || license==='cc-by-sa-4.0' || license==='cdla-permissive-2.0') return row(gate?'limited':'free',local,'Royalty-free use under the declared license.',gateNote+'Attribution and any share-alike conditions apply. '+common,readable,sources);
  if(/^cc-by-nc(?:-sa)?-4\.0$/.test(actual||'')) return row('limited',local,'No-charge non-commercial use under the declared license.',gateNote+'Commercial use requires separate permission; attribution and applicable share-alike conditions apply. '+common,readable,sources);
  if(license==='gemma') return row('limited',local,'No license fee for permitted uses under Gemma terms.',gateNote+'Gemma use restrictions and redistribution conditions apply. '+common,'Gemma terms of use',[...sources,src.gemma]);
  if(/^llama(?:2|3(?:\.1|\.2|\.3)?|4)$/.test(actual||'')) return row('limited',local,'No-charge access for eligible licensees under the named Llama community terms.',gateNote+'Commercial eligibility, acceptable-use and redistribution rules depend on this exact version; review its license. '+common,readable,sources);
  if(['stabilityai-ai-community','stability-ai-community'].includes(actual)) return row('limited',local,'Community license: no charge for eligible research and commercial use.',gateNote+'Covered commercial use requires annual revenue under US$1 million; registration or enterprise licensing may be required. '+common,readable,[...sources,src.stability]);
  if(actual==='nvidia-open-model-license'||actual==='nvidia-open-model-agreement') return row(gate?'limited':'free',local,'No-charge, royalty-free model license.',gateNote+'Use is subject to the named license. '+common,readable,[...sources,src.nvidia]);
  if(['flux-1-dev-non-commercial-license','flux-non-commercial-license'].includes(actual)) return row('limited',local,'No-charge local non-commercial use under FLUX license.',gateNote+'Commercial model use needs appropriate separate permission. '+common,readable,[...sources,src.bflSetup]);
  if(customTerms[actual]) {
    const [type,detail,url]=customTerms[actual];
    return row(gate && type==='free'?'limited':type,local,'No-fee access within the documented license terms.',gateNote+detail+' Check the exact model card for version-specific conditions. '+common,readable,[...sources,source(m.provider.title,'Named license reference',url)]);
  }
  return row('unknown',local,actual ? 'Publisher lists '+readable+'; exact fee terms not verified.' : 'No license declared in the checked registry metadata.',gateNote+'Commercial use and redistribution terms are not confirmed. '+noHosted,readable,sources);
}
const paid = (surface,price,limits,sources) => row('paid',surface,price,limits,'Hosted service terms',sources);
const limited = (surface,price,limits,sources) => row('limited',surface,price,limits,'Hosted service terms',sources);
const geminiFree = new Set(['gemini-3-8-flash','gemini-3-6-flash','gemini-3-5-flash-lite','gemini-3-1-flash-lite','gemini-3-8-live','gemini-3-8-live-extended-thinking','gemini-3-1-flash-live-preview','gemini-3-8-flash-tts','gemini-3-8-flash-lite-tts','gemini-3-5-transcribe','gemini-3-5-transcribe-live','gemini-3-5-live-translate-preview','gemini-3-1-flash-tts-preview','gemini-2-5-flash-lite']);
const geminiPaid = new Set(['gemini-4-carbon','gemini-3-1-pro','gemini-nano-banana-3','gemini-nano-banana-2-1','gemini-3-1-flash-image','gemini-3-1-flash-lite-image','gemini-3-pro-image','gemini-2-5-flash-image','gemini-omni-1-2-flash']);
const voyagePrices = {'voyage-4-large':['200 million','$0.12'],'voyage-4':['200 million','$0.06'],'voyage-4-lite':['200 million','$0.02'],'voyage-code-4':['200 million','$0.12'],'voyage-finance-2':['50 million','$0.12'],'voyage-law-2':['50 million','$0.12'],'rerank-3':['200 million','$0.05'],'rerank-3-lite':['200 million','$0.02']};
function hosted(m) {
  const p=m.provider.id, id=m.id, ident=m.identifier, surface=m.lifecycle.surface || m.access;
  if(m.lifecycle.status==='retired') return row('retired',surface,'No longer available through this service.','Historical rates and limits no longer apply to this service. Local or partner access may differ.','See original release terms',m.refs.map(i=>m.provider.sources[i-1]));
  switch(p) {
    case 'openai':
      if(id==='openai-sound') return paid('ChatGPT / Codex','Eligible paid plans; no separate API at announcement.','Usage limits vary by plan. No separate free limit was listed at release.',m.refs.map(i=>m.provider.sources[i-1]));
      if(id.includes('moderation')) return row('free','Moderation API','No inference fee on the documented moderation endpoint.','Normal account/model rate limits apply; check organization limits. Images up to 20 MB on the documented endpoint.','Hosted service terms',[src.moderation,src.openaiLimits]);
      if(/^gpt-oss-/.test(id)) return null;
      return paid('OpenAI API','Pay for usage. Prices depend on the model, input and output type, caching and service tier.','Requests, tokens, images or audio limits vary by account, project and model; check the organization Limits page. A general free limit has not been confirmed.',[src.openai,src.openaiLimits]);
    case 'anthropic': return paid('Claude API','Metered input/output tokens and separately priced tools; see current exact model rates.','Requests/minute, input tokens/minute, output tokens/minute and account monthly spend cap vary by tier. A general free API limit has not been confirmed.',[src.claude,src.claudeLimits]);
    case 'google':
      if(geminiFree.has(id)) return limited('Gemini Developer API','Free input/output on the documented free tier; paid tier available.','Per-project requests/minute, tokens/minute and requests/day (daily reset at midnight Pacific); exact live cap depends on the model and account. Tool calls can have separate limits; free access differs from Vertex AI.',[src.gemini,src.geminiLimits]);
      if(geminiPaid.has(id)) return paid('Gemini Developer API','No free model inference tier in the current pricing table. Paid prices differ by modality and context.','Per-project model/tier limits; API access may differ from the consumer Gemini app or Vertex AI.',[src.gemini,src.geminiLimits]);
      return null;
    case 'mistral': return paid('Mistral API','Pay-as-you-go or an eligible paid plan.','Free mode includes Vibe allowance, not general API calls. API requests/second and tokens/minute vary by model and organization; inspect the dashboard.',[src.mistralBilling,src.mistral]);
    case 'deepseek':
      if(/deepseek-v4-pro/i.test(id)||/deepseek-v4-pro/i.test(ident)) return paid('DeepSeek API (v4-pro alias)','Off-peak US$0.66 input (cache miss) and US$1.98 output per million tokens; peak US$1.32 and US$3.96. Cache-hit rates lower.','Published 1M context, 384K maximum output, 500 concurrent requests; currently served checkpoint may differ from archived weights.',[src.deepseek]);
      if(/deepseek.*flash/i.test(id) && /Hosted/.test(m.access)) return paid('DeepSeek API (Flash alias)','Off-peak US$0.15 uncached input and US$0.60 output per million tokens; peak US$0.30 and US$1.20.','Published 1M context, 384K maximum output, 2,500 concurrent requests. Alias now points to V4.1 Flash; older names may route to successor.',[src.deepseek]);
      return null;
    case 'black-forest-labs': return paid('BFL hosted API','Prepaid usage credits; price varies by model and megapixels.','Check exact endpoint, resolution and reference image costs; local weights have separate license/compute terms.',[src.bfl,src.bflSetup]);
    case 'runway': {
      const rate={'gen-4-5':'12 credits/sec (US$0.12/sec)','gen4-turbo':'5 credits/sec (US$0.05/sec)'}[id];
      return paid('Runway developer API',rate||'Usage credits priced per generated image and resolution.','Credits cost US$0.01 each; minimum initial funding US$10. Browser app subscription or free credits are separate from API billing.',[src.runway,src.runwaySetup]);
    }
    case 'elevenlabs': {
      // Free plan includes eligible speech, SFX, voice design, music and transcription.
      const freeEligible=/^eleven-(v[34](?:-turbo)?$|flash|turbo|multilingual-v2|sfx|text-to-sound|ttv|multilingual-ttv)|^scribe-v[123]$|^music-v/.test(id);
      const rate=/^eleven-(flash|turbo|v4-turbo)/.test(id)?'API text-to-speech: 0.5 credit per character.':/^eleven-(v3$|v4$|multilingual-v2)/.test(id)?'API text-to-speech: 1 credit per character.':'Conversion from credits to usage depends on endpoint and model.';
      if(freeEligible) return limited('ElevenLabs eligible product / API use','Free tier includes 10,000 shared credits per month; paid plans or prepaid overage for more.',rate+' Free plan does not include the paid commercial license; exact features, endpoint and model eligibility may differ.',[src.eleven,src.elevenApi]);
      return row('unknown','ElevenLabs developer API','Paid API usage documented; free access to this exact model or feature is not established.','Provider free account has 10,000 shared credits per month for eligible features only. Check model and plan eligibility, credit conversion and commercial terms.','Hosted service terms',[src.eleven,src.elevenApi]);
    }
    case 'cohere': {
      const limits=/^rerank/.test(ident)?'10 requests/minute on trial keys.':/^embed/.test(ident)?'2,000 text inputs/minute; image embedding 5 inputs/minute.':/^parse/.test(ident)?'500 requests/minute.':/transcribe/.test(ident)?'20 requests/minute.':'20 requests/minute for documented Command chat variants; other endpoints differ.';
      return limited('Cohere trial / production API','Free trial keys for testing; paid production keys.', '1,000 API calls/month on trial keys, shared across API use. '+limits+' Newer chat variants may require sales approval for production; current availability of historical IDs varies.',[src.cohere]);
    }
    case 'voyage-ai': {
      const exact=voyagePrices[ident];
      return exact ? limited('Voyage API','First '+exact[0]+' tokens free per account; then '+exact[1]+' per million tokens.', 'One-time free allowance; it does not renew monthly. Batch calls are billed separately and do not use free balance. Check endpoint limits.',[src.voyage]) : row('unknown','Voyage API','Usage-based pricing; current free allowance for this exact identifier is not confirmed.','Free limits for this older model have not been confirmed.','Hosted service terms',[src.voyage]);
    }
    case 'deepgram': {
      if(/^whisper-/.test(ident)) return row('unknown','Deepgram Whisper Cloud','Usage-based hosted billing; current price for this exact legacy option is not confirmed.','Documentation lists five concurrent PAYG requests or 15 on paid plans; processing time is capped at 20 minutes.','Hosted service terms',[src.deepgram,source('Deepgram','Whisper model options and concurrency','https://developers.deepgram.com/docs/model','2026-12-29')]);
      let rate=/flux.*multi/.test(ident)?'Flux multilingual PAYG US$0.0078/min.':/flux/.test(ident)?'Flux English PAYG US$0.0065/min (promotional rate).':/nova-2/.test(ident)?'Nova-2 existing-deployment streaming US$0.35/hour.':/nova-3/.test(ident)?'Nova-3 PAYG monolingual US$0.0048/min or multilingual US$0.0058/min (promotional rates).':'Usage billed by duration.';
      return limited('Deepgram speech API','US$200 in signup credits; pay-as-you-go after exhaustion.','One-time credit shared across eligible features; no expiry or card required to start. '+rate+' PAYG streaming STT: 150 concurrent connections; other plans differ.',[src.deepgram]);
    }
    case 'amazon': return paid('Amazon Bedrock','On-demand usage charges vary by model, region and modality.','Free limits for this model are not confirmed. Pricing and limits depend on your region and account. AWS-wide promotional credits are separate.',[src.aws,src.nova]);
    case 'midjourney':
      return paid('Midjourney web / Discord','US$10, $30, $60 or $120 per month; annual plans discounted.','Basic 200 fast GPU minutes/month; Standard 15h, Pro 30h, Mega 60h. Relax image generation on Standard and higher. No current web/Discord free trial; niji mobile has a separate limited trial. Legacy model availability may vary.',[src.midjourney,src.midjourneyTrial]);
    case 'suno':
      return id==='v6-mini' ? limited('Suno application','Free plan: 50 song credits/day. Paid plans have monthly pools.','Free plan uses v6-mini; standard generation costs 10 credits for two outputs, optional features may cost more. Personal, non-commercial use only under free plan.',[src.suno,src.sunoFree,src.sunoV6]) : paid('Suno application','Requires an eligible paid subscription.','Current free plan has v6-mini only. Paid subscribers have plan-specific shared credits, model and export entitlements.',[src.suno,src.sunoV6]);
    case 'udio': return row('unknown','Udio application','Free and paid account credit plans are documented, but free access to this exact version has not been reverified.','Current account limits can differ from historical model release terms. Check the current version selector and credit rules.','Hosted service terms',[src.udio]);
    case 'meshy': {
      const api=paid('Meshy API','Pro subscription or higher; tasks consume credits.','Shared monthly credits; per-request cost varies with mesh, texture and resolution. Web/CLI free access is separate.',[src.meshy]);
      return api;
    }
    case 'tripo-ai': return paid('Tripo developer API','Prepaid balance; billed per task in USD.','Cost varies with model, geometry and texture options; Studio credits do not cover developer API costs.',[src.tripo,src.tripoBilling]);
    case 'ideogram': return paid('Ideogram developer API','Prepaid account or subscription credits; exact request price varies by model and quality.','Minimum top-up US$10; rate limits apply. Dry-run pricing can quote a request. Free app access and local weights, where available, are separate.',[src.ideo,src.ideoModels]);
    case 'luma':
      if(id==='ray-3-2') return paid('Luma Agents API','Standard video generation: 20/60 credits at 360p, 50/150 at 540p, 100/300 at 720p, 400/1200 at 1080p (5s/10s). Editing, extension, reframing and HDR/EXR have distinct rates.','Credit-to-dollar value depends on plan or contract. HDR generation is 5s at 720p or 1080p only; current account-specific rate limits are not confirmed.',[src.luma,src.lumaModels]);
      if(id==='uni-1-1'||id==='uni-1-max') return paid('Luma Agents API',id==='uni-1-1'?'14 credits for text-to-image; 15 for image edit; 15–23 for 1–9 references.':'34 credits for text-to-image; 35 for image edit; 35–43 for 1–9 references.','2048-pixel output; up to 9 references for generation, 8 for editing. Credit-to-dollar value depends on account plan or contract; current usage limits are not confirmed.',[src.luma,src.lumaModels,src.lumaUni]);
      if(m.lifecycle.status==='deprecated') return row('unknown','Legacy Dream Machine API','Current price not confirmed.','Account-specific cutoff under Luma migration notice. Legacy requests may work during notice period; not supported on new Agents API. Current usage limits are not confirmed.','Hosted service terms',[src.lumaMigration]);
      return null;
    case 'minimax': return paid('MiniMax API','Pay-as-you-go or model-eligible subscription quota.','Limits depend on model and plan; standard API key charges actual usage. Historic exact Hailuo model price and eligibility not verified.',[src.minimax]);
    case 'xai': return id==='grok-1'?null:paid('Grok developer API','Usage-based pricing for the selected token, audio, image or video endpoint.','Limits depend on model and account; API charges are separate from consumer app allowances.',[src.grok]);
    case 'alibaba': if(id==='happyshrimp-2-0') return paid('Model Studio (Beijing)','Per successfully generated song; reference-audio generation is CNY 0.40/song.','10 seconds to 10 minutes; maximum three reference audio clips. Regional and promotional quotas are separate; no free quota verified for this model.',[src.happyshrimp]); return null;
    default: return null;
  }
}
function localOverride(m) {
  const id=m.id;
  const mistralWeights={
    'mistral-small-4':'Mistral-Small-4-119B-2603','open-mistral-7b':'Mistral-7B-Instruct-v0.3',
    'open-mistral-nemo-2407':'Mistral-Nemo-Instruct-2407','open-mixtral-8x22b':'Mixtral-8x22B-Instruct-v0.1',
    'open-mixtral-8x7b':'Mixtral-8x7B-Instruct-v0.1','mistral-small-2501':'Mistral-Small-24B-Instruct-2501',
    'mistral-small-2503':'Mistral-Small-3.1-24B-Instruct-2503','mistral-small-2506':'Mistral-Small-3.2-24B-Instruct-2506',
    'devstral-small-2505':'Devstral-Small-2505','devstral-small-2507':'Devstral-Small-2507',
    'devstral-small-2512':'Devstral-Small-2-24B-Instruct-2512','magistral-small-2506':'Magistral-Small-2506',
    'magistral-small-2507':'Magistral-Small-2507','magistral-small-2509':'Magistral-Small-2509',
    'pixtral-12b-2409':'Pixtral-12B-2409','voxtral-mini-2507':'Voxtral-Mini-3B-2507',
    'voxtral-mini-transcribe-realtime-2602':'Voxtral-Mini-4B-Realtime-2602'
  };
  if(m.provider.id==='mistral' && mistralWeights[id]) {
    const url='https://huggingface.co/mistralai/'+mistralWeights[id];
    return row('open','Published related local checkpoint','Apache 2.0 weights without a license fee.','Publisher checkpoint is separate from hosted API identifier and may not be identical to its deployed snapshot. '+common,'Apache 2.0',[source('Mistral AI','Publisher weight card',url),source('Hugging Face','Exact model registry metadata','https://huggingface.co/api/models/mistralai/'+mistralWeights[id])]);
  }
  if(m.provider.id==='openai' && /^gpt-oss-/.test(id)) return row('open','Local / self-hosted','Free model weights under Apache 2.0 and the published usage policy.',common,'Apache 2.0',[src.oss]);
  if(m.provider.id==='openai' && id==='whisper-1') return row('open','Whisper release (local)','MIT-licensed Whisper code and weights can be run without an API fee.','The hosted whisper-1 identifier is not a guarantee of byte-identical weights. '+common,'MIT',[src.whisper]);
  if(m.provider.id==='h2o-ai') return row('open','H2O-3 OSS estimator','Free Apache 2.0 open-source software; train the estimator on your data.','Compute, RAM and storage determine practical capacity; commercial H2O Secure components are separate.','Apache 2.0',[src.h2o]);
  if(m.provider.id==='xai'&&id==='grok-1') return row('open','Local checkpoint','Free Apache 2.0 code and weights.','314B model; requires substantial GPU memory; '+common,'Apache 2.0',[src.grokLocal]);
  if(m.provider.id==='black-forest-labs' && id==='flux-2-klein-4b') return row('open','Local checkpoint','Apache 2.0 weights; no license fee.',common,'Apache 2.0',[src.bfl]);
  if(m.provider.id==='black-forest-labs' && id==='flux-2-klein-9b') return row('limited','Local checkpoint','Free for allowed non-commercial use.','Commercial use of the model requires separate permission. '+common,'FLUX Non-Commercial License',[src.bfl]);
  return null;
}
function extraSurfaces(m) {
  if(m.provider.id==='meshy' && ['meshy-6-lite','meshy-7-5','meshy-7-1','meshy-6'].includes(m.id) && m.lifecycle.status!=='retired') return [limited('Meshy web app / signed-in CLI','Free plan: 100 shared credits/month.','Free CLI can download up to 10 Meshy 6 Lite models/month; model and download eligibility may vary. Meshy 6 Lite image-to-3D costs 10 credits; Meshy 7.5, 7.1 and 6 cost 20 credits in the web app at the documented base configuration.',[src.meshyWeb,src.meshyCli])];
  return [];
}
export function accessFor(m) {
  if(jan2Prices[m.id]) { const p=jan2Prices[m.id]; return [row(p.type,p.surface,p.price,p.limits,"Hosted service terms",p.sources)]; }
  if(jan1Prices[m.id]) { const p=jan1Prices[m.id]; return [row(p.type,p.surface,p.price,p.limits,"Hosted service terms",p.sources)]; }
  const newPrice=december31Prices[m.id];
  if(newPrice) return [row(m.provider.id==='fortytwo'?'paid':'limited',newPrice.surface,newPrice.price,newPrice.limits,'Hosted service terms',newPrice.sources)];
  if(m.id==='grok-5-beta') return [row('unknown','Selected beta testers','Current public price not confirmed.','Limited beta access; no public usage allocation or API identifier confirmed.','Hosted terms not confirmed',m.refs.map(i=>m.provider.sources[i-1]))];
  if(m.id==='xiaomi-robotics-2') return [row('unknown','Research announcement','Weights and API are forthcoming; no current price confirmed.','Access and usage limits are not yet confirmed.','License not yet confirmed',m.refs.map(i=>m.provider.sources[i-1]))];

  if(m.id==='moonshotai-kimi-k3-2-flash') return [
    row('paid','Kimi API Platform','US$0.30 uncached input, US$1.20 output and US$0.006 cache hits per million tokens. Cache writes: US$0.30 (5 minutes) or US$0.60 (1 hour) per million tokens.','1,048,576-token context window. Minimum account funding US$1; current free allocation and account-specific rate limits are not confirmed.','Hosted service terms',[source('Moonshot AI','Kimi K3.2 Flash API quickstart','https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart','2026-12-29'),source('Moonshot AI','Model pricing and access','https://www.kimi.ai/resources/kimi-k3-2-flash-pricing','2026-12-29')]),
    row('unknown','OpenRouter and Vercel AI Gateway','Third-party hosting prices and access are separate from Kimi API billing.','Check the current provider and account limits.','Hosted service terms',m.refs.slice(0,2).map(i=>m.provider.sources[i-1]))
  ];
  if(m.lifecycle.benchmarkGap) return [row('unknown',m.lifecycle.surface,'Current price not confirmed.','Current usage limits are not confirmed.','Not verified',m.refs.map(i=>m.provider.sources[i-1]))];
  const rows=[];
  const local=localOverride(m)||checkpoint(m);
  if(local) rows.push(local);
  const isHosted = m.provider.id==='mistral'||m.provider.id==='black-forest-labs' && m.id.startsWith('flux-2-klein-')||!local || /Hosted|API|product/i.test(m.access) && !/^Publisher checkpoint/i.test(m.access);
  if(isHosted && m.provider.id!=='h2o-ai' && !(m.provider.id==='xai'&&m.id==='grok-1')){
    const service=hosted(m);
    if(service) rows.push(service);
  }
  rows.push(...extraSurfaces(m));
  if(!rows.length) rows.push(row(m.lifecycle.status==='retired'?'retired':'unknown',m.lifecycle.surface||m.access,'Current price not confirmed.','Current usage limits are not confirmed.','Not verified',m.refs.map(i=>m.provider.sources[i-1])));
  return rows;
}
export const accessCounts = models => Object.fromEntries(Object.keys(accessLabels).map(k=>[k,models.filter(m=>m.pricing.some(r=>r.type===k)).length]));
