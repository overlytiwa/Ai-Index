# AI Index

AI Index is a public ChatGPT Site. Its source repository is attached to Site
`appgprj_6b2d64786054819181daa143e8f94762` on branch `main`.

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

## Daily check

1. Retrieve the existing Site and its source through Sites. Confirm the
   project ID, public audience, and currently deployed version. Acquire
   a fresh source credential through Sites. Pass it only to the Sites source
   helper on input. Open the existing revision in a clean checkout.
2. Check cited provider model catalogs, release notes, model cards and API
   changes. Prioritize additions, retirements, access changes and licensing
   changes. Compare dated notices with the current entry. Report coverage
   gaps or inaccessible sources as such.
3. For verified material changes, edit the affected record, add or update the
   supporting source, set its verification date, and add one entry in
   `revisions` with the date, concrete summary and affected article paths.
   A no-change review needs no source commit or deployment. Report the
   check, the sources reviewed, and any coverage limits.
4. Run `npm run check`. Package the validated checkout with the Sites
   source helper and push using its fresh Site credential. Verify the
   remote head matches the packaged SHA. Save and deploy the public Sites
   version with that commit and archive. Record the returned
   version and live URL, and verify the changed article and revision entry.
5. If a push or deployment outcome is uncertain, confirm the remote SHA
   and Site version before retrying. If source access or deployment is
   unavailable, report the proposed changes with their sources and the
   failed step.

The runtime is intentionally static, so changes use the same versioned
review and publication path as the first release. There is no hosted
content write endpoint. A task needs access to the Sites tools and an
attached executor that can use the existing source workflow for each
publication. Release monitoring and reporting can run independently of
publication.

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
through the existing versioned source workflow below. AI News is searchable,
has chronological and per-category archives, and is independent of the
encyclopedia's revision log.

## Exact publication procedure for another operator

Use the existing owner-authorized Sites connection. The Site must remain
public by owner authorization. For hosting use project ID
`appgprj_6b2d64786054819181daa143e8f94762` and branch `main`.
No files, credentials or Git configuration from a previous task are required.

1. Call Sites `get_site` with that project ID. Record the owner-only policy,
   current URL, and version. If you are retrying, also retrieve the last
   deployment and saved-version metadata to see what reached the destination.
2. On an attached executor, select a fresh empty checkout directory.
   Locate the Sites plugin's installed `scripts/site-workflow.mjs` by reading
   the Sites skill and using its executor installation path. On the managed
   executor that built this edition, it was installed below
   `/home/agent/.codex/plugins/cache/openai-curated-remote/sites/`.
   Run the following from the empty directory with an interactive TTY:

   ```sh
   node <sites-plugin-root>/scripts/site-workflow.mjs --project-id appgprj_6b2d64786054819181daa143e8f94762
   ```

   When it says it is ready for hidden input, call Sites
   `create_source_repository_write_credential` and pass one newline-terminated
   JSON object with the returned credential as the value of `credential`.
   Keep the credential inside the tool orchestration. Verify the returned
   project ID, full commit SHA, and checkout path. Use the returned
   `checkout_path` for all following commands.
3. Make and inspect the verified editorial change. Add a dated revision with
   affected paths and a supporting source on the article. Run
   `npm run check` and review `git diff`. The rendered release
   is the built content under `dist`.
4. From that checkout, run the same interactive command again. Obtain a
   fresh credential when the helper is ready. Pass its exact value as
   `credential`, the full opening result as `source`, a fresh absolute archive
   path **outside the checkout** as `archivePath`, and
   `[["npm","run","check"]]` as `commands`. The helper builds, commits,
   pushes and verifies the remote branch before returning the checked
   `commit_sha` and `archive` path. The archive and that SHA are a matched pair.
5. Call Sites `save_site_version` and then `deploy_site_version` with the verified project ID,
   SHA and archive. Poll `get_deployment_status` when pending. Record the
   version ID and URL after success. Call `get_site_version` for that version
   ID and confirm `source.commit_sha` matches. Call `get_site` again to
   confirm the live version, URL and owner-only access.
6. For hosted content readback, run the following interactively:

   ```sh
   python3 scripts/verify-live.py --origin https://ai-index-ti.sleekabbey34.chatgpt.site \
     --expect /changes/ 'Title of the just-published revision' \
     --expect /providers/example/ 'Exact verified text from the amended article'
   ```

   Replace the two example expectations with the concrete path and distinctive
   text for the actual edit. Obtain service access from a fresh Sites
   `get_site` call. On the script's hidden input, supply newline-terminated
   JSON with the `siwc_bypass_bearer_token` value. The script sends it only
   to the existing Site and refuses redirects. If a task lacks the service
   credential, record that live content readback needs the owner session.
   Never save or print credentials.

A runtime data writer is technically possible using a Worker with a D1
binding and a Site MCP tool. That would add a database schema, migrations,
owner-scoped writes, revision conflict handling and a plugin connection that
may require the owner's action if it does not connect automatically. This
Site uses the versioned source path so that article changes, citations,
checks and deployment correspond to one auditable revision.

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

### Pricing and access
Every model has a pricing and limits section. The catalog separates no-fee local use and open-source-licensed artifacts from hosted free allowances and paid services; a model may have more than one access method. A repository license is not evidence of complete open-source AI training materials. Public model metadata is checked and stored in `content/access/registry-*.mjs`. Maintain the exact model-card license and access gate, the named surface, primary pricing citations, numeric free quota where published, and date checked. Do not infer free access from a public registry, marketing claims, or a provider-wide promo. Keep historical/retired services distinct from local checkpoints. Mark uncertain terms as unverified and use the coverage JSON to audit outstanding gaps. Pricing is a dated snapshot, not a live quote.

### Public benchmark comparisons
Benchmark records are kept in `content/benchmarks/`. Each record preserves source links, metric, direction, category, scope, accessed date, and source-provided result rows; a null catalog model ID means the tested system was not safely mapped to a catalog entry. Do not merge different metrics, test versions, agent harnesses, or hosted configurations. Missing results remain unknown; reference-only benchmarks never receive invented scores. `npm run check` validates public routes and model cross-links.

Benchmark reconciliation: `content/inventory/benchmark-gap.mjs` records sourced additional providers/releases and conservative publisher-scoped name matches. The benchmark index resolves identifiers without modifying measured results. A remaining unmatched label links to a searchable evidence page, explicitly distinguished from a verified release. Do not assume that an evaluated system, agent submission, configuration, or dated alias is individually available. The coverage audit reports these separately. The shared masthead uses the approved AI Index wordmark and the social metadata points to its approved 1200×630 banner.
