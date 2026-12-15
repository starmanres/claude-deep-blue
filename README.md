# Deep Blue

A deep cobalt-blue dark theme for the Claude desktop app: a dark royal-blue page, slightly lighter cards and panels, and white text.

Colors: page `#0a2a66`, panels a step lighter, text white. It is always dark. The panels are kept close to the page color on purpose, because the app refuses a theme whose accent text isn't readable enough on its panels.

## Install

At the prompt of a terminal session:

```
/plugin install deep-blue --marketplace starmanres/claude-deep-blue
```

From a shell:

```
claude plugin install deep-blue --marketplace starmanres/claude-deep-blue
```

In the desktop app, where `/plugin` does not run: click + next to the prompt box, then Plugins, Add marketplace with `starmanres/claude-deep-blue`, then Add plugin.

## Change the blue

Edit the `surface-0` to `surface-3` colors in `hooks/register.ts`. If the app shows "Desktop won't paint this theme", make the panel colors darker or closer to the page color.
