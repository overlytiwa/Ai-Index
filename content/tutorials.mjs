export const tutorials = [
{
  id:'write-a-grounded-prompt', title:'Write a prompt with verifiable evidence', level:'Beginner', categories:['text'], related:['openai','anthropic','google'],
  description:'Use a small packet of supplied material and check every claim in the answer.',
  lead:['A prompt can delimit the material to review, say what the output should contain, and specify how to handle missing evidence. Anthropic’s guide discusses explicit instructions, examples and delimiters. OpenAI documents machine-readable response schemas for compatible models.',[1,2]],
  sources:[
    ['Anthropic','Claude prompting best practices','https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
    ['OpenAI','Structured model outputs','https://developers.openai.com/api/docs/guides/structured-outputs'],
  ],
  steps:[
    ['Choose a small task','Start with two anonymized product policies and an answer the policy actually covers. Number the paragraphs so each answer has a compact reference.'],
    ['Define the answer shape','Ask for one answer, one exact supporting quote, and its paragraph number. Explicitly allow an insufficient-evidence response.'],
    ['Try one unanswerable question','Use a question the packet does not answer. Compare whether the model abstains when information is absent.'],
    ['Review the evidence','Locate each quote yourself. Check whether the quoted text supports the claim in context. Save the prompt and examples you verified.'],
  ],
  prompt:'Using only the numbered paragraphs below, answer whether a receipt is required for a return after seven days. Give one sentence, one exact quote, and the paragraph number. If the policy does not answer, write “insufficient evidence.”',
  check:'The quote exists in the source, comes from the named paragraph, and supports both the receipt requirement and the seven-day condition.',
},
{
  id:'review-a-code-change', title:'Review a code change with an assistant', level:'Beginner', categories:['code'], related:['anthropic','openai','alibaba'],
  description:'Turn an observed software failure into a small, reviewable patch and a reproducible test.',
  lead:['Claude Code is documented as a coding assistant that can inspect a repository and run commands according to its permission configuration. Provider prompt guidance describes defining the task and relevant context explicitly.',[1,2]],
  sources:[
    ['Anthropic','Claude Code overview','https://code.claude.com/docs/en/overview'],
    ['Anthropic','Claude prompting best practices','https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices'],
  ],
  steps:[
    ['Record the symptom','Run the relevant command and save its exact failure. Share the smallest reproducible input and the expected behavior.'],
    ['Ask for diagnosis','Request the files and call path that explain the failure. Verify those references before allowing a patch.'],
    ['Review the diff','Read each affected file. Examine behavior for inputs that already worked and any assumptions about existing data.'],
    ['Verify using the normal entry point','Run the reproducer and relevant regression tests. Record commands and results, and keep manual inspection separate from automated checks.'],
  ],
  prompt:'The date parser rejects a valid leap-day fixture. Read the failing test and parser. Identify the condition causing the rejection, propose a minimal correction, and specify which existing tests cover valid and invalid dates.',
  check:'The reproducer passes with the proposed fix and the original invalid-date cases still fail as expected.',
},
{
  id:'compare-retrieval-pipelines', title:'Compare retrieval pipelines', level:'Advanced', categories:['retrieval'], related:['cohere','openai'],
  description:'Use a fixed query set to isolate the effect of embeddings and reranking.',
  lead:['An embedding model creates vectors used by a candidate search. A reranker then scores specified candidates against a query. The two stages have different inputs and outputs, as documented by OpenAI and Cohere.',[1,2]],
  sources:[
    ['OpenAI','Text embedding 3 small model reference','https://developers.openai.com/api/docs/models/text-embedding-3-small'],
    ['Cohere','Rerank guide','https://docs.cohere.com/docs/rerank'],
  ],
  steps:[
    ['Set up relevance judgments','Collect queries with known answers. Mark relevant documents, source sections, and hard negatives that contain similar words.'],
    ['Measure first-stage recall','Run each candidate generator with a fixed result limit. Measure the fraction of labeled relevant documents in its results.'],
    ['Keep candidates fixed for reranking','Compare the first relevant result position and the share of queries with useful evidence in the first few results. Record latency and input volume by stage.'],
    ['Review by failure type','Separate cases where retrieval excluded a document from those where reranking buried it. Read the underlying source when judgments disagree.'],
  ],
  prompt:'Evaluation fixture: Query “Where do I collect an order after 6 p.m.?” Relevant document: the evening pickup policy. Hard negative: a daytime delivery policy using the same branch name.',
  check:'The report includes the dataset version, index and model IDs, candidate limit, cutoff, judged relevance, and separate stage-level results.',
},
{
  id:'backtest-a-forecast', title:'Backtest a time-series forecast', level:'Advanced', categories:['forecasting','tabular'], related:['amazon','prior-labs'],
  description:'Use historical cutoffs and known-at-the-time features to compare forecasts fairly.',
  lead:['Forecasting: Principles and Practice describes evaluating predictions on a sequence of historical cutoffs. The Chronos-2 paper and model card document probabilistic forecasts and optional covariates.',[1,2,3]],
  sources:[
    ['Hyndman and Athanasopoulos','Forecasting: Principles and Practice, the forecaster’s toolbox','https://otexts.com/fpp3/toolbox.html'],
    ['Ansari et al.','Chronos-2 preprint','https://arxiv.org/abs/2510.15821'],
    ['AutoGluon','Chronos-2 model card','https://huggingface.co/autogluon/chronos-2'],
  ],
  steps:[
    ['Define what is being forecast','Record the target, sampling frequency, intended horizon and handling of missing timestamps.'],
    ['Freeze the data at each cutoff','Build forecasts with only the records that existed then. Include a future event calendar only if it was known at the forecast date.'],
    ['Establish a baseline','Compare against the previous observation or previous seasonal period, whichever fits the task. Use the same target, cutoffs and evaluation metrics for both.'],
    ['Inspect uncertainty and failure slices','For interval forecasts calculate observed coverage. Break out errors by horizon, season and volume band before making an operational decision.'],
  ],
  prompt:'Evaluation fixture: predict the next 14 daily observations from each of six month-end cutoffs. Compare with seasonal naive using a seven-day cycle. Report absolute error by forecast horizon and 80% interval coverage.',
  check:'Each model and baseline sees the same cutoffs. No future target or unobserved covariate leaks into any run.',
},
{
  id:'plan-an-image-to-video-shot', title:'Plan and review an image-to-video shot', level:'Beginner', categories:['video','image'], related:['runway','google','black-forest-labs'],
  description:'Control one visual variable at a time and inspect the footage frame by frame.',
  lead:['Runway’s Gen-4.5 guide distinguishes image-to-video motion prompts from text-to-video prompts that establish both appearance and motion. The Veo API guide describes workflows that accept an image.',[1,2]],
  sources:[
    ['Runway','Creating with Gen-4.5','https://help.runwayml.com/hc/en-us/articles/46974685288467-Creating-with-Gen-4-5'],
    ['Google','Generate videos with Veo','https://ai.google.dev/gemini-api/docs/video'],
  ],
  steps:[
    ['Choose the first frame','Pick an image that already gives you the composition, object placement and lighting needed for the shot.'],
    ['Specify motion','Use one subject action and one camera movement. Define the approximate movement direction and what should remain stable.'],
    ['Review alternatives','Change one phrase across variants, then compare the first, middle and last frames. Look for deformation, flicker and continuity errors.'],
    ['Record decisions','Write down the exact model, source frame, duration, settings and selected variant so a colleague can inspect your result.'],
  ],
  prompt:'The camera slowly pans right along a quiet windowsill. A leaf moves gently in the draft. Keep the pot and window frame fixed and maintain the soft morning light.',
  check:'The first frame preserves the reference. The leaf motion and camera move are consistent, and the pot and frame hold their shapes.',
},
];
