const d='2027-01-01';
const ref=(repo)=>[repo.split('/')[0],'Exact checkpoint model card','https://huggingface.co/'+repo,null,d];
const make=(repo,title,input,output,prerequisites,steps,example,check,limits)=>({title,sources:[ref(repo)],input,output,prerequisites,steps,example:{label:'Documented workflow',code:false,text:example},check,limits});
const agnes=(repo,t,parallel,mem,version,extra)=>make(repo,'Serve '+t+' locally','Text and optional authorized visual inputs.','Generated text and supported tool-call output.','Compatible multi-GPU system, published weights, host memory and vLLM '+version+' with the model’s bundled plugin.',[
 ['Prepare the exact checkpoint','Read the model card and review the bundled custom code before loading it. Obtain the exact weights; ensure enough GPU and host memory.'],
 ['Start the local engine','Add the supplied vllm_plugin directory to PYTHONPATH and follow the card’s launch example. Begin with the recommended 8192-token starter context and bind to localhost.'],
 ['Check a request','Use the served-model name in a chat-completions request. Ask a small known-answer text or image question and compare the answer with the source.']
 ],'vllm serve "$PWD" --served-model-name '+t.toLowerCase().replaceAll(' ','-')+' --tensor-parallel-size '+parallel+' --max-model-len 8192 --trust-remote-code --host 127.0.0.1 --port 8000 '+extra,'Confirm the exact model loads and test words, tool output and image interpretation independently.','Publisher estimates '+mem+' before contextual memory. Longer sequences and visual inputs require additional capacity. Review license restrictions; this is a local guide, not a hosted price.');
const mir=(repo,base)=>make(repo,base?'Evaluate the pretrained MIR preview':'Run the tuned MIR research preview','Raw code completion or a text prompt.','Generated text.','Accept the gated repository conditions; B200 or B300 GPU, matching weight layout and vLLM 0.28.0 with bundled dsv4_ext.',[
 ['Install the publisher runtime','Use the inference directory and install the extension according to the official card. Review its local code first.'],
 ['Select decoding mode','Choose modes/ar for an autoregressive baseline or the documented block-diffusion/self-speculative export directory. Use one greedy request for canvas modes.'],
 ['Run a small fixture','Use the documented generate.py interface on the same prompt across modes. Record output and decode speed separately.']
 ],base?'python generate.py modes/ar --prompt "def is_even(n: int) -> bool:"':'python generate.py modes/ar --prompt "def is_even(n: int) -> bool:"','Run the proposed function on zero, odd and even integers; compare results across decoding modes.','Start at ≤16K tokens; '+(base?'this checkpoint has no instruction, preference or safety tuning.':'the tuned model was trained up to 64K but most testing was ≤16K; this research checkpoint has no safety tuning.'));
const minicpm=(repo,role)=>make(repo,'Use the '+repo.split('/')[1]+' checkpoint','Text '+(role==='base'?'completion prefix.':'messages or prompt.'),'Generated continuation.','Transformers >=5.6, PyTorch, Accelerate and compatible local compute.',[
 ['Load tokenizer and model','Use AutoTokenizer and AutoModelForCausalLM.from_pretrained with the exact repository ID. Select device and dtype appropriate to the hardware.'],
 ['Prepare input',role==='base'?'Tokenize a raw text prefix; this pretraining checkpoint is not a chat assistant.':'Apply the documented tokenizer chat template to the messages with the generation prompt.'],
 ['Generate and evaluate','Use the model generation interface and decode newly generated tokens. Compare with a known answer or expected continuation.']
 ],'Model: '+repo+'; '+(role==='base'?'Raw prefix: The prime factors of 12 are':'Prompt: Return the prime factors of 12.'),'Expect 2, 2 and 3 for the test. Record the actual generation and its decoding choices.','Maximum configured context does not establish usable memory or identical performance across checkpoints. '+(role==='base'?'Base weights require downstream alignment for chat.':role==='sft'?'This is the SFT training stage, not the final RL/OPD model.':'This is the final tuned checkpoint.'));
