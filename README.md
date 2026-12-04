<p align="center">
  <picture><img src="assets/banner.svg" width="100%" alt="Smart Home Management Platform — Kotini"></picture>
</p>

<p align="center"><a href="https://alykoti.rahkonentapio.workers.dev/"><img alt="Live demo" src="https://img.shields.io/badge/LIVE_DEMO-2456A6?style=for-the-badge"></a> <a href="https://www.figma.com/design/g4cIM4HZkq44Is97s9vYiW/Untitled?node-id=0-1&amp;t=C71g2QyCzAPCPAHk-1"><img alt="Figma design" src="https://img.shields.io/badge/FIGMA_DESIGN-24292E?style=for-the-badge&amp;logo=figma&amp;logoColor=white"></a></p>

## Project overview

Kotini (My Home) is a bilingual academic smart home prototype that brings everyday home controls, monitoring and safety-related information into one browser-based interface. The project combines user-centered design, iterative prototyping, responsive web development and cloud deployment.

**My role:** Concept development, requirements definition, interface design, iterative prototyping and implementation coordination, including publication of the web prototype.

> **Simulation only.** No real devices, camera feeds, emergency services or external smart home APIs are connected. This is not a production or safety-critical system.

## Interface preview

Actual screenshots from the English-language web prototype, provided by the project author. The dashboard brings together the main smart home functions in a single view.

<picture><img src="screenshots/home-dashboard.png" alt="Home dashboard: Overview of home modes, device status and navigation." width="100%"></picture>

### Key interactions

<table>
<tr>
<td width="50%" valign="top" align="center"><b>Room heating</b><br><picture><img src="screenshots/heating-view.png" alt="Room heating: Room selection and target temperature controls." width="100%"></picture><br><sub>Room selection and target temperature controls.</sub></td>
<td width="50%" valign="top" align="center"><b>Room lighting</b><br><picture><img src="screenshots/lighting-view.png" alt="Room lighting: Room-specific lighting state and on/off control." width="100%"></picture><br><sub>Room-specific lighting state and on/off control.</sub></td>
</tr>
<tr>
<td width="50%" valign="top" align="center"><b>EV charging</b><br><picture><img src="screenshots/car-charging-view.png" alt="EV charging: Illustrative charge level and cable connection state." width="100%"></picture><br><sub>Illustrative charge level and cable connection state.</sub></td>
<td width="50%" valign="top" align="center"><b>Camera recordings</b><br><picture><img src="screenshots/cameras-view.png" alt="Camera recordings: Simulated camera image, timeline and motion-event shortcuts." width="100%"></picture><br><sub>Simulated camera image, timeline and motion-event shortcuts.</sub></td>
</tr>
<tr>
<td width="50%" valign="top" align="center"><b>Door unlock confirmation</b><br><picture><img src="screenshots/front-door-confirmation.png" alt="Door unlock confirmation: Confirmation dialog with simulated door-view image and relock notice." width="100%"></picture><br><sub>Confirmation dialog with simulated door-view image and relock notice.</sub></td>
<td width="50%" valign="top" align="center"><b>Water safety</b><br><picture><img src="screenshots/water-safety-view.png" alt="Water safety: Leak sensor status and illustrative consumption chart." width="100%"></picture><br><sub>Leak sensor status and illustrative consumption chart.</sub></td>
</tr>
<tr>
<td width="50%" valign="top" align="center"><b>Fire safety</b><br><picture><img src="screenshots/fire-safety-view.png" alt="Fire safety: Smoke alarm status and simulated emergency action." width="100%"></picture><br><sub>Smoke alarm status and simulated emergency action.</sub></td>
<td width="50%" valign="top" align="center"><b>Help and test scenarios</b><br><picture><img src="screenshots/help-view.png" alt="Help and test scenarios: Instructions and controls for simulating fault conditions." width="100%"></picture><br><sub>Instructions and controls for simulating fault conditions.</sub></td>
</tr>
</table>

**[Explore the complete interface gallery — 17 screenshots](docs/interface-gallery.md)** for scheduling dialogs, safety confirmations, system feedback, fault recovery and language selection.

The screenshots document visible prototype states, not a completed functional, accessibility or mobile test suite. All device and emergency interactions are simulated.

