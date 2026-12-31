const day = "2026-12-31";
export const dec31Groups = {
  "openbmb": [
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-o-5_5 model card",
          "https://huggingface.co/openbmb/MiniCPM-o-5_5",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-o-5_5",
          "2026-12-28",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-o-5-5",
        "MiniCPM-o-5_5",
        "MiniCPM-o 5.5",
        "openbmb/MiniCPM-o-5_5",
        [
          "text",
          "audio",
          "image",
          "video"
        ],
        "Publisher checkpoint repository",
        "35B-total, 3B-active mixture-of-experts model for simultaneous audio/video perception, speech, reasoning and tool use. Its card describes WebSocket serving and an optional text/vision-only draft checkpoint. The registry records repository creation on 2026-12-28.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [
            "openbmb/MiniCPM-o-5_5-int4",
            "openbmb/MiniCPM-o-5_5-gguf",
            "openbmb/MiniCPM-o-5_5-GPTQ",
            "openbmb/MiniCPM-o-5_5-AWQ"
          ],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
          "publisherTask": "any-to-any",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-15B-A2.5B-DSpark model card",
          "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-DSpark",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-15B-A2.5B-DSpark",
          "2026-11-23",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-15b-a2-5b-dspark",
        "MiniCPM5-15B-A2.5B-DSpark",
        "MiniCPM5",
        "openbmb/MiniCPM5-15B-A2.5B-DSpark",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Speculative decoding draft trained for MiniCPM5-15B-A2.5B and its matching tokenizer. The publisher documents accelerated decoding by proposing tokens for verification by the target model; this is not a standalone generation model. The registry records repository creation on 2026-11-23.",
        [
          1,
          2
        ],
        "Draft checkpoint",
        {
          "status": "research",
          "identifiers": [
            "openbmb/MiniCPM5-15B-A2.5B-DSpark-GGUF"
          ],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-DSpark",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-15B-A2.5B-Base model card",
          "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-Base",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-15B-A2.5B-Base",
          "2026-11-18",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-15b-a2-5b-base",
        "MiniCPM5-15B-A2.5B-Base",
        "MiniCPM5",
        "openbmb/MiniCPM5-15B-A2.5B-Base",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher Base training-stage checkpoint of the MiniCPM5 family with 15B total and 2.5B active mixture-of-experts parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-11-18.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-Base",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-15B-A2.5B-Midtrain model card",
          "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-Midtrain",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-15B-A2.5B-Midtrain",
          "2026-11-18",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-15b-a2-5b-midtrain",
        "MiniCPM5-15B-A2.5B-Midtrain",
        "MiniCPM5",
        "openbmb/MiniCPM5-15B-A2.5B-Midtrain",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher Midtrain training-stage checkpoint of the MiniCPM5 family with 15B total and 2.5B active mixture-of-experts parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-11-18.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-Midtrain",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-15B-A2.5B-SFT model card",
          "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-SFT",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-15B-A2.5B-SFT",
          "2026-11-18",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-15b-a2-5b-sft",
        "MiniCPM5-15B-A2.5B-SFT",
        "MiniCPM5",
        "openbmb/MiniCPM5-15B-A2.5B-SFT",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher SFT training-stage checkpoint of the MiniCPM5 family with 15B total and 2.5B active mixture-of-experts parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-11-18.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B-SFT",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-15B-A2.5B model card",
          "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-15B-A2.5B",
          "2026-11-18",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-15b-a2-5b",
        "MiniCPM5-15B-A2.5B",
        "MiniCPM5",
        "openbmb/MiniCPM5-15B-A2.5B",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Final MiniCPM5 released checkpoint with 15B total and 2.5B active mixture-of-experts parameters, designed for local deployment, reasoning, code and tools. The publisher provides runtime-specific formats separately. The registry records repository creation on 2026-11-18.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-15B-A2.5B",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-OCR-1.0-DSpark model card",
          "https://huggingface.co/openbmb/MiniCPM-OCR-1.0-DSpark",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-OCR-1.0-DSpark",
          "2026-10-26",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-ocr-1-0-dspark",
        "MiniCPM-OCR-1.0-DSpark",
        "MiniCPM-OCR",
        "openbmb/MiniCPM-OCR-1.0-DSpark",
        [
          "documents",
          "image",
          "text"
        ],
        "Publisher checkpoint repository",
        "Speculative decoding draft trained for MiniCPM-OCR-1.0 and its matching tokenizer. The publisher documents accelerated decoding by proposing tokens for verification by the target model; this is not a standalone generation model. The registry records repository creation on 2026-10-26.",
        [
          1,
          2
        ],
        "Draft checkpoint",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-OCR-1.0-DSpark",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-OCR-Jev model card",
          "https://huggingface.co/openbmb/MiniCPM-OCR-Jev",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-OCR-Jev",
          "2026-10-23",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-ocr-jev",
        "MiniCPM-OCR-Jev",
        "MiniCPM-OCR",
        "openbmb/MiniCPM-OCR-Jev",
        [
          "documents",
          "image"
        ],
        "Publisher checkpoint repository",
        "A 2B OCR correctness scorer derived from Qwen3.5-2B. It accepts a region image and candidate recognition, returning a score between zero and one; not a text transcription model itself. The registry records repository creation on 2026-10-23.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [
            "openbmb/MiniCPM-OCR-Jev-gguf",
            "openbmb/MiniCPM-OCR-Jev-GPTQ",
            "openbmb/MiniCPM-OCR-Jev-AWQ"
          ],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-OCR-Jev",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-OCR-1.0 model card",
          "https://huggingface.co/openbmb/MiniCPM-OCR-1.0",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-OCR-1.0",
          "2026-10-21",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-ocr-1-0",
        "MiniCPM-OCR-1.0",
        "MiniCPM-OCR",
        "openbmb/MiniCPM-OCR-1.0",
        [
          "documents",
          "image",
          "text"
        ],
        "Publisher checkpoint repository",
        "A 1.3-billion-parameter model specialized for extracting text, tables, equations, charts and related document content from images. The publisher documents a dedicated minicpm-ocr runtime. The registry records repository creation on 2026-10-21.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [
            "openbmb/MiniCPM-OCR-1.0-gguf",
            "openbmb/MiniCPM-OCR-1.0-GPTQ",
            "openbmb/MiniCPM-OCR-1.0-AWQ"
          ],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-OCR-1.0",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "minicpm-ocr",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "Trident-Qwen3VL-2B model card",
          "https://huggingface.co/openbmb/Trident-Qwen3VL-2B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/Trident-Qwen3VL-2B",
          "2026-10-12",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-trident-qwen3vl-2b",
        "Trident-Qwen3VL-2B",
        "Trident",
        "openbmb/Trident-Qwen3VL-2B",
        [
          "retrieval",
          "image",
          "text"
        ],
        "Publisher checkpoint repository",
        "A multimodal embedding model fine-tuned from Qwen3-VL-2B-Instruct for mixed text, image and combined document retrieval in a shared vector space. The registry records repository creation on 2026-10-12.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/Trident-Qwen3VL-2B",
          "publisherTask": "feature-extraction",
          "publisherLibrary": null,
          "license": "mit"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-V-4.7-35B-A3B-DSpark model card",
          "https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B-DSpark",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-V-4.7-35B-A3B-DSpark",
          "2026-10-08",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-v-4-7-35b-a3b-dspark",
        "MiniCPM-V-4.7-35B-A3B-DSpark",
        "MiniCPM-V 4.7",
        "openbmb/MiniCPM-V-4.7-35B-A3B-DSpark",
        [
          "text",
          "image",
          "video"
        ],
        "Publisher checkpoint repository",
        "Speculative decoding draft trained for MiniCPM-V-4.7-35B-A3B and its matching tokenizer. The publisher documents accelerated decoding by proposing tokens for verification by the target model; this is not a standalone generation model. The registry records repository creation on 2026-10-08.",
        [
          1,
          2
        ],
        "Draft checkpoint",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B-DSpark",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-V-4.7-1B-DSpark model card",
          "https://huggingface.co/openbmb/MiniCPM-V-4.7-1B-DSpark",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-V-4.7-1B-DSpark",
          "2026-10-08",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-v-4-7-1b-dspark",
        "MiniCPM-V-4.7-1B-DSpark",
        "MiniCPM-V 4.7",
        "openbmb/MiniCPM-V-4.7-1B-DSpark",
        [
          "text",
          "image",
          "video"
        ],
        "Publisher checkpoint repository",
        "Speculative decoding draft trained for MiniCPM-V-4.7-1B and its matching tokenizer. The publisher documents accelerated decoding by proposing tokens for verification by the target model; this is not a standalone generation model. The registry records repository creation on 2026-10-08.",
        [
          1,
          2
        ],
        "Draft checkpoint",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-V-4.7-1B-DSpark",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-V-4.7-35B-A3B model card",
          "https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-V-4.7-35B-A3B",
          "2026-10-07",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-v-4-7-35b-a3b",
        "MiniCPM-V-4.7-35B-A3B",
        "MiniCPM-V 4.7",
        "openbmb/MiniCPM-V-4.7-35B-A3B",
        [
          "image",
          "video",
          "text"
        ],
        "Publisher checkpoint repository",
        "A mixture-of-experts vision-language model with 35 billion total and 3 billion activated parameters in the MiniCPM-V family for single-image, multiple-image and video understanding. The card documents local inference and efficient visual encoding. The registry records repository creation on 2026-10-07.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-V-4.7-35B-A3B",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM-V-4.7-1B model card",
          "https://huggingface.co/openbmb/MiniCPM-V-4.7-1B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM-V-4.7-1B",
          "2026-10-06",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm-v-4-7-1b",
        "MiniCPM-V-4.7-1B",
        "MiniCPM-V 4.7",
        "openbmb/MiniCPM-V-4.7-1B",
        [
          "image",
          "video",
          "text"
        ],
        "Publisher checkpoint repository",
        "A compact one-billion-parameter model in the MiniCPM-V family for single-image, multiple-image and video understanding. The card documents local inference and efficient visual encoding. The registry records repository creation on 2026-10-06.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM-V-4.7-1B",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "JustRL-II-base-model model card",
          "https://huggingface.co/openbmb/JustRL-II-base-model",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/JustRL-II-base-model",
          "2026-09-07",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-justrl-ii-base-model",
        "JustRL-II-base-model",
        "JustRL II",
        "openbmb/JustRL-II-base-model",
        [
          "text"
        ],
        "Publisher checkpoint repository",
        "Initialization checkpoint for the JustRL II mathematical-reasoning reinforcement-learning experiments, not the post-RL model. The card specifies two EOS token identifiers and calls out a different long-context setup for the experiments. Registry license is not declared. The registry records repository creation on 2026-09-07.",
        [
          1,
          2
        ],
        "Training checkpoint",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/JustRL-II-base-model",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": null
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-2B-DSpark model card",
          "https://huggingface.co/openbmb/MiniCPM5-2B-DSpark",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-2B-DSpark",
          "2026-09-06",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-2b-dspark",
        "MiniCPM5-2B-DSpark",
        "MiniCPM5",
        "openbmb/MiniCPM5-2B-DSpark",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Speculative decoding draft trained for MiniCPM5-2B and its matching tokenizer. The publisher documents accelerated decoding by proposing tokens for verification by the target model; this is not a standalone generation model. The registry records repository creation on 2026-09-06.",
        [
          1,
          2
        ],
        "Draft checkpoint",
        {
          "status": "research",
          "identifiers": [
            "openbmb/MiniCPM5-2B-DSpark-GGUF"
          ],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-2B-DSpark",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-2B model card",
          "https://huggingface.co/openbmb/MiniCPM5-2B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-2B",
          "2026-09-06",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-2b",
        "MiniCPM5-2B",
        "MiniCPM5",
        "openbmb/MiniCPM5-2B",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Final MiniCPM5 released checkpoint with 2 billion dense parameters, designed for local deployment, reasoning, code and tools. The publisher provides runtime-specific formats separately. The registry records repository creation on 2026-09-06.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-2B",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-2B-Midtrain model card",
          "https://huggingface.co/openbmb/MiniCPM5-2B-Midtrain",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-2B-Midtrain",
          "2026-09-01",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-2b-midtrain",
        "MiniCPM5-2B-Midtrain",
        "MiniCPM5",
        "openbmb/MiniCPM5-2B-Midtrain",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher Midtrain training-stage checkpoint of the MiniCPM5 family with 2 billion dense parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-09-01.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-2B-Midtrain",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-2B-SFT model card",
          "https://huggingface.co/openbmb/MiniCPM5-2B-SFT",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-2B-SFT",
          "2026-08-27",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-2b-sft",
        "MiniCPM5-2B-SFT",
        "MiniCPM5",
        "openbmb/MiniCPM5-2B-SFT",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher SFT training-stage checkpoint of the MiniCPM5 family with 2 billion dense parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-08-27.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-2B-SFT",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "OpenBMB",
          "MiniCPM5-2B-Base model card",
          "https://huggingface.co/openbmb/MiniCPM5-2B-Base",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/openbmb/MiniCPM5-2B-Base",
          "2026-08-27",
          "2026-12-31"
        ]
      ],
      "row": [
        "openbmb-minicpm5-2b-base",
        "MiniCPM5-2B-Base",
        "MiniCPM5",
        "openbmb/MiniCPM5-2B-Base",
        [
          "text",
          "code"
        ],
        "Publisher checkpoint repository",
        "Publisher Base training-stage checkpoint of the MiniCPM5 family with 2 billion dense parameters. It is distinct from the final instruction-oriented release; use it for the documented training or comparison stage, not as an interchangeable final model. The registry records repository creation on 2026-08-27.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/openbmb/MiniCPM5-2B-Base",
          "publisherTask": "text-generation",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    }
  ],
  "alibaba": [
    {
      "sources": [
        [
          "Alibaba Cloud",
          "Model Studio release notes",
          "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "Alibaba Cloud",
          "Model Studio regional model pricing",
          "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "qwen-image-3-5",
        "Qwen-Image-3.5",
        "Qwen-Image",
        "qwen-image-3.5",
        [
          "image"
        ],
        "Hosted Alibaba Cloud Model Studio API",
        "Hosted model for text-to-image and image-conditioned editing. Alibaba documents support for up to ten reference images and transparent output. The publisher describes iterative editing consistency; the claim is not an independent benchmark.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Alibaba Cloud Model Studio (International)"
        }
      ]
    },
    {
      "sources": [
        [
          "Alibaba Cloud",
          "Model Studio release notes",
          "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "Alibaba Cloud",
          "Model Studio regional model pricing",
          "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "qwen-audio-4-asr",
        "Qwen-Audio-4-ASR",
        "Qwen-Audio-4",
        "qwen-audio-4-asr",
        [
          "audio",
          "text"
        ],
        "Hosted Alibaba Cloud Model Studio API",
        "Speech recognition with multilingual recording transcription, speaker attribution and timestamps.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Alibaba Cloud Model Studio (International)"
        }
      ]
    },
    {
      "sources": [
        [
          "Alibaba Cloud",
          "Model Studio release notes",
          "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "Alibaba Cloud",
          "Model Studio regional model pricing",
          "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "qwen-audio-4-asr-streaming",
        "Qwen-Audio-4-ASR-Streaming",
        "Qwen-Audio-4",
        "qwen-audio-4-asr-streaming",
        [
          "audio",
          "text"
        ],
        "Hosted Alibaba Cloud Model Studio API",
        "Streaming speech recognition that returns intermediate transcription and can associate recognized speech with speakers.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Alibaba Cloud Model Studio (International)"
        }
      ]
    },
    {
      "sources": [
        [
          "Alibaba Cloud",
          "Model Studio release notes",
          "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "Alibaba Cloud",
          "Model Studio regional model pricing",
          "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "qwen-audio-4-tts",
        "Qwen-Audio-4-TTS",
        "Qwen-Audio-4",
        "qwen-audio-4-tts",
        [
          "audio"
        ],
        "Hosted Alibaba Cloud Model Studio API",
        "Speech synthesis service with multilingual voices and control of delivery, including target duration and emphasis.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Alibaba Cloud Model Studio (International)"
        }
      ]
    },
    {
      "sources": [
        [
          "Alibaba Cloud",
          "Model Studio release notes",
          "https://www.alibabacloud.com/help/en/model-studio/newly-released-models",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "Alibaba Cloud",
          "Model Studio regional model pricing",
          "https://www.alibabacloud.com/help/en/model-studio/model-pricing",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "qwen-audio-4-live",
        "Qwen-Audio-4-Live",
        "Qwen-Audio-4",
        "qwen-audio-4-live",
        [
          "audio",
          "text"
        ],
        "Hosted Alibaba Cloud Model Studio API",
        "Full-duplex speech interaction service supporting conversation and background task execution, interruption handling and a separate standby session state.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Alibaba Cloud Model Studio (International)"
        }
      ]
    }
  ],
  "lastkv": [
    {
      "sources": [
        [
          "Zefan Cai",
          "LastKV Qwen4 Preview model card",
          "https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/ZefanCai/LastKV-Qwen4-Preview",
          "2026-12-30",
          "2026-12-31"
        ]
      ],
      "row": [
        "zefancai-lastkv-qwen4-preview",
        "LastKV Qwen4 Preview",
        "LastKV",
        "ZefanCai/LastKV-Qwen4-Preview",
        [
          "text",
          "image",
          "code"
        ],
        "Publisher checkpoint repository",
        "Qwen4-35B-A3B retrofit with a shared global historical KV cache. The publisher reports reducing global cache size from 20 to 2 KiB per token at BF16 and documents an opt-in vLLM overlay. This is not evidence of a universal latency reduction. The registry records repository creation on 2026-12-30.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/ZefanCai/LastKV-Qwen4-Preview",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "vllm",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "Zefan Cai",
          "LastKV H3 model card",
          "https://huggingface.co/ZefanCai/LastKV-H3",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/ZefanCai/LastKV-H3",
          "2026-12-29",
          "2026-12-31"
        ]
      ],
      "row": [
        "zefancai-lastkv-h3",
        "LastKV H3",
        "LastKV",
        "ZefanCai/LastKV-H3",
        [
          "video"
        ],
        "Publisher checkpoint repository",
        "33.12B autoregressive causal video diffusion Transformer with 50 layers; the historical attention cache is shared across layers. The card documents standalone PyTorch/Triton inference. The registry records repository creation on 2026-12-29.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/ZefanCai/LastKV-H3",
          "publisherTask": "text-to-video",
          "publisherLibrary": "lastkv",
          "license": "mit"
        }
      ]
    },
    {
      "sources": [
        [
          "Zefan Cai",
          "LastKV NVS DL3DV model card",
          "https://huggingface.co/ZefanCai/LastKV-NVS-DL3DV",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/ZefanCai/LastKV-NVS-DL3DV",
          "2026-10-11",
          "2026-12-31"
        ]
      ],
      "row": [
        "zefancai-lastkv-nvs-dl3dv",
        "LastKV NVS DL3DV",
        "LastKV",
        "ZefanCai/LastKV-NVS-DL3DV",
        [
          "3d",
          "image"
        ],
        "Publisher checkpoint repository",
        "184.8M scene-level novel-view synthesis checkpoint trained on DL3DV, released at 512 by 512 resolution. The registry records repository creation on 2026-10-11.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/ZefanCai/LastKV-NVS-DL3DV",
          "publisherTask": null,
          "publisherLibrary": null,
          "license": "mit"
        }
      ]
    },
    {
      "sources": [
        [
          "Zefan Cai",
          "LastKV NVS Objaverse model card",
          "https://huggingface.co/ZefanCai/LastKV-NVS-Objaverse",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/ZefanCai/LastKV-NVS-Objaverse",
          "2026-10-11",
          "2026-12-31"
        ]
      ],
      "row": [
        "zefancai-lastkv-nvs-objaverse",
        "LastKV NVS Objaverse",
        "LastKV",
        "ZefanCai/LastKV-NVS-Objaverse",
        [
          "3d",
          "image"
        ],
        "Publisher checkpoint repository",
        "184.8M object-centric novel-view synthesis checkpoint trained on Objaverse, released at 1024 by 1024 resolution. The registry records repository creation on 2026-10-11.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/ZefanCai/LastKV-NVS-Objaverse",
          "publisherTask": null,
          "publisherLibrary": null,
          "license": "mit"
        }
      ]
    }
  ],
  "inclusion-ai": [
    {
      "sources": [
        [
          "inclusionAI",
          "LLaDA3.0-Air-Preview model card",
          "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/inclusionAI/LLaDA3.0-Air-Preview",
          "2026-12-30",
          "2026-12-31"
        ]
      ],
      "row": [
        "inclusionai-llada3-0-air-preview",
        "LLaDA3.0-Air-Preview",
        "LLaDA3",
        "inclusionAI/LLaDA3.0-Air-Preview",
        [
          "text",
          "image",
          "code"
        ],
        "Publisher checkpoint repository",
        "Vision-language preview derived from Ling-3.2-Air, a 124B-total, 5.5B-active mixture-of-experts model. Continued training combines autoregressive and masked-block reconstruction objectives to support self-speculative decoding without a separate draft model. The registry records repository creation on 2026-12-30.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": null,
          "license": "mit"
        }
      ]
    },
    {
      "sources": [
        [
          "inclusionAI",
          "Uni-Merge-Qwen3.5-9B-Embodied-9in1 model card",
          "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
          "2026-12-30",
          "2026-12-31"
        ]
      ],
      "row": [
        "inclusionai-uni-merge-qwen3-5-9b-embodied-9in1",
        "Uni-Merge-Qwen3.5-9B-Embodied-9in1",
        "Uni-Merge",
        "inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
        [
          "image",
          "text",
          "robotics"
        ],
        "Publisher checkpoint repository",
        "A merged 9B vision-language perception checkpoint based on Qwen3.5-9B, combining nine specialist checkpoints for embodied and spatial perception. The GGUF files in the same repository are deployment formats rather than separate models. The registry records repository creation on 2026-12-30.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
          "publisherTask": "image-text-to-text",
          "publisherLibrary": "transformers",
          "license": "apache-2.0"
        }
      ]
    },
    {
      "sources": [
        [
          "inclusionAI",
          "SingGuard-RSI-4B model card",
          "https://huggingface.co/inclusionAI/SingGuard-RSI-4B",
          null,
          "2026-12-31"
        ],
        [
          "Hugging Face",
          "Publisher repository metadata",
          "https://huggingface.co/api/models/inclusionAI/SingGuard-RSI-4B",
          "2026-12-29",
          "2026-12-31"
        ]
      ],
      "row": [
        "inclusionai-singguard-rsi-4b",
        "SingGuard-RSI-4B",
        "SingGuard-RSI",
        "inclusionAI/SingGuard-RSI-4B",
        [
          "moderation",
          "text"
        ],
        "Publisher checkpoint repository",
        "A safety decision model based on Qwen3.5-4B for policy-conditioned review of agent tool requests, tool outputs and conversational content. The model card includes a local inference wrapper; outputs require application-level review. The registry records repository creation on 2026-12-29.",
        [
          1,
          2
        ],
        "Checkpoint repository",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Publisher weight release",
          "recordUrl": "https://huggingface.co/inclusionAI/SingGuard-RSI-4B",
          "publisherTask": "text-generation",
          "publisherLibrary": null,
          "license": "apache-2.0"
        }
      ]
    }
  ],
  "xiaomi": [
    {
      "sources": [
        [
          "Xiaomi Robotics",
          "Xiaomi-Robotics-2 research announcement",
          "https://robotics.xiaomi.com/xiaomi-robotics-2.html",
          "2026-12-30",
          "2026-12-31"
        ],
        [
          "RoboCasa",
          "RoboCasa365 public leaderboard",
          "https://robocasa.ai/leaderboard.html",
          "2026-12-24",
          "2026-12-31"
        ]
      ],
      "row": [
        "xiaomi-robotics-2",
        "Xiaomi-Robotics-2",
        "Xiaomi Robotics",
        "Xiaomi-Robotics-2",
        [
          "robotics"
        ],
        "Research announcement; weights and API forthcoming",
        "A generalist vision-language-action robot policy for manipulation in novel settings. The publisher describes completing more than 200 tasks without task-specific adaptation, and sustained factory demonstration. RoboCasa lists 69.2% average task success on its 50-task evaluation. Weights and API are announced but not yet verified available.",
        [
          1,
          2
        ],
        "Model release",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Research announcement (weights and API forthcoming)",
          "recordUrl": "https://robotics.xiaomi.com/xiaomi-robotics-2.html"
        }
      ]
    }
  ],
  "fortytwo": [
    {
      "sources": [
        [
          "Fortytwo",
          "Model catalog",
          "https://docs.fortytwo.network/docs/models",
          null,
          "2026-12-31"
        ],
        [
          "Fortytwo",
          "API pricing",
          "https://docs.fortytwo.network/docs/pricing",
          null,
          "2026-12-31"
        ],
        [
          "Fortytwo",
          "Laser research and evaluations",
          "https://laser.fortytwo.network/",
          null,
          "2026-12-31"
        ]
      ],
      "row": [
        "fortytwo-laser-blue",
        "Laser Blue",
        "Laser",
        "fortytwo/laser-blue",
        [
          "text",
          "image",
          "code"
        ],
        "Hosted Fortytwo API",
        "Post-trained model based on DeepSeek V4.1 Flash 1214, with text and image input and text output. Fortytwo reports a 1,048,576-token context and results on its research and coding evaluations.",
        [
          1,
          2,
          3
        ],
        "Model release",
        {
          "status": "available",
          "identifiers": [],
          "surface": "Fortytwo API"
        }
      ]
    }
  ],
  "xai": [
    {
      "sources": [
        [
          "Elon Musk Archive",
          "Archived statement announcing limited beta",
          "https://elonmuskarchive.org/posts/2138440381725319215",
          "2026-12-31",
          "2026-12-31"
        ],
        [
          "The Defiant",
          "Grok 5 beta opened to selected testers",
          "https://thedefiant.io/frontier/ai/musk-says-grok-5-beta-is-open-to-a-select-group-of-users",
          "2026-12-31",
          "2026-12-31"
        ]
      ],
      "row": [
        "grok-5-beta",
        "Grok 5 (limited beta)",
        "Grok",
        "Grok 5",
        [
          "text",
          "code"
        ],
        "Selected beta testers only",
        "Announced by Elon Musk on December 31 for a limited group of testers. The announcement describes engineering performance on unspecified internal evaluations but does not establish numerical scores or general public availability. Exact API identifier, release date, tier eligibility and price have not been confirmed.",
        [
          1,
          2
        ],
        "Limited beta announcement",
        {
          "status": "research",
          "identifiers": [],
          "surface": "Invite-only beta"
        }
      ]
    }
  ]
};
export const dec31Providers = [
  {
    "id": "lastkv",
    "title": "LastKV",
    "organization": "Zefan Cai",
    "categories": [
      "text",
      "image",
      "code",
      "video",
      "3d"
    ],
    "related": [
      "alibaba",
      "deepseek"
    ],
    "lead": [
      "LastKV is a research project investigating shared attention caches across language, video generation and novel-view synthesis models.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "Zefan Cai",
        "LastKV research overview",
        "https://zefancai.com/en/blog/lastkv/",
        "2026-12-30",
        "2026-12-31"
      ],
      [
        "Zefan Cai",
        "LastKV implementations",
        "https://github.com/Zefan-Cai/LastKV",
        null,
        "2026-12-31"
      ]
    ],
    "background": [
      "The project reports experimental memory reductions using a shared cache across layers and distinguishes model-specific deployments.",
      [
        1,
        2
      ]
    ],
    "technology": [
      "Published checkpoints cover a Qwen language-model retrofit, autoregressive video generation and novel-view synthesis.",
      [
        1,
        2
      ]
    ],
    "access": [
      "The research repository links to released artifacts. Review the exact card and license and follow the compatible runtime rather than assuming a hosted API.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Choose the exact task and matching released checkpoint. Review the implementation and compare output against a full-cache baseline on a small task."
    ],
    "prompt": "Compare the result of this test case with the unmodified baseline and record output quality and peak memory separately.",
    "check": "Compare on the same input, decoding settings and hardware.",
    "models": []
  },
  {
    "id": "fortytwo",
    "title": "Fortytwo",
    "organization": "Fortytwo",
    "categories": [
      "text",
      "image",
      "code"
    ],
    "related": [
      "deepseek"
    ],
    "lead": [
      "Fortytwo provides hosted Laser language models and describes its research into post-training and distributed AI.",
      [
        1,
        2
      ]
    ],
    "sources": [
      [
        "Fortytwo",
        "Model catalog",
        "https://docs.fortytwo.network/docs/models",
        null,
        "2026-12-31"
      ],
      [
        "Fortytwo",
        "API pricing",
        "https://docs.fortytwo.network/docs/pricing",
        null,
        "2026-12-31"
      ],
      [
        "Fortytwo",
        "Laser research and evaluations",
        "https://laser.fortytwo.network/",
        null,
        "2026-12-31"
      ]
    ],
    "background": [
      "Laser Blue is documented in Fortytwo’s API catalog as a post-trained DeepSeek-based model.",
      [
        1
      ]
    ],
    "technology": [
      "The service supports text and visual inputs for the documented Laser Blue model and the publisher reports research and coding evaluations.",
      [
        1,
        3
      ]
    ],
    "access": [
      "The API uses prepaid token billing; review the current model ID, pricing and account terms.",
      [
        1,
        2
      ]
    ],
    "workflow": [
      "Use the developer documentation to create an API key and select the listed Laser Blue model. Send a small text input, then compare the result against a known answer."
    ],
    "prompt": "Summarize the argument in this short text, list uncertainties, and cite passages from the supplied text.",
    "check": "Review source grounding, correctness and usage totals.",
    "models": []
  }
];
export function addDec31(provider) {
 const additions = dec31Groups[provider.id] ?? [];
 if (!additions.length) return provider;
 const sources=[...provider.sources], models=[...provider.models];
 for (const {sources:refs,row:entry} of additions) {
   if (models.some(m=>m[3].toLowerCase()===entry[3].toLowerCase()||m[0]===entry[0])) continue;
   const indices=refs.map(ref=>{let i=sources.findIndex(s=>s[2]===ref[2]);if(i<0)i=sources.push(ref)-1;return i+1;});
   models.push([...entry.slice(0,7),indices,...entry.slice(8)]);
 }
 return {...provider,verified:day,sources,models,categories:[...new Set([...provider.categories,...models.flatMap(m=>m[4])])]};
}
