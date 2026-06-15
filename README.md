# Career-Ops Dash

Career-Ops Dash is a polished local command center for a [Career-Ops](https://github.com/santifer/career-ops) workspace. It turns Markdown trackers, evaluation reports, scan history, pipeline queues, and follow-up data into a fast, beautiful web UI for deciding what to do next.

It is designed for the real operating rhythm of a serious job search: know the best opportunity, understand why it matters, copy the right command brief, update the tracker, and keep the pipeline moving without digging through files.

![Career-Ops Dash command center](docs/screenshots/dashboard-overview.png)

Screenshots use sanitized demo data.

## Why It Feels Great

- **Command-center UX:** the first screen is not a generic dashboard. It is a focused daily work queue with the next best action, score, status, report, tracker, job post, and writeback entry points in one place.
- **Beautiful operational layout:** dense job-search data becomes calm, scannable, and decision-ready. The UI uses clear lanes, strong hierarchy, compact cards, and action-first controls.
- **Source-of-truth integration:** Career-Ops remains the system of record. The dashboard reads the same files the CLI uses and shows exactly which file family powers each view.
- **Action briefs built in:** copy-ready command briefs keep `/career-ops` workflows close to the record, report, score, status, and notes that justify the next step.
- **Safe local writeback:** update tracker status and notes from the UI while keeping the write surface intentionally narrow and auditable.

## Visual Tour

### Applications Workspace

Review one opportunity at a time, stage the next move, inspect fit, open reports, and write tracker updates without losing context.

![Applications workspace](docs/screenshots/applications-workspace.png)

### Operations Queues

Track pending intake, scanner quality, follow-up pressure, recent outcomes, and targeting intelligence from the same files that power the Career-Ops CLI.

![Operations command center](docs/screenshots/operations-command-center.png)

### Report Action View

Turn a long evaluation report into an action workspace: command, reads, expected output, guardrails, evidence, and the next operational step.

![Report viewer action workspace](docs/screenshots/report-viewer.png)

## Core Features

Career-Ops Dash includes:

- **Today command queue:** highlights the most important current opportunity and gives you direct actions for dossier review, tracker record, job post, and writeback.
- **Pipeline metrics:** total records, active opportunities, top-fit count, score bands, funnel rates, PDF readiness, and weekly activity.
- **Applications workspace:** filter by decision mode, pursue lane, follow-up queue, interview prep, archive, or all records.
- **Tracker writeback:** update canonical status and notes in `data/applications.md` with preview and guardrails.
- **Report summaries:** extracts recommendations, archetypes, legitimacy, remote policy, compensation, red flags, and action plans from Markdown reports.
- **Operations center:** shows pending pipeline URLs, completed evaluations, scanner rows, follow-up pressure, and pattern diagnostics.
- **Scanner promotion:** promote a scanner result into `data/pipeline.md` without manually editing the queue.
- **Markdown report viewer:** browse generated reports with focused views for decision, evidence, risks, and actions.
- **Copy-ready briefs:** every major workflow can produce context-rich instructions for the corresponding `/career-ops` command.
- **Local-first privacy:** no hosted backend and no bundled private data. Your configured Career-Ops checkout remains the data source.

## Requirements

- Node.js 20 or newer
- npm
- A local Career-Ops checkout that has already been initialized
- Read access to the Career-Ops workspace files
- Write access if you want tracker updates or scanner promotions from the dashboard

Career-Ops Dash integrates with a Career-Ops instance through the filesystem. It does not connect to a hosted Career-Ops API.

## Quick Start

```bash
git clone https://github.com/badfish1185/careerops-dash.git
cd careerops-dash
npm run install:all
cp .env.example .env
```

Edit `.env` so `CAREEROPS_ROOT` points to the Career-Ops checkout you want to inspect:

```bash
CAREEROPS_ROOT=/Users/you/path/to/careerops
PORT=3001
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite serves the React app and proxies `/api` requests to the Express server on `PORT`, which defaults to `3001`.

## Integrate With A Career-Ops Instance

1. Confirm Career-Ops exists locally.

   ```bash
   ls /Users/you/path/to/careerops
   ```

2. Confirm the dashboard can see the core tracker files. The best experience expects:

   ```text
   data/applications.md
   reports/
   data/pipeline.md
   data/scan-history.tsv
   data/follow-ups.md
   batch/batch-input.tsv
   followup-cadence.mjs
   analyze-patterns.mjs
   ```

   `data/applications.md` and `reports/` power the main dashboard and report viewer. The operations view also uses the pipeline, scan history, follow-up ledger, and the two Career-Ops analysis scripts.

3. Point this dashboard at that checkout.

   ```bash
   cp .env.example .env
   ```

   Set:

   ```bash
   CAREEROPS_ROOT=/absolute/path/to/careerops
   PORT=3001
   ```

4. Start the dashboard and verify the integration.

   ```bash
   npm run dev
   ```

   Then open:

   ```text
   http://localhost:3001/api/health
   ```

   A healthy integration returns the resolved `careeropsRoot` and `true` for the files that exist:

   ```json
   {
     "ok": true,
     "careeropsRoot": "/absolute/path/to/careerops",
     "files": {
       "applications": true,
       "reports": true,
       "pipeline": true,
       "scanHistory": true,
       "followups": true
     }
   }
   ```

5. Keep Career-Ops as the source of truth.

   Run Career-Ops commands from the Career-Ops checkout as usual. Refresh the dashboard after scans, pipeline runs, follow-up updates, or report generation. The dashboard rereads the files on each API request.

## What The Dashboard Reads

| Career-Ops path | Used for |
| --- | --- |
| `data/applications.md` | Application rows, scores, statuses, notes, funnel metrics, and tracker writeback |
| `reports/*.md` | Report viewer and extracted summaries such as recommendations, red flags, compensation, and action plans |
| `batch/batch-input.tsv` | Job URLs inferred for tracker records when reports do not include URLs |
| `data/pipeline.md` | Pending and completed intake queue in Operations |
| `data/scan-history.tsv` | Recent scanner rows, dedupe state, portal source, and scanner status counts |
| `data/follow-ups.md` | Follow-up ledger status |
| `followup-cadence.mjs` | Follow-up recommendations in Operations |
| `analyze-patterns.mjs` | Targeting and pattern diagnostics in Operations |

Missing optional files will disable or degrade related panels, but the app can still start.

## What The Dashboard Can Update

The dashboard has two write paths:

- `PATCH /api/applications/:id` updates only the matching row in `data/applications.md`. It can change the canonical status and notes field.
- `POST /api/pipeline/promote` appends a scanner result to `data/pipeline.md` when the URL is not already queued.

Supported tracker statuses are:

```text
Evaluated, Applied, Responded, Interview, Offer, Rejected, Discarded, SKIP
```

Before using writeback heavily, make sure your Career-Ops checkout is under version control or backed up. The dashboard writes directly to the configured files.

## Development

```bash
npm run install:all  # install server and client dependencies
npm run dev          # run Express API and Vite dev server
npm run build        # build the React client
npm start            # serve the built client and API from Express
npm test             # run client tests
npm run lint         # run client linting
```

Development URLs:

- React app: [http://localhost:5173](http://localhost:5173)
- API health check: [http://localhost:3001/api/health](http://localhost:3001/api/health)
- API dashboard payload: [http://localhost:3001/api/dashboard](http://localhost:3001/api/dashboard)
- API operations payload: [http://localhost:3001/api/operations](http://localhost:3001/api/operations)

The Vite proxy currently targets `http://127.0.0.1:3001`. If you change `PORT`, update `client/vite.config.ts` to match.

## Production-Style Local Run

Build the client and let Express serve both the API and static app:

```bash
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001), or the port configured in `.env`.

If you need to serve a custom client build, set:

```bash
CLIENT_DIST_DIR=/absolute/path/to/client/dist
```

## Updating

Update Career-Ops Dash:

```bash
cd /path/to/careerops-dash
git pull
npm run install:all
npm run build
```

Restart the running dashboard process after the update:

```bash
npm start
```

Update the connected Career-Ops instance separately:

```bash
cd /path/to/careerops
git pull
```

Then run whatever Career-Ops commands are needed to refresh tracker data, reports, scan history, pipeline entries, or follow-up ledgers. Once those files change, refresh Career-Ops Dash or call the API again; no import step is required.

After either repo changes, check the integration:

```bash
curl http://localhost:3001/api/health
```

If Career-Ops changed file formats or script names, verify `/api/dashboard` and `/api/operations` before relying on writeback.

## Data And Privacy

Career-Ops Dash is intended for local use. It reads private tracker, report, pipeline, scan, and follow-up data from `CAREEROPS_ROOT`.

The Express server binds to `0.0.0.0` and does not include authentication. Do not expose it directly to the public internet without adding authentication, network restrictions, and HTTPS termination.

## Troubleshooting

If the dashboard is empty, confirm `CAREEROPS_ROOT` points to the folder that contains `data/applications.md` and `reports/`.

If `/api/health` reports missing files, initialize or refresh the Career-Ops checkout first. Optional operations panels require `data/pipeline.md`, `data/scan-history.tsv`, `data/follow-ups.md`, `followup-cadence.mjs`, and `analyze-patterns.mjs`.

If the Operations view shows script errors, run the failing script from the Career-Ops root:

```bash
cd /path/to/careerops
node followup-cadence.mjs
node analyze-patterns.mjs --min-threshold 3
```

If API calls fail in development, make sure the Express server is running on port `3001`, or update `client/vite.config.ts` to match your configured API port.

If writeback fails, confirm the dashboard process has write permission to `data/applications.md` and `data/pipeline.md`, and confirm the tracker row still uses the expected Markdown table format.
