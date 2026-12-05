#!/usr/bin/env node
// The course runner. `npm run course help` for usage.
import { spawn, spawnSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import readline from 'node:readline'
import { marked } from 'marked'
import { markedTerminal } from 'marked-terminal'

const ROOT = path.resolve(import.meta.dirname, '..')
const EXERCISES = path.join(ROOT, 'exercises')
const SOLUTIONS = path.join(ROOT, 'solutions')
const PROGRESS_FILE = path.join(ROOT, '.progress.json')
const VITEST = path.join(ROOT, 'node_modules', 'vitest', 'vitest.mjs')

const width = Math.min(process.stdout.columns || 100, 100)
marked.use(markedTerminal({ width, reflowText: true, tab: 2 }))

// ── tiny ANSI helpers ────────────────────────────────────────────────────────
const c = (code) => (s) => (process.stdout.isTTY ? `\x1b[${code}m${s}\x1b[0m` : String(s))
const bold = c(1)
const dim = c(2)
const green = c(32)
const yellow = c(33)
const cyan = c(36)
const magenta = c(35)
const red = c(31)
const rule = () => dim('─'.repeat(width))
const clear = () => process.stdout.isTTY && process.stdout.write('\x1b[2J\x1b[3J\x1b[H')

// ── course discovery ─────────────────────────────────────────────────────────
const read = (p) => (fs.existsSync(p) ? fs.readFileSync(p, 'utf8') : null)
const firstHeading = (md, fallback) => md?.match(/^#\s+(.+)$/m)?.[1].trim() ?? fallback
const dirs = (p) =>
  fs
    .readdirSync(p, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^\d/.test(d.name))
    .map((d) => d.name)
    .sort()

function loadCourse() {
  const modules = []
  const exercises = []
  for (const mod of dirs(EXERCISES)) {
    const modDir = path.join(EXERCISES, mod)
    const intro = read(path.join(modDir, 'README.md'))
    const module = { id: mod, title: firstHeading(intro, mod), intro, exercises: [] }
    for (const ex of dirs(modDir)) {
      const dir = path.join(modDir, ex)
      const lesson = read(path.join(dir, 'lesson.md'))
      const exercise = {
        id: `${mod}/${ex}`,
        index: exercises.length,
        module,
        dir,
        title: firstHeading(lesson, ex),
        lesson,
        file: path.join(dir, 'exercise.tsx'),
        test: path.join(dir, 'exercise.test.tsx'),
        solution: path.join(SOLUTIONS, mod, ex, 'exercise.tsx'),
        hints: (read(path.join(dir, 'hints.md')) ?? '')
          .split(/^---\s*$/m)
          .map((h) => h.trim())
          .filter(Boolean),
        debrief: read(path.join(dir, 'debrief.md')),
      }
      module.exercises.push(exercise)
      exercises.push(exercise)
    }
    modules.push(module)
  }
  return { modules, exercises }
}

// ── progress ─────────────────────────────────────────────────────────────────
function loadProgress() {
  try {
    return { completed: {}, hintsShown: {}, current: null, ...JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8')) }
  } catch {
    return { completed: {}, hintsShown: {}, current: null }
  }
}
const saveProgress = (p) => fs.writeFileSync(PROGRESS_FILE, JSON.stringify(p, null, 2) + '\n')

function currentExercise(course, progress) {
  const pinned = course.exercises.find((e) => e.id === progress.current)
  return pinned ?? course.exercises.find((e) => !progress.completed[e.id]) ?? null
}

/** Resolve "3", "02-state/01-...", or a fuzzy fragment like "stale" to an exercise. */
function resolveTarget(course, target) {
  if (!target) return null
  if (/^\d+$/.test(target)) return course.exercises[Number(target) - 1] ?? null
  const exact = course.exercises.find((e) => e.id === target)
  if (exact) return exact
  const matches = course.exercises.filter(
    (e) => e.id.includes(target) || e.title.toLowerCase().includes(target.toLowerCase()),
  )
  if (matches.length > 1) {
    console.log(yellow(`"${target}" matches several exercises:`))
    for (const m of matches) console.log(`  ${m.index + 1}. ${m.id}`)
    process.exit(1)
  }
  return matches[0] ?? null
}

function pick(course, progress, target) {
  if (!target) return currentExercise(course, progress)
  const ex = resolveTarget(course, target)
  if (!ex) {
    console.log(red(`No exercise matches "${target}". Try \`npm run course list\`.`))
    process.exit(1)
  }
  return ex
}

const rel = (p) => path.relative(ROOT, p)

function progressBar(course, progress) {
  const done = course.exercises.filter((e) => progress.completed[e.id]).length
  const total = course.exercises.length
  const slots = 30
  const filled = Math.round((done / Math.max(total, 1)) * slots)
  return `${green('█'.repeat(filled))}${dim('░'.repeat(slots - filled))} ${done}/${total}`
}

// ── views ────────────────────────────────────────────────────────────────────
function showStatus(course, progress) {
  const cur = currentExercise(course, progress)
  console.log(`\n${bold('Framework Jumper')} ${dim('· React for Angular developers')}`)
  console.log(progressBar(course, progress) + '\n')
  for (const mod of course.modules) {
    const done = mod.exercises.filter((e) => progress.completed[e.id]).length
    const tag = done === mod.exercises.length ? green('✔') : done ? yellow('◐') : dim('○')
    console.log(`${tag} ${bold(mod.title)} ${dim(`${done}/${mod.exercises.length}`)}`)
    for (const ex of mod.exercises) {
      const n = String(ex.index + 1).padStart(2)
      if (ex === cur) console.log(`   ${cyan('▶')} ${dim(n)} ${cyan(bold(ex.title))}`)
      else if (progress.completed[ex.id]) console.log(`   ${green('✔')} ${dim(n)} ${dim(ex.title)}`)
      else console.log(`   ${dim('·')} ${dim(n)} ${ex.title}`)
    }
  }
  console.log()
  if (cur) {
    console.log(`${bold('Up next:')} ${cur.title}  ${dim(rel(cur.dir))}`)
    console.log(dim('  npm run watch   ← start here: lesson + tests rerun on save'))
  } else {
    console.log(green(bold('Every exercise is done. 🎉')) + dim('  See CURRICULUM.md for what comes next.'))
  }
  console.log()
}

function showLesson(course, ex) {
  const firstInModule = ex.module.exercises[0] === ex
  if (firstInModule && ex.module.intro) {
    console.log(magenta(bold(`MODULE · ${ex.module.title}`)))
    console.log(marked.parse(ex.module.intro.replace(/^#\s+.+$/m, '')))
    console.log(rule())
  }
  console.log(dim(`Exercise ${ex.index + 1}/${course.exercises.length} · ${ex.id}`))
  console.log(marked.parse(ex.lesson ?? `# ${ex.title}\n\n(no lesson.md)`))
  console.log(rule())
  console.log(`${bold('Edit:')}  ${cyan(rel(ex.file))}`)
  console.log(`${bold('Tests:')} ${dim(rel(ex.test))}`)
}

function showHint(progress, ex) {
  if (!ex.hints.length) return console.log(dim('No hints for this one. Read the test file, it is the spec.'))
  const shown = Math.min((progress.hintsShown[ex.id] ?? 0) + 1, ex.hints.length)
  progress.hintsShown[ex.id] = shown
  saveProgress(progress)
  for (let i = 0; i < shown; i++) {
    const last = i === shown - 1
    console.log((last ? yellow : dim)(bold(`Hint ${i + 1}/${ex.hints.length}`)))
    console.log(marked.parse(ex.hints[i]))
  }
  if (shown === ex.hints.length) console.log(dim('That was the last hint. Next stop: ask your tutor (see README).'))
}

function showDebrief(ex) {
  if (!ex.debrief) return
  console.log(magenta(bold('Debrief')))
  console.log(marked.parse(ex.debrief))
}

// ── running tests ────────────────────────────────────────────────────────────
function runTests(ex, { quiet = false } = {}) {
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [VITEST, 'run', rel(ex.dir) + '/', '--reporter=verbose'], {
      cwd: ROOT,
      stdio: ['ignore', quiet ? 'ignore' : 'inherit', quiet ? 'ignore' : 'inherit'],
      env: { ...process.env, ...(process.stdout.isTTY ? { FORCE_COLOR: '1' } : { NO_COLOR: '1' }) },
    })
    child.on('exit', (code) => resolve(code === 0))
  })
}

function markComplete(course, progress, ex) {
  const already = Boolean(progress.completed[ex.id])
  progress.completed[ex.id] ??= new Date().toISOString()
  // Move on to the next unfinished exercise after this one, else the first unfinished at all.
  const after = course.exercises.slice(ex.index + 1).find((e) => !progress.completed[e.id])
  progress.current = (after ?? course.exercises.find((e) => !progress.completed[e.id]))?.id ?? null
  saveProgress(progress)
  return already
}

async function check(course, progress, ex) {
  const passed = await runTests(ex)
  console.log(rule())
  if (!passed) {
    console.log(red(bold('✘ Not yet.')) + dim('  `npm run hint` if you are stuck.'))
    process.exitCode = 1
    return false
  }
  markComplete(course, progress, ex)
  console.log(green(bold(`✔ ${ex.title}: passed`)) + '  ' + progressBar(course, progress) + '\n')
  showDebrief(ex)
  const next = currentExercise(course, progress)
  if (next) console.log(`${bold('Next:')} ${next.title} ${dim('(npm run course lesson)')}`)
  return true
}

// ── watch mode: the main loop ────────────────────────────────────────────────
async function watch(course, progress, start) {
  let ex = start
  let running = false
  let pending = false
  let passed = false
  let lessonShown = false

  const footer = () =>
    console.log(
      '\n' +
        dim('keys: ') +
        [passed && `${green('n')} next`, `${cyan('l')} lesson`, `${cyan('h')} hint`, `${cyan('r')} rerun`, `${cyan('s')} status`, `${cyan('q')} quit`]
          .filter(Boolean)
          .join(dim(' · ')),
    )

  async function run() {
    if (running) return void (pending = true)
    running = true
    clear()
    console.log(dim(`▶ ${ex.index + 1}/${course.exercises.length} ${ex.title} · watching ${rel(ex.file)}`))
    passed = await runTests(ex)
    console.log(rule())
    if (passed) {
      markComplete(course, progress, ex)
      console.log(green(bold(`✔ ${ex.title}: passed`)) + '  ' + progressBar(course, progress) + '\n')
      showDebrief(ex)
      const next = currentExercise(course, progress)
      console.log(next ? `${bold('Next:')} ${next.title}. Press ${green(bold('n'))} when ready.` : green(bold('Course complete! 🎉')))
    } else {
      console.log(red('✘ Not passing yet.') + dim(' Save the file to rerun.'))
    }
    footer()
    running = false
    if (pending) {
      pending = false
      run()
    }
  }

  function openLesson() {
    clear()
    showLesson(course, ex)
    lessonShown = true
    console.log(dim(`\nWatching for changes. Save ${path.basename(ex.file)} to run the tests.`))
    footer()
  }

  let timer
  fs.watch(EXERCISES, { recursive: true }, (_event, file) => {
    if (!file || !path.join(EXERCISES, file).startsWith(ex.dir + path.sep)) return
    clearTimeout(timer)
    timer = setTimeout(run, 150)
  })

  if (process.stdin.isTTY) {
    readline.emitKeypressEvents(process.stdin)
    process.stdin.setRawMode(true)
    process.stdin.on('keypress', (_s, key) => {
      if (!key) return
      if (key.name === 'q' || (key.ctrl && key.name === 'c')) process.exit(0)
      if (running) return
      if (key.name === 'l') openLesson()
      if (key.name === 'r') run()
      if (key.name === 'h') {
        clear()
        showHint(progress, ex)
        footer()
      }
      if (key.name === 's') {
        clear()
        showStatus(course, progress)
        footer()
      }
      if (key.name === 'n' && passed) {
        const next = currentExercise(course, progress)
        if (!next) return
        ex = next
        passed = false
        openLesson()
      }
    })
  }

  if (!lessonShown) openLesson()
}

// ── entry ────────────────────────────────────────────────────────────────────
const HELP = `
${bold('npm run course')} [command]

  ${cyan('status')}            progress overview (default)
  ${cyan('watch')}             ${bold('the main loop')}: shows the lesson, reruns tests on save
  ${cyan('lesson')} [x]        print a lesson
  ${cyan('check')}  [x]        run the tests once; marks the exercise done if they pass
  ${cyan('hint')}   [x]        reveal the next hint
  ${cyan('goto')}   <x>        jump to any exercise (nothing is locked)
  ${cyan('list')}              list every exercise with its number
  ${cyan('solution')} [x]      show the reference solution (only once you've passed)
  ${cyan('reset')}  [x]        restore the starter file from git
  ${cyan('forget')} [x]        mark an exercise not done (for a redo)

  [x] = an exercise number, its id, or any fragment of its name, e.g. ${dim('stale')}
  Shortcuts: ${dim('npm run watch · npm run check · npm run hint')}
`

const [cmd = 'status', ...args] = process.argv.slice(2)
const course = loadCourse()
const progress = loadProgress()

switch (cmd) {
  case 'status':
  case 'list':
    showStatus(course, progress)
    break
  case 'lesson':
  case 'next': {
    const ex = pick(course, progress, args[0])
    if (ex) showLesson(course, ex)
    else showStatus(course, progress)
    break
  }
  case 'hint': {
    const ex = pick(course, progress, args[0])
    if (ex) showHint(progress, ex)
    break
  }
  case 'check': {
    const ex = pick(course, progress, args[0])
    if (ex) await check(course, progress, ex)
    else showStatus(course, progress)
    break
  }
  case 'watch': {
    const ex = pick(course, progress, args[0])
    if (!ex) showStatus(course, progress)
    else await watch(course, progress, ex)
    break
  }
  case 'goto': {
    const ex = pick(course, progress, args[0] ?? '')
    progress.current = ex.id
    saveProgress(progress)
    console.log(`${cyan('▶')} Now on ${bold(ex.title)} ${dim(ex.id)}. Run ${bold('npm run watch')}.`)
    break
  }
  case 'solution': {
    const ex = pick(course, progress, args[0])
    if (!ex) break
    if (!progress.completed[ex.id] && !args.includes('--force')) {
      console.log(yellow(`Pass "${ex.title}" first. (Or add --force if you have truly given up.)`))
      break
    }
    console.log(dim(rel(ex.solution)) + '\n')
    console.log(marked.parse('```tsx\n' + read(ex.solution) + '\n```'))
    break
  }
  case 'reset': {
    const ex = pick(course, progress, args[0])
    if (!ex) break
    const r = spawnSync('git', ['checkout', 'HEAD', '--', rel(ex.file)], { cwd: ROOT, encoding: 'utf8' })
    if (r.status === 0) console.log(green(`Restored ${rel(ex.file)} to its starter state.`))
    else console.log(red('Could not restore from git. Is the starter committed?\n') + dim(r.stderr))
    break
  }
  case 'forget': {
    const ex = pick(course, progress, args[0])
    if (!ex) break
    delete progress.completed[ex.id]
    delete progress.hintsShown[ex.id]
    progress.current = ex.id
    saveProgress(progress)
    console.log(`Marked ${bold(ex.title)} as not done.`)
    break
  }
  default:
    console.log(HELP)
}
