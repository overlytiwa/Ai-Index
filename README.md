# AI Index

AI Index is a continuously updated public encyclopedia of AI models, providers,
research, news, and practical tutorials, backed by verified sources.

Live site: https://ai-index-ti.sleekabbey34.chatgpt.site

## Build and checks

Requires Node.js 20 or later. Run `npm run check`. The build writes the static
deployment directory `dist/` with no dependency installation. Verification
checks rendered paths, links, citation anchors, and search result ordering.

- `content/core.mjs`, `media.mjs`, `specialists.mjs` contain provider records.
- `content/providers.mjs` combines the provider files.
- `content/tutorials.mjs` contains guides and their references.
- `content/catalog.mjs` contains categories, terms, and revision entries.
- `scripts/build.mjs` validates and renders the source. Search is generated
  from the same records as the pages.

A claim is `[text, [sourceNumbers]]`. Reference numbers use the position,
starting at 1, in that record's sources. A source is
`[publisher, title, HTTPS URL, publishedDate?, checkedDate?]`. Dates are
ISO calendar dates. For an unknown publication date and a distinct check
date, use `null` for the fourth field. Records can supply their own
`verified` date. Keep the shared date as the first edition fallback.

## Editorial updates

1. Check primary sources and compare the existing provider/model articles.
2. Edit records, update citations and verification dates, and add a dated revision.
3. Run `npm run check`. Deploy the verified static `dist/` directory using your hosting provider.

## AI News updates

The existing update schedule checks AI News four times per day. A check may
publish no story when there is no sufficiently material and verifiable item.
Keep news separate from `content/catalog.mjs` revision entries. Edit
`content/news.mjs` for news records and categories. Each record has a stable
canonical `id`, category, `publishedDate`, `publishedTime`, timezone,
`checkedAt` in exact UTC, short source-backed summary claims, source records,
and related article paths. Use `publishedTime: null` and `timezone: null`
when the source does not provide a reliable time. Search the current IDs and
source URLs before adding an item so later checks update or supplement the
same event without duplicating it. Retain the source's publication date and
distinguish it from the date the reported event occurred where that matters.

Prefer primary sources for releases, provider policy, and papers. Use
established reporting for independently reported industry developments.
Summaries must distinguish a company statement from independently verified
results and a proposal from an enacted policy. Cite every substantive claim,
link to existing encyclopedia entries, then run `npm run check` and publish
the verified static output. AI News is searchable,
has chronological and per-category archives, and is independent of the
encyclopedia's revision log.

## Model inventory and audit

The ordinary provider files contain researched articles and selected model
entries. The inventory modules add named models, public checkpoint repositories,
routing identifiers and recorded lifecycle statuses. Treat the surface on each
entry as part of its status. A public checkpoint listing does not establish
hosted availability. Retirements may differ by hosting partner or region.
Research and product names are selected from the cited provider sources.

Use `/coverage/` to find source scope and outstanding work by provider.
`/coverage-data.json` gives the same audit in machine-readable form with
status and entry counts. Verified alternate identifiers are searchable
without being counted as separate entries. Separate snapshots keep their own
entry when the source gives them a distinct lifecycle or release identity.

For routine review, make a bounded provider update and check the original
identifier, dates, lifecycle surface and provenance before publication.
The batch import scripts read reviewed captures from a directory outside the
checkout. They generate evidence-linked data and do not fetch or publish.
Feed a new capture of the official Markdown model overview and lifecycle
tables into `scripts/import-official-catalogs.py` or use public Hugging Face
registry API JSON in `scripts/import-checkpoint-registry.py`. The filenames
and corresponding provider-scope rules appear in those scripts. Both accept
the capture directory, output module path and the check date in YYYY-MM-DD
order. Follow registry pagination where a next page is listed. Inspect
changed model rows and their citations, then run `npm run check`. Update
`content/inventory/audit.mjs` when a new source slice has been reviewed.

## Usage and archival documentation

Recipes in `content/usage/` are selected only for matching model IDs and
documented surfaces. A detailed guide states prerequisites, relevant input and
output, numbered steps, a verification case and limits. Archival recipes
describe former use and identify the affected surface. The page shows recorded
shutdown dates from the lifecycle metadata. Access and current runtime support
are separate from repository metadata.

For lower-evidence records, the generated page distinguishes a publicly listed
checkpoint from cases without documented inference steps. Verify the exact
checkpoint's model card and runtime before promoting a page to detailed
coverage. The `/coverage-data.json` fields `tutorialCoverage`,
`nextTutorialBatches`, and `tutorialGaps` summarize every outstanding model
with its provider, grade and reason. the next update should prioritize the
records with an authoritative setup guide or archived request example.
