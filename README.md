# Framework Jumper

**React for people who already know Angular properly.** No "what is a function", no "what is npm". Each lesson starts from what your Angular instincts tell you, shows where React differs, explains why, and then gives you a failing test to fix.

It works like Rustlings: small exercises, tests rerun on save, and a progress bar.

## Start

```bash
npm install
npm run watch
```

`watch` is the main loop. It prints the current lesson, watches the exercise file, and reruns its tests every time you save. When they pass you get a short debrief, and you press `n` for the next exercise.

Work in IntelliJ with a terminal tab running `npm run watch`.

## The loop

1. Read the lesson. It's in the terminal, or open `lesson.md` in IntelliJ's Markdown preview.
2. Edit `exercise.tsx` in the same folder.
3. Save. Tests run. Read the failure, which is usually the most useful hint you'll get.
4. Stuck? Press `h` for hints. They're graduated, so each one gives away a bit more.
5. Green → debrief → `n`.

Keys in watch mode: `n` next · `l` lesson · `h` hint · `r` rerun · `s` status · `q` quit

## Commands

| | |
| --- | --- |
| `npm run course` | Progress overview |
| `npm run watch` | The main loop |
| `npm run check` | Run the current exercise once |
| `npm run hint` | Next hint for the current exercise |
| `npm run course goto <x>` | Jump anywhere. Nothing is locked. `<x>` = number, id or fragment (`stale`, `context`) |
| `npm run course lesson <x>` | Print any lesson |
| `npm run course solution <x>` | Reference solution, once you've passed (`--force` if you've given up) |
| `npm run course forget <x>` | Mark as not done, to redo it |
| `npm run course reset <x>` | Restore the starter file (needs the repo committed to git) |
| `npm run dev` | Browser playground: every exercise's `Demo` export, live |

## Layout

```
exercises/
  01-rendering/
    README.md                    module intro
    01-component-is-a-function/
      lesson.md                  read this
      exercise.tsx               edit this
      exercise.test.tsx          the spec (reading it is allowed and encouraged)
      hints.md                   revealed one at a time
      debrief.md                 shown when you pass
solutions/                       reference solutions (no peeking 👀)
cli/                             the course runner
playground/                      `npm run dev`
CURRICULUM.md                    what's built and what's next
```

## Claude as your tutor

Open Claude Code in this folder. `CLAUDE.md` sets it up as a tutor: it gives hints rather than answers, explains things in Angular terms, and reviews your solution against the reference once you pass. Try:

- "I'm stuck on the current exercise"
- "Why does this test fail?"
- "Review my solution"
- "Explain this like I'm used to RxJS"

## Notes

- The tests are the spec. Testing Library queries by role and label, the way a user would find things, so the tests also teach decent accessibility habits.
- Progress lives in `.progress.json` (git-ignored). Delete it to start over.
- The stack is React 19, Vite, Vitest and Testing Library. IntelliJ / WebStorm can run and debug any `exercise.test.tsx` directly from the gutter.

## Authoring more exercises

Copy an existing exercise folder and keep the five files. Then:

```bash
npm run verify
```

```bash
npm run verify:starters
```

`verify` checks that every solution passes. `verify:starters` checks that every starter fails at least one test.
