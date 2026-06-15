# Career-Ops Dash

A standalone web dashboard for a local [Career-Ops](https://github.com/santifer/career-ops) workspace. It reads your tracker, reports, pipeline, scan history, and follow-up data from an existing Career-Ops checkout and turns them into a browser-based command center.

## What It Shows

- Pipeline metrics, status breakdowns, score bands, and weekly activity
- Application table with report summaries and tracker writeback
- Operations view for pending pipeline items, scan results, follow-ups, and pattern diagnostics
- Markdown report viewer for generated Career-Ops evaluation reports

## Requirements

- Node.js 20 or newer
- npm
- A local Career-Ops checkout that has been initialized

The dashboard does not include your private Career-Ops data. It reads that data locally from the path you configure with `CAREEROPS_ROOT`.

## Install

```bash
git clone https://github.com/badfish1185/careerops-dash.git
cd careerops-dash
npm run install:all
cp .env.example .env
```

Edit `.env` and point `CAREEROPS_ROOT` at your Career-Ops folder:

```bash
CAREEROPS_ROOT=/Users/you/path/to/careerops
PORT=3001
```

## Run In Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Vite serves the React app and proxies `/api` requests to the Express server on port 3001.

## Run As A Built App

```bash
npm run build
npm start
```

Open [http://localhost:3001](http://localhost:3001). In this mode Express serves both the API and the built React app.

## Check Configuration

After starting the server, visit:

```text
http://localhost:3001/api/health
```

The response shows the configured Career-Ops root and whether the dashboard can see the expected files:

- `data/applications.md`
- `reports/`
- `data/pipeline.md`
- `data/scan-history.tsv`
- `data/follow-ups.md`

Missing optional files will disable some sections, but the dashboard can still run.

## Useful Commands

```bash
npm run install:all  # install server and client dependencies
npm run dev          # run API + Vite dev server
npm run build        # build the React client
npm start            # serve the built app and API
npm test             # run client tests
npm run lint         # run client linting
```

## Data And Privacy

Career-Ops Dash is intended for local use. It reads and can update files in the Career-Ops checkout configured by `CAREEROPS_ROOT`, including tracker status and notes through the dashboard writeback controls.

Do not expose this app directly on the public internet without adding authentication and network controls. Your tracker, reports, and notes may contain private job-search information.

## Troubleshooting

If the dashboard is empty, confirm `CAREEROPS_ROOT` points to the folder that contains `data/applications.md` and `reports/`.

If `/api/health` shows missing files, initialize Career-Ops first or run the relevant Career-Ops commands to create the tracker, reports, pipeline, scan history, or follow-up files.

If the dev server opens but API calls fail, make sure the Express server is running on `PORT=3001` or update `client/vite.config.ts` to match your API port.
