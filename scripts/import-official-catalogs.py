"""Normalize reviewed Markdown source captures into checked-in catalog data.

Supply dated, unmodified Markdown captures in an external directory. Review
the output and source changes before committing. No network access is used.
"""
from collections import defaultdict
from datetime import date, datetime
import json
from pathlib import Path
import re
import sys

captures = Path(sys.argv[1])
output = Path(sys.argv[2])
checked = date.fromisoformat(sys.argv[3])
groups = defaultdict(dict)


def text(file):
    return (captures / file).read_text()


def rows(doc):
    area = ''
    for line in doc.splitlines():
        if line.startswith('## '):
            area = line.removeprefix('## ')
        if line.startswith('|'):
            yield area, [part.strip() for part in line.strip('|').split('|')]


def iso(value):
    m = re.search(r'[A-Za-z]+ \d{1,2}, \d{4}', value)
    if not m:
        return None
    for fmt in ('%b %d, %Y', '%B %d, %Y'):
        try:
            return datetime.strptime(m.group(), fmt).date().isoformat()
        except ValueError:
            continue
    raise ValueError(value)


def source(name, title, url):
    return (name, title, url, None, checked.isoformat())


def put(provider, reference, tasks, surface, record):
    groups[provider].setdefault((reference, tuple(tasks), surface), []).append(record)


def add(provider, ref, tasks, surface, identifier, title, family, status,
        shutdown=None, alternate=None, detail=None, kind=None):
    row = [identifier, title, family, status, shutdown, alternate or [], detail]
    if kind:
        row.append({'kind':kind})
    put(provider, ref, tasks, surface, row)


def code(cell):
    return re.findall(r'`([a-zA-Z0-9][a-zA-Z0-9_.-]*)`', cell)


def openai_tasks(identifier):
    if 'moderation' in identifier:
        return ['moderation'], 'OpenAI moderation'
    if identifier.startswith(('dall-e','sora','gpt-image','chatgpt-image')):
        if identifier.startswith('sora'):
            return ['video'], 'Sora'
        return ['image'], 'DALL·E' if identifier.startswith('dall-e') else 'GPT Image'
    if any(s in identifier for s in ('audio','transcribe','whisper','realtime','gpt-live','tts')):
        return ['audio'], 'OpenAI audio'
    if any(s in identifier for s in ('embedding','-similarity-','-search-')) and 'preview' not in identifier:
        return ['retrieval'], 'OpenAI embeddings'
    if 'codex' in identifier:
        return ['code'], 'Codex'
    if identifier.startswith(('o1','o3','o4')):
        return ['text'], 'OpenAI reasoning models'
    return ['text'], 'GPT' if 'gpt' in identifier else 'OpenAI models'


oa_index = source('OpenAI','API model index','https://developers.openai.com/api/docs/models/all')
oa_retire = source('OpenAI','API model deprecations','https://developers.openai.com/api/docs/deprecations')
openai = {}
for area, cells in rows(text('oa-dep')):
    if area not in ('Past deprecations', 'Upcoming deprecations') or len(cells)<3:
        continue
    day=iso(cells[0])
    ids=code(cells[1])
    # Ignore feature shutdowns and organization-specific training access.
    if not day or not ids or 'New fine-tuning' in cells[1] or 'Earliest estimate' in cells[0]:
        continue
    ids=[i for i in ids if re.match(r'^(?:gpt|chatgpt|o[134]|ft-|codex|computer-use|dall-e|sora|tts|whisper|davinci|babbage|ada|curie|text-|code-)',i)]
    if not ids:
        continue
    primary=min(ids,key=len)
    status='retired' if date.fromisoformat(day)<=checked else 'deprecated'
    if primary in openai:
        prior=openai[primary]
        # A confirmed dated shutdown takes precedence over an older estimate.
        if prior[0] == 'retired':
            continue
    openai[primary]=(status,day,[i for i in ids if i!=primary])
