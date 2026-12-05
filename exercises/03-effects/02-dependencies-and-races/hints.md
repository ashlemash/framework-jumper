Deps first: the effect reads `userId` and `fetchUser`, so `[userId, fetchUser]`.
---
For the race, declare `let ignore = false` inside the effect, only `setUser` when `!ignore`, and return `() => { ignore = true }`.
---
For "never show the previous user", either reset with `setUser(null)` at the top of the effect, or (cleaner) store which id the data belongs to and derive: `const user = data?.id === userId ? data : null`. The derived version needs no extra render.
