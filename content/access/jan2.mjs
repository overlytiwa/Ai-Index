export const jan2Prices={
  "apodex-flash-1-0": {
    "type": "paid",
    "surface": "Apodex API",
    "price": "US$0.15 uncached input, US$0.003 cached input and US$0.60 output per million tokens.",
    "limits": "1,048,576-token context, 262,144 streaming / 32,768 non-streaming output; starter account 60 concurrent and 20M uncached tokens/min; thresholds change with cumulative recharge. Account overrides take precedence. Current free allocation not confirmed.",
    "sources": [
      [
        "Apodex",
        "Flash 1.0 release",
        "https://www.apodex.com/flash",
        "2027-01-01",
        "2027-01-02"
      ],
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
    ]
  },
  "apodex-1-1": {
    "type": "retired",
    "surface": "Earlier independently served Apodex 1.1",
    "price": "Current independent hosted rate not confirmed; legacy identifier maps to Flash 1.0.",
    "limits": "Current API documents Flash 1.0 rather than a separately selectable 1.1 configuration. Historical landing-page prices are not current access evidence.",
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
        "Provider API pricing overview",
        "https://www.apodex.com/api",
        null,
        "2027-01-02"
      ]
    ]
  },
  "apodex-1-0": {
    "type": "unknown",
    "surface": "Earlier Apodex hosted model",
    "price": "Current pricing not confirmed.",
    "limits": "Current usage limits and an independently selectable legacy API endpoint are not confirmed.",
    "sources": [
      [
        "Apodex",
        "Apodex 1.0 research platform release",
        "https://www.apodex.com/blog/apodex-1.0",
        "2026-06-08",
        "2027-01-02"
      ],
      [
        "Apodex",
        "Current model catalog",
        "https://platform.apodex.ai/docs/models",
        null,
        "2027-01-02"
      ]
    ]
  },
  "grok-5-beta": {
    "type": "paid",
    "surface": "Grok 5 beta API · approved enterprise teams",
    "price": "Standard tier below 256K prompt context US$2 input, US$0.20 cached input, US$6 output per million; 50% beta discount makes these US$1 / US$0.10 / US$3. At ≥256K prompt context, regular US$4 / US$0.40 / US$12; beta US$2 / US$0.20 / US$6.",
    "limits": "Selected enterprise teams only; 576K overall context, default 128K output including reasoning and tool tokens. Account-specific limits and beta access are not public availability.",
    "sources": [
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
    ]
  }
};
