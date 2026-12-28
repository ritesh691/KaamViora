<div align="center">

<img src="public/icon-192.png" alt="" width="72">

# KaamViora

**A cooperative marketplace for household and community services**

[**Try the live demo**](https://ritesh-kaamviora.vercel.app/) · [Take the guided tour](https://ritesh-kaamviora.vercel.app/tour.html) · [Open an empty lab](https://ritesh-kaamviora.vercel.app/?workspace=lab)

English & हिन्दी · 4 roles · 8 services · 18 localities · Release 24

</div>

![KaamViora discovery page with a view of Varanasi, locality search, service prices and worker availability](docs/screenshots/discover.png)

What happens when a repair costs more than the original estimate? KaamViora lets a customer book an inspection, review a worker’s quote for parts and see where each rupee goes. A cooperative reviews worker applications and complaints, while a federation can compare outcomes across cooperatives.

Built by **Ritesh** as an independent student project inspired by **SIH26089**, *Cooperative Gig Services Platform for Household & Community Services*.

> **Demo only.** Use fictional data. The public site needs no sign-in and stores changes in your browser. It cannot dispatch workers or emergency help, verify identities, track live GPS locations, charge cards or transfer money.

## Follow one repair

Open [the populated demo](https://ritesh-kaamviora.vercel.app/) and select **Compare fees → AC repair**. The first decision is whether to pay for just an inspection or to request service as well.

| 1 · Compare costs | 2 · Approve a part | 3 · Verify the bill |
|:---:|:---:|:---:|
| <img src="docs/screenshots/estimate.png" width="240" alt="AC repair with visit costs ₹449. Inspection alone costs ₹50."> | <img src="docs/screenshots/approval.png" width="240" alt="Customer reviews a proposed filter costing ₹200 before work continues."> | <img src="docs/screenshots/invoice.png" width="240" alt="The simulated invoice totals ₹649 and lists the worker, cooperative and welfare shares."> |

1. Choose **Service + visit** and request a booking. The estimate includes ₹399 for labour and ₹50 for the visit.
2. Switch to the assigned worker from the booking. Accept the job, start travel, start service and propose a ₹200 filter under **Propose extra materials**.
3. Switch back to the customer. Approve the filter to bring the bill to **₹649**. Without approval, the filter adds nothing.
4. Finish the job as the worker, then confirm completion and run **Test checkout** as the customer.

Of the ₹449 service and visit charge, the worker earns ₹405, the cooperative receives ₹31 and the welfare fund receives ₹13. The worker recovers the full ₹200 cost of the filter separately. [See the calculation](src/catalog.js).

## Explore the four roles

| Role | What you can try |
| --- | --- |
| Customer | Search by service or describe a problem in Hindi or English. Choose a time, compare estimates, chat, review extras, rate a visit or raise a complaint. |
| Worker | Apply to a cooperative, set availability, accept or decline work, update job status and review earnings and welfare contributions. |
| Cooperative admin | Review applications and sample qualifications, monitor workload, resolve complaints and review local reports. |
| Federation admin | Compare cooperatives, review escalated cases and inspect aggregate performance and welfare reports. |

Use **Try a role** for the sample personas. The [Project Lab](https://ritesh-kaamviora.vercel.app/?workspace=lab) starts empty. A booking can stay disabled there until a worker with the right skill is approved, available and within range.

### How matching works

The [demo matcher](src/catalog.js) filters workers by skill, verification, availability, radius and overlapping visits. It then ranks eligible workers by distance, workload and rating. Counting previous jobs gives a less busy worker a chance to rank ahead of a closer one. It is a transparent heuristic with no guarantee of equal earnings.

Distances use approximate locality centres and a **5–50 km** search radius. The service map requests map tiles from OpenStreetMap when opened. Any journey shown after consent is simulated.

## Run locally

Use **Node.js 24** and npm. The repository has two lockfiles. Install the root packages for the app and tests, then the separate runtime packages for Socket.IO and the PostgreSQL rehearsal.

```sh
npm ci
npm ci --prefix runtime24
npm run build
npm start
```

Open [127.0.0.1:4173](http://127.0.0.1:4173/). Stop the server with **Ctrl+C**. Run `npm run build` again after editing the frontend. The default setup requires no API keys, external database or AI model.

| Edition | What runs | Where data lives |
| --- | --- | --- |
| [Public demo](https://ritesh-kaamviora.vercel.app/) | Static React app with fictional personas and browser-side booking logic | Browser storage, separate for Demo and Lab |
| [Local app](http://127.0.0.1:4173/) | Express API, Demo and Lab, local practice accounts and server-side checks | SQLite files on your computer |
| [Saved workspace](http://127.0.0.1:4173/?workspace=production&mode=saved) | Persistent test accounts, cooperative review, simulated sign-in codes and visit history | Separate SQLite registry with local backups |

The local server listens on loopback. The saved workspace uses fictional accounts only, even though its URL includes `production`. The public role switcher is a presentation feature and provides no authentication.

## Architecture

| Component | Implementation |
| --- | --- |
| Interface | [React 18](src/app.jsx), Vite, Tailwind CSS, custom CSS and Lucide icons |
| Business rules | [Service catalogue and matching](src/catalog.js), [visits](visits.js), [worker review](registry.js) and [support](support.js) |
| Local server | [Node.js and Express](server.js), built-in SQLite and [Socket.IO refresh events](runtime24/transport.js) |
| Assistant | [Intent matching](src/intent.js) and guided answers in the browser. An [optional local model](local-ai.js) can assist on a configured Windows machine. Model files and executables are excluded. |
| Offline access | A [service worker](public/worker.js) caches the guided tour after its first successful load. Offline booking is unavailable. |
| Public build | [Build script](portfolio/build.mjs) packages the demo separately and checks the public file list. The server and account database stay local. |

## Tests and builds

Run the commands from the repository root after setup. The browser suites use Playwright with **Microsoft Edge** already installed.

| Command | What it checks or creates |
| --- | --- |
| `npm test` | Booking rules, role boundaries, account lifecycle, consent, simulated payments and backups |
| `npm run test:postgres` | A disposable SQLite-to-PGlite migration and billing comparison. SQLite remains the application database. |
| `npm run build:demo` | Public static files under `portfolio/.build/site/` |
| `npm run test:demo` | After the demo build, checks desktop and mobile layouts, contrast, role switching, the guided tour, chat and the repair invoice |
| `npm run test:all` | Local API, load, migration, browser, offline tour and assistant tests |

See the [developer guide](docs/development.md) for data locations, testing notes and troubleshooting.

## Credits

The Varanasi footage and poster are adaptations of *Ganges River in Varanasi by boat* by Davide Mauro, licensed under CC BY-SA 4.0. Map data © OpenStreetMap contributors. [Full credits, changes and third-party notices](THIRD-PARTY-NOTICES.txt).

This is an independent academic demonstration with no government or cooperative affiliation.
