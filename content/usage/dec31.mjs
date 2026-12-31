const day='2026-12-31';
const ref=(pub,title,url)=>[pub,title,url,null,day];
const make=(title,sources,input,output,prerequisites,steps,example,check,limits,modelSource)=>({title,sources,input,output,prerequisites,steps,example:{label:'Documented example request or workflow',code:false,text:example},check,limits,modelSource});
const q='https://www.alibabacloud.com/help/en/model-studio/';
const qAccess='A Model Studio account and API key for the chosen region. Check the model pricing and set a spending limit before use.';
const qPrice=ref('Alibaba Cloud','Regional pricing',q+'model-pricing');
const qRecipe=(title,url,input,output,steps,example,check,limits)=>make(title,[ref('Alibaba Cloud','Model-specific developer guide',url),qPrice],input,output,qAccess,steps,example,check,limits);
export const dec31Workflows={
 qImage:qRecipe('Generate or revise an image using Qwen-Image-3.5',q+'qwen-image-generation-and-editing-api-reference','Text instruction and optional authorized reference images.','Generated image URL or image result.',[
  ['Choose the exact endpoint','Select qwen-image-3.5 in the region-specific synchronous multimodal generation API.'],
  ['Build one user message','Place the text instruction and authorized reference image links in the content array. Set the documented output resolution, for example 1024*1024.'],
  ['Send and inspect','POST to /api/v1/services/aigc/multimodal-generation/generation using your API key; inspect the returned image and its usage. Save the output before the URL expires.']
 ],'Model: @model. Prompt: Create a clean blue circle centered on a white square, with a narrow dark outline. Resolution: 1024*1024.','Confirm the returned image contains the requested shapes and colors and check billing. For edits, compare unchanged reference details.','The current card describes up to ten reference images; quotas and prices are region-specific. Use only reference images you are authorized to process.'),
 qASR:qRecipe('Transcribe a short recording using Qwen-Audio-4-ASR','https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-audio-asr-http-api','Authorized spoken recording URL or Base64 audio.','Transcript with speaker labels and timestamps where enabled.',[
  ['Prepare the recording','Use the documented formats and file size for the chosen endpoint.'],
  ['Submit recognition','Use the HTTP API reference and exact model ID @model; provide an authorized audio URL or supported Base64 format.'],
  ['Review transcript','Check the returned transcription, speaker attribution and time spans against the source.']
 ],'Model @model; a ten-second recording of two consenting speakers reading separate sentences.','Check words, speaker boundaries, punctuation and time offsets.','Use the model’s current format and duration constraints. The international rate is based on input duration.'),
 qStream:qRecipe('Stream speech recognition using Qwen-Audio-4-ASR-Streaming',q+'qwen-audio-asr-streaming-websocket-api','Live mono PCM frames in the required encoding.','Incremental recognition events.',[
  ['Connect','Authenticate to the regional WebSocket endpoint and issue run-task with @model.'],
  ['Stream frames','Wait for task-started before sending binary audio frames of the supported encoding and sample rate.'],
  ['Collect and finalize','Read result-generated events, distinguish partial and final sentences, and finish with finish-task.']
 ],'run-task → task-started → mono PCM audio frames → result-generated → finish-task.','Compare finalized text and timestamps to a known utterance; do not double-count partials.','Stream duration and account limits affect cost; silence between sentences can be billed.'),
 qTTS:qRecipe('Synthesize speech using Qwen-Audio-4-TTS',q+'qwen-audio-tts-websocket-sdk-python','Written text and a documented speech voice.','Synthesized speech audio.',[
  ['Configure the SDK','Install the provider SDK and use the region-specific API key.'],
  ['Select model and voice','Set @model and a current supported voice such as longanhuan_v4. Submit a short original sentence with the documented SDK method.'],
  ['Inspect the result','Collect the documented callback or returned audio and save it in a supported audio format.']
 ],'Model @model; voice longanhuan_v4; text: The train leaves at eight tomorrow morning.','Listen for the exact text, natural pauses and correct numbers.','Voice availability, supported formats, duration and quotas are region-specific.'),
 qLive:qRecipe('Start a live speech session using Qwen-Audio-4-Live','https://docs.modelstudio.console.alibabacloud.com/en/model-studio/qwen-audio-live','Live microphone audio with permission.','Streaming speech response and session events.',[
  ['Start session','Use the documented WebSocket or WebRTC connection and @model.'],
  ['Send speech','Send audio according to the guide and play returned audio deltas; process them at the documented 24 kHz output sample rate.'],
  ['Manage standby','Use documented pause and resume session events; close the session to stop billing.']
 ],'Ask: What is the sum of two and five? Then interrupt with a second simple question.','Check intelligibility, interruption handling, and actual session state.','Active and standby time are billed separately; backend model tokens may have additional charges.'),
 laser:make('Call Laser Blue through Fortytwo’s API',[ref('Fortytwo','API quickstart','https://docs.fortytwo.network/docs/quickstart'),ref('Fortytwo','Model catalog','https://docs.fortytwo.network/docs/models')],'Text prompt or supported image input.','Generated text and usage metadata.','Fortytwo API key and funded prepaid account.',[
  ['Set up the client','Use an OpenAI-compatible SDK with the documented https://api.fortytwo.network/v1 base URL.'],
  ['Send one chat request','Set model fortytwo/laser-blue and send a short user message to /chat/completions.'],
  ['Read output and usage','Inspect choices[0].message.content and usage; compare the answer to your fixture.']
 ],'Model @model; messages: [{role: "user", content: "Explain the difference between input tokens and output tokens."}]','Check the answer for accuracy and measure actual token usage.','Prepaid usage fees apply, and account rate limits may differ.'),
 omni:make('Run MiniCPM-o 5.5 in its documented local server',[ref('OpenBMB','MiniCPM-o 5.5 model card','https://huggingface.co/openbmb/MiniCPM-o-5_5')],'Live speech and authorized video frames.','Streamed speech or text and tool events.','Compatible CUDA hardware, model files, and the documented minicpmo-utils package.',[
  ['Install the local package','Review the card and install minicpmo-utils[all] in an isolated environment.'],
  ['Start local serving','Use minicpmo-serve with model path @model, supported device and dtype. Bind to localhost unless remote access is intentionally configured.'],
  ['Test a duplex session','Follow the README WebSocket example; verify the answer and interruption behavior separately.']
 ],'minicpmo-serve --model-path @model --host 127.0.0.1 --port 8000 --device cuda --dtype bfloat16','Check that the server loads the intended weights and responds to simple spoken prompts.','Full-duplex speech is not supported by the separate VL-only draft checkpoint; memory depends on runtime.'),
 minicpmV:make('Run MiniCPM-V 4.7 for visual understanding',[ref('OpenBMB','MiniCPM-V 4.7 1B model card','https://huggingface.co/openbmb/MiniCPM-V-4.7-1B'),ref('OpenBMB','MiniCPM-V 4.7 MoE model card','https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B')],'An authorized image or video and a text question.','Generated text.','Compatible hardware and Transformers version documented on the exact card.',[
  ['Select the exact variant','Choose @model for the intended model size; avoid substituting a speculative draft.'],
  ['Load the model and processor','Use AutoProcessor.from_pretrained and AutoModelForImageTextToText.from_pretrained with the card’s documented settings.'],
  ['Construct visual chat input','Use the card’s apply_chat_template example, provide an image and question, call generate and decode its output.']
 ],'Model @model; image: a photo of a simple handwritten note you own; question: What does the note say?','Verify the returned text against the note.','Model memory and visual token settings differ; verify exact runtime and preprocessing parameters.'),
 merge:make('Serve the embodied Uni-Merge checkpoint',[ref('inclusionAI','Model-specific serving instructions','https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1')],'Authorized image with spatial question.','Text describing objects or spatial relationships.','Compatible vLLM environment and sufficient GPU memory.',[
  ['Download the exact repository','Select BF16 or an official documented deployment format; GGUF is not a separately trained model.'],
  ['Launch documented serving','Use vllm serve with model @model, BF16, and max model length 16384.'],
  ['Test image input','Send the image using the compatible multimodal request and check the spatial answer with the visible scene.']
 ],'vllm serve @model --dtype bfloat16 --max-model-len 16384 --limit-mm-per-prompt \'{"image":16}\'','Compare relative positions and visible objects with the image.','Publisher evaluation does not demonstrate safe robot actuation; do not directly execute unverified model output.'),
};
Object.assign(dec31Workflows,{
 ocr:make('Parse a document using MiniCPM-OCR 1.0',[ref('OpenBMB','OCR SDK and deployment instructions','https://huggingface.co/openbmb/MiniCPM-OCR-1.0')],'An authorized image or PDF.','Structured extracted text and document layout.','The minicpm-ocr SDK and a compatible recognition server; see the card for layout detection hardware.',[
 ['Install the SDK','Install minicpm-ocr[all] in a suitable environment, then read the publisher directions for the recognition server.'],
 ['Set up the two stages','Use the official layout-detection setup and configure the OCR endpoint serving minicpm-ocr.'],
 ['Parse and inspect','Follow the documented SDK example on a small local PDF or image, then inspect the rendered tables and formulas.']
 ],'pip install "minicpm-ocr[all]"','Compare extracted text to the source page, especially columns and formulas.','Layout detection and region recognition are separate processes; hardware and formats depend on the official SDK.'),
 jev:make('Score an OCR candidate using MiniCPM-OCR Jev',[ref('OpenBMB','Jev model card and usage','https://huggingface.co/openbmb/MiniCPM-OCR-Jev'),ref('OpenBMB','OCR repository','https://github.com/OpenBMB/MiniCPM-OCR')],'A cropped text, formula or table image and the candidate OCR string.','Correctness score from zero to one.','Compatible OCR SDK and Jev checkpoint or documented service access.',[
 ['Prepare a region','Crop one document region and produce two candidate transcriptions.'],
 ['Run the scorer','Use the documented Jev API or local example to evaluate each region-candidate pair.'],
 ['Review scores','Compare scores and route low-confidence candidates to manual review.']
 ],'Use a handwritten note you own. Score its exact transcription and a candidate with one incorrect digit.','The expected behavior is to favor the correct candidate; verify against the image rather than trusting the score alone.','Scores are not calibrated guarantees; hosted free-use limits are unconfirmed.'),
 trident:make('Index a mixed-modality collection with Trident',[ref('OpenBMB','Trident-Qwen3VL-2B model card','https://huggingface.co/openbmb/Trident-Qwen3VL-2B')],'Text, images and combined text-image records.','Embeddings for similarity retrieval.','Python environment and the compatible dependencies from the Trident card.',[
 ['Set up the backend','Follow the repository setup and download the exact model to the documented checkpoints directory.'],
 ['Embed source items','Use the TridentQwen3VLBackend example for text, image and combined documents.'],
 ['Query the collection','Embed a short query and rank documents by the similarity measure used in the project.']
 ],'Find a page showing a blue mug in your own mixed test collection.','Check relevant items are ranked above unrelated items; compare text-only and image-only queries.','The model generates embeddings, not answers. Use the same preprocessing for queries and documents.'),
 lastkv:make('Serve the LastKV Qwen4 preview',[ref('Zefan Cai','LastKV Qwen4 card and serving instructions','https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview'),ref('Zefan Cai','LastKV implementation','https://github.com/Zefan-Cai/LastKV')],'Text or supported visual input.','Generated model response.','A compatible vLLM V1 environment, reviewed LastKV overlay and sufficient accelerator memory.',[
 ['Prepare the runtime','Follow the card to install LastKV and opt into its vLLM V1 overlay.'],
 ['Serve exact checkpoint','Run the documented vllm serve command using @model after reviewing remote code.'],
 ['Compare a fixture','Send the same long-context retrieval question to the modified and original model; record quality and memory separately.']
 ],'vllm serve @model --trust-remote-code','Confirm retrieved detail is correct and measure cache use under identical settings.','A smaller global cache does not necessarily yield equivalent total memory savings or faster latency on every workload.'),
 draft15:make('Use MiniCPM5-15B-A2.5B DSpark with the matching target',[ref('OpenBMB','DSpark model card and vLLM serving','https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-DSpark')],'A text prompt to the target model.','Verified generated text from the target.','Supported vLLM or SGLang runtime and both exact model repositories.',[
 ['Use matched weights','Load MiniCPM5-15B-A2.5B as target and @model as the draft.'],
 ['Configure speculation','Follow the card’s vLLM dspark configuration with seven speculative tokens.'],
 ['Evaluate fairly','Run the same prompt with and without the draft with compatible generation settings, separately recording answer quality and decoding metrics.']
 ],`vllm serve openbmb/MiniCPM5-15B-A2.5B --speculative-config '{"method":"dspark","model":"@model","num_speculative_tokens":7}'`,'Inspect the target-generated completion, and record actual speculative acceptance and throughput.','Draft weights cannot be used as independent language models; acceleration varies by workload.')
});
export const dec31Rules=[
 ['qImage',m=>m.id==='qwen-image-3-5'],['qASR',m=>m.id==='qwen-audio-4-asr'],['qStream',m=>m.id==='qwen-audio-4-asr-streaming'],['qTTS',m=>m.id==='qwen-audio-4-tts'],['qLive',m=>m.id==='qwen-audio-4-live'],['laser',m=>m.id==='fortytwo-laser-blue'],['omni',m=>m.id==='openbmb-minicpm-o-5-5'],
 ['minicpmV',m=>['openbmb-minicpm-v-4-7-1b','openbmb-minicpm-v-4-7-35b-a3b'].includes(m.id)],
 ['merge',m=>m.id==='inclusionai-uni-merge-qwen3-5-9b-embodied-9in1'],['ocr',m=>m.id==='openbmb-minicpm-ocr-1-0'],['jev',m=>m.id==='openbmb-minicpm-ocr-jev'],['trident',m=>m.id==='openbmb-trident-qwen3vl-2b'],['lastkv',m=>m.id==='zefancai-lastkv-qwen4-preview'],['draft15',m=>m.id==='openbmb-minicpm5-15b-a2-5b-dspark']
];
