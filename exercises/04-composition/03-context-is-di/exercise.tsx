// Exercise: Context is (scoped) DI
import { createContext, useContext, type ReactNode } from 'react'

export type Product = { id: string; name: string }
export type CartItem = Product & { qty: number }
export type CartContextValue = {
  items: CartItem[]
  count: number
  add: (product: Product) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  // TODO: own the cart state and provide { items, count, add }
  return <>{children}</>
}

export function useCart(): CartContextValue {
  // TODO
  throw new Error('useCart is not implemented yet')
}

// ── consumers (done) ───────────────────────────────────────────────────────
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
