That's DI the React way: a token (`createContext`), a provider (component), and an inject (`useCart`). Scoping by tree position works exactly like component-level `providers`.

- **The provider + hook file** is the most common shape you'll see in React codebases. Auth, theme, feature flags and toasts all look like this.
- **Re-render cost:** `value={{ items, count, add }}` is a new object every render, so every consumer re-renders whenever `CartProvider` does. Usually that's fine. When it isn't, you `useMemo` the value or split it into two contexts (state and actions). That's module 5, or the React Compiler does it for you.
- You can test context consumers by wrapping them in their provider. `renderHook` takes a `wrapper` option for exactly this, which is a lot less ceremony than configuring TestBed providers.
