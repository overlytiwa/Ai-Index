export const newProviders = [
  {
    id:'xai',title:'xAI and Grok',organization:'xAI / SpaceXSI',categories:['text','image','video','audio'],related:['openai','google','bytedance'],
    lead:['The Grok product and developer API document language, image, video, and voice models. The developer catalog identifies model endpoints separately from the consumer surface.',[1,2]],
    sources:[
      ['Grok','Grok API product overview','https://grok.com/product/api'],
      ['SpaceXSI','Grok models and pricing reference','https://docs.grok.com/developers/models'],
      ['xAI','Grok-1 weight release and repository','https://github.com/xai-org/grok-1'],
    ],
    background:['The model reference identifies distinct Grok and Grok Imagine offerings. The Grok-1 project separately documents its release of weights and example inference code.',[2,3]],
    technology:['The developer catalog has separate sections for text, image and video, and voice. It distinguishes named snapshots from model aliases and identifies deprecation for selected endpoints.',[2]],
    access:['Check the provider API identifier against the documented model and endpoint. Grok-1 is distributed as a checkpoint separately from later hosted Grok models.',[2,3]],
    workflow:['For a classification task, keep model ID and response shape fixed while evaluating alternate prompts. A routing alias can change the model behind the request. Record the resolved identifier if available.'],
    prompt:'Using only the five supplied records, sort cases by the given urgency rubric and cite which rubric rule and record field drove each label.',
    check:'Review incorrect labels by rubric rule and confirm each cited field exists in its record.',
    models:[
      ['grok-1','Grok-1','Grok','Grok-1',['text'],'Downloadable checkpoint','Grok language model released with an inference example and weights.',[3],'Checkpoint repository',{status:'research',surface:'Publisher weight release',identifiers:[]}],
    ],
  },
  {
    id:'bytedance',title:'ByteDance Seed',organization:'ByteDance',categories:['text','image','video','audio','3d','robotics','scientific'],related:['google','alibaba','luma'],
    lead:['ByteDance Seed publishes multiple model families, including Seed language models, Seedream for images, Seedance for video, Seed Audio, Seed3D and robot control research.',[1,2]],
    sources:[
      ['ByteDance Seed','Seed model directory','https://seed.bytedance.com/en/models'],
      ['ByteDance Seed','ByteDance Seed research and products','https://seed.bytedance.com/en/'],
    ],
    background:['Seed’s research directory groups work by language, media, robotics and science. Names in the research section may not have the same access route as models documented under a product.',[1,2]],
    technology:['The directory distinguishes video, audio and 3D models rather than using a single Seed model identity. It also names research projects in robotics and for scientific applications.',[1]],
    access:['Use the linked release entry to identify the exact version and verify which developer endpoint, product access, or public artifacts it describes.',[1,2]],
    workflow:['For a video review, list the requested shot duration, subjects to preserve, frame references and one intended movement. Log source frames and compare candidate shots at identical timecodes.'],
    prompt:'A stationary overhead shot of a small folded map on a wooden table. A hand slowly unfolds the map, then leaves the frame. Keep the camera and lighting fixed.',
    check:'Track the geometry of the map and table between frames. Record where continuity breaks before choosing an output.',
    models:[],
  },
  {
    id:'z-ai',title:'Z.ai',organization:'Z.ai',categories:['text','code'],related:['deepseek','mistral','moonshot'],
    lead:['Z.ai develops the GLM family. Its developer documentation describes GLM-5.3 and its publisher model repository distributes artifacts for that named release.',[1,2]],
    sources:[
      ['Z.ai','GLM-5.3 developer overview','https://docs.z.ai/guides/llm/glm-5.3'],
      ['Z.ai','GLM-5.3 model card and repository','https://huggingface.co/zai-org/GLM-5.3'],
    ],
    background:['Z.ai publishes developer model specifications and separately identifies the checkpoint through its public registry. The paths and release names are recorded on the model reference and card.',[1,2]],
    technology:['GLM-5.3 is documented as a language model for text and coding workflows. The model card describes the version and supplies framework-specific usage information.',[1,2]],
    access:['Choose the model identifier from the hosted reference or follow the checkpoint card for a local evaluation. Record which access surface and runtime the result came from.',[1,2]],
    workflow:['Start with a repository task that has a small known answer. Pass only the relevant code excerpts and acceptance criteria. Require a patch explanation and verify it with the repository’s own tests.'],
    prompt:'Explain why the parser misses the empty-input case. Identify the condition and propose a minimal patch. Include the specific existing tests to run and one boundary case to check.',
    check:'Run the tests and inspect whether the patch changes behavior for nonempty input.',
    models:[],
  },
  {
    id:'moonshot',title:'Moonshot AI and Kimi',organization:'Moonshot AI',categories:['text','code'],related:['z-ai','deepseek','alibaba'],
    lead:['Moonshot AI develops Kimi models and provides a developer API. The Kimi-K2.6 checkpoint card and API onboarding refer to distinct access methods.',[1,2]],
    sources:[
      ['Kimi','Developer API quickstart','https://platform.kimi.ai/docs/get-your-api-key'],
      ['Moonshot AI','Kimi-K2.6 checkpoint card','https://huggingface.co/moonshotai/Kimi-K2.6'],
    ],
    background:['The Kimi API documentation describes developer access. The publisher’s registry identifies the released Kimi checkpoint independently from an account’s hosted API entitlements.',[1,2]],
    technology:['The Kimi-K2.6 card describes the model inputs, architecture and software for inference. The API quickstart documents configuring a request to the service.',[1,2]],
    access:['Check the exact API model name and which client configuration is supported. Compare that against the checkpoint card when selecting a local or third-party deployment.',[1,2]],
    workflow:['Use a short fixed set of document questions. Separate retrieval errors from bad reasoning by passing known relevant passages to one evaluation run.'],
    prompt:'Compare the two numbered contract excerpts for differences in their stated notice period. Quote the operative sentence from each excerpt and mark unclear wording.',
    check:'Verify that the quoted clauses apply to the same kind of notice before scoring the comparison.',
    models:[],
  },
  {
    id:'ibm',title:'IBM Granite',organization:'IBM',categories:['text','retrieval','forecasting','audio'],related:['mistral','microsoft','amazon'],
    lead:['IBM publishes Granite as a family of AI models. Its model documentation and publisher repositories distinguish text releases from specialist collections and checkpoints.',[1,2,3]],
    sources:[
      ['IBM','Granite model family','https://www.ibm.com/granite'],
      ['IBM','Granite 4.0 technical documentation','https://www.ibm.com/granite/docs/models/granite4-0'],
      ['IBM','Granite publisher registry','https://huggingface.co/ibm-granite/models'],
    ],
    background:['IBM’s Granite documentation describes individual releases and the public registry organizes listings by checkpoint. Granite names can refer to a family, a variant, or a particular repository.',[1,2,3]],
    technology:['The Granite 4.0 technical reference identifies a model generation and its different model classes. The publisher registry separately lists specialist repositories for tasks such as embeddings and speech.',[2,3]],
    access:['Check the exact card for an available checkpoint, setup, and licensing terms. A public repository listing does not establish an API endpoint.',[2,3]],
    workflow:['Pin the repository and revision in a local quality review. Use a small fixed evaluation set, including short documents and difficult excerpts, and record execution conditions.'],
    prompt:'Extract the month, product code and report total from each supplied statement. Give source line numbers and return null for fields missing from the statement.',
    check:'Compare extracted values with a human-reviewed fixture and track missing fields separately from wrong values.',
    models:[],
  },
  {
    id:'allen-ai',title:'Allen Institute for AI',organization:'Allen Institute for AI (Ai2)',categories:['text','code'],related:['meta','ibm','mistral'],
    lead:['The Allen Institute for AI publishes the OLMo family and provides public artifacts for named language-model releases. An individual model card identifies the checkpoint and its documentation.',[1,2]],
    sources:[
      ['Allen Institute for AI','Olmo research project','https://allenai.org/olmo'],
      ['Allen Institute for AI','Olmo 3 32B model card','https://huggingface.co/allenai/Olmo-3-1125-32B'],
    ],
    background:['Ai2 describes OLMo as an open research project. Its project materials and checkpoint card separate the model from associated data, training and evaluation work.',[1,2]],
    technology:['The Olmo 3 model card documents the checkpoint and its intended text-generation use. Check variant cards separately when comparing base, instruction and reasoning versions.',[1,2]],
    access:['Follow the selected checkpoint card for repository access and inference instructions. Record the exact artifact and revision for a reproducible study.',[2]],
    workflow:['Compare the same prompt across checkpoints by pinning decoding configuration. Keep a record of model format and template alongside the test data.'],
    prompt:'Summarize the supplied research abstract in three points. Mark which sentence in the abstract supports each one and omit interpretations absent from the text.',
    check:'Review whether the summary preserves qualified language and limits of the reported results.',
    models:[],
  },

  {
    "id": "inclusion-ai",
    "title": "inclusionAI (Ling)",
    "organization": "inclusionAI",
    "categories": [
      "text",
      "code",
      "documents"
    ],
    "related": [
      "deepseek",
      "mistral",
      "meta"
    ],
    "verified": "2026-12-26",
    "lead": [
      "inclusionAI publishes the Ling language-model family. The Ling-3.3-flash model card identifies text, image and video inputs with textual results and a context window of up to one million tokens.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "inclusionAI",
        "Ling 3.3 collection",
        "https://huggingface.co/collections/inclusionAI/ling-33",
        null,
        "2026-12-26"
      ],
      [
        "inclusionAI",
        "Representative model card",
        "https://huggingface.co/inclusionAI/Ling-3.3-flash",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Ling-3.3-flash registry metadata",
        "https://huggingface.co/api/models/inclusionAI/Ling-3.3-flash",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Ling-3.3-flash-dspark registry metadata",
        "https://huggingface.co/api/models/inclusionAI/Ling-3.3-flash-dspark",
        null,
        "2026-12-26"
      ]
    ],
    "background": [
      "The public Ling 3.3 collection and corresponding checkpoint registry distinguish the main model from a speculative-decoding drafter. The registry documents a downloadable artifact, not by itself a hosted service.",
      [
        1,
        2
      ]
    ],
    "technology": [
      "Ling-3.3-flash is documented as a hybrid-linear mixture-of-experts model with 560 billion total and 25 billion active parameters. The separately listed DSpark checkpoint is used for speculative decoding.",
      [
        2
      ]
    ],
    "access": [
      "Consult the model card for the exact SGLang image and hardware configuration, and the repository license before running the weights. The model card includes a local OpenAI-compatible request example.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Choose a single documented checkpoint. Record the revision and runtime, prepare fixed examples, and review all returned answers against known ground truth."
    ],
    "prompt": "Using only the supplied two sentences, identify the requested date; say unknown if the date is absent.",
    "check": "Compare the result with the source sentences. Do not treat a registry listing as evidence a hosted endpoint exists.",
    "models": [
      [
        "inclusionai-ling-3-3-flash",
        "Ling-3.3-flash",
        "Ling 3.3",
        "inclusionAI/Ling-3.3-flash",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Main multimodal MoE checkpoint; publisher reports 560B total and 25B active parameters. Registry license: mit.",
        [
          1,
          2,
          3
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/inclusionAI/Ling-3.3-flash",
          "registryDate": "2026-12-25",
          "publisherTask": "image-text-to-text"
        }
      ],
      [
        "inclusionai-ling-3-3-flash-dspark",
        "Ling-3.3-flash-dspark",
        "Ling 3.3",
        "inclusionAI/Ling-3.3-flash-dspark",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Companion drafter for the documented DSpark speculative-decoding workflow. Registry license: mit.",
        [
          1,
          2,
          4
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/inclusionAI/Ling-3.3-flash-dspark",
          "registryDate": "2026-12-25",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "sglang"
        }
      ]
    ]
  },
  {
    "id": "internlm",
    "title": "InternLM",
    "organization": "InternLM",
    "categories": [
      "text",
      "code"
    ],
    "related": [
      "deepseek",
      "mistral",
      "meta"
    ],
    "verified": "2026-12-26",
    "lead": [
      "InternLM publishes language-model checkpoints including the Sage-NCP-Preview-9B research family. Its collection separates base, instruction-following, agent and Blender variants from intermediate training checkpoints.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "InternLM",
        "Sage-NCP-Preview-9B collection",
        "https://huggingface.co/collections/internlm/sage-ncp-preview-9b",
        null,
        "2026-12-26"
      ],
      [
        "InternLM",
        "Representative model card",
        "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Base registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Base",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Instruct registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Instruct",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Agent registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Agent",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Blender registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Blender",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Base-Long registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Base-Long",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Base-Agentic registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Base-Agentic",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Midtrain registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Midtrain",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-PretrainMerge registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-PretrainMerge",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step060000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step060000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step119000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step119000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step179000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step179000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step238000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step238000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step298000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step298000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step358000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step358000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step417000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step417000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step477000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step477000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step536000 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step536000",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "Sage-NCP-Preview-9B-Pretrain-step596047 registry metadata",
        "https://huggingface.co/api/models/internlm/Sage-NCP-Preview-9B-Pretrain-step596047",
        null,
        "2026-12-26"
      ]
    ],
    "background": [
      "The publisher provides a collection of 18 repositories with public checkpoints for the Sage-NCP preview family; these document multiple training stages rather than separate commercial APIs.",
      [
        1,
        2
      ]
    ],
    "technology": [
      "The agent card describes an 8.9-billion-parameter dense Next Concept Prediction architecture and a tool-use fine-tuning stage. The agent can request calls; execution is performed by an application that checks permissions.",
      [
        2
      ]
    ],
    "access": [
      "For the agent checkpoint, the publisher describes LMDeploy and a vLLM research integration. Use the exact card for other versions and check GPU, software and license requirements before downloading or executing code.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Choose a single documented checkpoint. Record the revision and runtime, prepare fixed examples, and review all returned answers against known ground truth."
    ],
    "prompt": "Using only the supplied two sentences, identify the requested date; say unknown if the date is absent.",
    "check": "Compare the result with the source sentences. Do not treat a registry listing as evidence a hosted endpoint exists.",
    "models": [
      [
        "internlm-sage-ncp-preview-9b-base",
        "Sage-NCP-Preview-9B-Base",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Base",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named checkpoint in the publisher's official family collection. Registry license: apache-2.0.",
        [
          1,
          2,
          3
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-instruct",
        "Sage-NCP-Preview-9B-Instruct",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Instruct",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named checkpoint in the publisher's official family collection. Registry license: apache-2.0.",
        [
          1,
          2,
          4
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Instruct",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-agent",
        "Sage-NCP-Preview-9B-Agent",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Agent",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Agent-oriented fine-tuned checkpoint for multi-step tool use. Registry license: apache-2.0.",
        [
          1,
          2,
          5
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-blender",
        "Sage-NCP-Preview-9B-Blender",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Blender",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Blender-oriented variant listed in the publisher's model collection. Registry license: apache-2.0.",
        [
          1,
          2,
          6
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Blender",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-base-long",
        "Sage-NCP-Preview-9B-Base-Long",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Base-Long",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named base-model variant in the publisher's research collection. Registry license: apache-2.0.",
        [
          1,
          2,
          7
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base-Long",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-base-agentic",
        "Sage-NCP-Preview-9B-Base-Agentic",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Base-Agentic",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named base-model variant in the publisher's research collection. Registry license: apache-2.0.",
        [
          1,
          2,
          8
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Base-Agentic",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-midtrain",
        "Sage-NCP-Preview-9B-Midtrain",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Midtrain",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named checkpoint in the publisher's official family collection. Registry license: apache-2.0.",
        [
          1,
          2,
          9
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Midtrain",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrainmerge",
        "Sage-NCP-Preview-9B-PretrainMerge",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-PretrainMerge",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Named checkpoint in the publisher's official family collection. Registry license: apache-2.0.",
        [
          1,
          2,
          10
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-PretrainMerge",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step060000",
        "Sage-NCP-Preview-9B-Pretrain-step060000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step060000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          11
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step060000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step119000",
        "Sage-NCP-Preview-9B-Pretrain-step119000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step119000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          12
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step119000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step179000",
        "Sage-NCP-Preview-9B-Pretrain-step179000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step179000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          13
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step179000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step238000",
        "Sage-NCP-Preview-9B-Pretrain-step238000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step238000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          14
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step238000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step298000",
        "Sage-NCP-Preview-9B-Pretrain-step298000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step298000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          15
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step298000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step358000",
        "Sage-NCP-Preview-9B-Pretrain-step358000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step358000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          16
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step358000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step417000",
        "Sage-NCP-Preview-9B-Pretrain-step417000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step417000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          17
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step417000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step477000",
        "Sage-NCP-Preview-9B-Pretrain-step477000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step477000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          18
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step477000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step536000",
        "Sage-NCP-Preview-9B-Pretrain-step536000",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step536000",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          19
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step536000",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "internlm-sage-ncp-preview-9b-pretrain-step596047",
        "Sage-NCP-Preview-9B-Pretrain-step596047",
        "Sage-NCP-Preview-9B",
        "internlm/Sage-NCP-Preview-9B-Pretrain-step596047",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Intermediate pretraining checkpoint identified by the step number in the repository name. Registry license: apache-2.0.",
        [
          1,
          2,
          20
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Pretrain-step596047",
          "registryDate": "2026-12-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ]
    ]
  },
  {
    "id": "llm-jp",
    "title": "LLM-jp",
    "organization": "National Institute of Informatics, LLM-jp",
    "categories": [
      "text",
      "code"
    ],
    "related": [
      "deepseek",
      "mistral",
      "meta"
    ],
    "verified": "2026-12-26",
    "lead": [
      "LLM-jp is a language-model research project at Japan’s National Institute of Informatics. Its LLM-jp-4.2 series targets Japanese and English language tasks.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "LLM-jp",
        "LLM-jp-4.2 model collection",
        "https://huggingface.co/collections/llm-jp/llm-jp-42-models",
        null,
        "2026-12-26"
      ],
      [
        "National Institute of Informatics, LLM-jp",
        "Representative model card",
        "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "llm-jp-4.2-8b-thinking registry metadata",
        "https://huggingface.co/api/models/llm-jp/llm-jp-4.2-8b-thinking",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "llm-jp-4.2-8b-thinking-FP8 registry metadata",
        "https://huggingface.co/api/models/llm-jp/llm-jp-4.2-8b-thinking-FP8",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "llm-jp-4.2-8b-thinking-GGUF registry metadata",
        "https://huggingface.co/api/models/llm-jp/llm-jp-4.2-8b-thinking-GGUF",
        null,
        "2026-12-26"
      ],
      [
        "Hugging Face",
        "llm-jp-4.2-8b-thinking-eagle3 registry metadata",
        "https://huggingface.co/api/models/llm-jp/llm-jp-4.2-8b-thinking-eagle3",
        null,
        "2026-12-26"
      ]
    ],
    "background": [
      "The model card identifies the National Institute of Informatics research center and describes the 4.2 series as research and development models. Its collection lists the Thinking model alongside FP8, GGUF and EAGLE3 repositories.",
      [
        1,
        2
      ]
    ],
    "technology": [
      "The 8B Thinking model card describes pretraining and mid-training followed by supervised fine-tuning, preference optimization, reinforcement learning, model merging and distillation.",
      [
        2
      ]
    ],
    "access": [
      "The publisher lists local inference examples for the standard Thinking checkpoint, with separate repositories for other formats. Check the precise format and runtime before selecting a variant.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Choose a single documented checkpoint. Record the revision and runtime, prepare fixed examples, and review all returned answers against known ground truth."
    ],
    "prompt": "Using only the supplied two sentences, identify the requested date; say unknown if the date is absent.",
    "check": "Compare the result with the source sentences. Do not treat a registry listing as evidence a hosted endpoint exists.",
    "models": [
      [
        "llm-jp-llm-jp-4-2-8b-thinking",
        "llm-jp-4.2-8b-thinking",
        "LLM-jp-4.2",
        "llm-jp/llm-jp-4.2-8b-thinking",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Research language-model checkpoint with post-training for reasoning and instruction following. Registry license: apache-2.0.",
        [
          1,
          2,
          3
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking",
          "registryDate": "2026-12-25",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "llm-jp-llm-jp-4-2-8b-thinking-fp8",
        "llm-jp-4.2-8b-thinking-FP8",
        "LLM-jp-4.2",
        "llm-jp/llm-jp-4.2-8b-thinking-FP8",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Separately listed FP8 checkpoint. Registry license: apache-2.0.",
        [
          1,
          2,
          4
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-FP8",
          "registryDate": "2026-12-25",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "llm-jp-llm-jp-4-2-8b-thinking-gguf",
        "llm-jp-4.2-8b-thinking-GGUF",
        "LLM-jp-4.2",
        "llm-jp/llm-jp-4.2-8b-thinking-GGUF",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Separately listed GGUF checkpoint. Registry license: apache-2.0.",
        [
          1,
          2,
          5
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-GGUF",
          "registryDate": "2026-12-25",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "llm-jp-llm-jp-4-2-8b-thinking-eagle3",
        "llm-jp-4.2-8b-thinking-eagle3",
        "LLM-jp-4.2",
        "llm-jp/llm-jp-4.2-8b-thinking-eagle3",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Separately listed EAGLE3 companion checkpoint. Registry license: apache-2.0.",
        [
          1,
          2,
          6
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-eagle3",
          "registryDate": "2026-12-23",
          "publisherTask": "text-generation",
          "publisherLibrary": "vllm"
        }
      ]
    ]
  }
,
];
