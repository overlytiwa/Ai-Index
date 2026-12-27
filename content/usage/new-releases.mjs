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
  },
  "agent35": {
    "title": "Serve Agent-Venus-35BA3B and check tool requests",
    "sources": [
      [
        "inclusionAI",
        "35BA3B model card",
        "https://huggingface.co/inclusionAI/Agent-Venus-35BA3B",
        null,
        "2026-12-27"
      ]
    ],
    "input": "Short text or an authorized image; optionally a simulated tool declaration.",
    "output": "Text or structured tool requests.",
    "prerequisites": "Compatible vLLM and sufficient GPU memory; the publisher shows 1 GPU(s). Review repository code and license before use.",
    "steps": [
      [
        "Select the checkpoint",
        "Load the exact repository and compatible vLLM release. Review the model license, including the 125B checkpoint’s Qwen Community License conditions."
      ],
      [
        "Start locally",
        "Use the published parser and tensor-parallel settings. Keep the server bound to loopback and adjust model context to capacity."
      ],
      [
        "Inspect tool requests",
        "Confirm the model ID from the local models endpoint. Test a known answer and then a harmless simulated tool before allowing actions."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "vllm serve inclusionAI/Agent-Venus-35BA3B --host 127.0.0.1 --port 8000 --trust-remote-code --tensor-parallel-size 1 --max-model-len 262144 --enable-prefix-caching --enable-auto-tool-choice --tool-call-parser qwen4 --reasoning-parser qwen4\ncurl -fsS http://127.0.0.1:8000/v1/models"
    },
    "check": "Check model ID, response correctness and tool arguments against the requested scope.",
    "limits": "Provider-documented procedure, not a local GPU test. Model-level safety is not a guarantee; avoid unauthorized tool actions."
  },
  "agent125": {
    "title": "Serve Agent-Venus-125BA6B and check tool requests",
    "sources": [
      [
        "inclusionAI",
        "125BA6B model card",
        "https://huggingface.co/inclusionAI/Agent-Venus-125BA6B",
        null,
        "2026-12-27"
      ]
    ],
    "input": "Short text or an authorized image; optionally a simulated tool declaration.",
    "output": "Text or structured tool requests.",
    "prerequisites": "Compatible vLLM and sufficient GPU memory; the publisher shows 4 GPU(s). Review repository code and license before use.",
    "steps": [
      [
        "Select the checkpoint",
        "Load the exact repository and compatible vLLM release. Review the model license, including the 125B checkpoint’s Qwen Community License conditions."
      ],
      [
        "Start locally",
        "Use the published parser and tensor-parallel settings. Keep the server bound to loopback and adjust model context to capacity."
      ],
      [
        "Inspect tool requests",
        "Confirm the model ID from the local models endpoint. Test a known answer and then a harmless simulated tool before allowing actions."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "vllm serve inclusionAI/Agent-Venus-125BA6B --host 127.0.0.1 --port 8000 --enable-expert-parallel --tensor-parallel-size 4 --max-model-len 262144 --enable-prefix-caching --enable-auto-tool-choice --tool-call-parser qwen3_coder --reasoning-parser qwen3\ncurl -fsS http://127.0.0.1:8000/v1/models"
    },
    "check": "Check model ID, response correctness and tool arguments against the requested scope.",
    "limits": "Provider-documented procedure, not a local GPU test. Model-level safety is not a guarantee; avoid unauthorized tool actions."
  },
  "live": {
    "title": "Test LLM-jp-Live-v1 with a recorded Japanese utterance",
    "sources": [
      [
        "LLM-jp",
        "Live inference repository",
        "https://github.com/llm-jp/llm-jp-live-v1",
        null,
        "2026-12-27"
      ],
      [
        "LLM-jp",
        "Model card",
        "https://huggingface.co/llm-jp/llm-jp-live-v1",
        null,
        "2026-12-27"
      ]
    ],
    "input": "A short original or authorized Japanese speech recording.",
    "output": "Stereo WAV with user and system channels, plus text transcript.",
    "prerequisites": "Linux, Python 3.12, NVIDIA GPU with at least 24 GB VRAM; 23 GB free disk for first-run downloads. Apache 2.0 with third-party attribution.",
    "steps": [
      [
        "Prepare runtime",
        "Clone and inspect the inference repository, then install in a dedicated Python environment. The code downloads the frozen dependencies on first use."
      ],
      [
        "Try offline speech",
        "Prepare user.wav with a question with a known answer, then run the documented offline command."
      ],
      [
        "Optional live test",
        "Run the documented local server and open localhost:8998, granting microphone permission only when ready. Use headphones to prevent echo."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "git clone https://github.com/llm-jp/llm-jp-live-v1.git\ncd llm-jp-live-v1\npip install -e .\npython -m llmjp_live.offline --hf-repo llm-jp/llm-jp-live-v1 --input user.wav --output out.wav"
    },
    "check": "Listen to the system channel and compare out.txt with the expected answer. Check turn-taking separately.",
    "limits": "Prototype can mishear names and numbers or make inaccurate claims. Not compatible with moshi.server; context resets after about 12 minutes. Not executed here."
  },
  "eagle": {
    "title": "Run LLM-jp-4.2 speculative decoding with EAGLE3",
    "sources": [
      [
        "LLM-jp",
        "EAGLE3 drafter card",
        "https://huggingface.co/llm-jp/llm-jp-4.2-8b-thinking-eagle3",
        null,
        "2026-12-27"
      ]
    ],
    "input": "Identical short prompts to the target model with and without its drafter.",
    "output": "Text from the target, plus decoding throughput measurements.",
    "prerequisites": "vLLM compatible with the target architecture and EAGLE3; sufficient GPU memory. Publisher tests used vLLM 0.34.0 on H200.",
    "steps": [
      [
        "Load the target",
        "Serve llm-jp-4.2-8b-thinking, not the drafter by itself."
      ],
      [
        "Configure drafter",
        "Use the card’s speculative configuration of three draft tokens. Keep inputs, sampling and serving settings fixed."
      ],
      [
        "Measure throughput",
        "Repeat the same prompt set without speculative decoding and compare output tokens per second and output correctness."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "vllm serve llm-jp/llm-jp-4.2-8b-thinking --host 127.0.0.1 --speculative-config '{\"method\":\"eagle3\",\"model\":\"llm-jp/llm-jp-4.2-8b-thinking-eagle3\",\"num_speculative_tokens\":3}'"
    },
    "check": "Check target model output and compare throughput against the baseline.",
    "limits": "Reported speedups vary by batch size and sampling; not a standalone assistant or a local test."
  },
  "longtail": {
    "title": "Evaluate LongTail-TTS on Japanese text",
    "sources": [
      [
        "Sakana AI",
        "LongTail-TTS model card",
        "https://huggingface.co/SakanaAI/longtail-tts",
        null,
        "2026-12-27"
      ],
      [
        "Sakana AI",
        "Evaluation and inference repository",
        "https://github.com/SakanaAI/longtail-tts",
        null,
        "2026-12-27"
      ]
    ],
    "input": "Original Japanese written sentence with a known reading.",
    "output": "24 kHz mono WAV.",
    "prerequisites": "Linux, Python 3.12, NVIDIA GPU, uv; non-commercial model-weight license. Review voice asset and license conditions.",
    "steps": [
      [
        "Install reviewed code",
        "Clone the documented inference repository and set up its pinned local dependencies."
      ],
      [
        "Create a reading fixture",
        "Choose a short Japanese sentence containing a word whose pronunciation you can check. No reference audio is needed."
      ],
      [
        "Run inference",
        "Run the local module with the fixture and an output filename. Compare the intended reading with the recorded speech."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "git clone https://github.com/SakanaAI/longtail-tts.git\ncd longtail-tts\nuv sync --frozen --extra local\nsource .venv/bin/activate\npython -m longtail_tts.inference --text '明日は良い天気です。' --output sample.wav"
    },
    "check": "Verify pronunciation, intelligibility and sample rate.",
    "limits": "One built-in voice, research use only under the weight license; separate MIT code license does not grant commercial weight or audio rights. Not executed here."
  },
  "tiny": {
    "title": "Run TinySwallow-1.5B-Instruct with Transformers",
    "sources": [
      [
        "Sakana AI",
        "TinySwallow instruction checkpoint card",
        "https://huggingface.co/SakanaAI/TinySwallow-1.5B-Instruct",
        null,
        "2026-12-27"
      ]
    ],
    "input": "A short Japanese instruction.",
    "output": "New text tokens generated after the input.",
    "prerequisites": "Python, PyTorch and Transformers; CPU or compatible GPU with adequate memory.",
    "steps": [
      [
        "Load model and tokenizer",
        "Use the exact Instruct checkpoint, not the base, MLC or GGUF variants."
      ],
      [
        "Build messages",
        "Use the tokenizer chat template with its assistant generation prompt."
      ],
      [
        "Check generated text",
        "Decode only the new tokens and compare the answer against the source question."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "from transformers import AutoModelForCausalLM, AutoTokenizer\nname='SakanaAI/TinySwallow-1.5B-Instruct'\ntok=AutoTokenizer.from_pretrained(name)\nmodel=AutoModelForCausalLM.from_pretrained(name)\nx=tok.apply_chat_template([{'role':'user','content':'日本の首都は？'}],add_generation_prompt=True,return_tensors='pt')\ny=model.generate(x,max_new_tokens=128)\nprint(tok.decode(y[0][x.shape[1]:],skip_special_tokens=True))"
    },
    "check": "Check that the answer identifies Tokyo, then test a second known question.",
    "limits": "Small model may make errors; not a runtime benchmark or test executed here."
  },
  "nova": {
    "title": "Transcribe an audio file using the documented Nova model option",
    "sources": [
      [
        "Deepgram",
        "Model options and curl example",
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
      ]
    ],
    "input": "A short authorized audio recording in a language and domain supported by the selected model.",
    "output": "JSON containing recognized speech and associated information.",
    "prerequisites": "A Deepgram account and API key; verify price, the chosen language/model option, and permission to submit audio.",
    "steps": [
      [
        "Choose the variant",
        "Match the exact model identifier on this page to its documented domain and language. For specialized options, use a recording representative of that domain."
      ],
      [
        "Prepare a fixture",
        "Record or select permitted speech with a known transcript. Set the API key as an environment variable, never in client-side code."
      ],
      [
        "Submit and inspect",
        "Send the audio file to the documented pre-recorded transcription endpoint. Compare returned transcript against the fixture."
      ]
    ],
    "example": {
      "label": "Documented example",
      "code": true,
      "text": "curl -X POST 'https://api.deepgram.com/v1/listen?model=@model&language=en' -H \"Authorization: Token $DEEPGRAM_API_KEY\" -H 'Content-Type: audio/wav' --data-binary @sample.wav"
    },
    "check": "Inspect returned transcript and word confidence; compare errors, especially names and numbers, with the known reference.",
    "limits": "The example uses English; consult exact language and feature matrix for other languages and variants. Hosted use may incur charges; not executed here."
  }
};
export const newReleaseRules = [
  ["agent35",m=>m.id==="inclusionai-agent-venus-35ba3b"],
  ["agent125",m=>m.id==="inclusionai-agent-venus-125ba6b"],
  ["live",m=>m.id==="llm-jp-llm-jp-live-v1"],
  ["eagle",m=>m.id==="llm-jp-llm-jp-4-2-8b-thinking-eagle3"],
  ["longtail",m=>m.id==="sakanaai-longtail-tts"],
  ["tiny",m=>m.id==="sakanaai-tinyswallow-1-5b-instruct"],
  ["nova",m=>m.provider.id==="deepgram" && /^nova-[23](?:-|$)/.test(m.identifier)],
  ["ling33",m=>m.id==="inclusionai-ling-3-3-flash"],
  ["sageAgent",m=>m.id==="internlm-sage-ncp-preview-9b-agent"],
  ["llmjpThink",m=>m.id==="llm-jp-llm-jp-4-2-8b-thinking"],
  ["soundProduct",m=>m.id==="openai-sound"]
];
