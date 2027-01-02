import {lumaWorkflows,lumaRules} from './luma.mjs';
import {jan2Workflows,jan2Rules} from './jan2.mjs';
import {jan1Workflows,jan1Rules} from './jan1.mjs';
import {dec31Workflows,dec31Rules} from './dec31.mjs';
import {dec29Workflows,dec29Rules} from './dec29.mjs';
import { newReleaseWorkflows, newReleaseRules } from './new-releases.mjs';
import { tencentWorkflows, tencentRules } from './tencent.mjs';
import { apiWorkflows } from './api.mjs';
import { workbenchWorkflows, workbenchRules } from './workbench.mjs';
import { researchWorkflows, researchRules } from './research.mjs';
import { specialtyWorkflows, specialtyRules } from './specialty.mjs';

import { openMossWorkflows, openMossRules } from './openmoss.mjs';
import { dec30Workflows, dec30Rules } from './dec30.mjs';

export const grades = {
  detailed:'Detailed workflow',
  archival:'Historical workflow',
  partial:'Partial instructions',
  incomplete:'Operational instructions missing',
};

const reference = (publisher,title,url) => [publisher,title,url,null,'2026-12-24'];
const repoRefs = [
  reference('Hugging Face','Model cards and intended use','https://huggingface.co/docs/hub/model-cards'),
  reference('Hugging Face','Gated model access','https://huggingface.co/docs/hub/models-gated'),
  reference('Hugging Face','Downloading a pinned repository revision','https://huggingface.co/docs/huggingface_hub/guides/download'),
];

export const evaluation = {
  text:['Keep a small fixture with a known answer and a case where evidence is missing.','Verify each answer against the supplied text. Track invented facts and failures to abstain separately.'],
  code:['Use a small repository fixture with a reproducible failure and its expected behavior.','Review the proposed diff, run the minimal reproducer, and then run the relevant existing tests.'],
  image:['Use a reference you can share and keep it fixed when changing a prompt or setting.','Inspect geometry, crop, lettering and preserved regions at the target output size.'],
  video:['Begin with one subject action or camera motion, plus a reference you may use if needed.','Scrub the opening, middle and ending frames for identity drift, discontinuities and unwanted movement.'],
  audio:['Begin with a short, authorized input or an approved test transcript, depending on the documented task.','For speech, check words, numbers and timing. For audio edits, review the join and compare the output with the source at matched levels.'],
  '3d':['Write down the destination application, desired units and polygon budget before testing.','Inspect silhouette, scale, materials and normals in the destination tool. Compare the exported file with the source reference.'],
  retrieval:['Keep a small judged query set, relevant documents and plausible distractors.','Measure candidate recall before reranking, and record versions and index compatibility separately.'],
  forecasting:['Set the decision horizon and historical cutoffs before comparing models.','Compare the same cutoffs against a seasonal or last-value baseline and check empirical interval coverage.'],
  tabular:['Define a target, a prediction timestamp and a holdout that resembles deployment.','Look for features recorded after the timestamp. Compare model errors and calibration across relevant groups.'],
  robotics:['Use recorded observations or the provider’s named simulator for a documented robot setup.','Check the action shape, completion and boundary violations before considering physical use.'],
  documents:['Use a short document you can share, with one text block and one table whose contents you know.','Check extracted text and table rows against the page, including unclear characters and reading order.'],
  moderation:['Build reviewed examples from the policy you actually need to apply. Include borderline but policy-compliant cases.','Track missed violations and false positives separately, and review uncertain cases with a human.'],
  scientific:['Start from a published evaluation input and record its conditions and units.','Compare with a documented baseline and report uncertainty and limits of the model’s scope.'],
};

const has = (values, key) => values.includes(key);
const modelName = model => model.identifier.toLowerCase();
const retired = model => model.lifecycle.status === 'retired';
const active = model => has(['available','deprecated'],model.lifecycle.status);