export const jan1Workflows={
 river:make('riverai-org/River-1-Base','Run River-1-Base for raw completion','Raw document/code prefix.','Text continuation.','Several terabytes of checkpoint storage and suitable multi-GPU compute; the publisher reference uses PyTorch 2.13, Transformers 5.11, safetensors 0.7 and Accelerate 1.13.',[
 ['Review runtime','Inspect the publisher’s self-contained reference implementation before enabling custom remote code. Confirm that the deployment has enough GPU and CPU memory and expert/tensor sharding.'],
 ['Load exact model and tokenizer','Use AutoTokenizer and AutoModelForCausalLM.from_pretrained with the repository or verified local copy. Follow the documented weight layout and numerical contract.'],
 ['Generate a short completion','Supply a raw prefix rather than an instruction chat; include the indicated BOS token if required by your protocol. Decode the newly produced tokens.']
 ],'Model riverai-org/River-1-Base; raw prefix: The following Python function adds two numbers:','Validate generated code with a simple test; record precision and context.','The BF16 files total roughly 5.32 TB. This is a pretraining checkpoint without instruction tuning. Do not assume single-device serving or compatibility with a generic runtime.'),
 mirTuned:mir('lablup/MIR-11B-preview',false),mirBase:mir('lablup/MIR-11B-base-preview',true),
 agnesFlash:agnes('Agnes-AI/Agnes-3.1-Flash','Agnes 3.1 Flash',2,'84 GB GPU and about 40 GB host n-gram memory','>=0.36 nightly',''),
 agnesPro:agnes('Agnes-AI/Agnes-3.1-Pro','Agnes 3.1 Pro',8,'345 GB GPU in BF16 and about 100 GB host n-gram memory','>=0.32','--engram-config \'{"cpu_offload":true}\''),
 miniFinal:minicpm('openbmb/MiniCPM5-1B','final'),
 miniSft:minicpm('openbmb/MiniCPM5-1B-SFT','sft'),
 miniBase:minicpm('openbmb/MiniCPM5-1B-Base','base'),
 xing:make('XingChen-AGI/Xing4.1-Flash','Call Xing4.1-Flash using the documented chat interface','User text and supported tool schemas.','Generated response or tool-call output.','An authorized API key and base URL for a provider offering the exact model; local deployment requires separate substantial compute.',[
 ['Configure a compatible client','Use an OpenAI-style client with your provider base URL and API key. Verify the model is listed in that account.'],
 ['Send one request','Use client.chat.completions.create with model Xing4.1-Flash and a short user message.'],
 ['Review output','Inspect returned text and tool arguments where enabled. Use a known answer or a test repository before authorizing changes.']
 ],'model="Xing4.1-Flash"; message="Describe what a web request returns when a resource does not exist."','Confirm the answer describes a 404 and distinguish request results from any assumptions.','Provider availability, fees and quotas are not verified here; compare actual model ID and account terms.'),
 merge:make('inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1','Run the ten-specialist Uni-Merge checkpoint','Authorized image and text prompt.','Generated text.','A compatible Transformers or documented vLLM environment and sufficient memory for the BF16 weights.',[
 ['Load model and processor','Use AutoProcessor.from_pretrained and AutoModelForImageTextToText.from_pretrained with the exact repository; the card specifies BF16 and device_map="auto".'],
 ['Prepare multimodal request','Apply the card’s chat template to a message containing the authorized source image and question.'],
 ['Generate and verify','Generate a short answer, decode it and compare with the visible image.']
 ],'Model inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1; question: What color is the circle in this image?','Use an image with a known color and check that the output matches.','Supported inference modes may differ by runtime. Quantized deployment formats are not independently trained models.'),
 dialect:make('XingChen-AGI/Xing-Audio-DialectASR','Transcribe dialect speech with Xing-Audio-DialectASR','An authorized short recording.','Transcription with dialect and optional timing information.','The publisher package, documented requirements and suitable GPU or supported runtime.',[
 ['Set up the checkpoint','Review and install the requirements from the exact repository.'],
 ['Create the speech model','Use XingAudioDialectASRModel from the documented xing_audio_dialectasr.model module with its required arguments.'],
 ['Run the example','Pass a short authorized recording following the publisher example; inspect recognized characters and timing details.']
 ],'from xing_audio_dialectasr.model import XingAudioDialectASRModel','Compare against a known transcript and check any dialect label separately.','Recognition quality varies by dialect and recording. The packaged language identification component is not separately counted.'),
 decision:make('XingChen-AGI/Xing-VL2.0-Decision-20261215','Classify a visual question using Xing-VL 2.0 Decision','One to four authorized images, a question and supplied answer choices.','Selected answer label/text and probabilities.','Exact repository, documented dependencies and compatible model hardware.',[
 ['Install the reference package','Follow the card’s requirements and load XingDecision from xing_decision.'],
 ['Describe a choice task','Set up a short question and a fixed list of alternatives. Use the card’s predict method with images, question and choices.'],
 ['Check classification','Compare the selected code and confidence to the correct choice.']
 ],'XingDecision(checkpoint=".").predict(images=..., question=..., choices=...)','Test a simple photo with one correct visible choice; inspect the returned selection and probabilities.','This is a classifier, not unrestricted text-generation or object-box output.')
};
export const jan1Rules=[
 ['river',m=>m.identifier==='riverai-org/River-1-Base'],
 ['mirTuned',m=>m.identifier==='lablup/MIR-11B-preview'],['mirBase',m=>m.identifier==='lablup/MIR-11B-base-preview'],
 ['agnesFlash',m=>m.identifier==='Agnes-AI/Agnes-3.1-Flash'],['agnesPro',m=>m.identifier==='Agnes-AI/Agnes-3.1-Pro'],
 ['miniFinal',m=>m.identifier==='openbmb/MiniCPM5-1B'],['miniSft',m=>m.identifier==='openbmb/MiniCPM5-1B-SFT'],['miniBase',m=>m.identifier==='openbmb/MiniCPM5-1B-Base'],
 ['xing',m=>m.identifier==='XingChen-AGI/Xing4.1-Flash'],['merge',m=>m.identifier==='inclusionAI/Uni-Merge-Qwen3.8-27B-General-10in1'],
 ['dialect',m=>m.identifier==='XingChen-AGI/Xing-Audio-DialectASR'],['decision',m=>m.identifier==='XingChen-AGI/Xing-VL2.0-Decision-20261215']
];