section=''
title_by_id={}
for line in text('oa-models').splitlines():
    if line.startswith('## '):
        section=line[3:]
    m=re.match(r'- \[([^\]]+)\]\(/api/docs/models/([^.)]+(?:\.[^.)]+)*)\.md\):\s*(.*)',line)
    if not m:
        continue
    title,identifier,blurb=m.groups()
    title_by_id[identifier]=title
    if identifier in openai or any(identifier in aliases for _,_,aliases in openai.values()):
        continue
    tasks,family=openai_tasks(identifier)
    status='retired' if blurb.startswith('Shut down.') else 'deprecated' if blurb.startswith('Deprecated.') else 'available'
    if section=='ChatGPT models':
        status='unknown'
    surface = 'Published checkpoints' if section=='Open-weight models' else 'OpenAI API'
    kind = 'Routing alias' if identifier.endswith('-latest') and re.search(r'\blatest\b|\balias\b',blurb,re.I) else None
    add('openai',oa_index,tasks,surface,identifier,title,family,status,kind=kind)
for identifier,(status,day,aliases) in openai.items():
    tasks,family=openai_tasks(identifier)
    add('openai',oa_retire,tasks,'OpenAI API',identifier,title_by_id.get(identifier,identifier),family,status,day,aliases,
        'OpenAI lists this identifier on its API deprecation timeline. The date applies to the documented API surface.')

claude = source('Anthropic','Claude model lifecycle table and history','https://platform.claude.com/docs/en/about-claude/model-deprecations')
claude_rows={}
for area,cells in rows(text('claude-dep')):
    first=cells[0].strip('`')
    if area=='Model status' and first.startswith('claude-') and len(cells)>=4:
        state={'Active':'available','Deprecated':'deprecated','Retired':'retired'}.get(cells[1],'unknown')
        day=iso(cells[3]) if state in ('retired','deprecated') else None
        claude_rows[first]=(state,day)
    elif area=='Deprecation history' and iso(first) and len(cells)>=2:
        for identifier in code(cells[1]):
            if identifier.startswith('claude-') and identifier not in claude_rows:
                day=iso(first)
                claude_rows[identifier]=('retired' if date.fromisoformat(day)<=checked else 'deprecated',day)
for identifier,(state,day) in claude_rows.items():
    family=next(('Claude '+word.title() for word in ('opus','sonnet','haiku','instant','mythos','fable') if word in identifier),'Claude')
    add('anthropic',claude,['text'],'Anthropic lifecycle table; partner schedules can differ',
        identifier,identifier,family,state,day)

mistral=source('Mistral AI','Developer catalog and retirement table','https://docs.mistral.ai/models')
def mistral_tasks(name,path,area):
    source_text=(name+' '+path+' '+area).lower()
    for terms,tasks,family in [
        (('embed','clipstral'),['retrieval'],'Mistral embeddings'),
        (('timestral',),['forecasting'],'Timestral'),
        (('ocr',),['text','documents'],'Mistral OCR'),
        (('voxtral',),['audio'],'Voxtral'),
        (('moderation','shieldstral'),['moderation'],'Mistral moderation'),
        (('devstral','codestral','leanstral'),['code'],'Mistral code models'),
        (('crashstral','crash-dynamics'),['scientific'],'Crashstral'),
    ]:
        if any(term in source_text for term in terms):
            return tasks,family
    return ['text'], next((f for f in ('Mistral Large','Mistral Medium','Mistral Small','Ministral','Magistral','Mixtral') if name.startswith(f)),'Mistral')
def third_party(path):
    return path.startswith(('/models/zai-', '/models/deepseek-', '/models/qwen-', '/models/kimi-'))
past=set()
for _,cells in rows(text('mistral')):
    if len(cells)<6:
        continue
    m=re.fullmatch(r'\[([^\]]+)\]\((/models/[^)]+)\)',cells[0])
    if not m or third_party(m[2]):
        continue
    ids=code(cells[2])
    if not ids:
        continue
    identifier=ids[0]
    past.add(identifier)
    day=cells[4] if re.fullmatch(r'\d{4}-\d{2}-\d{2}',cells[4]) else None
    status='retired' if day and date.fromisoformat(day)<=checked else 'deprecated'
    tasks,family=mistral_tasks(m[1],m[2],'')
    add('mistral',mistral,tasks,'Mistral API',identifier,m[1],family,status,day,ids[1:])
