import type { Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Deep blue: deep cobalt blue (#0a2a66) with white text, always dark; a pale sky-blue half is kept for later.
const { theme, problems } = makeColors({
  label: 'Deep blue',
  roles: { accent: '#4d8dff', danger: '#e5484d', success: '#3bb273', warning: '#d9992b', pro: '#8f7bff' },
  light: {
    gray: {
      anchors: {
        'surface-0': '#e4ecfa',
        'surface-1': '#edf3fc',
        'surface-2': '#f5f8fe',
        'surface-3': '#f5f8fe',
        'text-primary': '#0d1830',
        'text-secondary': '#2a3d62',
        'text-muted': '#4b5f86',
      },
    },
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a2a66',
        'surface-1': '#0b2d6b',
        'surface-2': '#0c2f70',
        'surface-3': '#0c2f70',
        'text-primary': '#ffffff',
        'text-secondary': '#e6eefc',
        'text-muted': '#d3e1f9',
      },
    },
  },
})

const LOOK: ThemeSetArgs = { colors: theme, overrideColorScheme: 'dark' }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))

    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }
    const set = await $.theme.set(LOOK)

    if (!set.isDrawn) {
      $.ui.status(set.reason)
    }

    return next(e)
  })
}
