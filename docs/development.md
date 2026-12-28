# Developing KaamViora

[Back to the project](../README.md) · [Public demo](https://ritesh-kaamviora.vercel.app/) · [Guided tour](https://ritesh-kaamviora.vercel.app/tour.html)

## Pick a workspace

| Goal | Open after `npm start` | Starting state |
| --- | --- | --- |
| Walk through a repair | [Demo](http://127.0.0.1:4173/) | Fictional workers, jobs and sample balances |
| Review a new worker | [Project Lab](http://127.0.0.1:4173/?workspace=lab) | No workers or bookings |
| Try a temporary account | [Practice sign-in](http://127.0.0.1:4173/?workspace=production) | In-memory practice session |
| Keep test accounts between restarts | [Saved workspace](http://127.0.0.1:4173/?workspace=production&mode=saved) | Local SQLite registry |

### Rehearse a cooperative review

1. In the saved workspace, create a fictional worker using a generated test pass. Select a service, the Sangam cooperative, an area and a sample qualification. Submit the application.
2. If you need a new synthetic reviewer, run `node reviewer.js sangam` once in a second interactive terminal. Keep the printed pass private. The local operator can also provision a reviewer for `udaan` or `federation`.
3. Open the saved workspace in a separate browser profile. Sign in as the reviewer using the simulated inbox. Review the sample qualification and approve or return the application.
4. Return to the worker profile, refresh and switch on availability. A test customer can now request the matching skill and locality in a free slot.

Ordinary tabs share the saved session. Restarting the server ends active sessions. Keep personal email addresses, real passwords, payment details and identity documents out of every workspace.

## Where to make changes

| Change | Start with |
| --- | --- |
| Service prices, display names, radius or scoring | [src/catalog.js](../src/catalog.js) |
| Customer experience, role switching or urgent notices | [src/app.jsx](../src/app.jsx) |
| Local booking and consent checks | [server.js](../server.js), [visits.js](../visits.js), [advanced.js](../advanced.js) |
| Local account permissions or saved records | [access.js](../access.js), [registry.js](../registry.js) |
| Hindi and English assistant responses | [src/intent.js](../src/intent.js), [src/ai-guide.js](../src/ai-guide.js) |
| Public browser-only edition | [portfolio/build.mjs](../portfolio/build.mjs) |

The public build extracts the demo logic from the local source, removes account screens and replaces server requests with browser storage. If you change the source boundaries, run both builds. A missing boundary or a detected private route stops the public build.

## Storage and limits

- Demo and Lab keep their local state in `.local/seva.sqlite` and `.local/lab.sqlite`. The public site uses the browser keys `kv24.demo` and `kv24.lab` instead.
- Saved accounts use `~/Documents/Codex/KaamViora-data/preview.sqlite`. The local backup task stores snapshots in the adjacent `backups/` folder. Use `node records.js list` to inspect the backup inventory. Protect this directory separately from the repository.
- The registration, review, sign-in code, location, invoice and settlement screens simulate a cooperative. A sample approval does not verify a real trade qualification or identity.
- The optional model adapter expects a separately configured Windows llama.cpp runtime and Qwen2.5 1.5B Instruct model. The default assistant can still guide a booking without them. No cloud model is configured.
- The public tour includes screenshots of local-only workflows. It caches the tour for offline reading. The map needs an internet connection and uses approximate public areas.

## Before sharing changes

```sh
npm run build
npm test
npm run test:postgres
npm run build:demo
npm run test:demo
```

The API tests use synthetic fixtures. The browser tests start temporary servers and use Edge. Screenshots go into the ignored `test-results/` directory. The public tests cover the AC repair quote, part approval, simulated invoice, inspection-only chat and the scheduled and urgent forms at multiple widths. Use `npm run test:all` for the longer local suite.

For a static host, the shareable output is **only** `portfolio/.build/site/`. It includes the website files, media credits and [static header settings](../portfolio/vercel.json). Keep the repository, generated intermediate sources, local backend, test results, databases and backups out of the web root.

## Troubleshooting

- **Missing Socket.IO or PGlite** — Run `npm ci --prefix runtime24` from the repository root. Installing only the root packages leaves the separate runtime incomplete.
- **Blank page or old assets** — Run `npm run build` and open the loopback URL through the server. Opening the HTML as a file bypasses the API.
- **Port in use** — Set the `PORT` environment variable before starting. For example, run `$env:PORT=4174` in PowerShell, then `npm start`.
- **Browser executable missing** — The browser suites explicitly select the `msedge` channel. The API tests can run without Edge.
- **No available workers** — Check that you opened the populated demo, selected a matching skill, picked a free slot and chose a radius that covers the worker.
