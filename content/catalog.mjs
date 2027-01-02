export const verified = '2026-12-24';

export const categories = [
  ['text', 'Text and reasoning', 'Language models for drafting, extracting, analyzing, and reasoning over information.', 'Evaluate claims against source material and track performance by task.'],
  ['code', 'Code', 'Models and products for code completion, repository assistance, and software maintenance.', 'Review diffs and run repository tests before accepting a change.'],
  ['image', 'Image', 'Models for creating or editing still images from descriptions and reference images.', 'Compare outputs at final resolution. Verify details such as text, edges, and preserved features.'],
  ['video', 'Video', 'Models that synthesize moving images from text, stills, or other visual inputs.', 'Evaluate short shots for continuity, motion, and artifacts before assembling a sequence.'],
  ['audio', 'Audio', 'Speech synthesis and recognition, music systems, and non-musical sound generation.', 'Define the output type first. Review intelligibility or timing and verify usage terms for the chosen product.'],
  ['3d', '3D', 'Models for geometry, texture, and other assets used in three-dimensional scenes.', 'Inspect topology, normals, scale, and materials in the destination tool.'],
  ['retrieval', 'Embeddings and retrieval', 'Models for creating vector representations and ranking candidate search results.', 'Measure retrieval and reranking separately on representative queries.'],
  ['forecasting', 'Time-series forecasting', 'Models for predicting future observations from ordered historical data.', 'Backtest at the intended horizon against a seasonal or last-value baseline.'],
  ['tabular', 'Structured and tabular prediction', 'Models for predicting numeric outcomes or class labels from row-and-column data.', 'Use a split that matches deployment and check for target leakage.'],
  ['documents', 'Document understanding', 'Models for extracting text, layout, and structure from documents.', 'Evaluate on scans, tables, and layouts representative of the collection.'],
  ['moderation', 'Moderation and safety classification', 'Models for labeling content against a taxonomy or policy.', 'Check both missed cases and false positives against a reviewed policy set.'],
  ['scientific', 'Scientific modeling and simulation', 'Models for scientific prediction, physical simulation, and research tasks.', 'Record the conditions of the evaluation and compare with a domain baseline.'],
  ['robotics', 'Robotics and action control', 'Models that map observations and instructions to robot actions.', 'Start with recorded data and simulation. Validate setup-specific boundaries before hardware evaluation.'],
].map(([id, title, description, guidance]) => ({id, title, description, guidance}));

export const terms = [
  ['API', 'An interface software uses to call a service. Products from one provider can have different APIs and capabilities.'],
  ['Checkpoint', 'A saved set of model parameters. A family may contain multiple checkpoints with different sizes, training, and license terms.'],
  ['Context window', 'The amount of tokenized material a model can consider in a request. Provider accounting for input and output can differ.'],
  ['Covariate', 'An additional variable used to forecast a target series, such as a known holiday indicator.'],
  ['Embedding', 'A numerical representation of an input that can be compared with other representations for tasks such as retrieval.'],
  ['Fill-in-the-middle', 'Code completion conditioned on the text before and after the missing span.'],
  ['Foundation model', 'A model trained broadly and adapted or reused for multiple downstream tasks.'],
  ['Inference', 'Running a trained model on an input to produce a prediction, representation, action, or other output.'],
  ['Model alias', 'An API identifier that may point to a different underlying model version over time.'],
  ['Model card', 'Documentation describing a model, including its intended use, evaluation, limitations, or license.'],
  ['Open weights', 'Model parameters made available to download under specified terms. Check the terms for the particular checkpoint.'],
  ['PBR', 'Physically based rendering. In an asset workflow this commonly involves separate material maps such as base color, roughness, and metallic.'],
  ['Quantile forecast', 'An estimate of a particular percentile of the future outcome distribution.'],
  ['RAG', 'Retrieval-augmented generation. A pipeline retrieves source material and passes it to a generator for use in an answer.'],
  ['Reranking', 'Reordering candidates from an initial search, usually by scoring them against the query.'],
  ['Structured output', 'An output constrained to a machine-readable shape, such as a supported JSON Schema. Application-level validation may still be needed.'],
  ['VLA', 'Vision-language-action model. It produces actions conditioned on inputs such as images and language.'],
];

