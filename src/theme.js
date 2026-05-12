const THEME_STORAGE_KEY = 'settings-theme'
const VALID_THEMES = ['light', 'dark']

function isValidTheme(theme) {
  return VALID_THEMES.includes(theme)
}

function getStoredTheme(storage = globalThis.localStorage) {
  if (!storage || typeof storage.getItem !== 'function') {
    return 'light'
  }

  const storedTheme = storage.getItem(THEME_STORAGE_KEY)
  return isValidTheme(storedTheme) ? storedTheme : 'light'
}

function applyTheme(theme, root = globalThis.document?.documentElement) {
  const nextTheme = isValidTheme(theme) ? theme : 'light'

  if (root?.classList) {
    root.classList.toggle('dark', nextTheme === 'dark')
  }

  if (root?.dataset) {
    root.dataset.theme = nextTheme
  }

  return nextTheme
}

function setTheme(theme, options = {}) {
  const nextTheme = isValidTheme(theme) ? theme : 'light'
  const storage = options.storage ?? globalThis.localStorage

  if (storage && typeof storage.setItem === 'function') {
    storage.setItem(THEME_STORAGE_KEY, nextTheme)
  }

  return applyTheme(nextTheme, options.root)
}

function toggleTheme(options = {}) {
  const storage = options.storage ?? globalThis.localStorage
  const currentTheme = getStoredTheme(storage)
  return setTheme(currentTheme === 'dark' ? 'light' : 'dark', options)
}

function initThemeToggle(toggleElement, options = {}) {
  if (!toggleElement || typeof toggleElement.addEventListener !== 'function') {
    throw new Error('A toggle element with addEventListener is required')
  }

  const storage = options.storage ?? globalThis.localStorage
  const root = options.root ?? globalThis.document?.documentElement
  applyTheme(getStoredTheme(storage), root)

  toggleElement.addEventListener('click', () => {
    const nextTheme = toggleTheme({ storage, root })

    if ('checked' in toggleElement) {
      toggleElement.checked = nextTheme === 'dark'
    }

    toggleElement.setAttribute?.('aria-pressed', String(nextTheme === 'dark'))
  })
}

module.exports = {
  THEME_STORAGE_KEY,
  applyTheme,
  getStoredTheme,
  initThemeToggle,
  setTheme,
  toggleTheme,
}
