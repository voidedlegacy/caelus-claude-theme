# caelus-theme

A dark theme mod for the Claude desktop app, using the **caelus** palette from
dacctal's dotfiles ([daccfiles](https://git.symlinx.net/daccfiles)): near-black
charcoal surfaces, warm cream text, orange accents and square corners.

| Role | Color |
| --- | --- |
| page / cards / panels / menus | `#0f0f0f` `#141514` `#1e1f1e` `#272a28` |
| text: main / secondary / muted | `#f4decd` `#d9cdb5` `#9a9c8b` |
| accent | `#ef934d` |
| danger / success / warning / extra | `#f16e65` `#7ec97e` `#efbf71` `#e28dc6` |

Your own message bubbles get a charcoal background, a thin `#3b403c` border and
square corners; tool call rows get square corners too. The theme is dark-only.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install caelus-theme --marketplace voidedlegacy/caelus-claude-theme
```

Answer `y` to add the marketplace, then pick a scope.

From a shell:

```
claude plugin install caelus-theme --marketplace voidedlegacy/caelus-claude-theme
```

In the desktop app: click **+** next to the prompt box, then **Plugins**,
**Add marketplace** with `voidedlegacy/caelus-claude-theme`, then **Add plugin**.

## Credit

Palette by dacctal, from [daccfiles](https://git.symlinx.net/daccfiles).
