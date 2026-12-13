import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// caelus, from dacctal's daccfiles (foot.ini / nvim caelus): charcoal, cream, orange.
const { theme, problems } = makeColors({
  label: 'caelus',
  only: 'dark',
  roles: { accent: '#ef934d', danger: '#f16e65', success: '#7ec97e', warning: '#efbf71', pro: '#e28dc6' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0f0f0f',
        'surface-1': '#141514',
        'surface-2': '#1e1f1e',
        'surface-3': '#272a28',
        'text-primary': '#f4decd',
        'text-secondary': '#d9cdb5',
        'text-muted': '#9a9c8b',
      },
    },
    git: { added: '#7ec97e', removed: '#f16e65', modified: '#efbf71', merged: '#e28dc6', closed: '#f16e65', conflicting: '#ef934d' },
  },
})

const COLORS_ONLY: ThemeSetArgs = { colors: theme }

// square corners and a thin border, like his userChrome * { border-radius: 0 }
const LOOK: ThemeSetArgs = {
  colors: theme,
  style: {
    UserMessage: { backgroundColor: '#1e1f1e', borderColor: '#3b403c', borderWidth: 1, radius: 0 },
    ToolUse: { radius: 0 },
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    let set
    try {
      set = await $.theme.set(LOOK)
    } catch (error) {
      $.ui.log(String(error))
      set = await $.theme.set(COLORS_ONLY)
    }

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
