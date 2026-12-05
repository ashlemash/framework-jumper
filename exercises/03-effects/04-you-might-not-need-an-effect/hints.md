In `ProfilePicker`: `<NameEditor key={selected.id} … />`. Different key → React treats it as a brand new editor with fresh `useState(profile.name)`.
---
In `NameEditor`, delete the effect. In the input's `onChange`, set the draft *and* call the `onChange` prop with the new value.