area=''
mistral_seen=set()
for line in text('mistral').split('## Deprecated & retired models',1)[0].splitlines():
    if line.startswith('## '):
        area=line[3:]
    m=re.match(r'- \[([^\]]+)\]\((/models/[^)]+)\)(.*)',line)
    if not m or third_party(m[2]) or 'third-party' in m[3].lower():
        continue
    title,path,rest=m.groups()
    ids=code(rest.split('):',1)[0])
    if not ids:
        if not re.search(r'(Timestral 1\.0|Shieldstral|Mathstral|Mistral Next)',title):
            continue
        ids=[Path(path).stem]
    identifier=ids[0]
    if identifier in mistral_seen or identifier in past:
        continue
    mistral_seen.add(identifier)
    tasks,family=mistral_tasks(title,path,area)
    state='research' if 'research' in rest.lower() or 'prototype' in rest.lower() else 'available'
    add('mistral',mistral,tasks,'Mistral model reference',identifier,title,family,state,alternate=ids[1:])

eleven=source('ElevenLabs','Model overview and deprecation notes','https://elevenlabs.io/docs/overview/models')
for area,cells in rows(text('eleven')):
    ids=code(cells[0])
    if not ids or len(cells)<2 or 'Models overview'!=area:
        continue
    identifier=ids[0]
    if not identifier.startswith(('eleven_','scribe_','music_')):
        continue
    name=identifier.replace('_',' ')
    family='Scribe' if identifier.startswith('scribe') else 'Eleven Music' if identifier.startswith('music_') else 'Eleven audio'
    if 'voice_changer' in identifier or '_sts_' in identifier:
        family='Eleven Voice Changer'
    status='deprecated' if '_sts_' in identifier or 'eleven_turbo_' in identifier else 'available'
    add('elevenlabs',eleven,['audio'],'ElevenLabs developer catalog',identifier,name,family,status)
for ident,title,family,status,day in [
    ('music_v1','Eleven Music v1','Eleven Music','deprecated','2027-01-31'),
    ('eleven_text_to_sound_v2','Eleven SFX v2','Eleven sound effects','deprecated','2027-03-01'),
    ('scribe_v3','Scribe v3','Scribe','available',None),
    ('scribe_v3_live','Scribe v3 Live','Scribe','available',None),
    ('scribe_v3_live_medical','Scribe v3 Live Medical','Scribe','available',None),
]:
    if f'`{ident}`' in text('eleven'):
        add('elevenlabs',eleven,['audio'],'ElevenLabs developer catalog',ident,title,family,status,day)

cohere=source('Cohere','Developer model catalog','https://docs.cohere.com/docs/models')
cohere_rows={}
for area,cells in rows(text('cohere')):
    if len(cells)<2 or not code(cells[0]):
        continue
    identifier=code(cells[0])[0]
    if identifier in cohere_rows:
        continue
    cat={'Command':['text'],'North':['text'],'Embed':['retrieval'],'Rerank':['retrieval'],
         'Parse':['documents'],'Audio':['audio'],'Aya':['text']}.get(area)
    if not cat or not re.match(r'^(?:command|embed|rerank|north|cohere-|aya|c4ai|transcribe|parse)',identifier,re.I):
        continue
    state='deprecated' if 'deprecated' in cells[1].lower() else 'available' if cells[1].lower()=='live' else 'unknown'
    description=' '.join(cells[2:])
    alias=re.search(r'Alias for `([^\x60]+)`',description,re.I)
    cohere_rows[identifier]=(cat,area,state,alias[1] if alias else None)
for identifier,(tasks,family,status,alias) in cohere_rows.items():
    if alias in cohere_rows:
        continue
    alternate=[other for other,(_,_,_,target) in cohere_rows.items() if target==identifier]
    add('cohere',cohere,tasks,'Cohere developer catalog',identifier,identifier,'Cohere '+family,status,alternate=alternate)

result={p:[[list(ref),list(tasks),surface,surface,sorted(data)] for (ref,tasks,surface),data in batches.items()]
        for p,batches in groups.items()}
output.write_text('export const foundation = '+json.dumps(result,ensure_ascii=False,indent=2)+';\n')
for p,batches in result.items():
    print(p,sum(len(item[4]) for item in batches))
