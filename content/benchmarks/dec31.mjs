export default [
  {
    "id": "robocasa365-overall-2026-12-24",
    "title": "RoboCasa365 — multi-task overall success",
    "categories": [
      "robotics"
    ],
    "metric": "Mean task success (%)",
    "lower": false,
    "scope": "Public RoboCasa365 leaderboard snapshot dated December 24. Scores cover 50 tasks across three splits. Agentic and non-agentic policies use different test-time resources; the source separates them and individual model results should not be treated as comparable across those classes.",
    "source": "https://robocasa.ai/leaderboard.html",
    "sources": [],
    "rows": [
      [
        "Xiaomi-Robotics-2",
        "xiaomi-robotics-2",
        69.2,
        3,
        "Non-agentic VLA; Atomic-Seen 88.3%, Composite-Seen 72.1%, Composite-Unseen 44.8%",
        "https://robocasa.ai/leaderboard.html",
        "Public benchmark submission",
        "2026-12-24",
        null,
        50
      ]
    ],
    "kind": "Public leaderboard",
    "checked": "2026-12-31",
    "snapshot": "2026-12-24"
  },
  {
    "id": "minicpm-o-5-5-omni-streaming-eval",
    "title": "MiniCPM-o 5.5 — Omni-StreamingEval",
    "categories": [
      "audio",
      "text"
    ],
    "metric": "Published benchmark score",
    "lower": false,
    "scope": "OpenBMB model card results on Omni-StreamingEval. Scores use the publisher’s evaluation settings; this is not an independent replication.",
    "source": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
    "sources": [],
    "rows": [
      [
        "MiniCPM-o 5.5",
        "openbmb-minicpm-o-5-5",
        76.6,
        null,
        "Omni-StreamingEval",
        "https://huggingface.co/openbmb/MiniCPM-o-5_5",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "minicpm-o-5-5-fdb-1-5",
    "title": "MiniCPM-o 5.5 — FDB v1.5",
    "categories": [
      "audio",
      "text"
    ],
    "metric": "Published benchmark score",
    "lower": false,
    "scope": "OpenBMB model card results on FDB v1.5. Scores use the publisher’s evaluation settings; this is not an independent replication.",
    "source": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
    "sources": [],
    "rows": [
      [
        "MiniCPM-o 5.5",
        "openbmb-minicpm-o-5-5",
        86.4,
        null,
        "FDB v1.5",
        "https://huggingface.co/openbmb/MiniCPM-o-5_5",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "minicpm-o-5-5-fdb-v3",
    "title": "MiniCPM-o 5.5 — FDB v3",
    "categories": [
      "audio",
      "text"
    ],
    "metric": "Published benchmark score",
    "lower": false,
    "scope": "OpenBMB model card results on FDB v3. Scores use the publisher’s evaluation settings; this is not an independent replication.",
    "source": "https://huggingface.co/openbmb/MiniCPM-o-5_5",
    "sources": [],
    "rows": [
      [
        "MiniCPM-o 5.5",
        "openbmb-minicpm-o-5-5",
        60.0,
        null,
        "FDB v3",
        "https://huggingface.co/openbmb/MiniCPM-o-5_5",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "minicpm-ocr-1-0-ocrbench-v2",
    "title": "MiniCPM-OCR 1.0 — OCRBench v2",
    "categories": [
      "documents",
      "image"
    ],
    "metric": "Published score",
    "lower": false,
    "scope": "Publisher card reports OCRBench v2; results are specific to this benchmark.",
    "source": "https://huggingface.co/openbmb/MiniCPM-OCR-1.0",
    "sources": [],
    "rows": [
      [
        "MiniCPM-OCR 1.0",
        "openbmb-minicpm-ocr-1-0",
        54.7,
        null,
        "OCRBench v2",
        "https://huggingface.co/openbmb/MiniCPM-OCR-1.0",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "minicpm-ocr-jev-jevocrbench",
    "title": "MiniCPM-OCR Jev — JevOCRBench",
    "categories": [
      "documents",
      "image"
    ],
    "metric": "AUROC × 100",
    "lower": false,
    "scope": "Publisher reports overall AUROC on JevOCRBench; this measures OCR candidate correctness discrimination, not transcription accuracy.",
    "source": "https://huggingface.co/openbmb/MiniCPM-OCR-Jev",
    "sources": [],
    "rows": [
      [
        "MiniCPM-OCR Jev",
        "openbmb-minicpm-ocr-jev",
        92.7,
        null,
        "Overall; text 91.9, formula 93.4, table 93.1",
        "https://huggingface.co/openbmb/MiniCPM-OCR-Jev",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "llada3-air-preview-aime-2026",
    "title": "LLaDA3.0-Air-Preview — AIME 2026",
    "categories": [
      "text"
    ],
    "metric": "Publisher score",
    "lower": false,
    "scope": "Model card reports accuracy for AIME 2026; settings and evaluation protocol are those of the publisher.",
    "source": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
    "sources": [],
    "rows": [
      [
        "LLaDA3.0-Air-Preview",
        "inclusionai-llada3-0-air-preview",
        93.33,
        null,
        "AIME 2026",
        "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "llada3-air-preview-gpqa-diamond",
    "title": "LLaDA3.0-Air-Preview — GPQA Diamond",
    "categories": [
      "text"
    ],
    "metric": "Publisher score",
    "lower": false,
    "scope": "Model card reports accuracy for GPQA Diamond; settings and evaluation protocol are those of the publisher.",
    "source": "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
    "sources": [],
    "rows": [
      [
        "LLaDA3.0-Air-Preview",
        "inclusionai-llada3-0-air-preview",
        86.11,
        null,
        "GPQA Diamond",
        "https://huggingface.co/inclusionAI/LLaDA3.0-Air-Preview",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "uni-merge-embodied-refspatial",
    "title": "Uni-Merge Embodied — RefSpatial-Bench",
    "categories": [
      "image",
      "robotics"
    ],
    "metric": "Published score",
    "lower": false,
    "scope": "Publisher comparison on the RefSpatial-Bench D3 referring split; both scores are from the same model card.",
    "source": "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
    "sources": [],
    "rows": [
      [
        "Qwen3.5-9B",
        null,
        47.29,
        null,
        "Base checkpoint",
        "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
        "Publisher-reported",
        null,
        null,
        null
      ],
      [
        "Uni-Merge-Qwen3.5-9B-Embodied-9in1",
        "inclusionai-uni-merge-qwen3-5-9b-embodied-9in1",
        66.43,
        null,
        "Merged checkpoint",
        "https://huggingface.co/inclusionAI/Uni-Merge-Qwen3.5-9B-Embodied-9in1",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "singguard-rsi-agent-safety",
    "title": "SingGuard-RSI — agent safety evaluation",
    "categories": [
      "moderation"
    ],
    "metric": "Mean accuracy (%)",
    "lower": false,
    "scope": "Publisher average across seven agent-safety tasks; this is not an independent safety audit and is distinct from unsafe-class F1.",
    "source": "https://huggingface.co/inclusionAI/SingGuard-RSI-4B",
    "sources": [],
    "rows": [
      [
        "SingGuard-RSI-Base (4B)",
        "inclusionai-singguard-rsi-4b",
        79.68,
        null,
        "Seven benchmark average; macro unsafe F1 79.58%",
        "https://huggingface.co/inclusionAI/SingGuard-RSI-4B",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  },
  {
    "id": "fortytwo-laser-blue-research",
    "title": "Laser Blue — arXiv research evaluation",
    "categories": [
      "text"
    ],
    "metric": "Published accuracy (%)",
    "lower": false,
    "scope": "Fortytwo’s published evaluation of its post-trained model against DeepSeek V4.1 Flash 1214. The values are publisher-reported and specific to the reported research benchmark.",
    "source": "https://laser.fortytwo.network/",
    "sources": [],
    "rows": [
      [
        "DeepSeek V4.1 Flash 1214",
        null,
        53.2,
        null,
        "Base checkpoint comparison",
        "https://laser.fortytwo.network/",
        "Publisher-reported",
        null,
        null,
        null
      ],
      [
        "Laser Blue",
        "fortytwo-laser-blue",
        58.5,
        null,
        "Post-trained model",
        "https://laser.fortytwo.network/",
        "Publisher-reported",
        null,
        null,
        null
      ]
    ],
    "kind": "Publisher-reported evaluation",
    "checked": "2026-12-31",
    "snapshot": null
  }
];
