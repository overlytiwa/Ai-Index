export const jan2Workflows={
  "arcee-ai-neo-flash-base": {
    "title": "Use Neo-Flash-Base for raw text completion",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/Neo-Flash-Base",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Plain-text prompt (no chat template)",
    "output": "Generated continuation",
    "prerequisites": "Four NVIDIA GB300 GPUs were used in the published test. Python 3.12, CUDA 13, Transformers 5.27.1; allow about 852 GB BF16 storage.",
    "steps": [
      [
        "Select one weight format",
        "The BF16 path is for Transformers or vLLM; EP4 (~340 GB) is a separate packed inference format in the same repository. Review the accompanying model code before trusting it."
      ],
      [
        "Load the published checkpoint",
        "Use AutoTokenizer and AutoModelForCausalLM following the model card’s exact device mapping and dtype settings. Bind any serving deployment to your chosen restricted interface."
      ],
      [
        "Generate the initial test",
        "Tokenize a raw prefix without a chat template, call generate with a small deterministic new-token limit, and decode."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/Neo-Flash-Base; prompt: The capital of France is; max_new_tokens=8; do_sample=False"
    },
    "check": "Inspect the continuation and record actual GPU memory, context and precision.",
    "limits": "The reported 512K context is not a promise of the maximum practical context on every serving setup. The publisher tested vLLM at 32,768 tokens on four GB300 GPUs. No hosted free plan is verified."
  },
  "arcee-ai-neo-lite-base": {
    "title": "Use Neo-Lite-Base for raw text completion",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/Neo-Lite-Base",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Plain-text prompt (no chat template)",
    "output": "Generated continuation",
    "prerequisites": "Four NVIDIA GB300 GPUs were used in the published test. Python 3.12, CUDA 13, Transformers 5.27.1; allow about 413 GB BF16 storage.",
    "steps": [
      [
        "Select one weight format",
        "The BF16 path is for Transformers or vLLM; EP4 (~215 GB) is a separate packed inference format in the same repository. Review the accompanying model code before trusting it."
      ],
      [
        "Load the published checkpoint",
        "Use AutoTokenizer and AutoModelForCausalLM following the model card’s exact device mapping and dtype settings. Bind any serving deployment to your chosen restricted interface."
      ],
      [
        "Generate the initial test",
        "Tokenize a raw prefix without a chat template, call generate with a small deterministic new-token limit, and decode."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/Neo-Lite-Base; prompt: The capital of France is; max_new_tokens=8; do_sample=False"
    },
    "check": "Inspect the continuation and record actual GPU memory, context and precision.",
    "limits": "The reported 512K context is not a promise of the maximum practical context on every serving setup. The publisher tested vLLM at 32,768 tokens on four GB300 GPUs. No hosted free plan is verified."
  },
  "arcee-ai-trinity-mini": {
    "title": "Load Trinity-Mini in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/Trinity-Mini",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Chat messages",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Apply the tokenizer chat template for this chat checkpoint."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/Trinity-Mini; Prompt: Return the prime factors of 12."
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "arcee-ai-trinity-nano-preview": {
    "title": "Load Trinity-Nano-Preview in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/Trinity-Nano-Preview",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Chat messages",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Apply the tokenizer chat template for this chat checkpoint."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/Trinity-Nano-Preview; Prompt: Return the prime factors of 12."
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "arcee-ai-afm-4-5b-base-pre-anneal": {
    "title": "Load AFM-4.5B-Base-Pre-Anneal in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/AFM-4.5B-Base-Pre-Anneal",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Raw text prefix",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Follow the card’s raw-text tokenizer and generation example; do not assume the chat template is supported."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/AFM-4.5B-Base-Pre-Anneal; Prefix: The prime factors of 12 are"
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "arcee-ai-afm-4-5b-preview": {
    "title": "Load AFM-4.5B-Preview in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/AFM-4.5B-Preview",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Chat messages",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Apply the tokenizer chat template for this chat checkpoint."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/AFM-4.5B-Preview; Prompt: Return the prime factors of 12."
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "arcee-ai-afm-4-5b-base": {
    "title": "Load AFM-4.5B-Base in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/AFM-4.5B-Base",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Raw text prefix",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Follow the card’s raw-text tokenizer and generation example; do not assume the chat template is supported."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/AFM-4.5B-Base; Prefix: The prime factors of 12 are"
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "arcee-ai-afm-4-5b": {
    "title": "Load AFM-4.5B in Transformers",
    "sources": [
      [
        "arcee-ai",
        "Exact checkpoint model card",
        "https://huggingface.co/arcee-ai/AFM-4.5B",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Chat messages",
    "output": "Generated text",
    "prerequisites": "Compatible Transformers/PyTorch environment and hardware sized for the checkpoint.",
    "steps": [
      [
        "Load the checkpoint and tokenizer",
        "Use the exact model ID with AutoTokenizer and AutoModelForCausalLM; review the card’s dtype and device requirements."
      ],
      [
        "Prepare the documented input",
        "Apply the tokenizer chat template for this chat checkpoint."
      ],
      [
        "Generate a short test",
        "Use model.generate with a short generation limit and decode the result."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "arcee-ai/AFM-4.5B; Prompt: Return the prime factors of 12."
    },
    "check": "Check the generated answer or continuation; verify the selected version and context.",
    "limits": "Resource use depends on dtype, hardware and context. Hosted access is separate; the checkpoint itself has its own declared license."
  },
  "apodex-apodex-1-0-mini": {
    "title": "Serve Apodex-1.0-mini locally",
    "sources": [
      [
        "apodex",
        "Exact checkpoint model card",
        "https://huggingface.co/apodex/Apodex-1.0-mini",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Text prompts and documented tool schemas",
    "output": "Generated text or tool calls",
    "prerequisites": "Compatible vLLM/SGLang and hardware for the 35B-class model; verify checkpoint license and memory.",
    "steps": [
      [
        "Prepare exact model",
        "Load the named Apache-2.0 checkpoint from its official repository using the card’s supported runtime."
      ],
      [
        "Start a server",
        "Follow the card’s vLLM or SGLang configuration; use the documented 262,144 context/32,768 generation settings only with sufficient memory."
      ],
      [
        "Test tools",
        "Send one chat request and review returned tool-call arguments before executing anything."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "apodex/Apodex-1.0-mini; question: Find the publication year in this supplied excerpt."
    },
    "check": "Compare answer to excerpt and inspect tool arguments.",
    "limits": "Local inference is separate from hosted research products; runtime and hardware limits vary."
  },
  "apodex-apodex-1-1-mini": {
    "title": "Serve Apodex-1.1-mini locally",
    "sources": [
      [
        "apodex",
        "Exact checkpoint model card",
        "https://huggingface.co/apodex/Apodex-1.1-mini",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Text prompts and documented tool schemas",
    "output": "Generated text or tool calls",
    "prerequisites": "Compatible vLLM/SGLang and hardware for the 35B-class model; verify checkpoint license and memory.",
    "steps": [
      [
        "Prepare exact model",
        "Load the named Apache-2.0 checkpoint from its official repository using the card’s supported runtime."
      ],
      [
        "Start a server",
        "Follow the card’s vLLM or SGLang configuration; use the documented 262,144 context/32,768 generation settings only with sufficient memory."
      ],
      [
        "Test tools",
        "Send one chat request and review returned tool-call arguments before executing anything."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "apodex/Apodex-1.1-mini; question: Find the publication year in this supplied excerpt."
    },
    "check": "Compare answer to excerpt and inspect tool arguments.",
    "limits": "Local inference is separate from hosted research products; runtime and hardware limits vary."
  },
  "apodex-flash-1-0": {
    "title": "Call Apodex Flash 1.0",
    "sources": [
      [
        "Apodex",
        "Current model catalog",
        "https://platform.apodex.ai/docs/models",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "API rate limits",
        "https://platform.apodex.ai/docs/rate-limits",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Text prompt using the documented API",
    "output": "Generated output, plus supported tool calls",
    "prerequisites": "Apodex account, authorized API key, documented API base URL https://api.apodex.ai/v1.",
    "steps": [
      [
        "Configure your client",
        "Use an OpenAI-compatible client with base_url https://api.apodex.ai/v1 and a securely stored API key."
      ],
      [
        "Send a small request",
        "Use model apodex-flash-1.0 with a short user message and constrained output limit. Streaming and non-streaming have different maximum output limits."
      ],
      [
        "Inspect response",
        "Check the actual answer, usage and any tools before allowing execution."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "model=\"apodex-flash-1.0\"; message=\"Summarize this supplied paragraph in one sentence.\""
    },
    "check": "Verify the answer against the paragraph and note token use.",
    "limits": "Metered usage and rate limits apply; verify account-specific quotas. Prior published prices for 1.1 do not establish independent API access."
  },
  "grok-5-beta": {
    "title": "Use the restricted Grok 5 beta API",
    "sources": [
      [
        "SpaceXSI",
        "Grok 5 announcement and max-reasoning publisher benchmarks",
        "https://spacexsi.com/news/grok-5",
        "2026-12-31",
        "2027-01-02"
      ],
      [
        "SpaceXSI",
        "Grok 5 beta API documentation",
        "https://docs.grok.com/developers/grok-5-beta",
        null,
        "2027-01-02"
      ],
      [
        "SpaceXSI",
        "Grok API pricing",
        "https://docs.grok.com/developers/pricing",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Text or authorized images",
    "output": "Text response and documented tool calls",
    "prerequisites": "Approved enterprise beta account and API key; identifier grok-5-beta, Responses API.",
    "steps": [
      [
        "Confirm beta entitlement",
        "Review the official beta documentation and API model list for the approved account."
      ],
      [
        "Send a small Responses API test",
        "Use the exact identifier and selected reasoning level; begin with medium or low rather than max for a short request."
      ],
      [
        "Review results",
        "Inspect output and usage before enabling web, code, or function tools."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "model=\"grok-5-beta\"; input=\"Return the prime factors of 12.\""
    },
    "check": "Expect 2, 2 and 3. Check the reasoning level, returned usage and actual tool calls.",
    "limits": "No general access promised. Publisher benchmark results refer to the max reasoning configuration, not the default."
  },
  "openmoss-team-easywam-mot-idm-wan22": {
    "title": "Evaluate EasyWAM-MoT-IDM-Wan22 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-IDM-Wan22",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Wan2.2-TI2V-5B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_idm_wan22 ckpt=./checkpoints/libero_mot_idm_wan22.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-mot-joint-wan22": {
    "title": "Evaluate EasyWAM-MoT-Joint-Wan22 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-Joint-Wan22",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Wan2.2-TI2V-5B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_joint_wan22 ckpt=./checkpoints/libero_mot_joint_wan22.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-mot-joint-cosmos25": {
    "title": "Evaluate EasyWAM-MoT-Joint-Cosmos25 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-Joint-Cosmos25",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Cosmos-Predict2.5-2B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_joint_cosmos25 ckpt=./checkpoints/libero_mot_joint_cosmos25.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-mot-idm-cosmos25": {
    "title": "Evaluate EasyWAM-MoT-IDM-Cosmos25 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-IDM-Cosmos25",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Cosmos-Predict2.5-2B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_idm_cosmos25 ckpt=./checkpoints/libero_mot_idm_cosmos25.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-unified-cosmos25": {
    "title": "Evaluate EasyWAM-Unified-Cosmos25 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-Unified-Cosmos25",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Cosmos-Predict2.5-2B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_unified_cosmos25 ckpt=./checkpoints/libero_unified_cosmos25.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-mot-cosmos25": {
    "title": "Evaluate EasyWAM-MoT-Cosmos25 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-Cosmos25",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Cosmos-Predict2.5-2B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_cosmos25 ckpt=./checkpoints/libero_mot_cosmos25.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-hidden-cosmos25": {
    "title": "Evaluate EasyWAM-Hidden-Cosmos25 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-Hidden-Cosmos25",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Cosmos-Predict2.5-2B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_hidden_cosmos25 ckpt=./checkpoints/libero_hidden_cosmos25.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-unified-wan22": {
    "title": "Evaluate EasyWAM-Unified-Wan22 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-Unified-Wan22",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Wan2.2-TI2V-5B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_unified_wan22 ckpt=./checkpoints/libero_unified_wan22.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-mot-wan22": {
    "title": "Evaluate EasyWAM-MoT-Wan22 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-MoT-Wan22",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Wan2.2-TI2V-5B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_mot_wan22 ckpt=./checkpoints/libero_mot_wan22.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "openmoss-team-easywam-hidden-wan22": {
    "title": "Evaluate EasyWAM-Hidden-Wan22 in LIBERO",
    "sources": [
      [
        "OpenMOSS",
        "Exact checkpoint model card",
        "https://huggingface.co/OpenMOSS-Team/EasyWAM-Hidden-Wan22",
        null,
        "2027-01-02"
      ],
      [
        "Apodex",
        "Flash 1.0 preliminary pre-RL evaluation table",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ]
    ],
    "input": "Documented simulator observations and task instructions",
    "output": "Recorded manipulation task success",
    "prerequisites": "EasyWAM codebase, Wan2.2-TI2V-5B dependencies, compatible LIBERO simulator and noncommercial research license.",
    "steps": [
      [
        "Prepare simulator and exact policy",
        "Use the official setup guide and the exact published full checkpoint with its dataset normalization statistics."
      ],
      [
        "Select the matching configuration",
        "Use the task and checkpoint values from this card, not a different backbone or LoRA checkpoint."
      ],
      [
        "Run the documented manager",
        "Run the evaluation in simulation under the publisher protocol; record per-task success."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "python experiments/libero/run_libero_manager.py task=libero_easywam_hidden_wan22 ckpt=./checkpoints/libero_hidden_wan22.pt EVALUATION.dataset_stats_path=./checkpoints/libero_dataset_stats.json"
    },
    "check": "Compare aggregate task success with the same documented suite and check failures separately.",
    "limits": "Published checkpoints use CC BY-NC 4.0; base-model conditions also apply. Results depend on task suite and runtime."
  },
  "allenai-molmoweb2-4b": {
    "title": "Run the final MolmoWeb2 4B browser-agent checkpoint",
    "sources": [
      [
        "Ai2",
        "MolmoWeb2 4B card",
        "https://huggingface.co/allenai/molmoweb2_4B",
        null,
        "2027-01-02"
      ],
      [
        "Ai2",
        "MolmoWeb reference project",
        "https://github.com/allenai/molmoweb",
        null,
        "2027-01-02"
      ]
    ],
    "input": "Natural-language task, screenshot and recent permitted browser actions",
    "output": "A proposed browser tool action",
    "prerequisites": "vLLM 0.19.1 was tested on one H100; use an authorized sandboxed browser harness from Ai2.",
    "steps": [
      [
        "Serve the model",
        "Use vllm serve allenai/molmoweb2_4B --dtype bfloat16 --max-model-len 65536 as documented in the card."
      ],
      [
        "Connect the task harness",
        "Follow the MolmoWeb reference repository; present one authorized task with the current screenshot."
      ],
      [
        "Inspect tool actions",
        "Check each returned action against the task and the visible page, and require human review before consequential operations."
      ]
    ],
    "example": {
      "label": "Documented workflow",
      "code": false,
      "text": "vllm serve allenai/molmoweb2_4B --dtype bfloat16 --max-model-len 65536"
    },
    "check": "Test a fixed local sample page with a known target; compare the tool action to the selected element.",
    "limits": "Stage 1 and 2 are separate research checkpoints; use the final RL checkpoint for general agent experiments. Do not provide credentials or payment data."
  }
};
export const jan2Rules=[
  [
    "arcee-ai-neo-flash-base",
    "arcee-ai/Neo-Flash-Base"
  ],
  [
    "arcee-ai-neo-lite-base",
    "arcee-ai/Neo-Lite-Base"
  ],
  [
    "arcee-ai-trinity-mini",
    "arcee-ai/Trinity-Mini"
  ],
  [
    "arcee-ai-trinity-nano-preview",
    "arcee-ai/Trinity-Nano-Preview"
  ],
  [
    "arcee-ai-afm-4-5b-base-pre-anneal",
    "arcee-ai/AFM-4.5B-Base-Pre-Anneal"
  ],
  [
    "arcee-ai-afm-4-5b-preview",
    "arcee-ai/AFM-4.5B-Preview"
  ],
  [
    "arcee-ai-afm-4-5b-base",
    "arcee-ai/AFM-4.5B-Base"
  ],
  [
    "arcee-ai-afm-4-5b",
    "arcee-ai/AFM-4.5B"
  ],
  [
    "apodex-apodex-1-0-mini",
    "apodex/Apodex-1.0-mini"
  ],
  [
    "apodex-apodex-1-1-mini",
    "apodex/Apodex-1.1-mini"
  ],
  [
    "apodex-flash-1-0",
    "apodex-flash-1.0"
  ],
  [
    "grok-5-beta",
    "grok-5-beta"
  ],
  [
    "openmoss-team-easywam-mot-idm-wan22",
    "OpenMOSS-Team/EasyWAM-MoT-IDM-Wan22"
  ],
  [
    "openmoss-team-easywam-mot-joint-wan22",
    "OpenMOSS-Team/EasyWAM-MoT-Joint-Wan22"
  ],
  [
    "openmoss-team-easywam-mot-joint-cosmos25",
    "OpenMOSS-Team/EasyWAM-MoT-Joint-Cosmos25"
  ],
  [
    "openmoss-team-easywam-mot-idm-cosmos25",
    "OpenMOSS-Team/EasyWAM-MoT-IDM-Cosmos25"
  ],
  [
    "openmoss-team-easywam-unified-cosmos25",
    "OpenMOSS-Team/EasyWAM-Unified-Cosmos25"
  ],
  [
    "openmoss-team-easywam-mot-cosmos25",
    "OpenMOSS-Team/EasyWAM-MoT-Cosmos25"
  ],
  [
    "openmoss-team-easywam-hidden-cosmos25",
    "OpenMOSS-Team/EasyWAM-Hidden-Cosmos25"
  ],
  [
    "openmoss-team-easywam-unified-wan22",
    "OpenMOSS-Team/EasyWAM-Unified-Wan22"
  ],
  [
    "openmoss-team-easywam-mot-wan22",
    "OpenMOSS-Team/EasyWAM-MoT-Wan22"
  ],
  [
    "openmoss-team-easywam-hidden-wan22",
    "OpenMOSS-Team/EasyWAM-Hidden-Wan22"
  ],
  [
    "allenai-molmoweb2-4b",
    "allenai/molmoweb2_4B"
  ]
].map(([key,identifier])=>[key,m=>m.identifier===identifier]);
