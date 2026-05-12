const {
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  initThemeToggle,
  setTheme,
  toggleTheme,
} = require('../src/theme')

let passed = 0
let failed = 0

function assert(name, actual, expected) {
  const a = JSON.stringify(actual)
  const e = JSON.stringify(expected)
  if (a === e) {
    console.log(`  OK ${name}`)
    passed++
  } else {
    console.log(`  FAIL ${name}`)
    console.log(`     Expected: ${e}`)
    console.log(`     Actual:   ${a}`)
    failed++
  }
}

function createStorage(initialValue) {
  const store = new Map()
  if (initialValue !== undefined) {
    store.set(THEME_STORAGE_KEY, initialValue)
  }

  return {
    getItem(key) {
      return store.has(key) ? store.get(key) : null
    },
    setItem(key, value) {
      store.set(key, value)
    },
  }
}

function createRoot() {
  const classes = new Set()

  return {
    dataset: {},
    classList: {
      contains(name) {
        return classes.has(name)
      },
      toggle(name, force) {
        if (force) {
          classes.add(name)
        } else {
          classes.delete(name)
        }
      },
    },
  }
}

function createToggle() {
  const listeners = {}

  return {
    checked: false,
    attributes: {},
    addEventListener(event, handler) {
      listeners[event] = handler
    },
    click() {
      listeners.click()
    },
    setAttribute(name, value) {
      this.attributes[name] = value
    },
  }
}

console.log('\nTheme Tests\n')

assert('defaults to light without storage', getStoredTheme(undefined), 'light')
assert('reads a valid stored dark theme', getStoredTheme(createStorage('dark')), 'dark')
assert('ignores an invalid stored theme', getStoredTheme(createStorage('sepia')), 'light')

const root = createRoot()
assert('applies dark theme', applyTheme('dark', root), 'dark')
assert('adds dark class', root.classList.contains('dark'), true)
assert('sets data theme', root.dataset.theme, 'dark')

const storage = createStorage()
const lightRoot = createRoot()
assert('stores selected theme', setTheme('dark', { storage, root: lightRoot }), 'dark')
assert('persists selected theme', storage.getItem(THEME_STORAGE_KEY), 'dark')

assert('toggles from dark to light', toggleTheme({ storage, root: lightRoot }), 'light')
assert('removes dark class after toggle', lightRoot.classList.contains('dark'), false)

const toggleStorage = createStorage('dark')
const toggleRoot = createRoot()
const toggle = createToggle()
initThemeToggle(toggle, { storage: toggleStorage, root: toggleRoot })
assert('initializes from stored preference', toggleRoot.classList.contains('dark'), true)
toggle.click()
assert('click toggles stored preference', toggleStorage.getItem(THEME_STORAGE_KEY), 'light')
assert('click updates pressed state', toggle.attributes['aria-pressed'], 'false')

console.log(`\nTheme Results: ${passed} passed, ${failed} failed\n`)
process.exit(failed > 0 ? 1 : 0)
