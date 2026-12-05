# Context is (scoped) DI

**Angular brain:** `providers: [CartService]` on a component gives that subtree its own instance. Descendants `inject(CartService)`. With `providedIn: 'root'` everyone shares one.

**React:** `createContext` defines the token, a provider component supplies a value to its subtree, and `useContext` reads the **nearest** one above. The same hierarchical lookup, minus the injector.

## Side by side

```ts
// Angular
@Component({ selector: 'app-shop', providers: [CartService], … })
export class ShopComponent {}

export class CartCountComponent { cart = inject(CartService) }
```

```tsx
// React
const CartContext = createContext<CartContextValue | null>(null)   // the "token"

function CartProvider({ children }: { children: ReactNode }) {     // the "providers: [...]"
  const [items, setItems] = useState<CartItem[]>([])
  const value = { items, add: (p: Product) => setItems(/* … */) }
  return <CartContext value={value}>{children}</CartContext>
}

function useCart() {                                               // the "inject()"
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
```

(Before React 19 you wrote `<CartContext.Provider value={…}>`. You'll see both.)

## The standard recipe

1. **Context + provider component + `useX()` hook**, all in one file. Consumers only ever see `CartProvider` and `useCart`.
2. **Default to `null` and throw in the hook.** That's React's version of `NullInjectorError`: a clear message instead of a silent `undefined`.
3. **The state lives in the provider component**, using normal `useState`. Context isn't a state manager. It *transports* a value, and the provider re-renders consumers when that value changes.

## Where it differs from DI

- It works for **values**, not classes. No constructors, no lifecycle.
- **Every consumer re-renders** when the context value changes. Fine for carts, themes and current user. For high-frequency, fine-grained state, people reach for a store (Zustand, Redux, Jotai). That comes later.

## Your task

`AddToCartButton`, `CartCount` and `CartSummary` are already written against `useCart()`. Implement:

1. `CartProvider`: holds the items. Adding a product that's already in the cart increments its `qty`, and the update is immutable.
2. `useCart()`: returns the context, or throws `useCart must be used inside <CartProvider>`.
3. Expose `count` (total quantity) on the context value, derived and not stored.
