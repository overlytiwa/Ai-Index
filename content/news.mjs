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
