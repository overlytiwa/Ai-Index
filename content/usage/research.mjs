const ref = (publisher,title,url) => [publisher,title,url,null,'2026-12-24'];
const docExample = (label,text,code=false)=>({label,text,code});
const retired = m => m.lifecycle.status === 'retired';

export const researchWorkflows = {
  claudeComplete:{
    title:'Read an archived Claude Text Completions request',
    grade:'archival',
    sources:[
      ref('Anthropic','Legacy Text Completions API reference','https://platform.claude.com/docs/en/api/typescript/completions'),
      ref('Anthropic','Claude lifecycle and replacement table','https://platform.claude.com/docs/en/about-claude/model-deprecations'),
    ],
    input:'Historically, one prompt string with Human and Assistant markers and a max_tokens_to_sample limit.',
    output:'Historically, a completion string and stop reason.',
    prerequisites:'The former Anthropic Text Completions service, an authorized API key, and access to the model before retirement.',
    steps:[
      ['Locate the exact original model','Find the model identifier in the retirement table and confirm its original surface. The original release predates the Claude Messages workflow.'],
      ['Read the serialized prompt','Former Text Completions requests went to POST /v1/complete. The stored prompt used Human and Assistant markers inside a single string.'],
      ['Inspect an authorized stored completion','Verify the source information and inspect the saved stop reason if logged. Sending this body today with the retired ID does not run the old model.'],
      ['Move to a documented successor','Find the recommended replacement in the deprecation table, then translate the legacy prompt into the Messages API’s role-based input before regression testing.'],
    ],
    example:docExample('Archival Text Completions body, unavailable with the retired ID','{\n  "model": "@model",\n  "max_tokens_to_sample": 64,\n  "prompt": "\\n\\nHuman: From the note, name the pickup day: Pickup moves to Tuesday.\\n\\nAssistant:"\n}',true),
    check:'A correct stored completion identifies Tuesday. To compare a replacement, preserve the source text and score accuracy separately from formatting.',
    limits:'The archived endpoint does not establish current access to any Claude 1, 2 or Instant ID. Modern Claude requests use the documented Messages format.',
  },
  journeyAlpha:{
    title:'Review images made with Midjourney V8.0 Alpha',
    grade:'archival',
    sources:[
      ref('Midjourney','Legacy features and retired V8.0 Alpha','https://docs.midjourney.com/hc/en-us/articles/33329788681101-Legacy-Features'),
      ref('Midjourney','Current model versions and controls','https://docs.midjourney.com/hc/en-us/articles/32199405667853-Version'),
    ],
    input:'Historically, an image brief entered in the Midjourney Alpha website while the model was accessible.',
    output:'Historically, generated images saved to the account gallery.',
    prerequisites:'Access to the former Alpha workflow or to your archived outputs, prompts and settings.',
    steps:[
      ['Locate the old gallery item','Find an image made during the V8.0 Alpha window. Confirm its model label and recover the associated prompt when available.'],
      ['Record the original inputs','Separate prompt text from any aspect-ratio, reference or style settings visible in the archive.'],
      ['Compare with a selectable version','The guide says the V8.0 Alpha model is unavailable. Choose a current version in the model guide and reproduce the brief as a fresh comparison.'],
    ],
    example:docExample('Sample of a historical image brief','An empty reading room, daylight from the left, aligned oak desks, wide composition.'),
    check:'Compare the saved and replacement outputs for framing, consistent desk geometry and lighting.',
    limits:'An image continuing to appear in your gallery does not mean the V8.0 Alpha model remains selectable.',
  },
  runwayImage:{
    title:'Generate a Gen-4 Image in Runway Tool mode',
    sources:[ref('Runway','Creating with Gen-4 Image or Gen-4 Image Turbo','https://help.runwayml.com/hc/en-us/articles/37053594806419-Creating-with-Gen-4-Image')],
    input:'A text prompt and, optionally, an authorized image reference in the tool.',
    output:'Generated still images attached to the project.',
    prerequisites:'A Runway account that exposes Tool mode and the chosen image variant.',
    steps:[
      ['Open the image tab','In Tool mode, select Image, then choose Gen-4 Image or Gen-4 Image Turbo in the model dropdown as documented.'],
      ['Enter a baseline prompt','Describe what should be visible and where it should sit in the frame. Start without reference inputs unless a known subject needs preserving.'],
      ['Compare revisions','Open the generated image at the target aspect ratio and check the crop. Add a reference or adjust the prompt in one controlled change.'],
    ],
    example:docExample('Image prompt','An empty reading room, with aligned desks in soft daylight and space for a headline above the windows.'),
    check:'Inspect the desk geometry at full size and confirm the reserved region is free of visual detail.',
    limits:'This workflow is for the image meaning of Gen-4. Video models use a separate interface and output.',
  },
  qwen3:{
    title:'Run the Qwen3 chat template on a documented local checkpoint',
    sources:[
      ref('Qwen team','Qwen3 models and framework quickstart','https://github.com/QwenLM/Qwen3'),
      ref('Qwen team','Qwen3-8B inference and thinking-mode examples','https://huggingface.co/Qwen/Qwen3-8B'),
    ],
    input:'A list of chat messages formatted with the checkpoint’s tokenizer and documented template.',
    output:'Generated token IDs decoded into an answer. Some supported configurations include a reasoning block along with the answer.',
    prerequisites:'The Qwen3 model card’s compatible Transformers environment, a reachable checkpoint revision, and hardware that can load the chosen non-quantized instruct variant.',
    steps:[
      ['Load the exact tokenizer and model','Use the documented Transformers example and load tokenizer and model from the same checkpoint. Its card specifies software compatibility and use terms.'],
      ['Apply the checkpoint’s template','Build the messages list and select add_generation_prompt. For this model generation, the Qwen3 docs describe enable_thinking for supported instruct checkpoints.'],
      ['Decode only the generated suffix','Run the card’s generation example and slice off the input token IDs before decoding. Keep final answers separate from any reasoning-tagged section.'],
      ['Compare a known example','Fix the input text and context and compare outputs before changing reasoning or decoding options.'],
    ],
    example:docExample('Template input example','messages = [{"role": "user", "content": "From the note Day shift starts at six, extract the start time."}]\ntext = tokenizer.apply_chat_template(messages, tokenize=False, add_generation_prompt=True)',true),
    check:'The templated input should preserve the user text. The decoded answer should identify six without inventing a.m. or p.m.',
    limits:'The template support described here is for the documented Qwen3 instruction checkpoints. Base models, vision models, quantized packages, and later Qwen families can require different settings.',
  },
  phiMini:{
    title:'Run Phi-4-mini-instruct with its model-card workflow',
    sources:[ref('Microsoft','Phi-4-mini-instruct model card and Transformers example','https://huggingface.co/microsoft/Phi-4-mini-instruct')],
    input:'A short text conversation formatted using the instruction model’s template.',
    output:'Generated assistant text.',
    prerequisites:'The software versions named in the model card, enough memory for the model, and authorized checkpoint access.',
    steps:[
      ['Use the exact model card','Load Phi-4-mini-instruct and its tokenizer using the Microsoft example. Match the framework version and supported device configuration.'],
      ['Pass a simple message','Set up the text generation pipeline with the model and tokenizer from that card, and supply a short chat input.'],
      ['Inspect the generated response','Separate the assistant output from any echoed conversation. Compare the result against a source with a known answer.'],
    ],
    example:docExample('Test message','From “Work begins at nine local time,” return only the stated hour and avoid supplying a timezone identifier.'),
    check:'The text should preserve nine and should not invent an exact timezone or location.',
    limits:'This is a Phi-4-mini-instruct text example. Phi multimodal and speech variants have separate cards and input formats.',
  },
  llama4:{
    title:'Use a Llama 4 instruct checkpoint with its processor',
    sources:[
      ref('Meta','Scout card, terms and inference example','https://huggingface.co/meta-llama/Llama-4-Scout-17B-16E-Instruct'),
      ref('Meta','Maverick card, terms and inference example','https://huggingface.co/meta-llama/Llama-4-Maverick-17B-128E-Instruct'),
    ],
    input:'Text or image-and-text messages in the card’s processor format.',
    output:'Generated text from the model, decoded by the processor.',
    prerequisites:'Access to the named Meta checkpoint under its terms, the card’s supported Transformers version and a suitable device or server.',
    steps:[
      ['Choose the exact card and processor','Open the card for Scout or Maverick. Load the corresponding AutoProcessor and Llama 4 model class as shown.'],
      ['Prepare inputs through the template','Provide the message format documented on the card. Test plain text before introducing an image.'],
      ['Decode and verify','Decode the generated suffix and review it. When testing image input, compare the output against information clearly visible in the image.'],
    ],
    example:docExample('Text fixture','Read “Delivery: Tuesday; replacement date: unknown.” State the delivery day and say whether a replacement date was supplied.'),
    check:'The answer should preserve Tuesday and mark the replacement date as absent.',
    limits:'Model size, processor behavior and memory needs differ. Weight access does not guarantee that a given inference server supports this checkpoint.',
  },
  moirai:{
    title:'Evaluate the Moirai 2.0-R-Small forecasting checkpoint',
    sources:[
      ref('Salesforce','Moirai 2.0-R-Small model card and quickstart','https://huggingface.co/Salesforce/moirai-2.0-R-small'),
      ref('Salesforce','Uni2TS framework and inference documentation','https://github.com/SalesforceAIResearch/uni2ts'),
    ],
    input:'Historical numeric observations in a configured time-series dataset, with a prediction horizon.',
    output:'Forecast values and supported uncertainty outputs surfaced through the Uni2TS example.',
    prerequisites:'A compatible Uni2TS environment, the named checkpoint and applicable terms, and observations with a known sampling frequency.',
    steps:[
      ['Use the specified checkpoint','Select Moirai 2.0-R-Small and adapt the model-card quickstart rather than a first-generation Moirai example.'],
      ['Set the evaluation cutoff','Split each series at a past date and define the prediction horizon. Reuse the same target columns and prediction dates for comparison methods.'],
      ['Compare predictions','Run the documented predictor, then score on held-out observations. Compare errors and interval coverage with a simple baseline.'],
    ],
    example:docExample('Forecast fixture','Predict daily order counts for the following 14 days. Compare with the previous week’s same-day counts and evaluate at four historical cutoffs.'),
    check:'Verify dates and series ordering. Compare point accuracy and interval calibration separately.',
    limits:'Confirm the checkpoint license and supported dataset format. Do not assume all Moirai versions support the same predictor class or settings.',
  },
};
export const researchRules = [
  ['claudeComplete',m=>m.provider.id==='anthropic' && retired(m) && /^claude-(?:[12](?:\.[0-9])?|instant-1(?:\.[0-9])?)$/.test(m.identifier)],
  ['journeyAlpha',m=>m.provider.id==='midjourney' && m.id==='v8-0-alpha' && retired(m)],
  ['runwayImage',m=>m.provider.id==='runway' && ['gen4-image','gen4-image-turbo'].includes(m.id) && !retired(m)],
  ['qwen3',m=>m.provider.id==='alibaba' && /^Qwen\/Qwen3-(?:0\.6B|1\.7B|4B|8B|14B|32B|30B-A3B|235B-A22B)$/.test(m.identifier)],
  ['phiMini',m=>m.provider.id==='microsoft' && m.id==='phi-4-mini-instruct'],
  ['llama4',m=>m.provider.id==='meta' && ['llama-4-scout','llama-4-maverick'].includes(m.id)],
  ['moirai',m=>m.provider.id==='salesforce' && m.id==='moirai-2-r-small'],
];
