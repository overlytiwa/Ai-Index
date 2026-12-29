// Publisher documentation audited on Dec 27; exact pricing and API access remain separately verified.
const entries = [
['google','gemini-3-flash-preview','Gemini 3 Flash','Gemini 3','https://blog.google/products-and-platforms/products/gemini/gemini-3-flash/','Google announced the Flash model as a Gemini 3 release; current access may differ from the launch surface.'],
['openai','gpt-5-5-instant','GPT-5.5 Instant','GPT','https://openai.com/index/gpt-5-5-instant/','OpenAI announced a distinct Instant release for ChatGPT.',['text']],
['google','gemini-4-argon','Gemini 4 Argon','Gemini 4','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-argon/?hl=en','Google announced Argon for coding, knowledge work and demanding reasoning tasks.'],
['google','gemini-4-neon','Gemini 4 Neon','Gemini 4','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/','Neon targets complex coding, analysis and enterprise workflows.'],
['google','gemini-4-hydrogen','Gemini 4 Hydrogen','Gemini 4','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/','Hydrogen is designed for efficient agent workflows.'],
['google','gemini-helium','Gemini Helium','Gemini','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/','Helium is designed for high-volume tasks, coding and parallel agent work.'],
['google','gemini-3-7-flash','Gemini 3.7 Flash','Gemini 3','https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-3-7-flash/','Google introduced this Flash release for multimodal understanding and agentic workflows.'],
['google','gemini-3-5-flash','Gemini 3.5 Flash','Gemini 3','https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-5/','Google announced a Flash release for multimodal, coding and agentic workloads.'],
['meta','muse-wonder','Muse Wonder','Muse','https://ai.meta.com/tools/muse/','Meta describes Wonder as a model for personal and professional agentic tasks.'],
['meta','muse-wonder-full','Muse Wonder Full','Muse','https://ai.meta.com/resources/models-and-libraries/llama-downloads/','Meta lists Wonder Full as an agentic and coding model.'],
['meta','muse-spark-1-3','Muse Spark 1.3','Muse Spark','https://ai.meta.com/tools/muse/','Meta lists Spark 1.3 for agentic and coding tasks.'],
['meta','muse-spark-1-2','Muse Spark 1.2','Muse Spark','https://ai.meta.com/resources/models-and-libraries/llama-downloads/','Meta lists Spark 1.2 as optimized for coding and agent workflows.'],
['meta','muse-spark-1-1','Muse Spark 1.1','Muse Spark','https://ai.meta.com/research/','The publisher lists an evaluation report for Spark 1.1.',['text']],
['meta','muse-spark-open','Muse Spark Open','Muse Spark','https://ai.meta.com/resources/models-and-libraries/llama-downloads/','Meta names Spark Open as an open-weight model for agentic coding. License details need separate verification.'],
['meta','muse-ember-1-1','Muse Ember 1.1','Muse Ember','https://ai.meta.com/resources/models-and-libraries/llama-downloads/','Meta describes Ember 1.1 as designed for everyday coding and agent execution.'],
['meta','muse-glimmer','Muse Glimmer','Muse','https://ai.meta.com/research/','Meta lists Glimmer among its Muse research models.',['text']],
['meta','muse-image','Muse Image','Muse Image','https://ai.meta.com/tools/muse/','Meta describes an image model for generation, editing and composition from references.',['image']],
['alibaba','qwen3-8-max','Qwen3.8-Max','Qwen 3','https://www.alibabacloud.com/blog/choosing-the-right-model-for-your-work-a-guide-to-the-qwen-series_603566','Alibaba lists Qwen3.8-Max among its Token Plan models for demanding tasks.'],
['alibaba','qwen3-7-max','Qwen3.7-Max','Qwen 3','https://www.alibabacloud.com/blog/choosing-the-right-model-for-your-work-a-guide-to-the-qwen-series_603566','Alibaba lists Qwen3.7-Max among its Token Plan model choices.'],
['alibaba','qwen3-7-plus','Qwen3.7-Plus','Qwen 3','https://www.alibabacloud.com/help/en/model-studio/text-generation-model','Alibaba lists qwen3.7-plus in Model Studio documentation.'],
['alibaba','qwen3-6-plus','Qwen3.6-Plus','Qwen 3','https://www.alibabacloud.com/help/en/model-studio/text-generation-model','Model Studio documents qwen3.6-plus with text, image and video inputs, and text output.'],
['alibaba','qwen4-max','Qwen4-Max','Qwen 4','https://www.alibabacloud.com/help/en/model-studio/newly-released-models','Alibaba describes Qwen4-Max as a multimodal mixture-of-experts model for text, coding and agent systems.'],
];
const profileSpecs=[
['xiaomi','Xiaomi MiMo','Xiaomi',['text','code'],'Xiaomi publishes MiMo language and multimodal models for coding, reasoning and agent workflows.',[
['mimo-v2-6-pro','MiMo-V2.6-Pro','https://mimo.xiaomi.com/blog/mimo-v2-6-tool-call-repetition','Xiaomi documents Pro and post-training changes intended to reduce repeated tool calls.'],
['mimo-v2-6-flash','MiMo-V2.6-Flash','https://mimo.xiaomi.com/blog/mimo-v2-6-tool-call-repetition','Xiaomi describes updates to Flash to reduce repeated calls in long agent tasks.'],
['mimo-v2-5-pro','MiMo-V2.5-Pro','https://mimo.xiaomi.com/mimo-v2-5-pro','A mixture-of-experts model with 1.02 trillion total and 42 billion active parameters; the publisher documents a one-million-token context.'],
['mimo-v2-5','MiMo-V2.5','https://mimo.xiaomi.com/mimo-v2-5','A multimodal reasoning model with native visual and audio understanding.'],
['mimo-v2-pro','MiMo-V2-Pro','https://mimo.xiaomi.com/mimo-v2-pro','A mixture-of-experts model for coding and multi-step reasoning.'],
['mimo-v2-omni','MiMo-V2-Omni','https://mimo.xiaomi.com/mimo-v2-omni','A multimodal model accepting audio and video together with structured tool calling.'],
['mimo-v2-flash','MiMo-V2-Flash','https://mimo.xiaomi.com/mimo-v2-flash','A 309-billion-total, 15-billion-active mixture-of-experts model supporting thinking and instant response modes.']]],
['stepfun','StepFun','StepFun',['text','code'],'StepFun publishes the Step family and describes inference efficiency and agent workloads.',[
['step-5-preview','Step 5 Preview','https://www.stepfun.com/step-5-preview/','A documented preview model for coding and agent tasks.'],
['step-3-5-flash','Step-3.5-Flash','https://www.stepfun.com/step-3.5-flash','A language model with published local deployment and quantization information.'],
['step-5','Step 5','https://www.stepfun.com/step-5/','The publisher describes Step 5 as an improved release following the preview.']]],
['inception-ai','Inception','Inception Labs',['text','code'],'Inception publishes Mercury diffusion-based language models for production reasoning and tool use.',[
['mercury-2','Mercury 2','https://www.inceptionlabs.ai/blog/introducing-mercury-2','A diffusion language model supporting tunable reasoning, native tool use and structured output.'],
['mercury-2-5','Mercury 2.5','https://www.inceptionlabs.ai/blog/introducing-mercury-2-5','The successor announced in December 2026, designed for production workloads.']]],
['arcee-ai','Arcee AI','Arcee AI',['text','code'],'Arcee publishes the Trinity family, including sparse open-weight language models optimized for differing reasoning and chat workloads.',[
['trinity-large-preview','Trinity Large Preview','https://www.arcee.ai/models/trinity-large-preview','A lightly post-trained chat-ready variant of Trinity Large.'],
['trinity-large-thinking','Trinity Large Thinking','https://www.arcee.ai/models/trinity-large-thinking','A reasoning-optimized sparse model, with 398 billion total and approximately 13 billion active parameters.']]],
['baidu','Baidu ERNIE','Baidu',['text','code'],'Baidu develops the ERNIE family of foundation models, documented in its official reports and releases.',[
['ernie-5-1','ERNIE 5.1','https://ir.baidu.com/news-releases/news-release-details/baidu-announces-first-quarter-2026-results','Baidu reported release of ERNIE 5.1 in May 2026 with improvements in text and reasoning.'],
['ernie-5-0','ERNIE 5.0','https://ir.baidu.com/static-files/cd96c440-1fbc-4346-9d47-4248b2ef77c0#page=89','Baidu documents an updated ERNIE 5.0 release in January 2026.'],
['ernie-5-5-flash-preview','ERNIE 5.5 Flash Preview','https://ir.baidu.com/news-releases/news-release-details/baidu-announces-third-quarter-2026-results/','Baidu announced the preview in November 2026 for coding, agentic and creative workflows.']]],
['meituan','Meituan LongCat','Meituan',['text','code'],'Meituan publishes the LongCat model family and releases model weights and API documentation through its LongCat projects.',[
['longcat-flash-chat','LongCat-Flash-Chat','https://huggingface.co/meituan-longcat/LongCat-Flash-Chat','The publisher hosts the named checkpoint repository; confirm compatible versions and license separately.'],
['longcat-2-0-preview','LongCat-2.0-Preview','https://longcat.chat/platform/docs/ChangeLog.html','The official changelog documents a preview release and service-resource demand.']]],
['recraft','Recraft','Recraft',['image'],'Recraft develops image and vector generation models accessible through Recraft Studio and API.',[
['recraft-v4','Recraft V4','https://www.recraft.ai/blog/introducing-recraft-v4-design-taste-meets-image-generation','An image generation model family with raster and editable-vector workflows.'],
['recraft-v4-1','Recraft V4.1','https://www.recraft.ai/blog/recraft-v4-1-more-beautiful-by-nature','An image model family designed for visual composition and fidelity.'],
['recraft-v4-1-flash-v2','Recraft V4.1 Flash V2','https://www.recraft.ai/blog/meet-recraft-v4-1-flash','The publisher identifies this variant as designed for faster image generation.'],
['recraft-v4-1-pro','Recraft V4.1 Pro','https://www.recraft.ai/blog/meet-recraft-v4-1-flash','The publisher names its higher-quality Pro model for 2048×2048 image regeneration.']]],
];
const checked='2026-12-27';
function makeRecord(org,sources,id,title,family,url,description,cats) {
  let ref=sources.findIndex(s=>s[2]===url)+1;
  if(!ref) ref=sources.push([org,title+' — publisher documentation',url,null,checked]);
  return [id,title,family,title,cats,'Publisher-documented release; current access not verified',description,[ref],'Model release',{status:'unknown',surface:'Publisher release record; current access unverified',identifiers:[],benchmarkGap:true}];
}
export function addBenchmarkGap(p) {
  const additions=entries.filter(a=>a[0]===p.id && !p.models.some(m=>m[0]===a[1]));
  if(!additions.length && p.id!=='moonshot')return p;
  const sources=[...p.sources],models=[...p.models],categories=[...p.categories];
  for(const [,id,title,family,url,description,cats=['text','code']] of additions){
    models.push(makeRecord(p.organization,sources,id,title,family,url,description,cats));
    for(const c of cats)if(!categories.includes(c))categories.push(c);
  }
  if(p.id==='moonshot' && !models.some(m=>m[0]==='moonshotai-kimi-k3-2-flash')){
    const ref1=sources.push(['Vercel','Kimi K3.2 Flash now available through AI Gateway','https://vercel.com/changelog/kimi-k3-2-flash-now-available-on-ai-gateway','2026-12-25',checked]);
    const ref2=sources.push(['OpenRouter','Kimi K3.2 Flash model and API reference','https://openrouter.ai/moonshotai/kimi-k3.2-flash','2026-12-25',checked]);
    const ref3=sources.push(['Moonshot AI','Kimi K3.2 Flash API quickstart','https://platform.kimi.ai/docs/guide/kimi-k3-2-flash-quickstart',null,'2026-12-29']);
    const ref4=sources.push(['Moonshot AI','Kimi K3.2 Flash pricing and access','https://www.kimi.ai/resources/kimi-k3-2-flash-pricing',null,'2026-12-29']);
    models.push(['moonshotai-kimi-k3-2-flash','Kimi K3.2 Flash','Kimi K3','moonshotai/kimi-k3.2-flash',['text','code'],'Hosted API','Moonshot documents first-party access to kimi-k3.2-flash with a 1,048,576-token context, reasoning, image and video input and usage-based billing. Vercel AI Gateway and OpenRouter also list the model.',[ref1,ref2,ref3,ref4],'Hosted model release',{status:'available',surface:'Kimi API Platform, Vercel AI Gateway and OpenRouter',identifiers:['kimi-k3.2-flash'],benchmarkGap:true}]);
  }
  return {...p,sources,models,categories};
}
export const benchmarkProviders=profileSpecs.map(([id,title,organization,categories,summary,records])=>{
 const sources=[],models=records.map(([mid,t,url,desc])=>makeRecord(organization,sources,mid,t,title,url,desc,categories));
 const refs=sources.map((_,i)=>i+1), isImage=id==='recraft';
 return {id,title,organization,verified:checked,categories,related:isImage?['ideogram','black-forest-labs']:['openai','google'],lead:[summary,refs],sources,background:[summary,refs],technology:[isImage?'The release records distinguish generation quality, speed and raster/vector capabilities.':'The named releases and checkpoints are distinct from their tested settings and model-serving products.',refs],access:['Review the exact publisher record for current model distribution or product access. A benchmark result does not establish a usable endpoint or license.',refs],workflow:[isImage?'Compare consistent briefs across named model versions and inspect the output in the destination design tool.':'Record the named model version and any reasoning or tool-use configuration before testing on the same fixed fixture.'],prompt:isImage?'Generate a simple product concept from a short design brief, keeping the requested aspect ratio and layout.':'Summarize the supplied text and state the evidence supporting each claim.',check:isImage?'Compare composition, geometry, text accuracy and file format against the brief.':'Check the answer against the supplied facts; inspect missing or unsupported claims.',models};
});
export const benchmarkProviderAudits=Object.fromEntries(benchmarkProviders.map(p=>[p.id,{scope:'Publisher model and release records for benchmark-identified families',urls:p.sources.map(s=>s[2]),gap:'Verify exact current API identifiers, model licensing and earlier checkpoint histories.'}]));
const aliases={
'openai':{'GPT-5.2 Chat (20260210)':'gpt-5-2-chat-latest','ChatGPT-4o Latest (20250326)':'chatgpt-4o-latest','GPT-4.5 Preview (2025-02-27)':'gpt-4-5-preview','GPT-4 Turbo Preview (1106)':'gpt-4-1106-preview','GPT-4 Turbo Preview (0125)':'gpt-4-0125-preview'},
'anthropic':{'Claude Opus 4.5 (High, 32K, 20251101)':'claude-opus-4-5-20251101','Claude Sonnet 4.5 (High, 32K, 20250929)':'claude-sonnet-4-5-20250929','Claude Opus 4.1 (Thinking 16K, 20250805)':'claude-opus-4-1-20250805','Claude Opus 4 (Thinking 16K, 20250514)':'claude-opus-4-20250514','Claude Sonnet 4 (Thinking 32K, 20250514)':'claude-sonnet-4-20250514','Claude 3.7 Sonnet (Thinking 32K, 20250219)':'claude-3-7-sonnet-20250219','Claude Opus 4.5 (Search)':'claude-opus-4-5-20251101','Claude Sonnet 4.5 (Search)':'claude-sonnet-4-5-20250929','Claude Opus 4.1 (Search)':'claude-opus-4-1-20250805','Claude Opus 4 (Search)':'claude-opus-4-20250514'},
'google':{'Gemini 3 Pro':'gemini-3-pro-preview','Gemini 3 Pro (Grounding)':'gemini-3-pro-preview','Gemini 3.1 Pro (Grounding)':'gemini-3-1-pro','Gemini 2.5 Pro (Grounding)':'gemini-2-5-pro','Gemini 3 Pro Image (nano-banana-pro, 2K)':'gemini-3-pro-image','Gemini 3.1 Flash Image (nano-banana-2, Web Search)':'gemini-3-1-flash-image','Gemini 3.1 Flash-Lite Image (nano-banana-2-lite)':'gemini-3-1-flash-lite-image'},
'meta':{'Llama 3.1 405B Instruct (BF16)':'meta-llama-llama-3-1-405b-instruct','Llama 3.1 405B Instruct (FP8)':'meta-llama-llama-3-1-405b-instruct','Llama 3 70B Instruct':'meta-llama-meta-llama-3-70b-instruct','Llama 3 8B Instruct':'meta-llama-meta-llama-3-8b-instruct','Code Llama 34B Instruct':'meta-llama-codellama-34b-instruct-hf','Code Llama 70B Instruct':'meta-llama-codellama-70b-instruct-hf'},
'mistral':{'Mistral Medium 3.1 (2508)':'mistral-medium-2508','Mistral Medium 3 (2505)':'mistral-medium-2505','Mistral Small 3.2 (2506)':'mistral-small-2506','Mistral Small 3.1 24B Instruct (2503)':'mistral-small-2503','Mistral Large 2 (2407)':'mistral-large-2407','Mistral Small 24B Instruct (2501)':'mistral-small-2501'},
'xai':{'Grok 4.20 Beta (Reasoning, 0309)':'grok-4-20-0309-reasoning','Grok 4.20 Multi-Agent Beta (0309)':'grok-4-20-multi-agent-0309'},
'deepseek':{'DeepSeek-V4-Pro (High, 20260813)':'deepseek-ai-deepseek-v4-pro-0813','DeepSeek-V4.1-Flash-20261214 (Max)':'deepseek-ai-deepseek-v4-1-flash-1214','DeepSeek-V4.1-Flash-20261017 (Max)':'deepseek-ai-deepseek-v4-1-flash-1017'},
'cohere':{'Aya Expanse 32B':'c4ai-aya-expanse-32b','Aya Expanse 8B':'c4ai-aya-expanse-8b','Aya Vision 32B':'c4ai-aya-vision-32b'},
'nvidia':{'Llama 3.1 Nemotron 70B Instruct':'nvidia-llama-3-1-nemotron-70b-instruct-hf'},
'moonshot':{'Kimi K2.5 (Instant)':'moonshotai-kimi-k2-5'},
'alibaba':{'Qwen-Image (Prompt Extend)':'qwen-qwen-image'},
'amazon':{'Amazon Nova Pro 1.0':'amazon-nova-pro-v1-0','Amazon Nova Lite 1.0':'amazon-nova-lite-v1-0','Amazon Nova Micro 1.0':'amazon-nova-micro-v1-0'},
'black-forest-labs':{'FLUX.1 [dev] (FP8)':'black-forest-labs-flux-1-dev'},
'runway':{'Runway Gen-4.5':'gen-4-5','Runway Gen-4 Turbo':'gen4-turbo'},
'luma':{'Luma Ray2':'ray-2'},'ideogram':{'Ideogram 4.0 (Quality)':'ideogram-4','Ideogram 3.0 (Quality)':'ideogram-3'},
'allen-ai':{'Tulu 2 DPO 70B':'allenai-tulu-2-dpo-70b'}
};
const other={'GPT-4':'gpt-4','GLM 5':'zai-org-glm-5','Kimi K2.5':'moonshotai-kimi-k2-5','GLM-4.6':'zai-org-glm-4-6','GLM-4.5':'zai-org-glm-4-5','Kimi K2 Thinking':'moonshotai-kimi-k2-thinking','Claude 3.7 Sonnet (20250219)':'claude-3-7-sonnet-20250219','Kimi K2 Instruct':'moonshotai-kimi-k2-instruct'};
const owners={'bfl':'black-forest-labs','allenai':'allen-ai','allenai-uw':'allen-ai','microsoft-ai':'microsoft','luma-ai':'luma','kling':'kuaishou','zai':'z-ai','inception':'inception-ai','arcee':'arcee-ai'};
const norm=s=>String(s).toLowerCase().replace(/[^a-z0-9]/g,'');
export function reconcileBenchmarkModels(benchmarks,providers){
 const index=new Map(),known=new Set(),exact=new Map();
 function add(key,id){const v=index.get(key)??new Set();v.add(id);index.set(key,v);}
 function addExact(key,id){const v=exact.get(key)??new Set();v.add(id);exact.set(key,v);}
 function resolve(map,key){const v=map.get(key);return v?.size===1?[...v][0]:null;}
 for(const p of providers)for(const m of p.models){
  known.add(m[0]);
  for(const s of [m[0],m[1],m[3],...m[3].split('/').slice(1),...(m[9]?.identifiers??[])])if(s)add(p.id+'|'+norm(s),m[0]);
  for(const s of [m[3],...(m[9]?.identifiers??[])])if(s)addExact(s.toLowerCase(),m[0]);
 }
 return benchmarks.map(b=>({...b,rows:b.rows.map(r=>{
  if(r[1])return r;
  let id=resolve(exact,r[0].toLowerCase());
  if(b.id.startsWith('arena-')){
   const raw=r[4].split(' · ')[0],owner=owners[raw]??raw;
   id=aliases[owner]?.[r[0]]??resolve(index,owner+'|'+norm(r[0]));
   if(!id){
    const m=r[0].match(/^(.*?)\s*\(([^)]*)\)$/);
    if(m&&/^(?:(?:max|x?high|medium|low|minimal|thinking|reasoning|non-thinking|non-reasoning|instant|no thinking|extended thinking|standard|search|grounding|codex harness)(?:,\s*(?:codex harness|non-reasoning|\d+k|\d+ tokens))?)$/i.test(m[2]))id=resolve(index,owner+'|'+norm(m[1]));
   }
  }else if(b.id.startsWith('swe-original')||b.id.startsWith('wildguardtest-')) id=other[r[0]]??id;
  return id&&known.has(id)?[r[0],id,...r.slice(2)]:r;
 })}));
}
