# Architecture

```mermaid
flowchart TD
  U[Browser user] --> H[HTML application shell]
  H --> J[Vanilla JavaScript]
  J --> S[In-memory simulation state]
  J --> L[Translation dictionary]
  L --> P[Local language preference]
  J --> V[Rendered views and dialogs]
  C[CSS] --> V
  W[Cloudflare Workers static assets] --> H
```

- `public/index.html`: navigation, language selection, main container, dialog and live status region.
- `public/style.css`: component styles, responsive breakpoint at 700 px, focus indicators and alert states.
- `public/script.js`: state, translation dictionary, rendering, schedule CRUD, simulated faults and timers.
- `wrangler.jsonc`: static asset directory `./public`, Worker name `alykoti`.

## State & storage

Device state and schedule definitions exist in JavaScript memory. Only the language preference is stored in localStorage; the welcome-dialog flag uses sessionStorage. The door relock uses a 15-second timeout. There is no background scheduling engine.

## Security and accessibility boundaries

The project is a frontend-only simulation. It has no production authentication or authorization, device API, secrets or database. Before any real integration, replace simulated state with a secure authenticated backend, avoid inline handlers and unsafe HTML construction, validate input, and carry out security and accessibility testing. Focus indicators, labels, a native dialog and an aria-live status region exist, but these do not establish WCAG conformance.
