const checked = '2026-12-24';
const source = (publisher, title, url) => [publisher,title,url,null,checked];

function batch(reference, categories, surface, family, models) {
  return [reference,categories,surface,surface,models.map(item => {
    const [id,title = id,status = 'unknown',date = null,aliases = [],note,meta] = typeof item === 'string' ? [item] : item;
    return [id,title,family,status,date,aliases,note,meta];
  })];
}

const gemini = source('Google','Gemini API model directory','https://ai.google.dev/gemini-api/docs/models');
const geminiHistory = source('Google','Gemini API deprecations','https://ai.google.dev/gemini-api/docs/deprecations');
const journey = source('Midjourney','Legacy model versions','https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features');
const journeyCurrent = source('Midjourney','Model version guide','https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version');
const ideogram = source('Ideogram','Developer API model directory','https://developer.ideogram.ai/ideogram-api/models');
const runway = source('Runway','Available AI models','https://docs.dev.runwayml.com/guides/models/');
const meshy = source('Meshy','Text to 3D API v2 model choices','https://docs.meshy.ai/en/api/v2/text-to-3d');
const tripo = source('Tripo AI','Models and versions','https://developers.tripo3d.ai/en/docs/models-and-versions');
const grok = source('SpaceXSI','Grok developer model directory','https://docs.grok.com/developers/models');
const seed = source('ByteDance Seed','Seed model directory','https://seed.bytedance.com/en/models');
const bfl = source('Black Forest Labs','FLUX.2 variants','https://docs.bfl.ai/flux_2/flux2_overview');
const openpi = source('Physical Intelligence','openpi base and fine-tuned checkpoints','https://github.com/Physical-Intelligence/openpi');
const aws = source('Amazon Web Services','Supported foundation models in Amazon Bedrock','https://docs.aws.amazon.com/bedrock/latest/userguide/models-supported.html');

