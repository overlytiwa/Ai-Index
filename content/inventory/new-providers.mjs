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
    "verified": "2026-12-27",
    "lead": [
      "inclusionAI publishes the Ling language model family and Agent-Venus multimodal agent checkpoints. The latter are designed for tool use and computer interaction.",
      [
        1,
        2,
        5,
        7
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
      ],
      [
        "inclusionAI",
        "Agent-Venus-35BA3B model card",
        "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B",
        null,
        "2026-12-27"
      ],
      [
        "Hugging Face",
        "Agent-Venus-35BA3B registry metadata",
        "https://huggingface.co/api/models/inclusionAI/Agent-Venus-35BA3B",
        null,
        "2026-12-27"
      ],
      [
        "inclusionAI",
        "Agent-Venus-125BA6B model card",
        "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B",
        null,
        "2026-12-27"
      ],
      [
        "Hugging Face",
        "Agent-Venus-125BA6B registry metadata",
        "https://huggingface.co/api/models/inclusionAI/Agent-Venus-125BA6B",
        null,
        "2026-12-27"
      ],
      [
        "inclusionAI",
        "Agent-Venus-125BA6B license",
        "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B/blob/main/LICENSE",
        null,
        "2026-12-27"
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
      ],
      [
        "inclusionai-agent-venus-35ba3b",
        "Agent-Venus-35BA3B",
        "Agent-Venus",
        "inclusionAI/Agent-Venus-35BA3B",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "35B total and 3B active parameters; multimodal agent checkpoint for tool and computer use. License: Apache 2.0.",
        [
          5,
          6
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B",
          "registryDate": "2026-12-22",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "inclusionai-agent-venus-125ba6b",
        "Agent-Venus-125BA6B",
        "Agent-Venus",
        "inclusionAI/Agent-Venus-125BA6B",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "125B total and 6B active parameters; multimodal agent checkpoint with separate license terms. License: Qwen Community License 1.0 (check commercial conditions).",
        [
          7,
          8,
          9
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B",
          "registryDate": "2026-12-22",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers"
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
      "code",
      "audio"
    ],
    "related": [
      "deepseek",
      "mistral",
      "meta"
    ],
    "verified": "2026-12-27",
    "lead": [
      "LLM-jp is a research project at Japan’s National Institute of Informatics. Its 4.2 series targets Japanese and English language tasks, and Live-v1 is a Japanese speech dialogue model.",
      [
        1,
        2,
        7,
        10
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
      ],
      [
        "National Institute of Informatics, LLM-jp",
        "LLM-jp-Live-v1 model card",
        "https://huggingface.co/llm-jp/llm-jp-live-v1",
        null,
        "2026-12-27"
      ],
      [
        "Hugging Face",
        "LLM-jp-Live-v1 registry metadata",
        "https://huggingface.co/api/models/llm-jp/llm-jp-live-v1",
        null,
        "2026-12-27"
      ],
      [
        "LLM-jp",
        "Inference and requirements",
        "https://github.com/llm-jp/llm-jp-live-v1",
        null,
        "2026-12-27"
      ],
      [
        "NII",
        "Release announcement",
        "https://www.nii.ac.jp/news/release/2026/1225-2.html",
        "2026-12-25",
        "2026-12-27"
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
      ],
      [
        "llm-jp-llm-jp-live-v1",
        "LLM-jp-Live-v1",
        "LLM-jp-Live",
        "llm-jp/llm-jp-live-v1",
        [
          "audio"
        ],
        "Publisher checkpoint repository",
        "Japanese full-duplex speech dialogue; 0.96B trained parameters distributed separately from the frozen base LLM, Whisper encoder and Mimi codec. Announced December 25. License: Apache 2.0; Moshi-derived components require attribution.",
        [
          7,
          8,
          9,
          10
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/llm-jp/llm-jp-live-v1",
          "registryDate": "2026-12-18"
        }
      ]
    ]
  },
  {
    "id": "sakana-ai",
    "title": "Sakana AI",
    "organization": "Sakana AI",
    "categories": [
      "text",
      "image",
      "audio",
      "code"
    ],
    "related": [
      "alibaba",
      "llm-jp",
      "meta"
    ],
    "verified": "2026-12-27",
    "lead": [
      "Sakana AI publishes research checkpoints for language models, image models and speech synthesis. Its LongTail-TTS model targets infrequently spoken Japanese kanji vocabulary.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "Sakana AI",
        "Public model registry",
        "https://huggingface.co/SakanaAI/models",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "LongTail-TTS model card",
        "https://huggingface.co/SakanaAI/longtail-tts",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "LongTail-TTS research code",
        "https://github.com/SakanaAI/longtail-tts",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Japanese physical AI research selection",
        "https://sakana.ai/nedo-sawara/",
        "2026-12-25",
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "EvoVLM-JP-v1-7B publisher model card",
        "https://huggingface.co/SakanaAI/EvoVLM-JP-v1-7B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "EvoLLM-JP-v1-7B publisher model card",
        "https://huggingface.co/SakanaAI/EvoLLM-JP-v1-7B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "EvoLLM-JP-A-v1-7B publisher model card",
        "https://huggingface.co/SakanaAI/EvoLLM-JP-A-v1-7B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "EvoLLM-JP-v1-10B publisher model card",
        "https://huggingface.co/SakanaAI/EvoLLM-JP-v1-10B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "EvoSDXL-JP-v1 publisher model card",
        "https://huggingface.co/SakanaAI/EvoSDXL-JP-v1",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "DiscoPOP-zephyr-7b-gemma publisher model card",
        "https://huggingface.co/SakanaAI/DiscoPOP-zephyr-7b-gemma",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-8B-Instruct-OS-Expert publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-OS-Expert",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-8B-Instruct-DB-Expert publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-DB-Expert",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Evo-Ukiyoe-v1 publisher model card",
        "https://huggingface.co/SakanaAI/Evo-Ukiyoe-v1",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Evo-Nishikie-v1 publisher model card",
        "https://huggingface.co/SakanaAI/Evo-Nishikie-v1",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-EvoVLM-JP-v2 publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-EvoVLM-JP-v2",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-8B-Instruct-Coding-Expert publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-Coding-Expert",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TAID-LLM-1.5B publisher model card",
        "https://huggingface.co/SakanaAI/TAID-LLM-1.5B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-8B-Instruct-CycleQD-CS publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-CycleQD-CS",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TAID-VLM-2B publisher model card",
        "https://huggingface.co/SakanaAI/TAID-VLM-2B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TinySwallow-1.5B publisher model card",
        "https://huggingface.co/SakanaAI/TinySwallow-1.5B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TinySwallow-1.5B-Instruct publisher model card",
        "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TinySwallow-1.5B-Instruct-q4f32_1-MLC publisher model card",
        "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-q4f32_1-MLC",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "TinySwallow-1.5B-Instruct-GGUF publisher model card",
        "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-GGUF",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Llama-3-Karamaru-v1 publisher model card",
        "https://huggingface.co/SakanaAI/Llama-3-Karamaru-v1",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "RLT-7B publisher model card",
        "https://huggingface.co/SakanaAI/RLT-7B",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "RLT-32B publisher model card",
        "https://huggingface.co/SakanaAI/RLT-32B",
        null,
        "2026-12-27"
      ]
    ],
    "background": [
      "The public registry includes Evo model families, TinySwallow, RLT, and other specialized research artifacts. The December 25 physical AI project is future research, not an already released model.",
      [
        1,
        4
      ]
    ],
    "technology": [
      "LongTail-TTS is a Japanese speech synthesizer based on Qwen3-TTS 1.7B; the model uses a single built-in speaker and outputs 24 kHz mono audio.",
      [
        2,
        3
      ]
    ],
    "access": [
      "The publisher makes checkpoints available under different terms. LongTail-TTS weights and supplied voice assets have a non-commercial license even though the inference code is MIT-licensed.",
      [
        1,
        2,
        3
      ]
    ],
    "workflow": [
      "Select a specific checkpoint and license; follow the corresponding model card, record the runtime, and test a small known input before wider use."
    ],
    "prompt": "Summarize a short supplied Japanese paragraph in one sentence, without adding facts.",
    "check": "Compare the answer with the source text; for speech, verify readings and pronunciation.",
    "models": [
      [
        "sakanaai-longtail-tts",
        "longtail-tts",
        "LongTail-TTS",
        "SakanaAI/longtail-tts",
        [
          "audio"
        ],
        "Publisher checkpoint repository",
        "Japanese TTS research checkpoint for rare kanji readings; single built-in speaker, non-commercial weight license.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/longtail-tts",
          "registryDate": "2026-12-23",
          "publisherTask": "text-to-speech"
        }
      ],
      [
        "sakanaai-evovlm-jp-v1-7b",
        "EvoVLM-JP-v1-7B",
        "Evo",
        "SakanaAI/EvoVLM-JP-v1-7B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed image-to-text checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          5
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/EvoVLM-JP-v1-7B",
          "registryDate": "2024-03-04",
          "publisherTask": "image-to-text",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-evollm-jp-v1-7b",
        "EvoLLM-JP-v1-7B",
        "Evo",
        "SakanaAI/EvoLLM-JP-v1-7B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: other. Verify the exact format and supported runtime in the card.",
        [
          1,
          6
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/EvoLLM-JP-v1-7B",
          "registryDate": "2024-03-06",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-evollm-jp-a-v1-7b",
        "EvoLLM-JP-A-v1-7B",
        "Evo",
        "SakanaAI/EvoLLM-JP-A-v1-7B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          7
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/EvoLLM-JP-A-v1-7B",
          "registryDate": "2024-03-08",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-evollm-jp-v1-10b",
        "EvoLLM-JP-v1-10B",
        "Evo",
        "SakanaAI/EvoLLM-JP-v1-10B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: other. Verify the exact format and supported runtime in the card.",
        [
          1,
          8
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/EvoLLM-JP-v1-10B",
          "registryDate": "2024-03-08",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-evosdxl-jp-v1",
        "EvoSDXL-JP-v1",
        "Evo",
        "SakanaAI/EvoSDXL-JP-v1",
        [
          "image"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-to-image checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          9
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/EvoSDXL-JP-v1",
          "registryDate": "2024-03-14",
          "publisherTask": "text-to-image",
          "publisherLibrary": "diffusers"
        }
      ],
      [
        "sakanaai-discopop-zephyr-7b-gemma",
        "DiscoPOP-zephyr-7b-gemma",
        "DiscoPOP-zephyr-7b-gemma",
        "SakanaAI/DiscoPOP-zephyr-7b-gemma",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: gemma. Verify the exact format and supported runtime in the card.",
        [
          1,
          10
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/DiscoPOP-zephyr-7b-gemma",
          "registryDate": "2024-06-12",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-llama-3-8b-instruct-os-expert",
        "Llama-3-8B-Instruct-OS-Expert",
        "Llama-3 expert models",
        "SakanaAI/Llama-3-8B-Instruct-OS-Expert",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          11
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-OS-Expert",
          "registryDate": "2024-06-17",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-llama-3-8b-instruct-db-expert",
        "Llama-3-8B-Instruct-DB-Expert",
        "Llama-3 expert models",
        "SakanaAI/Llama-3-8B-Instruct-DB-Expert",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          12
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-DB-Expert",
          "registryDate": "2024-06-17",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-evo-ukiyoe-v1",
        "Evo-Ukiyoe-v1",
        "Evo",
        "SakanaAI/Evo-Ukiyoe-v1",
        [
          "image"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-to-image checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          13
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Evo-Ukiyoe-v1",
          "registryDate": "2024-07-11",
          "publisherTask": "text-to-image",
          "publisherLibrary": "diffusers"
        }
      ],
      [
        "sakanaai-evo-nishikie-v1",
        "Evo-Nishikie-v1",
        "Evo",
        "SakanaAI/Evo-Nishikie-v1",
        [
          "image"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed image-to-image checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          14
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Evo-Nishikie-v1",
          "registryDate": "2024-07-11",
          "publisherTask": "image-to-image",
          "publisherLibrary": "diffusers"
        }
      ],
      [
        "sakanaai-llama-3-evovlm-jp-v2",
        "Llama-3-EvoVLM-JP-v2",
        "Evo",
        "SakanaAI/Llama-3-EvoVLM-JP-v2",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed image-to-text checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          15
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-EvoVLM-JP-v2",
          "registryDate": "2024-07-29",
          "publisherTask": "image-to-text",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-llama-3-8b-instruct-coding-expert",
        "Llama-3-8B-Instruct-Coding-Expert",
        "Llama-3 expert models",
        "SakanaAI/Llama-3-8B-Instruct-Coding-Expert",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          16
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-Coding-Expert",
          "registryDate": "2024-07-29",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-taid-llm-1-5b",
        "TAID-LLM-1.5B",
        "TAID",
        "SakanaAI/TAID-LLM-1.5B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          17
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TAID-LLM-1.5B",
          "registryDate": "2024-08-07",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-llama-3-8b-instruct-cycleqd-cs",
        "Llama-3-8B-Instruct-CycleQD-CS",
        "Llama-3 expert models",
        "SakanaAI/Llama-3-8B-Instruct-CycleQD-CS",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          18
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-8B-Instruct-CycleQD-CS",
          "registryDate": "2024-08-12",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-taid-vlm-2b",
        "TAID-VLM-2B",
        "TAID",
        "SakanaAI/TAID-VLM-2B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed visual-question-answering checkpoint; registry license: mit. Verify the exact format and supported runtime in the card.",
        [
          1,
          19
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TAID-VLM-2B",
          "registryDate": "2024-08-14",
          "publisherTask": "visual-question-answering",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-tinyswallow-1-5b",
        "TinySwallow-1.5B",
        "TinySwallow",
        "SakanaAI/TinySwallow-1.5B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          20
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TinySwallow-1.5B",
          "registryDate": "2024-12-26",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-tinyswallow-1-5b-instruct",
        "TinySwallow-1.5B-Instruct",
        "TinySwallow",
        "SakanaAI/TinySwallow-1.5B-Instruct",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          21
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct",
          "registryDate": "2025-01-07",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-tinyswallow-1-5b-instruct-q4f32-1-mlc",
        "TinySwallow-1.5B-Instruct-q4f32_1-MLC",
        "TinySwallow",
        "SakanaAI/TinySwallow-1.5B-Instruct-q4f32_1-MLC",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          22
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-q4f32_1-MLC",
          "registryDate": "2025-01-24",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-tinyswallow-1-5b-instruct-gguf",
        "TinySwallow-1.5B-Instruct-GGUF",
        "TinySwallow",
        "SakanaAI/TinySwallow-1.5B-Instruct-GGUF",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          23
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct-GGUF",
          "registryDate": "2025-01-29",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-llama-3-karamaru-v1",
        "Llama-3-Karamaru-v1",
        "Llama-3-Karamaru-v1",
        "SakanaAI/Llama-3-Karamaru-v1",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: llama3. Verify the exact format and supported runtime in the card.",
        [
          1,
          24
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/Llama-3-Karamaru-v1",
          "registryDate": "2025-03-19",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers"
        }
      ],
      [
        "sakanaai-rlt-7b",
        "RLT-7B",
        "RLT",
        "SakanaAI/RLT-7B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          25
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/RLT-7B",
          "registryDate": "2025-06-21",
          "publisherTask": "text-generation"
        }
      ],
      [
        "sakanaai-rlt-32b",
        "RLT-32B",
        "RLT",
        "SakanaAI/RLT-32B",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Publisher-listed text-generation checkpoint; registry license: apache-2.0. Verify the exact format and supported runtime in the card.",
        [
          1,
          26
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "surface": "Hugging Face checkpoint registry",
          "identifiers": [],
          "recordUrl": "https://huggingface.co/SakanaAI/RLT-32B",
          "registryDate": "2025-06-22",
          "publisherTask": "text-generation"
        }
      ]
    ]
  },
  {
    "id": "deepgram",
    "title": "Deepgram",
    "organization": "Deepgram",
    "categories": [
      "audio"
    ],
    "related": [
      "elevenlabs",
      "openai"
    ],
    "verified": "2026-12-27",
    "lead": [
      "Deepgram offers hosted speech recognition, speech synthesis and voice-agent services. Its model documentation describes Nova transcription variants and Flux conversational recognition.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "Deepgram",
        "Model options",
        "https://developers.deepgram.com/docs/model",
        null,
        "2026-12-27"
      ],
      [
        "Deepgram",
        "Models and languages overview",
        "https://developers.deepgram.com/docs/models-languages-overview",
        null,
        "2026-12-27"
      ],
      [
        "Deepgram",
        "December 25 English Nova-3 update",
        "https://developers.deepgram.com/changelog/2026/12/25",
        "2026-12-25",
        "2026-12-27"
      ],
      [
        "Deepgram",
        "December 17 Flux STT version update",
        "https://developers.deepgram.com/changelog/2026/12/17",
        "2026-12-17",
        "2026-12-27"
      ]
    ],
    "background": [
      "Nova-3 and Nova-2 are separately documented transcription generations. The December 25 update reaches existing English batch requests without changing their identifiers.",
      [
        1,
        3
      ]
    ],
    "technology": [
      "Nova models provide transcription variants for specific domains. Flux STT uses conversational turn detection and has separate English and multilingual versions.",
      [
        1,
        2,
        4
      ]
    ],
    "access": [
      "Use the documented model parameter and language selection in the corresponding speech endpoint. Explicit Flux snapshot identifiers distinguish versions from dynamically resolved aliases.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Choose a short recording you have permission to process, transcribe it, and compare recognized words to a manually prepared reference."
    ],
    "prompt": "Transcribe a permitted short recording of a speaker reading a prepared sentence.",
    "check": "Compare wording, punctuation and numbers with the reference.",
    "models": [
      [
        "deepgram-nova-3",
        "Nova-3 General",
        "Nova-3",
        "nova-3",
        [
          "audio"
        ],
        "Hosted API",
        "General-purpose batch and streaming transcription; December 25 English batch update uses the existing alias.",
        [
          1,
          2,
          3
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": [
            "nova-3-general"
          ]
        }
      ],
      [
        "deepgram-nova-3-medical",
        "Nova-3 Medical",
        "Nova-3",
        "nova-3-medical",
        [
          "audio"
        ],
        "Hosted API",
        "Medical vocabulary option. Verify language and mode support.",
        [
          1,
          2,
          3
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-3-pharma",
        "Nova-3 Pharma",
        "Nova-3",
        "nova-3-pharma",
        [
          "audio"
        ],
        "Hosted API",
        "Pharmaceutical terminology option; consult documented support before use.",
        [
          1,
          2,
          3
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2",
        "Nova-2 general",
        "Nova-2",
        "nova-2",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for general audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": [
            "nova-2-general"
          ]
        }
      ],
      [
        "deepgram-nova-2-meeting",
        "Nova-2 meeting",
        "Nova-2",
        "nova-2-meeting",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for meeting audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-phonecall",
        "Nova-2 phonecall",
        "Nova-2",
        "nova-2-phonecall",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for low-bandwidth calls. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-voicemail",
        "Nova-2 voicemail",
        "Nova-2",
        "nova-2-voicemail",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for single-speaker voicemail. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-finance",
        "Nova-2 finance",
        "Nova-2",
        "nova-2-finance",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for financial vocabulary. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-conversationalai",
        "Nova-2 conversationalai",
        "Nova-2",
        "nova-2-conversationalai",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for conversational speech. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-video",
        "Nova-2 video",
        "Nova-2",
        "nova-2-video",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for video audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-medical",
        "Nova-2 medical",
        "Nova-2",
        "nova-2-medical",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for medical vocabulary. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-drivethru",
        "Nova-2 drivethru",
        "Nova-2",
        "nova-2-drivethru",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for drive-through audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-automotive",
        "Nova-2 automotive",
        "Nova-2",
        "nova-2-automotive",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for automotive audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-nova-2-atc",
        "Nova-2 atc",
        "Nova-2",
        "nova-2-atc",
        [
          "audio"
        ],
        "Hosted API",
        "Documented Nova-2 transcription option for air-traffic-control audio. Check language availability.",
        [
          1,
          2
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-flux-general-en-v1-0",
        "Flux STT English v1.0",
        "Flux STT",
        "flux-general-en-v1.0",
        [
          "audio"
        ],
        "Hosted API",
        "Version-pinned conversational speech recognition with turn detection. English language support.",
        [
          1,
          2,
          4
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram streaming speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-flux-general-en-v1-5",
        "Flux STT English v1.5",
        "Flux STT",
        "flux-general-en-v1.5",
        [
          "audio"
        ],
        "Hosted API",
        "Version-pinned conversational speech recognition with turn detection. English language support.",
        [
          1,
          2,
          4
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram streaming speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-flux-general-multi-v1-0",
        "Flux STT Multilingual v1.0",
        "Flux STT",
        "flux-general-multi-v1.0",
        [
          "audio"
        ],
        "Hosted API",
        "Version-pinned conversational speech recognition with turn detection. 10 documented languages.",
        [
          1,
          2,
          4
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram streaming speech API",
          "identifiers": []
        }
      ],
      [
        "deepgram-flux-general-multi-v1-5",
        "Flux STT Multilingual v1.5",
        "Flux STT",
        "flux-general-multi-v1.5",
        [
          "audio"
        ],
        "Hosted API",
        "Version-pinned conversational speech recognition with turn detection. 55 documented languages.",
        [
          1,
          2,
          4
        ],
        "API model",
        {
          "status": "available",
          "surface": "Deepgram streaming speech API",
          "identifiers": []
        }
      ]
    ]
  },
];
