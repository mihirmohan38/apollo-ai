# Apollo interface foundation

## Direction

Apollo should feel like a calm clinical operations room, not a hospital website and not a generic AI dashboard. The interface is quiet, exact, and status-heavy. Orange is reserved for human decisions; it is not decorative.

## Color tokens

| Token | Hex | Use |
|---|---:|---|
| Deep chart | `#102A3A` | Navigation, primary actions, authority |
| Exam paper | `#F4F7F6` | Application background |
| Instrument blue | `#2F7087` | Active operational state, links, clocks |
| Decision orange | `#EC7440` | Human attention and consequential actions |
| Cleared green | `#3C775D` | Completed and verified state |
| Divider mist | `#D6E0E2` | Structure and boundaries |

## Typography

- Display and body: Avenir Next with Segoe UI fallback. Tight headline spacing, conversational sentence case.
- Operational data: SF Mono with Consolas fallback. Use for clocks, confidence, environment state, and terse labels.

## Signature element

The launch timeline is the product's visual spine. It turns an opaque multi-month process into a legible sequence from foundation to first payment. Payer rows reuse the same language through elapsed-versus-expected clocks.

## Interaction rules

- Every consequential action says what will happen.
- Approval cards show evidence and confidence before the buttons.
- Agent activity and human activity share one audit trail.
- Empty and error states explain the next useful step.
- Keyboard focus is always visible; reduced-motion preferences are respected.
