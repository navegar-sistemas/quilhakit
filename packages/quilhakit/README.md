# quilhakit

[Português](https://github.com/navegar-sistemas/quilhakit/blob/main/packages/quilhakit/README.pt-BR.md)

[![npm version](https://img.shields.io/npm/v/quilhakit)](https://www.npmjs.com/package/quilhakit)
[![license](https://img.shields.io/npm/l/quilhakit)](https://github.com/navegar-sistemas/quilhakit/blob/main/LICENSE)

Editable React components for Next.js and Tailwind CSS 4. The CLI copies the source code into your project, and from then on it is yours to change.

**This is not a library.** You don't import components from `node_modules`, and a new version never breaks your screens.

## Quick start

```bash
npx quilhakit@latest init
npx quilhakit@latest add button data-table
```

```tsx
import { Button } from '@/components/ui/button'

export default function Page() {
  return <Button icon="upload">Publish</Button>
}
```

Requires Next.js 15+ (App or Pages Router), React 19+, TypeScript 5+, Tailwind CSS 4+ and Node.js 20.9+.

## Commands

| Command | What it does |
|---|---|
| `init` | Checks the project, creates `quilhakit.json`, adds the theme to your global CSS |
| `add <component...>` | Copies components and everything they need |
| `add --all` | Copies all 26 components |
| `list` | Lists the components |
| `info <component>` | Shows props, dependencies and examples |
| `guide` | Prints the usage guide for AI assistants. With `--write`, adds the rules to `AGENTS.md` |

`add` never replaces a file you changed unless you pass `--overwrite`. `list` and `info` accept `--json`. The CLI messages and the component docs are in Brazilian Portuguese; component names and props are in English.

## What `init` changes

- creates `quilhakit.json`, with the folders for components, hooks, lib and the global CSS;
- adds a block of `--ui-*` variables to your global CSS, after the imports. Running it again changes nothing;
- copies `lib/ui-utils.ts`.

It detects `src/` and the import alias in your `tsconfig.json`. If `components/ui` already has files with the same names, it uses `components/quilhakit`.

## Customize

- **In one place:** through props, such as `<Button background="#7c5cff" radius={99}>`.
- **In the whole project:** through the `--ui-*` variables.
- **A component's defaults:** in its own file.

## For AI assistants

```bash
npx quilhakit@latest guide            # full guide, to paste into any assistant
npx quilhakit@latest guide --write    # short rules in your project's AGENTS.md
npx quilhakit@latest info button --json
```

The package also ships `catalog.json`, with the props, types and examples of every component.

## License

MIT