const rules = [
  ...lumaRules,
  ...jan2Rules,
  ...jan1Rules,
  ['oldResponses',m=>retired(m) && m.provider.id==='openai' && has(['gpt-5','gpt-5-mini','gpt-5-nano','gpt-5-pro'],modelName(m))],
  ['oldChat',m=>retired(m) && m.provider.id==='openai' && /^gpt-(?:3\.5-turbo(?:-\d{4}|-16k-\d{4})?|4(?:-\d{4}|-32k(?:-\d{4})?|-turbo|-turbo-preview|-vision-preview|-\d{4}-vision-preview|-\d{4}-preview)?)$/.test(modelName(m))],
  ['claudeArchive',m=>retired(m) && m.provider.id==='anthropic' && /^claude-(?:3|opus-4|sonnet-4)(?:-|$)/.test(modelName(m))],
  ['claudeMessages',m=>!retired(m) && active(m) && m.provider.id==='anthropic' && /^claude-(?:opus|sonnet|haiku)(?:-|$)/.test(modelName(m))],
  ['responses',m=>active(m) && m.provider.id==='openai' && /^gpt-(?:6(?:\.[123])?-(?:astra|sol|terra|luna)|5\.[245](?:-mini|-pro)?)$/.test(modelName(m))],
  ['openaiEmbedding',m=>active(m) && m.provider.id==='openai' && /^text-embedding-3-(?:small|large)$/.test(modelName(m))],
  ['geminiText',m=>active(m) && m.provider.id==='google' && has(['gemini-4-carbon','gemini-3.8-flash','gemini-3.6-flash','gemini-3.5-flash-lite','gemini-3.1-flash-lite','gemini-2.5-flash-lite'],modelName(m))],
  ['deepseekChat',m=>!retired(m) && m.provider.id==='deepseek' && has(['deepseek-v4-pro','deepseek-v4-flash'],modelName(m))],
  ['kimiK32Flash',m=>active(m) && m.provider.id==='moonshot' && has(['moonshotai/kimi-k3.2-flash','kimi-k3.2-flash'],modelName(m))],
  ...dec29Rules,
  ...openMossRules,
  ...newReleaseRules,
  ...tencentRules,
  ...specialtyRules,
  ...researchRules,
  ...workbenchRules,
  ...dec31Rules,
  ...dec30Rules,
];
const recipes = {...dec29Workflows,...openMossWorkflows,...apiWorkflows,...newReleaseWorkflows,...tencentWorkflows,...specialtyWorkflows,...researchWorkflows,...workbenchWorkflows,...dec30Workflows,...dec31Workflows,...jan1Workflows,...jan2Workflows,...lumaWorkflows};
for(const [key] of rules) {
  const recipe = recipes[key];
  if(!recipe || !recipe.title || !recipe.input || !recipe.output || !recipe.check || !recipe.limits ||
      !recipe.prerequisites || recipe.steps.length < 3 || !recipe.sources.length ||
      recipe.sources.some(source=>!source[2].startsWith('https://'))) {
    throw new Error('Invalid usage recipe: ' + key);
  }
}

function checkpointGuide(model) {
  const [prepare,check] = evaluation[model.categoryIds[0]];
  const id = model.lifecycle.recordUrl?.split('/').slice(-2).join('/') ?? model.identifier;
  return {
    grade:'partial', reason:'The repository is documented. A compatible runtime and end-to-end inference procedure have not been verified here.',
    title:'Inspect access and the exact checkpoint before running it',
    sources:repoRefs,
    actionUrl:model.lifecycle.recordUrl,
    prerequisites:'The publisher’s model card, access to the repository, and any license acceptance or hardware the card specifies.',
    steps:[
      ['Open the exact card','Find the intended use, model format, input preprocessing, runtime, and license for this repository. A public listing is separate from permission to get the files.'],
      ['Record a revision and inspect the files','If the card authorizes your use, open its files view and select a revision. Use the documented Hub download client to inspect the needed files or retrieve the publisher-selected artifact.'],
      ['Follow a compatible runtime example','Use the example on this card if it names the checkpoint and engine. Check dependencies and memory against the card. If the card gives only a pointer to a base model, confirm variant compatibility before reusing that example.'],
      ['Prepare a task-specific fixture',prepare],
    ],
    example:{label:'Python repository access check. This lists files without running the model.',code:true,
      text:'from huggingface_hub import HfApi\n\napi = HfApi()\nprint(api.list_repo_files(' + JSON.stringify(id) + '))'},
    check:'The repository check returns a list of files if access is permitted. For a model-run result, ' + check.charAt(0).toLowerCase() + check.slice(1),
    limits:'Repository inspection does not establish that weights are accessible, a hosted endpoint exists, or an inference framework supports this variant.',
  };
}

