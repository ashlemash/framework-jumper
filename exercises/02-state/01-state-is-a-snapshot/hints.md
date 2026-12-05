For +3, the updater form adds up correctly: `setScore((s) => s + 1)` three times. Or just do it in one go: `setScore((s) => s + 3)`.
---
For the callback, work out the new value *before* setting it: `const next = score + 3; setScore(next); onScoreChange?.(next)`
