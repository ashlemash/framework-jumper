`useCart`: `const ctx = useContext(CartContext)`, throw if it's `null`, otherwise return it.
---
`CartProvider`: `const [items, setItems] = useState<CartItem[]>([])`, `const count = items.reduce((n, i) => n + i.qty, 0)`, and return `<CartContext value={{ items, count, add }}>{children}</CartContext>`.
---
`add`: if the product is already there, `map` it to `{ ...i, qty: i.qty + 1 }`; otherwise append `{ ...product, qty: 1 }`. Use the updater form, `setItems((prev) => …)`, so rapid clicks don't race.
