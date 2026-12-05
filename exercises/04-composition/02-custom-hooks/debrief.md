You now have the main code-reuse tool in React. Most of the ecosystem is hooks: `useQuery`, `useForm`, `useNavigate`, `useStore`…

- **Hooks share logic, not state.** When you want shared *state*, lift it (module 2) or put it in **context**, which is next. Context is where React meets Angular's injector.
- Your `useLocalStorage` still has gaps: it doesn't re-read when `key` changes and doesn't sync across tabs. A production version would use `useSyncExternalStore`, React's hook for subscribing to external stores. It's worth looking up later.
- Hook files are plain TS functions, so `renderHook` from Testing Library makes them easy to unit test, much like testing a service without TestBed.
