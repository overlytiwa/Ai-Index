"""Import model identity and publisher task labels from reviewed registry captures."""
from collections import defaultdict
from datetime import date
import json
from pathlib import Path
import re
import sys
from urllib.parse import quote

directory = Path(sys.argv[1])
output = Path(sys.argv[2])
checked = date.fromisoformat(sys.argv[3]).isoformat()

# Exact owner and optional project filters. The input name documents the
# captured query. A publisher's tags label a repository, not a serving API.
queries = [
    ('meta','Meta','meta-llama','hf-meta',''),
    ('deepseek','DeepSeek','deepseek-ai','hf-deepseek',''),
    ('alibaba','Qwen team','Qwen','hf-qwen',''),
    ('alibaba','Wan team','Wan-AI','hf-wan',''),
    ('google','Google','google','hf-google-gemma','gemma'),
    ('microsoft','Microsoft','microsoft','hf-microsoft-phi','phi'),
    ('black-forest-labs','Black Forest Labs','black-forest-labs','hf-bfl',''),
    ('stability-ai','Stability AI','stabilityai','hf-stability',''),
    ('tencent','Tencent','tencent','hf-tencent',''),
    ('minimax','MiniMax','MiniMaxAI','hf-minimax',''),
    ('amazon','Amazon','amazon','hf-amazon',''),
    ('amazon','AutoGluon','autogluon','hf-autogluon-chronos','chronos'),
    ('salesforce','Salesforce','Salesforce','hf-salesforce',''),
    ('prior-labs','Prior Labs','Prior-Labs','hf-prior',''),
    ('nvidia','NVIDIA','nvidia','hf-nvidia-groot','gr00t'),
    ('nvidia','NVIDIA','nvidia','hf-nvidia-nemotron','nemotron'),
    ('nvidia','NVIDIA','nvidia','hf-nvidia-cosmos','cosmos'),
    ('physical-intelligence','Physical Intelligence','Physical-Intelligence','hf-physical',''),
    ('ibm','IBM','ibm-granite','hf-ibm',''),
    ('allen-ai','Allen Institute for AI','allenai','hf-allenai',''),
    ('moonshot','Moonshot AI','moonshotai','hf-moonshot',''),
    ('z-ai','Z.ai','zai-org','hf-zai',''),
]

task_map = {
    'text-generation':['text'], 'text2text-generation':['text'],
    'image-text-to-text':['text'], 'question-answering':['text'],
    'visual-question-answering':['text'], 'video-text-to-text':['text'],
    'fill-mask':['text'], 'translation':['text'], 'summarization':['text'],
    'token-classification':['text'], 'audio-text-to-text':['audio','text'],
    'document-question-answering':['documents'], 'image-to-text':['documents'],
    'visual-document-retrieval':['documents','retrieval'],
    'text-to-image':['image'], 'image-to-image':['image'],
    'image-text-to-image':['image'], 'unconditional-image-generation':['image'],
    'text-to-video':['video'], 'image-to-video':['video'],
    'image-text-to-video':['video'], 'video-to-video':['video'],
    'text-to-audio':['audio'], 'audio-to-audio':['audio'],
    'text-to-speech':['audio'], 'automatic-speech-recognition':['audio'],
    'text-to-3d':['3d'], 'image-to-3d':['3d'],
    'feature-extraction':['retrieval'], 'image-feature-extraction':['retrieval'],
    'sentence-similarity':['retrieval'], 'text-ranking':['retrieval'],
    'time-series-forecasting':['forecasting'], 'tabular-classification':['tabular'],
    'tabular-regression':['tabular'], 'robotics':['robotics'],
}
# Map published families before applying inferred title prefixes.
families = [
    (r'^qwen[-_.]?\d+(?:\.\d+)?','Qwen'),
    (r'^wan','Wan'), (r'^phi','Phi'), (r'llama-guard','Llama Guard'),
    (r'^code.?llama','Code Llama'), (r'llama','Llama'), (r'^gemma','Gemma'),
    (r'^timesfm','TimesFM'), (r'^deepseek-r1','DeepSeek R1'),
    (r'^deepseek-v4','DeepSeek V4'), (r'^deepseek-v3','DeepSeek V3'),
    (r'^deepseek-coder','DeepSeek Coder'), (r'^deepseek-ocr','DeepSeek OCR'),
    (r'^janus','Janus'), (r'^flux','FLUX'),
    (r'^stable-diffusion|^sdxl','Stable Diffusion'),
    (r'^stable-video','Stable Video'), (r'^stable-audio','Stable Audio'),
    (r'^stablelm','Stable LM'), (r'^(?:stable-zero123|stable-fast-3d|stable-point-aware)','Stability 3D'),
    (r'^hunyuan3d','Hunyuan3D'), (r'^hunyuan.video','Hunyuan Video'), (r'^hy[0-9]|^hunyuan','Hunyuan'),
    (r'^minimax-m\d','MiniMax M'), (r'^minimax-h','MiniMax H'),
    (r'^chronos','Chronos'), (r'^moirai','Moirai'), (r'^codegen','CodeGen'),
    (r'^blip','BLIP'), (r'^tabpfn','TabPFN'), (r'^groot','Isaac GR00T'),
    (r'nemotron','Nemotron'), (r'^cosmos','Cosmos'), (r'^granite','Granite'),
    (r'^olmo','OLMo'), (r'^molmo','Molmo'), (r'^kimi','Kimi'), (r'^glm','GLM'),
]
packaging = re.compile(r'[-_](fp8(?:-dynamic)?|int4|int8|awq|gptq(?:-int[48])?|gguf|onnx|mlx|comfy|mxfp4|nvfp4)$',re.I)
known_links = {
    'Qwen/Qwen3-8B':'Qwen/Qwen3-8B',
    'deepseek-ai/DeepSeek-V4-Pro':'deepseek-v4-pro',
    'deepseek-ai/DeepSeek-V4-Flash':'deepseek-v4-flash',
    'MiniMaxAI/MiniMax-M2.7':'MiniMax-M2.7',
    'tencent/Hunyuan3D-2.1':None,
    'autogluon/chronos-2':'autogluon/chronos-2',
}