## Explore the prototype

| Feature | Implemented interaction |
| --- | --- |
| 🏠 Dashboard | Home, Away and Night modes; overview of device states |
| 🌡 Heating | Four rooms; temperature adjustment between 15 and 28 °C |
| 💡 Lighting | Room-specific on/off controls |
| 🔌 EV charging | Simulated battery level, cable state and schedule configuration |
| 📷 Cameras | Illustrative camera view; recording date/time selection and simulated motion events |
| 🔒 Door | Confirmed unlock, manual lock and automatic relock after 15 seconds |
| 🔥 Fire safety | Simulated alarms and emergency-call confirmation; no actual call |
| 💧 Water safety | Simulated leak alerts and illustrative seven-day consumption chart |
| 🕒 Schedules | Create, review, edit, enable, disable and delete heating, lighting and charging schedules |
| 🌐 Language | Finnish and English; language preference stored locally |

## Design & development

```mermaid
flowchart LR
    A[User needs] --> B[Paper prototypes] --> C[Evaluation] --> D[Figma prototype] --> E[Web implementation] --> F[Cloudflare deployment]
```

The project builds on an academic user-centered design process involving low- and high-fidelity prototypes, usability evaluation and heuristic review. Original research records and participant-level results are not included in this repository.

The web implementation uses confirmation dialogs, status feedback, keyboard focus styles, a responsive layout and a dedicated Help view for simulating fault conditions.

AI-assisted tools supported the web implementation. The project direction, user-centered design work, iterative prototyping and deployment were my own contributions.

## Technologies

<picture><img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&amp;logo=html5&amp;logoColor=white"></picture>
<picture><img alt="CSS" src="https://img.shields.io/badge/CSS-1572B6?style=for-the-badge"></picture>
<picture><img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&amp;logo=javascript&amp;logoColor=black"></picture>
<picture><img alt="Figma" src="https://img.shields.io/badge/Figma-333333?style=for-the-badge&amp;logo=figma&amp;logoColor=white"></picture>
<picture><img alt="Cloudflare" src="https://img.shields.io/badge/Cloudflare-F38020?style=for-the-badge&amp;logo=cloudflare&amp;logoColor=white"></picture>

Vanilla JavaScript handles rendering, device-state simulation, translations, scheduling forms and feedback. HTML provides the application shell, while CSS defines layout, responsive styling and focus states. Cloudflare Workers serves the static assets.

## Repository structure

```text
smart-home-platform/
├── README.md
├── wrangler.jsonc
├── assets/
│   └── banner.svg
├── docs/
│   ├── requirements.md
│   ├── architecture.md
│   ├── test-plan.md
│   ├── roadmap.md
│   └── interface-gallery.md
├── screenshots/
│   └── 17 PNG screenshots
└── public/
    ├── index.html
    ├── style.css
    └── script.js
```

## Run locally

With Python installed, run the following command from the repository root:

```sh
python -m http.server 8000 --directory public
```

Open `http://localhost:8000` in a browser. No backend, API keys or npm dependencies are required for local use.

For cloud deployment, the included Wrangler configuration points to `public/`. Deployment requires your own authorized Cloudflare account and Wrangler CLI. The supplied configuration retains the original Worker name `alykoti`; deploying it to the same account may update the existing demo.

## Documentation

- [Functional requirements and acceptance criteria](docs/requirements.md)
- [Architecture and technical limitations](docs/architecture.md)
- [Verification and manual test plan](docs/test-plan.md)
- [Prioritized development roadmap](docs/roadmap.md)
- [Complete interface gallery](docs/interface-gallery.md)

## Current limitations

Device states and schedule definitions are held in memory and reset on reload. Schedules are configurable but do not execute at the selected time. Camera imagery and consumption readings are illustrative, not live data. The prototype has no authentication, backend or IoT integration. Accessibility conformance and full browser compatibility have not been established.

## Author

**Tapio Rahkonen** · [GitHub](https://github.com/TapioRah) · [LinkedIn](https://www.linkedin.com/in/tapio-rahkonen/) · [UI/UX portfolio](https://rahkonentapio.myportfolio.com/work)
