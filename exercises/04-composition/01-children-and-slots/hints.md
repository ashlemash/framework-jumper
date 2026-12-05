`Card`: destructure `actions` and `children` too. Put `{children}` in a `<div>` and `{actions && <footer>{actions}</footer>}` after it.
---
`List`: destructure with a default, `{ items, getKey, renderItem, empty = 'Nothing here.' }`, then `if (items.length === 0) return <>{empty}</>`.
---
`<ul>{items.map((item, i) => <li key={getKey(item)}>{renderItem(item, i)}</li>)}</ul>`
