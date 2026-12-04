# Spandan AI · V2 Prototype Simulation

Team FieldSense’s exhibition prototype demonstrates how a sustained change in irrigation-pump sound can become an alert, an approved inspection, and a tracked service visit.

## Local preview

Use Node.js 22.12 or later. From the project directory, install locked dependencies and launch the app.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000) and choose **Open Demo**. No hardware, trained model, dataset, Supabase project or messaging provider is required.

1. Choose **Built-in Demo** and **Start simulation**. The first three scores read Normal, readings four and five read Watching, and the sixth opens one alert.
2. Use **Request Inspection from alert** in the Pump Owner portal. Switch to Device Company, review the pathway, and save a draft or issue an itemized INR quotation.
3. Switch to Pump Owner and approve the exact revision. Switch to Service Manager to assign a technician, schedule a visit, start work and publish findings.
4. Return to Pump Owner → Services to check the timeline and report. The company can close an inspected request with an explanation or issue a separately approved repair quote.
5. Use **Reset simulation** for another six-reading run or **Reset demonstration** to clear the tab’s fictional service records after confirmation.

## Dataset Replay

Start from the replay source selector. The [CSV score template](public/example-readings.csv) opens an alert on its fifth row. The [JSON event template](public/example-events.json) preserves supplied event labels. Choose one pump, map timestamp plus score or event, optionally map duration and audio quality, then validate. Confirm any row exclusions before starting. Enable synthetic playback timestamps explicitly for untimed data. Optional dataset name, attribution and model version remain attached to replay-derived intake.

## Checks and integration

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

In Windows PowerShell, setting `$env:PLAYWRIGHT_CHANNEL = 'chrome'` uses installed Chrome. Use `PLAYWRIGHT_PORT` to set the test port and `PLAYWRIGHT_REUSE_SERVER=1` to reuse a verified local server on that port.

See [Phase 2 audit](docs/PHASE-2-AUDIT.md), [requirements and test results](docs/REQUIREMENTS.md), [architecture](docs/ARCHITECTURE.md), [deployment readiness](docs/DEPLOYMENT.md), and the [telemetry integration contract](docs/TELEMETRY.md).


