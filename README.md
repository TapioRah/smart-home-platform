<p align="center">
  <picture><img src="assets/banner.svg" width="100%" alt="Smart Home Management Platform — Kotini"></picture>
</p>

<p align="center"><a href="https://alykoti.rahkonentapio.workers.dev/"><img alt="Live demo" src="https://img.shields.io/badge/LIVE_DEMO-2456A6?style=for-the-badge"></a> <a href="https://www.figma.com/design/g4cIM4HZkq44Is97s9vYiW/Untitled?node-id=0-1&amp;t=C71g2QyCzAPCPAHk-1"><img alt="Figma design" src="https://img.shields.io/badge/FIGMA_DESIGN-24292E?style=for-the-badge&amp;logo=figma&amp;logoColor=white"></a></p>

## Project overview

Kotini (My Home) is a bilingual academic smart home prototype that brings everyday home controls, monitoring and safety-related information into one browser-based interface. The project combines user-centered design, iterative prototyping, responsive web development and cloud deployment.

**My role:** Concept development, requirements definition, interface design, iterative prototyping and implementation coordination, including publication of the web prototype.

> **Simulation only.** No real devices, camera feeds, emergency services or external smart home APIs are connected. This is not a production or safety-critical system.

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
│   └── roadmap.md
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

## Current limitations

Device states and schedule definitions are held in memory and reset on reload. Schedules are configurable but do not execute at the selected time. Camera imagery and consumption readings are illustrative, not live data. The prototype has no authentication, backend or IoT integration. Accessibility conformance and full browser compatibility have not been established.

## Author

**Tapio Rahkonen** · [GitHub](https://github.com/TapioRah) · [LinkedIn](https://www.linkedin.com/in/tapio-rahkonen/) · [UI/UX portfolio](https://rahkonentapio.myportfolio.com/work)
