# Dennie's Xmas Calendar

This public repository contains the calendar template and its publishing workflow. **Do not add future prize details to files in this repository**; public files and commit history can be read by anyone.

## Keep the dated prize list private

Store the dated prize list in the GitHub Actions repository secret named `PRIZES_JSON`:

1. Open **Settings → Secrets and variables → Actions**.
2. Select **New repository secret** (or edit `PRIZES_JSON`).
3. Paste a JSON object keyed by day number. Include each prize as it is ready; the current day's title and description must both be filled in before publishing.

Example format (keep the real list in the secret, not in a public file):

```json
{
  "5": { "title": "Example title", "description": "Example description" },
  "6": { "title": "Next title", "description": "Next description" }
}
```

The scheduled build reads that private list and puts **only the current day's prize** into the published page. It does not commit the generated page to the public repository.

## Enable GitHub Pages

In **Settings → Pages**, set the source to **GitHub Actions**. The workflow publishes nightly at midnight Copenhagen time from December 5 through December 24, 2026. To publish or retry today's card manually, use **Actions → Publish today's advent card → Run workflow**.