function missingGuide(model) {
  const [prepare,check] = evaluation[model.categoryIds[0]];
  const isRetired = retired(model);
  const sources = model.refs.map(index=>model.provider.sources[index - 1]).slice(0,2);
  const route = model.provider.id === 'openai' ? 'https://developers.openai.com/api/docs/deprecations'
    : model.provider.id === 'anthropic' ? 'https://platform.claude.com/docs/en/about-claude/model-deprecations'
    : model.provider.id === 'google' ? 'https://ai.google.dev/gemini-api/docs/deprecations'
    : undefined;
  return {
    grade:isRetired ? 'partial' : 'incomplete',
    reason:isRetired
      ? 'The retirement is documented. An exact historical request and output format have not been verified for this entry.'
      : 'The sources identify this entry, but an executable model-specific workflow has not been verified.',
    title:isRetired ? 'Trace former access through the release record' : 'Verify the documented access path',
    sources,
    actionUrl:isRetired ? route : undefined,
    prerequisites:isRetired ? 'A public release or lifecycle entry and, if available to you, original example requests or saved outputs.' : 'The provider’s linked documentation for this exact product, identifier or release.',
    steps:isRetired ? [
      ['Match the version and date','Locate the exact identifier and original surface in the cited release record. A downloadable copy or deployment on a different service would have its own terms.'],
      ['Separate preserved evidence from live access','Use any documented request or authorized saved output to study the workflow. The retired surface does not provide a new run of this version.'],
      ['Check a replacement or archive','If the lifecycle source lists a replacement, read its guide before carrying over parameters. ' + prepare],
    ] : [
      ['Find the identifier in the cited source','Check whether the provider lists a named API version, a product selector, a model card, or a research release. Use instructions that mention the same surface and identifier.'],
      ['Confirm prerequisites and output type','Look for required inputs, an access or license statement, and an example that names the version. Keep unknown details open when the source omits them.'],
      ['Prepare a verification fixture',prepare],
    ],
    check,
    limits:'This entry does not establish an endpoint, command, or capability beyond the cited record.',
  };
}

export function usageFor(model) {
  const key = rules.find(([,matches])=>matches(model))?.[0];
  if (key) {
    const recipe = recipes[key];
    const grade = recipe.grade ?? 'detailed';
    if (retired(model) && grade !== 'archival') throw new Error('Retired model received a live guide: ' + model.id);
    return {
      ...recipe, grade,
      sources:recipe.modelSource ? [...recipe.sources,recipe.modelSource(model)] : recipe.sources,
      reason:recipe.reason ?? (grade==='archival' ? 'The cited sources establish the former workflow and its retirement.' : 'The cited sources establish this surface, version or model family, and a usable workflow.'),
      example:recipe.example && {...recipe.example,text:recipe.example.text.replaceAll('@model',model.identifier)},
    };
  }
  if(model.lifecycle.benchmarkGap) return missingGuide(model);
  return model.lifecycle.recordUrl && !retired(model) ? checkpointGuide(model) : missingGuide(model);
}

export const gradeCounts = models => Object.fromEntries(Object.keys(grades).map(grade =>
  [grade,models.filter(model=>model.usage.grade===grade).length]));
