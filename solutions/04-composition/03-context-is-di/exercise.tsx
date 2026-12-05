import { createContext, useContext, useState, type ReactNode } from 'react'

export type Product = { id: string; name: string }
export type CartItem = Product & { qty: number }
export type CartContextValue = {
  items: CartItem[]
  count: number
  add: (product: Product) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  function add(product: Product) {
    setItems((prev) =>
      prev.some((i) => i.id === product.id)
        ? prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i))
        : [...prev, { ...product, qty: 1 }],
    )
  }

  const count = items.reduce((n, i) => n + i.qty, 0)

  return <CartContext value={{ items, count, add }}>{children}</CartContext>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}

export function AddToCartButton({ product }: { product: Product }) {
  const { add } = useCart()
  return <button onClick={() => add(product)}>Add {product.name}</button>
}

export function CartCount() {
  const { count } = useCart()
  return <p>Cart: {count}</p>
}

export function CartSummary() {
  const { items } = useCart()
  return (
    <ul aria-label="Cart">
      {items.map((i) => (
        <li key={i.id}>
          {i.name} × {i.qty}
        </li>
      ))}
    </ul>
  )
}

export default function Demo() {
  const coffee = { id: 'c', name: 'Coffee' }
  const tea = { id: 't', name: 'Tea' }
  return (
    <CartProvider>
      <AddToCartButton product={coffee} /> <AddToCartButton product={tea} />
      <CartCount />
      <CartSummary />
    </CartProvider>
  )
}