export const revisions = [
  {"date":"2027-01-02","title":"Luma model and legacy access reconciliation; three AI news reports","detail":"Reconciled the Luma provider, added ten documented historical and current model/version or named hosted variant records (not new January launches), corrected access, documented current API credit rates and migration, and added three sourced reports on Anthropic data sharing, a Claude behavior evaluation, and the reported A2A data breach.","links":[["/providers/luma/","Luma AI"],["/models/ray-3-2/","Ray3.2"],["/models/uni-1-1/","Uni-1.1"],["/models/uni-1-max/","Uni-1 Max"],["/news/anthropic-sift-privacy-audit-2027-01-01/","Anthropic discloses unintended data sharing with fraud prevention vendor"],["/news/claude-telemetry-model-behavior-study-2026-12-31/","Researcher compares Claude coding-agent responses to user tracking requests"],["/news/a2a-reported-ai-assisted-cyberattack-2027-01-01/","Italian utility reports customer-data theft in attack it associates with AI"]]},
  {"date":"2027-01-02","title":"New Neo and GR00T2 checkpoints, Apodex catalog and historical inventory reconciliation","detail":"Indexed 65 newly identified model/checkpoint records (three newly released, five provider families audited), including Apodex as a newly indexed provider. Added model-specific workflows, source-reported benchmarks and four sourced news items; updated the Grok 5 beta API identifier and pricing and reconciled two Trinity records. Historical checkpoint additions are not described as new releases.","links":[["/providers/arcee-ai/","Arcee AI"],["/providers/apodex/","Apodex"],["/providers/openmoss/","OpenMOSS"],["/providers/allen-ai/","Allen Institute for AI"],["/providers/nvidia/","NVIDIA"],["/providers/xai/","Grok beta update"],["/benchmarks/","Benchmarks"],["/news/","News archive"]]},
  {"date":"2027-01-01","title":"AI agent infrastructure, research data access and physical intelligence funding","detail":"Added three cited news reports on Tencent Cloud's Cube Sandbox preview, OpenAI's Researcher API terms and Manifold AI's reported financing. Model and benchmark inventories are unchanged.","links":[["/news/openai-researcher-api-dsa-2026-12-31/","OpenAI publishes Researcher API terms for independent online safety studies"],["/news/manifold-ai-series-a1-physical-intelligence-2026-12-31/","Manifold AI announces more than RMB 300 million in Series A1 financing"],["/news/tencent-cube-sandbox-1-0-preview-2026-12-31/","Tencent Cloud previews Cube Sandbox 1.0 for AI agent execution"]]},
  {"date":"2027-01-01","title":"Scientific AI, automated decision protections and chip export controls","detail":"Added four cited news reports on Apodex Flash 1.0, Colorado automated decision-making protections, proposed timing of US chip restrictions, and MIT reinforcement-learning materials research. Updated the Grok 5 beta account with the official announcement and publisher evaluation and promotional pricing details.","links":[["/news/apodex-flash-1-0-scientific-model-2027-01-01/","Apodex releases Flash 1.0 for scientific research through its API"],["/news/colorado-automated-decision-making-law-2027-01-01/","Colorado begins implementing automated decision-making technology protections"],["/news/us-export-controls-modernization-act-ai-chips-2027-01-01/","US chip export restrictions are expected to become law without presidential signature"],["/news/mit-reinforcement-learning-superconducting-magnets-2026-12-31/","MIT researchers report reinforcement-learning method for superconducting material design"],["/news/xai-grok-5-limited-beta-2026-12-31/","Grok 5 opens a limited beta for selected testers"]]},
  {"date": "2027-01-01", "title": "Frontier AI safety laws, Codex analytics and agent data discovery", "detail": "Added four source-backed news reports on the New York and Illinois frontier AI safety laws, South Korean semiconductor exports, the Codex desktop analytics defect and Agentic Resource Discovery 1.0.", "links": [["/news/new-york-illinois-frontier-ai-safety-laws-2027-01-01/", "New York and Illinois frontier AI safety laws take effect"], ["/news/south-korea-semiconductor-exports-december-2026-2027-01-01/", "South Korean semiconductor exports reach a monthly record amid AI infrastructure demand"], ["/news/openai-codex-desktop-analytics-git-diffs-2026-12-31/", "OpenAI disables Codex desktop analytics feature after reports of unintended code transmission"], ["/news/hugging-face-ard-1-banyan-open-data-2026-12-30/", "Hugging Face introduces Agentic Resource Discovery 1.0 and Banyan data search"]]},
  {"date": "2027-01-01", "title": "New model checkpoints, speech benchmarks and January pricing changes", "detail": "Added 23 new-to-index named checkpoints, including recent releases and earlier model gaps, four provider profiles, new model-specific tutorials, ten benchmark views and four news stories. Updated exact Gemini API pricing effective January 1.", "links": [["/providers/river-ai/", "River AI"], ["/providers/xingchen-agi/", "XingChen AGI"], ["/providers/lablup/", "Lablup"], ["/providers/agnes-ai/", "Agnes AI"], ["/providers/openbmb/", "OpenBMB"], ["/providers/inclusion-ai/", "inclusionAI"], ["/benchmarks/artificial-analysis-asr-wer-2027-01-01/", "Non-streaming ASR AA-WER"], ["/benchmarks/artificial-analysis-tts-provider-voice-2027-01-01/", "TTS Provider Voice Arena"], ["/news/", "AI News"]]},
  {"date":"2026-12-31","title":"Agnes model releases, FAA investment agreement and AI training dispute","detail":"Added three cited articles, covering the Agnes 3.1 Flash and Pro weight releases, the FAA warrant agreement and the reported Grok training dispute. Supplemented the existing South Korean GPU allocation article with reporting on the public-private frontier AI program.","links":[["/news/agnes-3-1-flash-pro-weights-2026-12-31/","Agnes AI publishes Agnes 3.1 Flash and Pro multimodal model weights"],["/news/faa-air-space-intelligence-warrant-2026-12-31/","FAA signs warrant agreement with air-traffic AI contractor Air Space Intelligence"],["/news/spacex-anthropic-grok-training-dispute-2026-12-30/","Musk says Anthropic access was restored after dispute over Grok training"],["/news/south-korea-2027-gpu-allocation-2026-12-30/","South Korea 2027 GPU allocation and frontier AI plan"]]},
  {"date":"2026-12-31","title":"AI data-center power agreements, chatbot safety and Qwen speech evaluation","detail":"Added two sourced reports on new electricity supply contracts and the AP/FRONTLINE investigation. Updated the existing Qwen-Audio-4 report with official API documentation and independent speech evaluation snapshots.","links":[["/news/xcel-nrg-ai-data-center-power-agreements-2026-12-31/","Xcel Energy and NRG disclose long-term power agreements for AI data centers"],["/news/ap-frontline-ai-scam-compound-investigation-2026-12-31/","AP and FRONTLINE investigate chatbot use and safety failures in scam compounds"],["/news/alibaba-qwen-audio-4-2026-12-30/","Alibaba Qwen-Audio-4 speech models and evaluations"]]},
{"date": "2026-12-31", "title": "Diffusion language model previews and AI infrastructure", "detail": "Added three source-backed news reports on China Telecom's Xing4.1-Flash weights, Lablup's MIR research previews and Reuters' report on Italy's AI gigafactory bid.", "links": [["/news/china-telecom-xing41-flash-weights-2026-12-30/", "China Telecom publishes Xing4.1-Flash model weights"], ["/news/lablup-mir-diffusion-previews-2026-12-30/", "Lablup announces two MIR diffusion language model research previews"], ["/news/domyn-italy-eu-ai-gigafactory-bid-2026-12-30/", "Reuters reports Italian AI gigafactory bid led by Domyn"]]},
{"date": "2026-12-31", "title": "Qwen audio and image releases, Grok beta and model coverage", "detail": "Added 35 new-to-index model records across OpenBMB, Alibaba, inclusionAI, Xiaomi, xAI, LastKV and Fortytwo, separating newly announced and older checkpoint records from packaging formats. Added current hosted pricing, publisher-card licenses, 11 benchmark views and four cited news items.", "links": [["/providers/openbmb/", "OpenBMB"], ["/providers/lastkv/", "LastKV"], ["/providers/fortytwo/", "Fortytwo"], ["/models/qwen-image-3-5/", "Qwen-Image-3.5"], ["/models/qwen-audio-4-live/", "Qwen-Audio-4-Live"], ["/models/grok-5-beta/", "Grok 5 beta"], ["/models/xiaomi-robotics-2/", "Xiaomi-Robotics-2"], ["/benchmarks/robocasa365-overall-2026-12-24/", "RoboCasa365"], ["/news/", "AI News"]]},

  {"date": "2026-12-30", "title": "Life sciences agents, multi-agent research and GPU allocation", "detail": "Added three cited reports on Kimi's life sciences toolkit, Microsoft Agensh 1.6 and South Korea's 2027 B200-equivalent GPU allocation plan.", "links": [["/news/moonshot-kimi-life-science-plugin-2026-12-30/", "Moonshot AI introduces Kimi Life Science research tools"], ["/news/south-korea-2027-gpu-allocation-2026-12-30/", "South Korea approves 33,000 B200-equivalent GPUs for AI projects in 2027"], ["/news/microsoft-agensh-16-2026-12-29/", "Microsoft researchers release Agensh 1.6 for general multi-agent tasks"]]},
  {"date": "2026-12-30", "title": "AI infrastructure and public-sector agent guidance", "detail": "Added three cited reports covering South Korea's public-sector AI-agent telephone guidelines, reported Oracle financing for OpenAI inference chips, and AWS B200 Capacity Blocks pricing.", "links": [["/news/south-korea-public-ai-agent-call-guidelines-2026-12-30/", "South Korea issues emergency guidance for AI-agent calls to public agencies"], ["/news/oracle-broadcom-jalapeno-chip-financing-2026-12-30/", "Reports link Oracle's $15.7 billion supplier credit facility to OpenAI inference chips"], ["/news/aws-b200-capacity-block-prices-2026-12-29/", "AWS schedules a January increase in B200 reservation rates"]]},
  {"date": "2026-12-30", "title": "Qwen releases and AI computing infrastructure news", "detail": "Added four cited reports on Qwen-Image-3.5, the Qwen-Audio-4 family, Huawei's 2027 AI strategy and Reuters' report on chip production expectations.", "links": [["/news/alibaba-qwen-image-3-5-2026-12-30/", "Alibaba announces Qwen-Image-3.5 for generation and iterative editing"], ["/news/alibaba-qwen-audio-4-2026-12-30/", "Reports describe Alibaba's Qwen-Audio-4 speech model family"], ["/news/huawei-2027-ai-compute-strategy-2026-12-30/", "Huawei outlines AI infrastructure priorities for 2027"], ["/news/google-nvidia-ai-chip-output-reuters-2026-12-29/", "Reuters reports expectations of comparable Google and NVIDIA chip production in 2027"]]},
  {date:'2026-12-30',title:'Model catalog and first-party API documentation',detail:'Added twenty distinct model or checkpoint entries across Meta, inclusionAI, OpenBMB, Robbyant, Reflection, Deepgram, Mistral and InternLM; added detailed Kimi K3.2 Flash API and Deepgram TTS walkthroughs plus Stem Fission variant-specific usage; published a publisher-reported Beam benchmark row, one current industry news report and updated provider source-scope notes.',links:[['/models/','Model catalog'],['/providers/','Provider directory'],['/models/moonshotai-kimi-k3-2-flash/','Kimi K3.2 Flash'],['/benchmarks/reflection-beam-1-0-swebench-verified/','Beam SWE-bench Verified'],['/news/','AI News']]},
  {"date": "2026-12-29", "title": "Live speech models and inference efficiency research", "detail": "Added three source-backed reports covering OpenBMB’s DSpark draft model, inclusionAI’s LLaDA3.0-Live and Reflection’s Beam serving measurements.", "links": [["/news/openbmb-mini-cpm-o-55-dspark-2026-12-29/", "OpenBMB publishes a speculative decoding checkpoint for MiniCPM-o 5.5"], ["/news/inclusionai-llada3-live-2026-12-28/", "inclusionAI publishes LLaDA3.0-Live for simultaneous spoken dialogue"], ["/news/reflection-beam-serving-efficiency-2026-12-28/", "Reflection publishes inference optimization results for Beam 1.0"]]},
  {"date": "2026-12-29", "title": "Gemini security disclosure and AI release news", "detail": "Added four sourced reports on Google, Robbyant, Meta Stem Fission and Kimi first-party API access; updated the existing Claude Desktop incident with Anthropic’s disclosure, and documented Kimi API pricing.", "links": [["/news/google-gemini-testing-environment-breach-2026-12-29/", "Google discloses theft of code associated with two Gemini 4 models"], ["/news/robbyant-series-a-2026-12-29/", "Robbyant announces a 6 billion yuan Series A financing for embodied AI"], ["/news/meta-stem-fission-release-announcement-2026-12-28/", "Meta researchers announce MIT-licensed Stem Fission source separation models"], ["/news/moonshot-kimi-k32-flash-first-party-api-2026-12-28/", "Moonshot AI makes Kimi K3.2 Flash available through its own API"], ["/news/anthropic-claude-desktop-device-check-2026-12-28/", "Anthropic turns off experimental Claude Desktop device checks"], ["/models/moonshotai-kimi-k3-2-flash/", "Kimi K3.2 Flash"]]},
  {"date": "2026-12-29", "title": "Research checkpoints, legacy speech options and benchmark expansion", "detail": "Added 26 named checkpoints and 18 documented legacy Deepgram API options, one provider profile, five benchmark views, detailed usage coverage, and three source-backed news reports.", "links": [["/providers/sand-ai/", "Sand.ai"], ["/providers/inclusion-ai/", "inclusionAI"], ["/providers/llm-jp/", "LLM-jp"], ["/providers/internlm/", "InternLM"], ["/providers/allen-ai/", "Ai2"], ["/providers/deepgram/", "Deepgram"], ["/benchmarks/llm-jp-scibench-1-1/", "SciBench v1.1"], ["/news/fca-ai-agent-consumer-warning-2026-12-29/", "UK financial watchdog warns consumers against sharing banking logins with AI agents"], ["/news/sand-ai-magi-2-weights-2026-12-28/", "Sand.ai releases MAGI-2 audiovisual generation weights under a non-commercial license"], ["/news/ant-digital-dt-ocr-2026-12-28/", "Ant Digital Technologies publishes DT-OCR-1.0 document recognition weights"]]},
  {"date": "2026-12-28", "title": "Science reasoning and GPU access", "detail": "Added two source-backed news reports on LLM-jp's science research checkpoint and Zettabyte's self-service GPU offering.", "links": [["/news/zettabyte-self-service-gpu-cloud-2026-12-28/", "Zettabyte opens self-service GPU rentals for AI training and inference"], ["/news/llm-jp-science-reasoning-2026-12-27/", "Japan's NII publishes a Japanese and English science reasoning model"]]},
  {"date": "2026-12-28", "title": "Model merging and AI infrastructure news", "detail": "Added three source-backed news reports on inclusionAI's Qwen4 merge, Singapore's NVIDIA chip-server charges and its AI-assisted cybersecurity advisory.", "links": [["/news/singapore-megaspeed-ai-chip-charges-2026-12-28/", "Singapore charges cloud operator Megaspeed over alleged AI chip server transfers"], ["/news/inclusionai-unimerge-qwen4-general-2026-12-28/", "inclusionAI expands Uni-Merge with a Qwen4-35B-A3B general-purpose checkpoint"], ["/news/singapore-ai-cybersecurity-advisory-2026-12-27/", "Singapore police and cybersecurity agency issue advisory on AI-assisted cyberattacks"]]},
  {"date":"2026-12-27","title":"Speech, multimodal agents and research model catalog expansion","detail":"Added 45 named model entries, including Sakana AI and Deepgram provider profiles, Agent-Venus, LLM-jp-Live and HappyShrimp 2.0. Added model-specific documented workflows and expanded coverage audit.","links":[["/providers/sakana-ai/","Sakana AI"],["/providers/deepgram/","Deepgram"],["/providers/inclusion-ai/","inclusionAI"],["/providers/llm-jp/","LLM-jp"],["/providers/alibaba/","Alibaba Cloud"],["/coverage/","Coverage audit"]]},
  {
  "date": "2026-12-26",
  "title": "New provider profiles and recent model checkpoints",
  "detail": "Added inclusionAI, InternLM and LLM-jp provider profiles, 24 named checkpoint repositories, OpenAI Sound and four detailed usage walkthroughs. Documented research and product access separately; added two source-backed news stories.",
  "links": [
    [
      "/providers/inclusion-ai/",
      "inclusionAI"
    ],
    [
      "/providers/internlm/",
      "InternLM"
    ],
    [
      "/providers/llm-jp/",
      "LLM-jp"
    ],
    [
      "/models/openai-sound/",
      "OpenAI Sound"
    ],
    [
      "/coverage/",
      "Coverage audit"
    ],
    [
      "/news/",
      "AI News"
    ]
  ]
},
  {date:'2026-12-25', title:'Tencent Hy4.1 checkpoint documentation and Hunyuan3D tutorials',
   detail:'Separated the Hy4.1 flash INT4 checkpoint, added source-backed model usage guides for both variants and both Hunyuan3D 2.1 components, and published three sourced AI News stories.',
   links:[['/providers/tencent/','Tencent Hunyuan'],['/news/','AI News'],['/coverage/','Coverage audit']]},

  {date: verified, title: 'First edition', detail: 'Established the task taxonomy, provider profiles, model catalog, tutorials and source policy.'},
  {
    date: verified,
    title: 'Coverage expanded to 30 providers',
    detail: 'Added 17 researched profiles across language and code, image, video, audio, 3D, retrieval, forecasting, tabular prediction, and robotics. The catalog now distinguishes a trainable estimator from a model release.',
    links: [['/providers/', 'Provider directory'], ['/models/', 'Model catalog']],
  },
  {
    date: verified,
    title: 'OpenAI image catalog update',
    detail: 'Added GPT Image 2 and its documented dated snapshot to the OpenAI profile and model catalog.',
    links: [['/providers/openai/', 'OpenAI'], ['/models/gpt-image-2/', 'GPT Image 2']],
  },
  {
    date: verified,
    title: 'Model lifecycle and coverage audit',
    detail: 'Added dated API shutdowns, historical releases, alternate identifiers, and source-by-source audit notes. Coverage is tracked separately from availability.',
    links: [['/coverage/', 'Coverage audit'], ['/models/lifecycle/retired/', 'Retired models']],
  },
  {
    date: verified,
    title: 'Public model and checkpoint inventory expanded',
    detail: 'Expanded the catalog with publisher-listed checkpoint repositories, regional service caveats, retirement dates and six additional provider profiles.',
    links: [['/models/', 'Model catalog'], ['/coverage/', 'Coverage audit']],
  },
  {
    date: verified,
    title: 'Current and historical model walkthroughs',
    detail: 'Added model usage sections, endpoint and checkpoint procedures, archived examples, and a per-model audit of documentation gaps.',
    links: [['/coverage/', 'Coverage audit'], ['/models/', 'Model directory']],
  },
  {
    date: '2026-12-27',
    title: 'Model pricing, licenses and usage limits',
    detail: 'Added per-surface cost labels, publisher-declared checkpoint licenses, hosted pricing references, free-plan allowances and pricing browse pages. Unverified or retired access is identified explicitly; local compute costs remain separate.',
    links: [['/models/', 'Browse models by pricing'], ['/coverage/', 'Coverage audit']],
  },
  {
    date: '2026-12-27',
    title: 'Public benchmark comparisons',
    detail: 'Added category benchmark directories and source-reported numerical evaluations, with tested configurations and evidence labels. Missing matches and reference-only benchmarks are identified explicitly.',
    links: [['/benchmarks/', 'Browse benchmarks'], ['/coverage/', 'Coverage audit']],
  },
  {
    date: '2026-12-27',
    title: 'Benchmark catalog reconciliation and masthead',
    detail: 'Added publisher-documented releases and provider profiles identified by the benchmark audit, reconciled source-tested aliases, and created evidence pages for remaining benchmark-listed labels without counting them as verified releases. Applied the AI Index wordmark and social preview artwork.',
    links: [['/benchmarks/systems/', 'Benchmark-listed systems'], ['/models/', 'Model catalog']],
  },
  {date:'2026-12-28',title:'OpenMOSS checkpoint inventory',detail:'Added 39 publisher-documented checkpoints with exact model cards, access terms, and three separately noted compatibility artifacts. Added model-specific tutorials and source-reported simulation benchmarks.',links:[['/providers/openmoss/','OpenMOSS'],['/coverage/','Coverage audit']]},
  {date:'2026-12-28',title:'Reader suggestions by email',detail:'Replaced the policy page with a contact page for model suggestions and corrections. Public visitors cannot edit the encyclopedia.',links:[['/contact/','Contact']]},
  {date:'2026-12-28',title:'Search engine discovery',detail:'Enabled indexing on public articles, added canonical page addresses and an automatically generated sitemap. Search results and error pages remain excluded from indexing.'},
];

export const glossarySources = [
  ['Stanford CRFM', 'On the opportunities and risks of foundation models', 'https://crfm.stanford.edu/report.html'],
  ['Hugging Face', 'Model cards', 'https://huggingface.co/docs/hub/model-cards'],
  ['OpenAI', 'Structured outputs', 'https://developers.openai.com/api/docs/guides/structured-outputs'],
  ['Cohere', 'Rerank', 'https://docs.cohere.com/docs/rerank'],
  ['Hyndman and Athanasopoulos', 'Forecasting: Principles and Practice', 'https://otexts.com/fpp3/'],
];
