/* ── docs/css-vs-react.md ──────────────────── */
# CSS vs React: Decision Cheatsheet

| Question | Answer | Strategy |
| :--- | :--- | :--- |
| Does it change when a user does something? | **YES** | **React** manages state, CSS handles the look. |
| Does it depend on data from an API or socket? | **YES** | **React** fetches/receives data. |
| Is it always the same value? | **YES** | **CSS** (static styles). |
| Is it a colour, font, size, or spacing? | **YES** | **CSS** variable / class. |
| Is it a hover / focus / active state? | **YES** | **CSS** (`:hover`, `:focus`, `:active`) — **never** use JS for this. |
| Does it need a timer or interval? | **YES** | **React** (`useEffect`). |
| Does it involve another player's actions? | **YES** | **React** + WebSocket. |
| Is it an animation? | **YES** | Keyframes defined in **CSS** — React toggles the class. |

> **THE PATTERN:** CSS defines what each state looks like. React decides which state to be in.
