# Verification & manual test plan

## Verification performed during portfolio packaging

- Source review: HTML, CSS, JavaScript and Wrangler configuration inspected.
- JavaScript syntax: `node --check public/script.js` passed.
- Browser execution: attempted with local Chromium, but navigation was blocked by the execution environment. No interactive test pass is claimed.
- Public Cloudflare and Figma links: provided by the author; accessibility to external visitors has not been independently verified.

## Screenshot evidence supplied after initial packaging

The author provided 17 screenshots of the English-language prototype. See the [interface gallery](interface-gallery.md). The following observations are supported by the images; they do not establish that the full corresponding test case passed.

| Related test | Visible evidence | Still to verify |
| --- | --- | --- |
| T01 | English dashboard and language selection | Reload persistence and both languages |
| T02–T03 | Heating and lighting controls | State changes and boundary values |
| T04–T05 | Heating, lighting and charging schedule forms; empty schedule list | Saving, editing, validation, toggling and deletion |
| T06 | Camera recording view with timestamp and timeline | Selecting events and changing timestamps |
| T07 | Unlock confirmation and 15-second relock notice | Actual timed relock in the simulation |
| T08–T09 | Help controls and a reconnect-lock state | Error displays and recovery for each scenario |
| T10 | Confirmation warning and simulated-call feedback | Independent repeat of the complete workflow |
| T11–T12 | No direct evidence | Mobile, keyboard interaction and state reset/persistence |

Manual test statuses below remain unchanged because screenshots alone do not establish complete test execution.

## Manual test cases

Run in a normal browser against the local app or published demo. Record actual outcomes and screenshots after execution.

| ID | Steps | Expected result | Status |
| --- | --- | --- | --- |
| T01 | Open app; dismiss welcome; switch to English and reload | Dashboard appears; language selection persists | Not run |
| T02 | Heating: select a room; increase and decrease temperature | Selected room changes; limits remain 15–28 °C | Not run |
| T03 | Lighting: toggle room light | State and feedback update | Not run |
| T04 | Create heating schedule; review, save, edit, disable and delete | Schedule list reflects each action | Not run |
| T05 | Try empty time or temperature outside range | Validation prevents saving | Not run |
| T06 | Camera: select recordings; search by time | Simulated timestamp updates | Not run |
| T07 | Unlock door after confirmation; wait 15 seconds | Door automatically relocks | Not run |
| T08 | Help: disconnect lock/camera; inspect views | Error messages and recovery actions appear | Not run |
| T09 | Help: simulate leak and fire; inspect safety views | Alerts appear in corresponding views | Not run |
| T10 | Confirm emergency call simulation | Explicit message that no real call occurred | Not run |
| T11 | Resize to 390 px and use keyboard navigation | Controls remain reachable; focus visible; record layout issues | Not run |
| T12 | Reload after changing device state and creating schedules | Simulation state resets; language preference persists | Not run |

No real emergency calls or devices should be used in testing.
