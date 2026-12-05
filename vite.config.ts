import path from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vitest/config'

const root = import.meta.dirname

/**
 * `npm run verify` sets SOLUTIONS=1. Each test imports `./exercise`; this
 * plugin points that import at the matching file under solutions/ instead,
 * so the reference solutions are checked against the very same tests.
 */
function solutionsRedirect(): Plugin {
  return {
    name: 'course:solutions-redirect',
    enforce: 'pre',
    resolveId(source, importer) {
      if (process.env.SOLUTIONS !== '1' || !importer || source !== './exercise') return null
      const rel = path.relative(path.join(root, 'exercises'), path.dirname(importer))
      if (rel.startsWith('..')) return null
      return path.join(root, 'solutions', rel, 'exercise.tsx')
    },
  }
}

export default defineConfig({
  plugins: [solutionsRedirect(), react()],
  test: {
    environment: 'jsdom',
    include: ['exercises/**/*.test.tsx'],
    setupFiles: ['./course/setup.ts'],
    restoreMocks: true,
    // The module cache stores resolved imports, so solution runs need their own.
    fsModuleCachePath: process.env.SOLUTIONS === '1' ? 'node_modules/.vitest-cache-solutions' : undefined,
  },
})