export const additional = {
  google:[
    batch(gemini,['text'],'Gemini API model directory','Gemini',[
      ['gemini-4-carbon','Gemini 4 Carbon','available'],['gemini-3.8-flash','Gemini 3.8 Flash','available'],
      ['gemini-3.6-flash','Gemini 3.6 Flash','available'],['gemini-3.5-flash-lite','Gemini 3.5 Flash-Lite','available'],
      ['gemini-3.1-flash-lite','Gemini 3.1 Flash-Lite','available'],
      ['gemini-3.1-pro-preview','Gemini 3.1 Pro','available',null,['Gemini 3.1 Pro'],'This is the Gemini API identifier listed for the 3.1 Pro preview, separate from surface-specific identifiers.'],
    ]),
    batch(gemini,['audio'],'Gemini API model directory','Gemini audio',[
      ['gemini-3.8-live','Gemini 3.8 Live','available'],['gemini-3.8-live-extended-thinking','Gemini 3.8 Live Extended Thinking','available'],
      ['gemini-3.8-flash-tts','Gemini 3.8 Flash TTS','available'],['gemini-3.8-flash-lite-tts','Gemini 3.8 Flash-Lite TTS','available'],
      ['gemini-3.5-transcribe','Gemini 3.5 Transcribe','available'],['gemini-3.5-transcribe-live','Gemini 3.5 Transcribe Live','available'],
      'gemini-3.5-live-translate-preview','gemini-3.1-flash-live-preview',
    ]),
    batch(gemini,['image'],'Gemini API model directory','Gemini image',[
      ['gemini-nano-banana-3','Nano Banana 3','available'],['gemini-nano-banana-2.1','Nano Banana 2.1','available'],
      'gemini-3.1-flash-image','gemini-3.1-flash-lite-image','gemini-3-pro-image','gemini-2.5-flash-image',
    ]),
    batch(gemini,['video'],'Gemini API model directory','Gemini Omni',['gemini-omni-1.2-flash']),
    batch(geminiHistory,['audio'],'Gemini API','Gemini audio',[
      ['gemini-3.1-flash-tts-preview','Gemini 3.1 Flash TTS Preview','deprecated','2027-01-30'],
    ]),
    batch(geminiHistory,['text'],'Gemini API','Gemini',[
      ['gemini-3-pro-preview','Gemini 3 Pro Preview','retired','2026-03-09'],
      ['gemini-3.1-flash-lite-preview','Gemini 3.1 Flash-Lite Preview','retired','2026-05-25'],
      ['gemini-2.5-pro','Gemini 2.5 Pro','retired','2026-12-01',[],'Google lists the model as deprecated and the original version as no longer selectable; its API identifier routes to a replacement.'],
      ['gemini-2.5-flash','Gemini 2.5 Flash','retired','2026-12-01',[],'Google documents automatic routing to a replacement beginning December 1, 2026.'],
      ['gemini-2.5-flash-lite','Gemini 2.5 Flash-Lite','available',null,[],'The lifecycle guide documents continued access for prior Gemini 2.5 users.'],
      ['gemini-2.5-computer-use-preview-10-2025','Gemini 2.5 Computer Use Preview','retired','2026-07-28'],
      ['gemini-2.5-pro-preview-03-25','Gemini 2.5 Pro March Preview','retired','2025-12-02'],
      'gemini-2.5-pro-preview-05-06','gemini-2.5-pro-preview-06-05','gemini-2.5-flash-preview-05-20','gemini-2.5-flash-preview-09-2025',
    ]),
  ],
  midjourney:[
    batch(journeyCurrent,['image'],'Midjourney product release history','Midjourney',[
      ['V9','Midjourney V9','available'],['V8.2','Midjourney V8.2'],
    ]),
    batch(journey,['image'],'Midjourney legacy guide','Midjourney',[
      ['V8.1','Midjourney V8.1'],
      ['V8.0-alpha','Midjourney V8.0 Alpha','retired','2026-07-24'],
      ['V7','Midjourney V7'],
      ['V6.1','Midjourney V6.1'],['V6','Midjourney V6'],['V5.2','Midjourney V5.2'],
      ['V5.1','Midjourney V5.1'],['V5','Midjourney V5'],['V4','Midjourney V4', 'unknown',null,['style 4a','style 4b','style 4c']],
      ['V3','Midjourney V3'],['V2','Midjourney V2'],['V1','Midjourney V1'],
    ]),
    batch(journey,['image'],'Midjourney legacy guide','Niji',[
      ['Niji 7','Midjourney Niji 7'],['Niji 6','Midjourney Niji 6'],['Niji 5','Midjourney Niji 5'],['Niji 4','Midjourney Niji 4'],
    ]),
  ],
  'black-forest-labs':[
    batch(bfl,['image'],'Black Forest Labs developer catalog','FLUX.2',[
      ['FLUX.2 pro','FLUX.2 [pro]','available'],['FLUX.2 max','FLUX.2 [max]','available'],
      ['flux-2-flex','FLUX.2 [flex]','available'],['flux-2-klein-4b','FLUX.2 [klein] 4B (API)','available'],
      ['flux-2-klein-9b','FLUX.2 [klein] 9B (API)','available'],
    ]),
  ],
  ideogram:[
    batch(ideogram,['image'],'Ideogram v2 API','Ideogram',[
      ['ideogram-4-6','Ideogram 4.6','available'],['ideogram-4-5','Ideogram 4.5','available'],
      ['ideogram-4','Ideogram 4.0','available'],['ideogram-4-transparent','Ideogram 4.0 Transparent','available'],
      ['ideogram-3','Ideogram 3.0','available'],['ideogram-3-character','Ideogram 3.0 Character','available'],
      ['ideogram-3-transparent','Ideogram 3.0 Transparent','available'],
      ['ideogram-vector-1','Ideogram Vector 1','available'],
    ]),
  ],
  runway:[
    batch(runway,['video'],'Runway developer API','Runway Gen',[['gen4.5','Gen-4.5','available'],['gen4_turbo','Gen-4 Turbo','available']]),
    batch(runway,['image'],'Runway developer API','Runway Gen',[['gen4_image','Gen-4 Image','available'],['gen4_image_turbo','Gen-4 Image Turbo','available']]),
  ],
  kuaishou:[
    batch(source('Kling AI','Kling creative studio documentation index','https://app.klingai.com/llms.txt'),['video'],'Kling creative studio','Kling',[
      ['Kling 4.0','Kling 4.0','available'],
    ]),
  ],
  luma:[
    batch(source('Luma AI','Dream Machine video API','https://docs.lumalabs.ai/docs/video-generation'),['video'],'Dream Machine API','Luma Ray',[
      ['ray-2','Ray 2','available'],['ray-flash-2','Ray 2 Flash','available'],
    ]),
  ],
  suno:[
    batch(source('Suno','Model lineup','https://help.suno.com/en/articles/13924737'),['audio'],'Suno application; plan dependent','Suno v6',[
      ['v6','Suno v6','available'],['v6.1','Suno v6.1','available'],
      ['v6-wild','Suno v6-wild','available'],['v6.1-wild','Suno v6.1-wild','available'],
      ['v6-mini','Suno v6-mini','available'],
    ]),
  ],
  udio:[
    batch(source('Udio','Introducing v1.5','https://www.udio.com/blog/introducing-v1-5'),['audio'],'Udio application release announcement','Udio',[
      ['v1','Udio v1','unknown',null,[],'Udio’s v1.5 announcement names v1 as its predecessor. Current availability is not established by the announcement.'],
    ]),
  ],
  meshy:[
    batch(meshy,['3d'],'Meshy text-to-3D generation API','Meshy',[
      ['meshy-7.5','Meshy 7.5','available',null,['Meshy 7.5','meshy-standard-latest']],
      ['meshy-7.1','Meshy 7.1','available'],
      ['meshy-7','Meshy 7','deprecated','2026-12-31',[],'The cited retirement applies to 3D generation. The source says the texture model remains available.'],
      ['meshy-6','Meshy 6','deprecated','2027-01-28'],['meshy-6-lite','Meshy 6 Lite','available'],
      ['meshy-t2','Meshy T2','available'],['meshy-t2.5','Meshy T2.5','available'],
      ['meshy-t3-preview','Meshy T3 Preview','available',null,['meshy-smart-topology-latest']],
      ['lowpoly','Meshy lowpoly endpoint model','retired','2026-10-30'],
      ['meshy-n1','Meshy N1 texture model','available',null,[],'The API documentation lists Meshy N1 as a texture model using image references.'],
    ]),
  ],
  'tripo-ai':[
    batch(tripo,['3d'],'Tripo developer API','Tripo H-series',[
      ['v3.5-20261108','Tripo H3.5','available'],['v3.1-20260211','Tripo H3.1','available'],
      ['v3.0-20250812','Tripo H3.0','available'],['v2.5-20250123','Tripo legacy 2.5','retired','2026-12-01'],
    ]),
    batch(tripo,['3d'],'Tripo developer API','Tripo P-series',[
      ['P2-20260801','Tripo P2','available'],['P1-20260311','Tripo P1','available'],
    ]),
  ],
  'voyage-ai':[
    batch(source('Voyage AI','Text embedding model choices','https://docs.voyageai.com/docs/embeddings'),['retrieval'],'Voyage developer API','Voyage embeddings',[
      ['voyage-4-large','Voyage 4 Large','available'],['voyage-4','Voyage 4','available'],
      ['voyage-4-lite','Voyage 4 Lite','available'],['voyage-code-4','Voyage Code 4','available'],
      ['voyage-finance-2','Voyage Finance 2','available'],['voyage-law-2','Voyage Law 2','available'],
      'voyage-3-large','voyage-3.5','voyage-3.5-lite','voyage-3','voyage-3-lite','voyage-code-3',
      ['voyage-4-nano','Voyage 4 Nano','available',null,[],'The reference links to a published open-weight checkpoint. Hosted availability is separate.'],
    ]),
    batch(source('Voyage AI','Reranking model choices','https://docs.voyageai.com/docs/reranker'),['retrieval'],'Voyage developer API','Voyage Rerank',[
      ['rerank-3','Voyage Rerank 3','available'],['rerank-3-lite','Voyage Rerank 3 Lite','available'],
      'rerank-2.5','rerank-2.5-lite','rerank-2','rerank-2-lite','rerank-1','rerank-lite-1',
    ]),
  ],
  amazon:[
    batch(aws,['text'],'Amazon Bedrock; regional access varies','Amazon Nova',[
      'amazon.nova-micro-v1:0','amazon.nova-lite-v1:0','amazon.nova-pro-v1:0','amazon.nova-premier-v1:0',
    ]),
    batch(aws,['image'],'Amazon Bedrock; regional access varies','Amazon Nova',['amazon.nova-canvas-v1:0']),
    batch(source('Amazon Web Services','Bedrock model lifecycle','https://docs.aws.amazon.com/en_en/bedrock/latest/userguide/model-lifecycle-legacy.html'),['video'],'Amazon Bedrock lifecycle; listed regions','Amazon Nova',[
      ['amazon.nova-reel-v1:0','Amazon Nova Reel v1:0','retired','2026-09-30'],
      ['amazon.nova-reel-v1:1','Amazon Nova Reel v1:1','retired','2026-09-30'],
    ]),
    batch(aws,['retrieval'],'Amazon Bedrock; regional access varies','Amazon Titan',[
      'amazon.titan-embed-text-v1','amazon.titan-embed-text-v2:0','amazon.titan-embed-image-v1',
    ]),
  ],
  'h2o-ai':[
    batch(source('H2O.ai','H2O-3 algorithms','https://docs.h2o.ai/h2o/latest-stable/h2o-docs/data-science.html'),
      ['tabular'],'H2O-3; fitted on a supplied dataset','H2O-3 estimators',[
       ['h2o-glm','H2O-3 generalized linear model','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-deep-learning','H2O-3 deep learning','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-anova-glm','H2O-3 ANOVA GLM','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-hglm','H2O-3 hierarchical generalized linear model','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-rulefit','H2O-3 RuleFit','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-uplift-drf','H2O-3 distributed uplift random forest','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-isolation-forest','H2O-3 Isolation Forest','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-extended-isolation-forest','H2O-3 Extended Isolation Forest','available',null,[],null,{kind:'Trainable estimator'}],
       ['h2o-k-means','H2O-3 K-Means','available',null,[],null,{kind:'Trainable estimator'}],
     ]),
  ],
  'physical-intelligence':[
    batch(openpi,['robotics'],'Official openpi checkpoint inventory','π robot policies',[
      ['pi0_base','π0 base','research'],['pi0_fast_base','π0-FAST base','research'],
      ['pi05_base','π0.5 base','research',null,['pi0.5 · openpi checkpoints']],
      ['pi0_fast_droid','π0-FAST DROID','research'],['pi0_droid','π0 DROID','research'],
      ['pi0_aloha_towel','π0 ALOHA towel','research'],['pi0_aloha_tupperware','π0 ALOHA container','research'],
      ['pi0_aloha_pen_uncap','π0 ALOHA pen','research'],['pi05_libero','π0.5 LIBERO','research'],
      ['pi05_droid','π0.5 DROID','research'],
    ]),
  ],
  xai:[
    batch(grok,['text'],'Grok developer API','Grok',[
      ['grok-4.7','Grok 4.7','available'],['grok-4.6','Grok 4.6','available'],
      ['grok-4.5','Grok 4.5','available'],['grok-4.3','Grok 4.3','available'],
      ['grok-4.20-multi-agent-0309','Grok 4.20 Multi-Agent','available'],
      ['grok-4.20-0309-reasoning','Grok 4.20 Reasoning','available'],
      ['grok-4.20-0309-non-reasoning','Grok 4.20 Non-Reasoning','available'],
    ]),
    batch(grok,['image'],'Grok developer API','Grok Imagine',[
      ['grok-imagine-image','Grok Imagine Image','available'],['grok-imagine-image-2.0','Grok Imagine Image 2.0','available'],
    ]),
    batch(grok,['video'],'Grok developer API','Grok Imagine',[
      ['grok-imagine-video','Grok Imagine Video','available'],['grok-imagine-video-1.5','Grok Imagine Video 1.5','available'],
      ['grok-imagine-video-1.5-lite','Grok Imagine Video 1.5 Lite','available'],
    ]),
    batch(grok,['audio'],'Grok developer API','Grok Voice',[
      ['grok-voice-3.0','Grok Voice 3.0','available'],['grok-voice-2.0','Grok Voice 2.0','deprecated'],
    ]),
  ],
  bytedance:[
    batch(seed,['text','code'],'Seed public model directory','Seed',[
      ['Seed2.1 Pro','Seed2.1 Pro'],['Seed2.1 Turbo','Seed2.1 Turbo'],
    ]),
    batch(seed,['video'],'Seed public model directory','Seedance',['Seedance 2.5']),
    batch(seed,['image'],'Seed public model directory','Seedream',['Seedream 5.5']),
    batch(seed,['audio'],'Seed public model directory','Seed Audio',['Seed Audio 1.5','SeedRealtime']),
    batch(seed,['3d'],'Seed public model directory','Seed3D',['Seed3D 3.0']),
    batch(seed,['robotics'],'Seed research directory','Seed robotic policies',[
      ['Seed GR-RL','Seed GR-RL','research'],['Seed GR-3','Seed GR-3','research'],
    ]),
    batch(seed,['scientific'],'Seed research directory','Seed scientific models',[['Protenix','Protenix','research']]),
  ],
};
