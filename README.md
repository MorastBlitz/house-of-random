# House of Random

[![MIT license](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

English · [Deutsch](README.de.md)

A plugin for [Obsidian](https://obsidian.md) that rolls up ideas for your tabletop campaign: characters, taverns, shops, places, factions
and five-room dungeons. You copy the results, insert them into a note or turn them into a new one. **The interface and all generated texts
are in English.** Everything works offline and with any game system.

<img src="docs/images/overview.jpg" width="100%" alt="Screenshot: on the right the panel with six generators and a generated tavern, on the left a note into which the tavern was inserted">

## What you need

| | |
| --- | --- |
| **Obsidian** | Version 1.7.2 or later. Checked with 1.16.2 on a Mac; not tested on mobile devices. |
| **Language** | English |

## Installation

1. In your vault, create the folder `.obsidian/plugins/house-of-random`.
2. Copy `main.js`, `manifest.json` and `styles.css` from the
   [latest release](https://github.com/MorastBlitz/house-of-random/releases/latest) into it.
3. Restart Obsidian if it was open.
4. Enable **House of Random** under Settings → Community plugins.

To update, replace the three files. Your settings are in `data.json` in the same folder; leave that file as it is.

## First steps

1. Open a note and place the cursor where the text should go.
2. Click the die in the ribbon on the left. The panel opens in the right sidebar and shows a first character.
3. Choose a generator at the top, for example **Tavern Builder**, and click **Generate** until you like the result.
4. Click **Insert**. The tavern is now in your note as normal Markdown that you can edit.

## What it does

| Generator | Result |
| --- | --- |
| **NPC Forge** | Two first names to choose from with a surname, age, lineage, goal, trait, origin, secret, rumor, companion and appearance |
| **Tavern Builder** | Name, district, location, description, unique feature and rumor |
| **Shop Builder** | Name, type, size, location, exterior, interior and a special item |
| **Place Finder** | Description, former and new inhabitants, adventure hook |
| **Faction Builder** | Name, type, trait, goal, ally and enemy |
| **Dungeon Builder** | Name, surroundings, old and new inhabitants and five rooms, from the guardian to the reward |

- Names in three genres: fantasy, sci-fi and cyberpunk; for factions, the genre applies to everything
- Matching results: a tavern in the slums is rarely a palace, and a faction's goals usually suit its type
- A list for good results, so that you can keep rolling without losing them
- New notes with one click, in a folder and with a name format of your choice
- One command per generator, for example for hotkeys

| A character | A dungeon |
| --- | --- |
| <img src="docs/images/npc.jpg" width="400" alt="NPC Forge with a generated character: name, age, lineage, goal, trait, origin, secret and rumor"> | <img src="docs/images/dungeon.jpg" width="400" alt="Dungeon Builder with name, surroundings, inhabitants and the first of five rooms"> |

## Documentation

| | English | Deutsch |
| --- | --- | --- |
| Using the plugin: panel, generators, notes, settings | [Manual](docs/manual.md) | [Handbuch](docs/handbuch.md) |
| Working on the plugin: building, structure, releases | [Development](docs/development.md) | [Entwicklung](docs/entwicklung.md) |

The settings page of the plugin links to this repository, the English manual and the license.

## Status

All six generators are finished. The [manual](docs/manual.md#limits) lists what the plugin cannot do. Please report problems as an
[issue](../../issues).

## Origin and thanks

- The plugin is based on my web app [House of Random](https://netz-co.de/hor/). The web app also has a dice roller and a collection of links;
  the plugin does not.
- The dungeons follow the pattern of the [five-room dungeon](https://blackcitadelrpg.com/5-room-dungeon/).

## License

[MIT License](LICENSE), © 2026 MorastBlitz. This covers the code and the texts of the generators. You may use generated results freely in
your campaign. The web app has its own license. The note in the screenshots is made up.
