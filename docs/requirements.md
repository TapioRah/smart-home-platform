# Functional requirements & acceptance criteria

This retrospective specification is derived from the supplied source code. It is not a record of the original project requirements or completed acceptance tests.

| ID | User need | Acceptance criterion |
| --- | --- | --- |
| FR-01 | See home status | Dashboard displays heating, lighting, charging, camera, door, fire, water and schedule summaries. |
| FR-02 | Change home mode | Away sets all temperatures to 19 °C and lights off; Night sets 20 °C and lights off; Home restores initial values. |
| FR-03 | Control room heating | Select one of four rooms; plus/minus updates temperature within 15–28 °C. |
| FR-04 | Control room lighting | Select a room and toggle its lighting state; feedback confirms the update. |
| FR-05 | Manage schedules | Create a schedule, review and save it; edit, disable, enable or delete it. Invalid time or heating temperature is rejected. |
| FR-06 | Inspect EV charging | Display simulated 68% charge and cable status; allow charging schedule configuration. |
| FR-07 | Inspect camera | Toggle live/recordings, select date and time or a motion event; simulated disconnection displays an error. |
| FR-08 | Manage simulated door | Unlock requires confirmation; the lock returns after 15 seconds; a disconnected lock cannot be unlocked through the normal flow. |
| FR-09 | View safety information | Simulated leak/fire alerts are visible and emergency calling explicitly states no real call is placed. |
| FR-10 | Change interface language | Select Finnish or English; preference is stored in localStorage when available. |
| FR-11 | Use mobile layout | At widths up to 700px, navigation becomes horizontally scrollable and content uses reduced padding. |
| FR-12 | Explore fault scenarios | Help view toggles cable, camera, lock, fire and leak simulation states. |

## Out of scope

Real IoT control, scheduled execution, persistent device data, authentication, user accounts, live camera data, emergency integration and validated accessibility compliance.
