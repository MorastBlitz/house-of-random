# Development

English · [Deutsch](entwicklung.md) · [Back to overview](../README.md)

## Building

You need Node.js with npm.

```sh
git clone https://github.com/MorastBlitz/house-of-random && cd house-of-random
npm ci
npm run build
```

| Command | Effect |
| --- | --- |
| `npm run dev` | Rebuilds `main.js` on every change, without type checking |
| `npm run build` | Type check and finished `main.js` |

To try it out, copy `main.js`, `manifest.json` and `styles.css` to `.obsidian/plugins/house-of-random` in a test vault and reload Obsidian.
There are no automated tests.

## Structure

| Path | Contents |
| --- | --- |
| `src/main.ts` | Entry point: panel, commands, ribbon, creating notes, loading and saving the settings |
| `src/view.ts` | The panel with generators, result, buttons and list |
| `src/settings.ts` | Settings with the links to the manual, repository and license |
| `src/types.ts` | Types of the results, genres and the list of generators |
| `src/generators/` | One file per generator; `index.ts` calls the right one |
| `src/data/` | The texts: word lists and sentence templates. `names.ts`, `npcNames.ts` and `location.ts` also put together names and locations. |
| `src/render/markdown.ts` | Turns results into Markdown |
| `src/util/random.ts` | Random choice and filling in the templates |

The plugin writes to the vault in two places: when inserting into a note and when creating one.

## Changing texts

New entries go into the lists in `src/data/`. Some lists depend on each other:

- A new `areaType` in `location.ts` also needs a wealth level in `AREA_TYPE_TIERS`; without one, it counts as medium.
- In templates with `%s`, the order of `keys` must match the placeholders.
- Types, traits, goals, allies and enemies in `factions.ts` have themes in the `*_THEMES` tables. Entries without a theme match everything.

Only add texts that you wrote yourself or that may be published under the MIT License. The texts originally come from the
[web app](https://netz-co.de/hor/), which is maintained separately. Changes to the lists do not carry over by themselves.

## Releases

1. Raise the version in `package.json`, `package-lock.json` and `manifest.json`, and add it to `versions.json` with the oldest supported
   Obsidian version.
2. Run `npm run build`, then commit and push. `main.js` does not belong in the repository, only in the release.
3. Create a tag with exactly this version number and no leading `v`; this is what Obsidian expects.
4. Create a release for this tag and attach `main.js`, `manifest.json` and `styles.css`.

## License

[MIT License](../LICENSE), © 2026 MorastBlitz.
