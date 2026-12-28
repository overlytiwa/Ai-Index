const base = 'https://huggingface.co/OpenMOSS-Team/';
const recipe = (id,title,input,output,prerequisites,steps,text,check,limits) => ({
  title,input,output,prerequisites,steps,example:{label:'Documented inference workflow (not executed here)',code:true,text},check,limits,
  sources:[['OpenMOSS',id+' model card',base+id,null,'2026-12-28']]
});
export const openMossWorkflows = {
  mossSound:recipe('MOSS-SoundEffect-v2.0','Generate a short environmental sound','Text description and duration','Audio WAV file','Python 3.12, compatible CUDA GPU, publisher MOSS-TTS source.',[
    ['Install the runtime','Create a Python 3.12 environment. Clone https://github.com/OpenMOSS/MOSS-TTS.git and enter MOSS-TTS/moss_soundeffect_v2. Install with pip install --extra-index-url https://download.pytorch.org/whl/cu128 -e ".[torch-cu128]".'],
    ['Load the checkpoint','Use MossSoundEffectPipeline with the full repository identifier and the documented CUDA bfloat16 configuration.'],
    ['Generate and inspect','Use a short environmental prompt, set the duration and save the result. Listen for unwanted discontinuities and compare durations.']
  ],`import torch
from moss_soundeffect_v2 import MossSoundEffectPipeline
pipe = MossSoundEffectPipeline.from_pretrained("@model", torch_dtype=torch.bfloat16, device="cuda")
audio = pipe(prompt="Gentle rain on a window.", seconds=5, num_inference_steps=100, cfg_scale=4.0)
pipe.save_audio(audio, "out.wav")`,'Review the WAV duration and listen to the sound at a comfortable volume.','GPU memory and runtime vary; no free hosted service is established.'),
  mossImage:recipe('MOSS-Image-SFT','Generate an image with the supervised checkpoint','Text prompt, size and generation settings','Image file','CUDA-capable hardware; inspect the publisher custom pipeline code before enabling trust_remote_code.',[
    ['Install dependencies','Install diffusers>=0.38, transformers>=5.3, accelerate>=1.10, safetensors>=0.6 and Pillow>=10 in an isolated environment.'],
    ['Load the documented custom pipeline','Select the exact checkpoint and set the default and VAE dtypes as shown.'],
    ['Generate a controlled fixture','Use one simple prompt, fixed dimensions and a seed. Save the first image and compare outputs when changing one setting.']
  ],`import torch
from diffusers import DiffusionPipeline
pipe = DiffusionPipeline.from_pretrained("@model", custom_pipeline="pipeline_moss_image", trust_remote_code=True, torch_dtype={"default":torch.bfloat16,"vae":torch.float32})
pipe.scheduler = type(pipe.scheduler).from_config(pipe.scheduler.config)
pipe.to("cuda")
image = pipe("A small ceramic cup on a plain table.", height=1024, width=1024, num_inference_steps=50, guidance_scale=3.0, uncond_skip_layers=[22], generator=torch.Generator("cpu").manual_seed(42)).images[0]
image.save("cup.png")`,'Confirm the dimensions and inspect geometry and prompt adherence.','The source example is specific to the SFT checkpoint and custom pipeline. Compute costs and memory depend on local hardware.'),
  mossDiarize:recipe('MOSS-Transcribe-Diarize','Transcribe speech with speaker labels','An authorized local audio recording','Transcript segments with timestamps and speaker identifiers','Python 3.12 and publisher inference repository; CUDA where available.',[
    ['Install the project','Clone https://github.com/OpenMOSS/MOSS-Transcribe-Diarize.git. Install torch and torchaudio from the compatible PyTorch wheel index (the card demonstrates CUDA 12.8), then pip install -e .'],
    ['Load model and processor','Inspect custom code, choose the device and use the card inference helpers.'],
    ['Run and parse','Use a recording whose transcript you know and parse the response into segments.']
  ],`import torch
from transformers import AutoModelForCausalLM, AutoProcessor
from moss_transcribe_diarize import parse_transcript
from moss_transcribe_diarize.inference_utils import build_transcription_messages, generate_transcription, resolve_device
device = resolve_device("auto")
dtype = torch.bfloat16 if device.type == "cuda" else torch.float32
model = AutoModelForCausalLM.from_pretrained("@model", trust_remote_code=True, dtype="auto", attn_implementation="sdpa").to(dtype=dtype).to(device).eval()
processor = AutoProcessor.from_pretrained("@model", trust_remote_code=True)
messages = build_transcription_messages("audio.wav")
result = generate_transcription(model, processor, messages, max_new_tokens=2048, do_sample=False, device=device, dtype=dtype)
for segment in parse_transcript(result["text"]):
    print(segment.start, segment.end, segment.speaker, segment.text)`,'Compare words, speaker changes, and segment boundaries with the known transcript.','Speaker IDs are not identity verification; audio should be authorized and evaluation depends on the recording.'),
  mossVL:recipe('MOSS-VL-Instruct-0708','Describe a local image with the visual model','Authorized image and text query','Text describing the image','Python 3.12, MOSS-VL repository and compatible GPU/Flash Attention installation.',[
    ['Install from the publisher','Clone https://github.com/OpenMOSS/MOSS-VL.git and install the requirements with pip install -i https://pypi.org/simple --no-build-isolation -r requirements.txt.'],
    ['Load the exact model','Review the custom model implementation. Load the processor and model using the documented settings.'],
    ['Inspect a test image','Use a small known image with a precise question. Run the offline image method, then compare the response to the visible image.']
  ],`import torch
from transformers import AutoProcessor, AutoModelForCausalLM
processor = AutoProcessor.from_pretrained("@model", trust_remote_code=True, frame_extract_num_threads=1)
model = AutoModelForCausalLM.from_pretrained("@model", trust_remote_code=True, device_map="auto", torch_dtype=torch.bfloat16, attn_implementation="flash_attention_2")
result = model.offline_image_generate(processor, prompt="Describe this image.", image="fixture.jpg", shortest_edge=4096, longest_edge=16777216, multi_image_max_pixels=201326592, patch_size=16, temporal_patch_size=1, merge_size=2, image_mean=[.5,.5,.5], image_std=[.5,.5,.5], max_new_tokens=256, temperature=1.0, top_k=50, top_p=1.0, repetition_penalty=1.0, do_sample=False, vision_chunked_length=64)
print(result)`,'Review incorrect objects, omitted details and invented information against the image.','This guide refers to the named full checkpoint, not all precision variants. Hardware and dependencies may constrain use.')
};
export const openMossRules = [
  ['mossSound',m=>m.id==='openmoss-team-moss-soundeffect-v2-0'],
  ['mossImage',m=>m.id==='openmoss-team-moss-image-sft'],
  ['mossDiarize',m=>m.id==='openmoss-team-moss-transcribe-diarize'],
  ['mossVL',m=>m.id==='openmoss-team-moss-vl-instruct-0708'],
];
