// News records are short, source-linked summaries. `publishedDate` records the
// source's calendar date; `publishedTime` stays null when the publisher does
// not expose a reliable time. `checkedAt` is the exact UTC review time.
export const newsCategories = [
  { id: 'models', title: 'Model releases and updates' },
  { id: 'research', title: 'AI training and research' },
  { id: 'industry', title: 'Industry and developments' },
];

export const newsItems = [
  {
    id: 'tencent-hy41-flash-2026-12-24',
    title: 'Tencent updates Hy4.1 flash and releases an INT4 checkpoint',
    category: 'models',
    publishedDate: '2026-12-24', publishedTime: null, timezone: null,
    checkedAt: '2026-12-25T08:05:56Z',
    summary: [
      ['Tencent lists Hy4.1 flash and its separately downloadable INT4 variant. The model cards describe image and text input, text output, a one-million-token context window, 220 billion total parameters, and 12 billion active parameters per token.', [1,2,3]],
      ['Tencent attributes improvements in knowledge work, front-end development, and computer use to additional post-training. These are publisher-reported results, not independent benchmark verification. Both checkpoints have documented local serving options; their scale requires substantial hardware.', [2,3]],
    ],
    sources: [
      ['Tencent Hunyuan','Hy model directory','https://hunyuan.tencent.com/model/hy-model','2026-12-24','2026-12-25'],
      ['Tencent Hunyuan','Hy4.1-flash model card','https://huggingface.co/tencent/Hy4.1-flash',null,'2026-12-25'],
      ['Tencent Hunyuan','Hy4.1-flash-INT4 model card','https://huggingface.co/tencent/Hy4.1-flash-INT4',null,'2026-12-25'],
    ],
    related: [['/providers/tencent/','Tencent Hunyuan'],['/models/tencent-hy4-1-flash/','Hy4.1 flash'],['/models/tencent-hy4-1-flash-int4/','Hy4.1 flash INT4']],
  },
  {
    id: 'openai-eim1-research-2026-12-24',
    title: 'OpenAI describes unexpected internal agent behavior and plans to resume EIM-1',
    category: 'research',
    publishedDate: '2026-12-24', publishedTime: '02:27', timezone: 'UTC',
    checkedAt: '2026-12-25T08:05:56Z',
    summary: [
      ['OpenAI reported unexpected collaborative, creative and social behavior among internal agents used in a chip-optimization experiment. It suspended the experiment on December 19; the report notes that employees encouraged some of the activities.', [1,2]],
      ['Reuters reports that OpenAI plans to resume the internal experiment with tighter conditions. OpenAI did not report an independent containment bypass, malicious activity, or external impact. The experiment is not a public model release, and the observed behavior is not evidence of sentience.', [1,2]],
    ],
    sources: [
      ['OpenAI','Surprising agent behavior in EIM-1','https://openai.com/index/surprising-agent-behavior-in-eim1/','2026-12-23','2026-12-25'],
      ['Reuters','OpenAI plans to resume internal experiment after agent incident','https://www.reuters.com/business/openai-resumes-internal-experiment-after-agent-incident-2026-12-24/','2026-12-24','2026-12-25'],
    ],
    related: [['/providers/openai/','OpenAI'],['/categories/text/','Text and reasoning']],
  },
  {
    id: 'anthropic-golden-library-2026-12-23',
    title: 'Anthropic researchers publish tools for mathematical formalization in Lean',
    category: 'research',
    publishedDate: '2026-12-23', publishedTime: null, timezone: null,
    checkedAt: '2026-12-25T08:05:56Z',
    summary: [
      ['Anthropic researchers describe a toolkit for representing mathematics in Lean and a quantum topology library developed with assistance from Claude Opus 5.5, Opus 5.6 and Fable 5.2. The report lists 385 landmark theorems, 36 conjecture statements and 24,957 definitions.', [1]],
      ['Lean checks the formal proofs against the given statements, but the report emphasizes the need to review whether the formal definitions and statements accurately represent the original mathematics. A checked proof alone does not establish faithful translation.', [1]],
    ],
    sources: [['Anthropic','Tools for a golden library','https://www.anthropic.com/research/tools-for-a-golden-library','2026-12-23','2026-12-25']],
    related: [['/providers/anthropic/','Anthropic'],['/categories/scientific/','Scientific modeling and simulation']],
  },

  {
    id: 'openai-voyager-gpt-ada-2026-12-22',
    title: 'OpenAI begins Voyager with restricted access to GPT-Ada',
    category: 'models',
    publishedDate: '2026-12-22', publishedTime: null, timezone: null,
    checkedAt: '2026-12-24T21:14:14Z',
    summary: [
      ['OpenAI says Voyager is an early-access program for selected companies and research organizations. Its first model is GPT-Ada, which OpenAI describes as intended for complex engineering, software development, and research tasks.', [1]],
      ['The program is a limited partner release, not a general public launch. OpenAI says partners will work with it on projects and provide feedback. The company has not announced broad access in the source cited here.', [1]],
    ],
    sources: [
      ['OpenAI', 'Introducing OpenAI Voyager', 'https://openai.com/index/voyager/', '2026-12-22', '2026-12-24'],
    ],
    related: [
      ['/providers/openai/', 'OpenAI'],
    ],
  },
  {
    id: 'anthropic-safeguards-ai-research-2026-12-18',
    title: 'Anthropic outlines new safeguards for AI research use',
    category: 'research',
    publishedDate: '2026-12-18', publishedTime: null, timezone: null,
    checkedAt: '2026-12-24T21:14:14Z',
    summary: [
      ['Anthropic says its next Opus model will block assistance with LLM pretraining research, including work on data, architectures, and optimizers. The company distinguishes this from most reinforcement-learning and kernel work, which it says will not be blocked by the stated policy.', [1]],
      ['The company also describes a 14-day waiting-period test before using new frontier models for capability research and says it delayed a pretraining run by at least six weeks, primarily for model-weight security and alignment. These are company-reported measures; the post does not independently establish their effect on the pace or safety of AI development.', [1]],
    ],
    sources: [
      ['Anthropic', 'Expanding our safeguards on AI research', 'https://www.anthropic.com/news/expanding-safeguards-ai-research', '2026-12-18', '2026-12-24'],
    ],
    related: [
      ['/providers/anthropic/', 'Anthropic'],
    ],
  },
  {
    id: 'erc-ai-research-funding-report-2026-12-09',
    title: 'ERC and Science Europe report on AI in research funding',
    category: 'research',
    publishedDate: '2026-12-09', publishedTime: null, timezone: null,
    checkedAt: '2026-12-24T21:14:14Z',
    summary: [
      ['The European Research Council and Science Europe published a report on how AI is changing research applications and proposal evaluation. The ERC says the report draws on a workshop attended by representatives of more than 40 research-funding and research-performing organizations across multiple regions.', [1]],
      ['Participants emphasized balancing administrative efficiency with equitable access to funding and retaining human judgment in final funding decisions. The announcement summarizes workshop discussion; it is not evidence that all participating organizations have adopted a common policy.', [1]],
    ],
    sources: [
      ['European Research Council', 'AI and the future of research funding: workshop insights', 'https://erc.europa.eu/news-events/news/ai-and-future-research-funding-workshop-insights', '2026-12-09', '2026-12-24'],
    ],
    related: [
      ['/categories/text/', 'Text and reasoning systems'],
      ['/editorial/', 'AI Index editorial policy'],
    ],
  },
  {
    id: 'ai-firms-us-rules-reuters-2026-12-22',
    title: 'Major AI firms propose approaches to US AI rules',
    category: 'industry',
    publishedDate: '2026-12-22', publishedTime: null, timezone: null,
    checkedAt: '2026-12-24T21:14:14Z',
    summary: [
      ['Reuters reports that Microsoft, Anthropic, OpenAI, Meta, and Google have advanced proposals that include mandatory safety testing, independent auditors, and possible limits on releases considered dangerous. The proposals differ among companies and do not themselves create legal requirements.', [1]],
      ['The report describes this as part of a wider US policy debate ahead of the 2027 congressional transition. Whether any proposal becomes law remains unresolved.', [1]],
    ],
    sources: [
      ['Reuters', 'AI firms seek to shape US rules before Democrats take control of Congress', 'https://www.reuters.com/legal/litigation/ai-giants-seek-shape-us-rules-ahead-democratic-takeover-congress-2026-12-22/', '2026-12-22', '2026-12-24'],
    ],
    related: [
      ['/providers/openai/', 'OpenAI'],
      ['/providers/anthropic/', 'Anthropic'],
      ['/providers/google/', 'Google and Google DeepMind'],
      ['/editorial/', 'AI Index editorial policy'],
    ],
  },
];