def classify(name, tag):
    low=name.lower()
    if any(w in low for w in ('llama-guard','shieldgemma','prompt-guard')):
        return ['moderation']
    if re.search(r'(?:^|[-_])(codestral|codegen|deepseek-coder|codellama|coder)(?:[-_0-9.]|$)',low):
        return ['code']
    if 'rerank' in low or 'embedding' in low:
        return ['retrieval']
    if 'ocr' in low or 'document' in low:
        return ['documents']
    if 'tabpfn' in low:
        return ['tabular']
    if re.match(r'(chronos|moirai|timesfm)',low):
        return ['forecasting']
    if tag=='text-classification':
        return ['text']
    return task_map.get(tag)


out=defaultdict(list)
for key,publisher,owner,capture,search in queries:
    file=directory/capture
    if not file.exists():
        print('Missing capture:',capture)
        continue
    docs=json.loads(file.read_text())
    relevant={}
    for item in docs:
        identifier=item.get('id','')
        if identifier.partition('/')[0]!=owner or item.get('private') is True:
            continue
        name=identifier.partition('/')[2]
        tasks=classify(name,item.get('pipeline_tag'))
        if tasks:
            relevant[identifier.lower()]=(item,name,tasks)
    variants=defaultdict(list)
    for identifier,(_,name,_) in relevant.items():
        base=owner.lower()+'/'+packaging.sub('',name).lower()
        if identifier!=base and base in relevant:
            variants[base].append(identifier)
    merged={x for children in variants.values() for x in children}
    ref=[publisher,'Publisher checkpoint registry',f'https://huggingface.co/{owner}/models?search={quote(search)}' if search
         else f'https://huggingface.co/{owner}/models',None,checked]
    groups=defaultdict(list)
    for identifier,(item,name,tasks) in relevant.items():
        if identifier in merged or (item['id'] in known_links and known_links[item['id']] is None):
            continue
        family=next((family for regex,family in families if re.search(regex,name,re.I)),publisher+' checkpoint releases')
        alternatives=[relevant[v][0]['id'] for v in variants[identifier]]
        primary=known_links.get(item['id'],item['id'])
        if primary!=item['id']:
            alternatives.insert(0,item['id'])
        repository='https://huggingface.co/'+quote(item['id'],safe='/')
        metadata={'kind':'Checkpoint repository','recordUrl':repository}
        if item.get('pipeline_tag'):
            metadata['publisherTask'] = item['pipeline_tag']
        if item.get('library_name'):
            metadata['publisherLibrary'] = item['library_name']
        if item.get('createdAt'):
            metadata['registryDate']=item['createdAt'][:10]
        groups[tuple(tasks)].append([primary,name,family,'unknown',None,sorted(alternatives),
            f'The {publisher} publisher registry lists this checkpoint repository. Consult its model card for access conditions and supported uses.',metadata])
    for tasks,entries in groups.items():
        out[key].append([ref,list(tasks),'Publisher checkpoint registry',
                         'Publisher repository; hosted availability not assessed',sorted(entries,key=lambda v:v[0].lower())])
    print(key,capture,len(docs),'retrieved',len(relevant)-len(merged),'categorized',len(merged),'packaging variants')
output.write_text('export const checkpoints = '+json.dumps(dict(out),ensure_ascii=False,indent=2)+';\n')
