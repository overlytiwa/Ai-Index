const ref=(publisher,title,url)=>[publisher,title,url,null,'2026-12-30'];
const recipe=(title,sources,input,output,prerequisites,steps,exampleText,check,limits)=>({title,sources,input,output,prerequisites,steps,example:{label:'Documented request or local inference example',code:true,text:exampleText},check,limits});
const deepgramCommon='Use a Deepgram account with access to the hosted TTS API. Store the API key in DEEPGRAM_API_KEY, use a new output filename, and follow the current provider rate limits and terms.';
export const dec30Workflows={
 deepgramAura2:recipe('Synthesize a short speech sample with Deepgram Aura 2',[
  ref('Deepgram','Aura 2 TTS formatting and input guidance','https://developers.deepgram.com/docs/improving-aura-2-formatting'),
  ref('Deepgram','Voice-agent model configuration','https://developers.deepgram.com/docs/configure-voice-agent'),
  ref('Deepgram','Pricing','https://deepgram.com/pricing')],
  'A short text string for a speech test.',
  'Audio bytes returned by the hosted speech endpoint.',
  deepgramCommon,
  [['Select a documented voice','Choose an Aura 2 voice identifier listed in Deepgram’s current model guide, such as aura-2-thalia-en. Confirm the language and voice before sending text.'],['Prepare speech-friendly text','Use short sentences and punctuation that reflect the intended pauses. Deepgram recommends conversational wording for natural delivery.'],['Send a request','POST a JSON text body to the documented v1 speak endpoint with the exact Aura voice identifier. Save the returned audio bytes to a new local file.'],['Listen and inspect','Check that the spoken text matches the input, especially numbers, names and punctuation. Adjust only the text or documented synthesis options in the next trial.']],
  'curl --fail-with-body --request POST \\\n+  --url "https://api.deepgram.com/v1/speak?model=aura-2-thalia-en" \\\n+  --header "Authorization: Token $DEEPGRAM_API_KEY" \\\n+  --header "Content-Type: application/json" \\\n+  --data \'{"text":"The review begins at ten in the morning."}\' \\\n+  --output aura2-test.mp3',
  'The output should contain a spoken version of the supplied sentence. Review pronunciation and pacing; a successful HTTP response does not establish that every voice is available on every account.',
  'Voice IDs, supported formats, rates and prices can change. This is speech synthesis only; it does not verify the separate Flux speech-recognition model.'),
 deepgramFluxTts:recipe('Stream a short speech sample with Deepgram Flux TTS',[
  ref('Deepgram','Flux TTS quickstart','https://developers.deepgram.com/docs/flux-tts/quickstart'),
  ref('Deepgram','Voice-agent model configuration','https://developers.deepgram.com/docs/configure-voice-agent'),
  ref('Deepgram','Pricing','https://deepgram.com/pricing')],
  'A short text string for real-time speech synthesis.',
  'Audio bytes returned by Deepgram’s streaming-first synthesis endpoint.',
  deepgramCommon,
  [['Use the TTS guide for this family','Flux TTS has a separate v2 speech endpoint. Do not substitute the Flux STT model identifier or its recognition WebSocket workflow.'],['Choose a documented voice identifier','Use a Flux TTS voice and language listed by Deepgram, such as flux-alexis-en. Confirm its current availability first.'],['Submit text','POST a JSON body to /v2/speak with the selected voice as the model query value. Preserve the returned audio bytes in a new file.'],['Check the spoken output','Compare every spoken word with the supplied string and listen for truncation. For a voice agent, separately test interruption and turn-taking in the documented agent workflow.']],
  'curl --fail-with-body --request POST \\\n+  --url "https://api.deepgram.com/v2/speak?model=flux-alexis-en" \\\n+  --header "Authorization: Token $DEEPGRAM_API_KEY" \\\n+  --header "Content-Type: application/json" \\\n+  --data \'{"text":"The review begins at ten in the morning."}\' \\\n+  --output flux-tts-test.mp3',
  'The saved output should speak the supplied sentence. If the service rejects the request, check the voice identifier, API access and current endpoint documentation.',
  'Flux TTS is distinct from Flux STT. Endpoint versions, voice IDs, audio formats, rates and prices may change.'),
 stemFission:recipe('Separate stems from an authorized audio file with Stem Fission',[
  ref('Meta','Stem Fission model repository and inference instructions','https://github.com/facebookresearch/stem-fission')],
  'A local audio file that you are authorized to process. WAV works directly; the README describes additional system libraries for formats such as FLAC and MP3.',
  'A mapping of named stem tensors, or output audio files from the command-line tool.',
  'Python 3.11 or later, the publisher’s Stem Fission package, and a GPU if available. The README recommends a GPU but documents that v1-Small is the faster, smaller variant.',
  [['Choose the variant for the task','Use v1-Large for its documented higher-quality four-stem separation; v1-Small for its smaller and faster four-stem path; use dereverb-v1-Large only on an isolated vocal input.'],['Install the reference package','Follow the repository’s install command after reviewing the code and license. The model weights are fetched by the package when inference first runs; no weights are retrieved by this encyclopedia.'],['Run one local file','Use the documented CLI on an authorized input and select the variant. Keep the result in a new output directory so the source is preserved.'],['Inspect the result','For v1-Large and v1-Small, check vocals, drums, bass and other. For dereverb-v1-Large, check vocals and the reverb residual. The repository cautions that the residual is not a dedicated other-instrument prediction.']],
  'from stem_fission import StemSeparator, load_audio\n\nseparator = StemSeparator.from_pretrained("@model")\nwaveform, sample_rate = load_audio("authorized-audio.wav")\nstems = separator.separate(waveform, sample_rate)\nprint(sorted(stems))',
  'The returned keys should match the selected model’s documented stems. Review output duration and sample rate against the source and listen for leakage or artifacts.',
  'Run only on audio you are authorized to process. This is local audio separation, not a way to obtain source audio. Runtime memory and processing speed vary by model and hardware.')
};
export const dec30Rules=[
 ['deepgramAura2',m=>m.provider.id==='deepgram' && m.identifier==='aura-2'],
 ['deepgramFluxTts',m=>m.provider.id==='deepgram' && m.identifier==='flux-tts'],
 ['stemFission',m=>m.provider.id==='meta' && m.id.startsWith('stem-fission-')],
];
