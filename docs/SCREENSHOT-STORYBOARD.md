# Screenshot Storyboard — `dsh-source-cnki`

Existing verified assets preserved on disk:
- `docs/assets/dsh-source-cnki-tool-card-2026-12-13.png` (DSH Web UI `cnki_cite` tool-result card)
- `docs/assets/dsh-source-cnki-flow-v5-light.svg` (offline import -> check -> cite workflow diagram)
- `docs/social-preview.png` (repository social card)

## Planned 3-Shot Real-UI Capture Set (1440x900, Sanitized)

1. **Shot 1 — `cnki_import` Offline RIS Parsing (`cnki-import-card.png`)**
   - Scene: DSH Web UI showing `cnki_import` normalizing mixed Chinese/English RIS records into deterministic `recordId` entries with REP output.
   - Purpose: Confirm offline parsing without CNKI login or scraping.
2. **Shot 2 — `cnki_check` Metadata Quality Warnings (`cnki-check-audit.png`)**
   - Scene: Audit report flagging `missing_journal`, implausible year, malformed DOI, and duplicate record warnings.
   - Purpose: Show explicit defect surfacing instead of silent guessing.
3. **Shot 3 — `cnki_cite` GB/T 7714-2015 Output (`cnki-cite-output.png`)**
   - Scene: Clean sequential GB/T 7714-2015 reference list alongside APA 7 toggle comparison.
   - Purpose: Highlight submission-ready Chinese and bilingual citation formatting.
