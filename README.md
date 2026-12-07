# uncheap-the-ui

**A skill that stops your coding agent from shipping cheap-feeling UI.**

Cheap apps leave the user doubting. Premium apps clear up every doubt. This skill gives Claude Code (or any agent that reads skills) 12 small, concrete rules — each with a *cheap* and a *premium* example — and it applies them while it builds or reviews screens in SwiftUI, React Native, or the web.

![Before / after](examples/before-after.gif)

## Install

**Any agent (skills CLI)**

```bash
npx skills add mes28io/uncheap-the-ui
```

**Claude Code plugin**

```
/plugin marketplace add mes28io/uncheap-the-ui
/plugin install uncheap-the-ui@uncheap-the-ui
```

**Manual** — copy `skills/uncheap-the-ui/` into `~/.claude/skills/`.

Then just ask: *"Build the checkout screen"* or *"Review my onboarding with uncheap-the-ui."*

## The 12 rules

| # | Rule | Cheap | Premium |
|---|------|-------|---------|
| 1 | Legal copy near commitment buttons | Email + Continue, nothing else | "By continuing, you agree to our User Agreement…" under the button |
| 2 | No dead-end empty states | Illustration + empty box | Illustration + why + "Browse groceries" CTA |
| 3 | Helper text where the outcome is unclear | "Add a note" — who reads it? | "Your driver sees this note at drop-off." |
| 4 | Always confirm success | Tap Save, nothing happens | Loading → ✓ "Changes saved" |
| 5 | Specific, actionable errors | "An error occurred." modal | Inline red: "Use at least 8 characters." |
| 6 | Informative loading | Spinner on a dim overlay | Skeleton that mirrors the layout + status text |
| 7 | Never re-ask known info | "Enter your address" again | Prefilled with an Edit link |
| 8 | Consistent icons | Rainbow tinted blobs, mixed styles | One family, one weight, one neutral color |
| 9 | Literal button copy | "Let's go 🚀" | "Confirm purchase · $64.20" |
| 10 | Permissions in context | 3 prompts on first launch | Ask when the feature is used, with a pre-prompt |
| 11 | Filters easy to reset | 8 checkboxes, no reset | "Filters · 3", removable chips, "Clear all filters" |
| 12 | Never truncate decision info | "Refunds within 5–7 business d…" | Full text, deal-breaker in bold |

Full rules and the review checklist: [`skills/uncheap-the-ui/SKILL.md`](skills/uncheap-the-ui/SKILL.md)

## Example

[`examples/basket`](examples/basket) is the same 7-screen grocery app built twice from the same brief — once without the skill (`cheap.html`) and once with it (`uncheap.html`). Open either file in a browser.

## License

MIT
