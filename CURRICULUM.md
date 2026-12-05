# Curriculum

✅ = built and playable · 🗺️ = planned (ask Claude to build the next one; see CLAUDE.md "Authoring mode")

## ✅ 01 · The rendering model
| # | Exercise | Angular → React |
| --- | --- | --- |
| 1 | A component is just a function | `@Component` + `input()` → function + props |
| 2 | Control flow is just JavaScript | `@if` / `@for` / `track` → ternary / `.map` / `key` |
| 3 | Every render is a fresh function call | class fields + change detection → `useState` + re-render |
| 4 | Outputs are just callback props | `output()` / `[(x)]` → `onX` props, controlled components |

## ✅ 02 · State: snapshots, not signals
| # | Exercise | Angular → React |
| --- | --- | --- |
| 5 | State is a snapshot | live `signal()` reads → per-render snapshot, updater functions |
| 6 | Never mutate state | `push` + default CD → new references |
| 7 | Derive, don't sync | `computed()` / `ngOnChanges` sync → compute during render |
| 8 | Lift state up | shared service → common parent owns state |

## ✅ 03 · Effects
| # | Exercise | Angular → React |
| --- | --- | --- |
| 9 | Effects and cleanup | `ngOnInit` / `ngOnDestroy` → `useEffect` + cleanup, StrictMode |
| 10 | Dependencies and race conditions | `switchMap` → deps + ignore flag |
| 11 | Stale closures | `this.x` always fresh → closures capture a render; `useEffectEvent` |
| 12 | You might not need an effect | `ngOnChanges` reset, `effect()` notify → `key`, event handlers |

## ✅ 04 · Composition
| # | Exercise | Angular → React |
| --- | --- | --- |
| 13 | Children and slots | `ng-content` / `ngTemplateOutlet` → `children`, slot props, render props |
| 14 | Custom hooks are not services | singleton service → per-call hook state |
| 15 | Context is (scoped) DI | `providers` / `inject()` → context + provider + `useX()` |
| 16 | Refs | `viewChild` / private fields → `useRef`, `ref` as a prop |

## 🗺️ 05 · Performance and identity
- When React re-renders (parent renders → children render) vs Angular `OnPush`
- `memo`, `useMemo`, `useCallback`: what they're for (referential stability) and when they're noise
- The React Compiler: what it automates and what it can't
- `useTransition` / `useDeferredValue`: keeping typing responsive during heavy renders
- Profiling with the React DevTools Profiler

## 🗺️ 06 · Data fetching and Suspense
- TanStack Query vs `HttpClient` + RxJS: queries, cache keys, invalidation, mutations
- Suspense boundaries and `use(promise)`
- Error boundaries (there's no `catchError` in the template)
- Loading-state UX: what Suspense gives you that `@defer` doesn't, and the reverse

## 🗺️ 07 · Forms
- Controlled vs uncontrolled inputs; `FormData` and native forms
- React 19 form actions, `useActionState`, `useFormStatus`, `useOptimistic`
- react-hook-form + zod vs Reactive Forms + validators

## 🗺️ 08 · Routing
- React Router (data mode) / TanStack Router vs Angular Router
- Loaders ≈ resolvers, guards → loaders/redirects, lazy routes
- URL as state: search params instead of a service

## 🗺️ 09 · State management at scale
- Zustand / Redux Toolkit vs NgRx / signal stores
- `useSyncExternalStore` (and fixing `useLocalStorage` properly)
- When context stops being enough

## 🗺️ 10 · Testing and ecosystem
- Testing Library philosophy vs TestBed; MSW for network mocking
- Styling options: CSS Modules, Tailwind, CSS-in-JS
- Component libraries: Radix / shadcn vs Angular Material / CDK

## 🗺️ 11 · Server Components and frameworks
- RSC mental model: server vs client components, `'use client'`, server actions
- Next.js App Router vs Angular SSR/hydration

## 🗺️ 12 · Capstone
Port a small Angular app you know well (routing, a form, a list with server data, shared state) to React, then do a code review with Claude against everything above.
