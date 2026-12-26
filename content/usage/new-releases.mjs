export const newReleaseWorkflows = {
  "ling33": {
    "title": "Serve Ling-3.3-flash locally with SGLang",
    "sources": [
      [
        "inclusionAI",
        "Ling-3.3-flash model card",
        "https://huggingface.co/inclusionAI/Ling-3.3-flash",
        null,
        "2026-12-26"
      ],
      [
        "SGLang",
        "Ling-3.3-flash cookbook",
        "https://docs.sglang.io/cookbook/autoregressive/InclusionAI/Ling-3.3-flash",
        null,
        "2026-12-26"
      ]
    ],
    "input": "A short text question; separately test permitted image or video inputs.",
    "output": "Text in the local chat-completions response.",
    "prerequisites": "MIT-licensed checkpoint; compatible Linux, Docker, CUDA and sufficient multi-GPU memory. The model card documents eight H200/B200-class GPUs for standard serving and other supported configurations. Inspect remote code before trusting it.",
    "steps": [
      [
        "Select the runtime",
        "Use the exact inclusionAI/Ling-3.3-flash repository. Follow the publisher's SGLang container and cookbook for your GPU topology; do not use a speculative drafter as a standalone chat model."
      ],
      [
        "Launch the local server",
        "Use the card's standard SGLang example with tensor parallel size matching your supported configuration. For a private test, bind the published port to loopback."
      ],
      [
        "Verify a simple input",
        "Once the server is ready, send a bounded text message using the documented local API. Check the response against a known fact."
      ],
      [
        "Compare alternate input types",
        "Only after the baseline succeeds, use the card's multimodal input format with an authorized image. Check what the model actually reads."
      ]
    ],
    "example": {
      "label": "Local request after starting documented SGLang server",
      "code": true,
      "text": "curl http://127.0.0.1:30000/v1/chat/completions -H 'Content-Type: application/json' -d '{\"model\":\"inclusionAI/Ling-3.3-flash\",\"messages\":[{\"role\":\"user\",\"content\":\"What is 12 times 7?\"}],\"max_tokens\":256}'"
    },
    "check": "Check the final answer is 84; inspect finish reason and correct checkpoint in startup logs.",
    "limits": "Documented procedure, not a locally executed GPU test. Throughput and maximum context depend on available memory and the serving configuration."
  },
  "sageAgent": {
    "title": "Run Sage-NCP-Preview-9B-Agent and verify tool calls",
    "sources": [
      [
        "InternLM",
        "Sage-NCP-Preview-9B-Agent model card",
        "https://huggingface.co/internlm/Sage-NCP-Preview-9B-Agent",
        null,
        "2026-12-26"
      ]
    ],
    "input": "Structured messages and an optional declared tool with known fixture results.",
    "output": "Generated text or a tool-call request to the client.",
    "prerequisites": "Linux x86-64, Python 3.12, Git LFS, CUDA 12.8 and the documented NVIDIA H200 LMDeploy environment. Download the Apache-2.0 repository and inspect the installer and custom model code.",
    "steps": [
      [
        "Prepare the environment",
        "Create the separate Python environment from the card. Download the exact Agent repository with the pinned revision and follow the supplied deployment installation instructions, after reviewing executable code."
      ],
      [
        "Start the documented launcher",
        "Set SAGE_MODEL_DIR to the downloaded directory. Run its reviewed deploy/serve.sh in the prepared environment. Keep the service on loopback port 23333."
      ],
      [
        "Run the supplied checks",
        "The bundled arithmetic check expects 56 for 7 × 8; the tool demo uses a simulated temperature result. Run both checks locally."
      ],
      [
        "Validate client actions",
        "Inspect name and arguments for every requested function. Pass only authorized results back with the matching tool-call ID; never execute unsolicited actions."
      ]
    ],
    "example": {
      "label": "Verified commands from the card, after environment setup",
      "code": true,
      "text": "bash \"$SAGE_MODEL_DIR/deploy/serve.sh\"\n# In a second terminal after the server starts:\ncd \"$SAGE_MODEL_DIR\"\npython3 deploy/check.py\npython3 deploy/check.py --tools"
    },
    "check": "The arithmetic check should return 56; the tool check should use the simulated result, not a live service.",
    "limits": "This research preview has a custom serving integration and may produce incorrect or truncated outputs. The documented setup was not executed here."
  },
  "llmjpThink": {
    "title": "Run LLM-jp-4.2-8b-thinking using Transformers",
    "sources": [
      [
        "LLM-jp",
        "LLM-jp-4.2-8b-thinking model card",
        "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking",
        null,
        "2026-12-26"
      ]
    ],
    "input": "Japanese or English chat messages.",
    "output": "Generated text with the model's chat template.",
    "prerequisites": "Python, compatible Transformers and Accelerate, enough RAM/GPU memory for standard BF16 weights, and Apache-2.0 license review. This guide is for the standard model, not its separate GGUF or EAGLE3 variants.",
    "steps": [
      [
        "Install the documented runtime",
        "Set up an isolated Python environment and install compatible Transformers and Accelerate following the model card."
      ],
      [
        "Load the exact model",
        "Use the standard model repository ID with Transformers; let the tokenizer apply the supplied chat template."
      ],
      [
        "Generate a small test",
        "Send a simple Japanese question with a known answer and leave sufficient generation tokens."
      ],
      [
        "Review and compare",
        "Check the final answer, distinguish reasoning from response if emitted, and test a known English example as well."
      ]
    ],
    "example": {
      "label": "Transformers pipeline from the model card",
      "code": true,
      "text": "from transformers import pipeline\npipe = pipeline('text-generation', model='llm-jp/llm-jp-4.2-8b-thinking', device_map='auto')\nresult = pipe([{'role':'user','content':'日本の首都はどこですか？'}], max_new_tokens=256)\nprint(result)"
    },
    "check": "Confirm the final answer identifies Tokyo, and compare with a known English question.",
    "limits": "The authors characterize this as a research model, not a production service. Model behavior can be inaccurate; the recipe is documented, not run here."
  },
  "soundProduct": {
    "title": "Generate original sound for a project in ChatGPT or Codex",
    "sources": [
      [
        "OpenAI",
        "Sound system card",
        "https://deploymentsafety.openai.com/sound",
        null,
        "2026-12-26"
      ],
      [
        "OpenAI",
        "ChatGPT release notes",
        "https://help.openai.com/en/articles/6825453-chatgpt-release-notes",
        null,
        "2026-12-26"
      ],
      [
        "OpenAI",
        "Generating sound in ChatGPT and Codex",
        "https://help.openai.com/en/articles/20001764-generating-sound-in-chatgpt-and-codex",
        null,
        "2026-12-26"
      ]
    ],
    "input": "A written description of original audio, including timing and intended medium.",
    "output": "A generated audio clip or an audio layer for the requested project.",
    "prerequisites": "Eligible paid plan on web or desktop, with the supported reasoning setting in ChatGPT. Use source prompts rather than uploaded audio; this product does not offer an API.",
    "steps": [
      [
        "Open your media project",
        "Use ChatGPT with higher reasoning or Codex and open the existing project or start with a new one."
      ],
      [
        "Specify original sounds and timing",
        "Describe the scene, sound type, time, length and relative loudness. Keep requirements short and concrete."
      ],
      [
        "Listen and refine",
        "Play the generated audio, check timing and consistency, and ask to regenerate particular parts when necessary."
      ],
      [
        "Save the deliverable",
        "Export or use the generated clip through the available project tools, then review audio in the final media context."
      ]
    ],
    "example": {
      "label": "Example prompt",
      "code": false,
      "text": "Make a 10-second original ambient track for a quiet nighttime room: soft rain outside, one distant bird, no speech or music."
    },
    "check": "Listen for the requested duration, planned sounds, and absence of unwanted clipping or speech.",
    "limits": "Text-to-audio generation is not audio-input editing or voice cloning; availability varies by rollout and plan. No public API at announcement."
  }
};
export const newReleaseRules = [
  ["ling33",m=>m.id==="inclusionai-ling-3-3-flash"],
  ["sageAgent",m=>m.id==="internlm-sage-ncp-preview-9b-agent"],
  ["llmjpThink",m=>m.id==="llm-jp-llm-jp-4-2-8b-thinking"],
  ["soundProduct",m=>m.id==="openai-sound"]
];
