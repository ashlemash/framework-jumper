Add: `setItems([...items, { id: nextId++, name: draft.trim(), bought: false }])`
---
Remove: `filter` returns a new array. `setItems(items.filter((i) => i.id !== id))`
---
Toggle: `map` to a new array, and replace only the matching item with a *new object*: `items.map((i) => (i.id === id ? { ...i, bought: !i.bought } : i))`
