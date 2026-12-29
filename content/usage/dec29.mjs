const stamp='2026-12-29';
const ref=(p,t,u)=>[p,t,u,null,stamp];
const modelSource=m=>ref(m.provider.title,m.identifier+' model card',m.lifecycle.recordUrl);
const recipe=(title,input,output,prerequisites,steps,text,check,limits,sources,exact=true)=>({title,input,output,prerequisites,steps,example:{label:'Documented workflow (not executed here)',code:true,text},check,limits,sources,...(exact?{modelSource}:{})});
export const dec29Workflows={
  unimerge:recipe('Evaluate the merged checkpoint with Transformers','Text chat prompt','Generated response','Compatible Transformers, PyTorch and sufficient memory for the exact BF16 checkpoint. Review the exact repository license first.',[
   ['Choose the merged checkpoint','Select the named backbone and specialist mix. GGUF files in the repository are alternate precision formats, not a second trained model.'],['Load the processor and weights','Install the current compatible runtime in an isolated environment and use the exact repository identifier.'],['Evaluate a known question','Apply the model’s chat template, generate text, then remove the input tokens before decoding.']
  ],`import torch
from transformers import AutoProcessor, AutoModelForImageTextToText
name = '@model'
p = AutoProcessor.from_pretrained(name)
m = AutoModelForImageTextToText.from_pretrained(name, torch_dtype=torch.bfloat16, device_map='auto')
inputs = p.apply_chat_template([{'role':'user','content':[{'type':'text','text':'What is 7 plus 12?'}]}], add_generation_prompt=True, tokenize=True, return_dict=True, return_tensors='pt').to(m.device)
y = m.generate(**inputs,max_new_tokens=128)
print(p.batch_decode(y[:,inputs['input_ids'].shape[1]:],skip_special_tokens=True)[0])`,'Confirm 19, then evaluate different category tests against the same backbone.','This is a local checkpoint; memory depends on the chosen model size, output and context. Merged model evaluations are publisher-reported and do not establish all specialist capabilities.',[ref('inclusionAI','Uni-Merge toolkit','https://github.com/inclusionAI/Uni-merge')]),
  olmicro:recipe('Run a base language-model completion','Incomplete English text','Text continuation','Python, compatible CUDA GPU, PyTorch and Transformers. Inspect publisher code before enabling custom remote code.',[
   ['Install the tested package versions','Use torch==2.11.0, transformers>=5.12,<5.16 and flash-linear-attention==0.5.2 in an isolated environment.'],['Load the exact base checkpoint','Use the tokenizer and model from the exact repository. The model card also documents training branches; pin a branch when comparing intermediate results.'],['Run a completion','Pass a short unfinished sentence and decode the generated continuation.']
  ],`import torch
from transformers import AutoModelForCausalLM, AutoTokenizer
name='@model'
tok=AutoTokenizer.from_pretrained(name,trust_remote_code=True)
m=AutoModelForCausalLM.from_pretrained(name,trust_remote_code=True,dtype=torch.bfloat16).to('cuda')
x=tok('The capital of Japan is',return_tensors='pt').to('cuda')
y=m.generate(**x,max_new_tokens=20)
print(tok.decode(y[0]))`,'Check whether the continuation starts with Tokyo; compare the same tokens and settings across model sizes.','A base model is not instruction-tuned. CUDA memory depends on checkpoint size and sequence length; the faster kernels have their own requirements.',[ref('Ai2','Olmicro code and research','https://github.com/allenai/olmicro')]),
  science:recipe('Evaluate reasoning using the LLM-jp cookbook','Japanese or English research question','Generated text','Compatible Transformers/Accelerate and hardware for the exact checkpoint. Use its tokenizer rather than the separate OpenAI Harmony tokenizer.',[
   ['Prepare the runtime','Follow the linked cookbook and use the exact checkpoint. The LLM-jp-4.1 and science model are distinct training runs.'],['Build a templated request','Set reasoning effort to high for a science evaluation. The science card recommends temperature 0.6, top-p 0.95, top-k 20, and permits 65,536 total tokens.'],['Run a known-answer test','Use a short question and inspect the final answer. The example deliberately limits new tokens for a small smoke test.']
  ],`from transformers import AutoModelForCausalLM, AutoTokenizer
name='@model'
tok=AutoTokenizer.from_pretrained(name)
m=AutoModelForCausalLM.from_pretrained(name,device_map='auto')
x=tok.apply_chat_template([{'role':'user','content':'What is the area of a square with side length 5?'}],reasoning_effort='high',add_generation_prompt=True,return_tensors='pt',return_dict=True).to(m.device)
y=m.generate(**x,do_sample=True,temperature=0.6,top_p=0.95,top_k=20,max_new_tokens=512)
print(tok.decode(y[0,x['input_ids'].shape[-1]:],skip_special_tokens=True))`,'Check the answer is 25; for long reasoning tasks allow more generation budget and compare against trusted references.','Research checkpoint, not a hosted service or clinical/research authority. No production-safety validation is claimed.',[ref('LLM-jp','LLM-jp-4 cookbook','https://github.com/llm-jp/llm-jp-4-cookbook')]),
  sageDecision:recipe('Score structured candidate answers','State text, a decision schema and optional permitted image','Typed JSON answers with option probabilities','Python 3.12+, compatible PyTorch, Transformers and sufficient CUDA memory; download the exact repository, including inference.py.',[
   ['Prepare the checkpoint directory','Download the exact named model and inspect the packaged inference code. In that directory install its requirements.txt.'],['Load the decision engine','Import the local DecisionEngine and initialize it once; the documented interface reads weights from the selected directory.'],['Submit and inspect','Send one request with a state and question schema. Reuse the engine and inspect the returned answers.']
  ],`# From the exact downloaded checkpoint directory:
from inference import DecisionEngine
engine=DecisionEngine(device='cuda')
r=engine.predict({'state':'A parcel arrived two days late.','questions':{'category':{'type':'choice','instructions':'Choose the issue type.','criteria':{'shipping':'Delivery timing','billing':'Payment'}}}})
print(r['answers'])`,'Verify that the predicted category is shipping and compare probabilities for deliberately ambiguous examples.','Candidate scoring is not free-form generation. Calibration is publisher-specific; verify performance on your own held-out examples.',[ref('InternLM','Publisher model collection','https://huggingface.co/internlm/models')]),
  dtocr:recipe('Recognize text in a cropped document image','An authorized cropped document region','Recognized text or structured table/formula representation','Tested software versions: Transformers 5.9.0, Torch 2.10.0, Torchvision 0.25.0, Pillow 10.4 or later.',[
   ['Prepare an image','Use a clearly readable crop with a known transcript. Reduce very large inputs to at most 2048 pixels per side.'],['Load the checkpoint','Load the named image-to-text model and processor. Use the publisher’s documented task prompt for text, table or formula recognition.'],['Generate and decode','Apply the chat template, generate tokens, and decode only the generated portion. For whole-page PDF export use the separate DT-OCR layout pipeline.']
  ],`import torch
from PIL import Image
from transformers import AutoModelForImageTextToText, AutoProcessor
name='@model'
image=Image.open('crop.png').convert('RGB'); image.thumbnail((2048,2048))
device='cuda' if torch.cuda.is_available() else 'cpu'
p=AutoProcessor.from_pretrained(name)
m=AutoModelForImageTextToText.from_pretrained(name,dtype=torch.float32).to(device).eval()
messages=[{'role':'user','content':[{'type':'text','text':'Extract the text in the image.'},{'type':'image','image':image}]}]
prompt=p.apply_chat_template(messages,tokenize=False,add_generation_prompt=True,enable_thinking=False)
x=p(text=[prompt],images=[image],return_tensors='pt').to(device)
with torch.no_grad(): y=m.generate(**x,max_new_tokens=1024,do_sample=False)
print(p.batch_decode(y[:,x['input_ids'].shape[1]:],skip_special_tokens=True)[0])`,'Compare text, punctuation and numbers with the original crop.','The direct model does not detect page layout or stitch tables spanning multiple pages; the companion project provides block parsing.',[ref('Ant Digital Technologies','DT-OCR layout and recognition code','https://github.com/ant-research/DT-OCR')]),
  magi2:recipe('Prepare MAGI-2 for local inference','Authorized first-frame image and original description','Video file with accompanying sound','Non-commercial use unless written permission is obtained; official BF16 runtime requires eight GPUs with about 240GB memory each, roughly 965GB for the transformer and extra component storage.',[
   ['Check resources and license','Read the exact license and hardware requirements. Clone the official inference repository and use its documented dependency environment.'],['Stage models','Download each documented component into the correct ckpt subdirectory: base, TurboVAED, Qwen3.5 text encoder, Wan video VAE and EAR audio VAE.'],['Run a small documented clip','Use a permitted first-frame image and a brief original prompt. Keep the default settings and inspect the output file.']
  ],`# Within the prepared official MAGI-2 repository
# Place your own fixture.jpg and prompt.txt in the working directory.
torchrun --nproc_per_node=8 inference/pipeline/entry.py --image fixture.jpg --prompt-file prompt.txt --output output/`,'Inspect dimensions, continuity and audio/video alignment.','The example is for the full 482B checkpoint, not the smaller preview or third-party quantization. Commercial use requires written permission.',[ref('Sand.ai','MAGI-2 dependency setup and entry point','https://github.com/SandAI-org/MAGI-2')]),
  legacyStt:recipe('Transcribe speech through a documented legacy option','Authorized short WAV recording','Speech recognition JSON','Deepgram account, API key, compatible language and model access; review current rates before submitting.',[
   ['Select the model option','Use the exact legacy identifier and language listed in the model options table, not a guessed alias.'],['Set the API key','Keep the key in an environment variable and prepare a short authorized fixture with a known transcript.'],['Send the request','Use the pre-recorded endpoint and inspect the response. Compare recognized words with the source.']
  ],`curl -X POST 'https://api.deepgram.com/v1/listen?model=@model&language=en' -H "Authorization: Token $DEEPGRAM_API_KEY" -H 'Content-Type: audio/wav' --data-binary @sample.wav`,'Compare word accuracy, including numbers and names.','Availability may vary by customer. Whisper Cloud has separate concurrency and processing-time limits; other legacy terms should be verified in the account.',[ref('Deepgram','Exact model options and request example','https://developers.deepgram.com/docs/model'),ref('Deepgram','Supported models and languages','https://developers.deepgram.com/docs/models-languages-overview')],false)
};
export const dec29Rules=[['unimerge',m=>m.identifier.startsWith('inclusionAI/Uni-Merge-')],['olmicro',m=>/^allenai\/olmicro-.+-base$/.test(m.identifier)],['science',m=>/^llm-jp\/(sci-llm-jp-4-8b-thinking|llm-jp-4\.1-(33b|32b-a3b|8b)-thinking)$/.test(m.identifier)],['sageDecision',m=>m.identifier.startsWith('internlm/Sage-Decision-1.5-')],['dtocr',m=>m.identifier==='inclusionAI/DT-OCR-1.0'],['magi2',m=>m.identifier==='sand-ai/MAGI-2'],['legacyStt',m=>m.provider.id==='deepgram'&&/^(nova|enhanced|base|whisper)-(general|phonecall|meeting|voicemail|finance|conversationalai|video|tiny|base|small|medium|large)$/.test(m.identifier)]];
