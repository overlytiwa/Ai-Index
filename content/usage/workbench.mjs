const ref = (publisher,title,url) => [publisher,title,url,null,'2026-12-24'];
const mistralCatalog=ref('Mistral AI','Model catalog and retirement dates','https://docs.mistral.ai/models');
const mistralChat=ref('Mistral AI','Chat Completions request guide','https://docs.mistral.ai/inference/conversations/chat-completion');
const mistralArchives = {
  'mistral-large-2402':'mistral-large-1-0-24-02',
  'mistral-large-2407':'mistral-large-2-0-24-07',
  'mistral-large-2411':'mistral-large-2-1-24-11',
  'mistral-small-2402':'mistral-small-1-0-24-02',
  'mistral-small-2501':'mistral-small-3-0-25-01',
  'mistral-small-2503':'mistral-small-3-1-25-03',
  'mistral-small-2506':'mistral-small-3-2-25-06',
  'open-mistral-nemo-2407':'mistral-nemo-12b-24-07',
};
const mistralModelRef = path => ref('Mistral AI','Version-specific model features','https://docs.mistral.ai/models/'+path);

export const workbenchWorkflows = {
  mistralArchive:{
    title:'Review archived Mistral Chat Completions usage',
    grade:'archival',
    sources:[mistralCatalog,mistralChat],
    modelSource:model=>mistralModelRef(mistralArchives[model.id]),
    input:'Historically, a named model and a list of messages with roles and text content.',
    output:'Historically, a chat completion containing an assistant response.',
    prerequisites:'A Mistral API project that originally had access to this version before its recorded endpoint retirement.',
    steps:[
      ['Locate the version in the catalog','Match the saved model ID to the retirement row and its linked model page. Check the named successor independently because replacement recommendations can change.'],
      ['Read the archived request body','Separate the user message, model identifier and application settings. The request below illustrates the documented Chat Completions shape.'],
      ['Compare original and replacement output','If you have an original response, score it on its actual task. Use the current successor guide to run the same input and compare factual and formatting errors separately.'],
    ],
    example:{label:'Archival request body, unavailable on the retired Mistral endpoint',code:true,text:'{"model":"@model","messages":[{"role":"user","content":"Extract the job ID from: job A142 was completed."}]}'},
    check:'The archived result should preserve A142 exactly. Check whether output formatting was added by the old application.',
    limits:'This is evidence of former API behavior. Open checkpoints of similarly named models may still exist under separate terms and runtimes.',
  },
  mistralSmall:{
    title:'Send a text request to Mistral Small 4',
    sources:[mistralChat,mistralModelRef('mistral-small-4-0-26-03')],
    input:'A model ID and a list of chat messages supplied to Mistral Chat Completions.',
    output:'A completion whose choice contains an assistant message.',
    prerequisites:'A Mistral account, authorized API key, and a REST or SDK client configured against its developer endpoint.',
    steps:[
      ['Use the verified API ID','For this release, select mistral-small-2603 from the linked model page. Avoid using the display title as the request ID.'],
      ['Send a minimal message request','Use the documented Chat Completions endpoint with the model and messages below. Start without optional reasoning or tool settings.'],
      ['Inspect and evaluate','Read the assistant message in the response choices. Compare it to a labeled fixture and save the request ID and model field with the review.'],
    ],
    example:{label:'JSON request body',code:true,text:'{"model":"mistral-small-2603","messages":[{"role":"user","content":"Extract the job ID from: job A142 was completed."}]}'},
    check:'The response should recover A142 while leaving out unsupported information.',
    limits:'This is a hosted text request. Open-weight access, reasoning settings and extra modalities have separate requirements.',
  },
  codestralArchive:{
    title:'Read a former Codestral fill-in-the-middle request',
    grade:'archival',
    sources:[ref('Mistral AI','FIM endpoint and request fields','https://docs.mistral.ai/api/endpoint/fim'),mistralCatalog],
    modelSource:m=>mistralModelRef(m.id === 'codestral-2405' ? 'codestral-24-05' : 'codestral-25-01'),
    input:'Historically, an existing code prefix and optional suffix around the blank to complete.',
    output:'Historically, a code completion for the gap.',
    prerequisites:'The former version’s API access and a saved coding fixture, including text before and after the gap.',
    steps:[
      ['Identify the former Codestral model','Read the ID and shutdown date in the provider catalog. A current Codestral endpoint can use a different model ID.'],
      ['Recover prefix and suffix separately','Inspect which source text was passed as the prompt and which text followed the insertion point. The former FIM request took these as separate context fields.'],
      ['Evaluate the inserted code','Apply a saved completion to a disposable fixture. Running its original tests is a way to check behavior without rerunning the retired model.'],
      ['Check the replacement path','Read the suggested successor and its FIM reference. Re-evaluate completion behavior before updating an editor integration.'],
    ],
    example:{label:'Archived FIM request body, unavailable with the retired ID',code:true,text:'{"model":"@model","prompt":"def double(n):\\n    ","suffix":"\\n\\nassert double(4) == 8"}'},
    check:'A saved insertion should satisfy the assertion and contain only text intended for the gap.',
    limits:'Do not apply a completion directly to a live codebase. Keep old and replacement model results separate in the evaluation.',
  },
  suno:{
    title:'Review a Suno creation project by model version',
    sources:[
      ref('Suno','Create page and Custom mode','https://help.suno.com/en/articles/2415873'),
      ref('Suno','Current model picker and plan eligibility','https://help.suno.com/en/articles/13924737'),
    ],
    input:'A text brief on Create. Custom mode can also accept your own authorized text where available.',
    output:'A music creation saved to your Suno project for review.',
    prerequisites:'A Suno account with this version in its Create-page model picker, and rights to any material used in the project.',
    steps:[
      ['Open Create and select the version','Check the model picker and plan access, then choose the version named in this entry. Record whether it is the standard, mini or wild variant.'],
      ['Choose the mode and enter the brief','Use Simple for a compact description. Choose Custom when you need its additional fields, and supply only material you are entitled to use.'],
      ['Review against the job requirements','Check duration, whether vocals are present as intended, transitions and any unintended artifacts. Keep the version and project settings with the review.'],
    ],
    example:{label:'Text-only evaluation fixture',text:'Project specification: licensed instrumental background, clear opening, consistent playback level, and space for narration. Check vocal absence and transition quality.'},
    check:'Record pass or fail for each requirement and note where a revision differs from the previous version.',
    limits:'Model access and export terms can vary by account or plan. Verify the applicable creative and distribution terms for your use.',
  },
  udio:{
    title:'Review an extension of an authorized Udio project',
    grade:'partial',
    reason:'Udio documents the extension workflow. Availability of v1.5 in the current model picker has not been verified.',
    sources:[
      ref('Udio','Introducing v1.5','https://www.udio.com/blog/introducing-v1-5'),
      ref('Udio','Extend a project from Create','https://help.udio.com/en/articles/10732568-extend-your-song'),
    ],
    input:'An authorized project and the extension controls exposed by its current interface.',
    output:'An extension available for review in the project.',
    prerequisites:'A Udio account and a project you are entitled to use. Confirm which model is available in your product.',
    steps:[
      ['Open the authorized project','Go to Create and select the project, then choose Extend. If v1.5 is not listed, record the version actually available.'],
      ['Define the review region','Use the extension preview to mark the join with the already-approved source. Record which section is being continued.'],
      ['Inspect the join','Compare transitions and levels around the boundary. Review the project as a whole before selecting an extension for any downstream use.'],
    ],
    example:{label:'Text-only review fixture',text:'At the join, check continuity of timing, the balance relative to the approved take, and the presence of audible clicks.'},
    check:'Record any discontinuity at the join and which version and controls were used.',
    limits:'The v1.5 release article alone does not establish current availability or export terms. The creation workflow is covered by product documentation.',
  },
};
export const workbenchRules = [
  ['mistralArchive',m=>m.provider.id==='mistral' && m.lifecycle.status==='retired' && Object.hasOwn(mistralArchives,m.id)],
  ['mistralSmall',m=>m.provider.id==='mistral' && ['mistral-small-4','mistral-small-2603'].includes(m.id)],
  ['codestralArchive',m=>m.provider.id==='mistral' && m.lifecycle.status==='retired' && ['codestral-2405','codestral-2501'].includes(m.id)],
  ['suno',m=>m.provider.id==='suno' && m.lifecycle.status==='available'],
  ['udio',m=>m.provider.id==='udio' && m.id==='udio-v1-5'],
];
