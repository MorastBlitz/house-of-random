# Manual

English · [Deutsch](handbuch.md) · [Back to overview](../README.md)

- [Commands](#commands)
- [The panel](#the-panel)
- [Generators](#generators)
- [Genre](#genre)
- [Using results](#using-results)
- [Format of the results](#format-of-the-results)
- [Settings](#settings)
- [Limits](#limits)
- [Repository and license](#repository-and-license)

## Commands

You find the commands in the command palette (`Ctrl/Cmd+P`), all starting with “House of Random:”.

| Command | Effect |
| --- | --- |
| **Open House of Random** | Opens the panel, like the die in the ribbon |
| **Generate: NPC Forge**, **Generate: Tavern Builder**, **Generate: Shop Builder**, **Generate: Place Finder**, **Generate: Faction Builder**, **Generate: Dungeon Builder** | Opens the panel, switches to this generator and generates a result right away |

You can assign hotkeys to all commands under Settings → Hotkeys.

## The panel

The panel opens in the right sidebar and generates a character at once. From top to bottom:

1. **Generators:** a click switches and immediately generates a new result.
2. **Genre** and **Generate:** see [Genre](#genre). **Place Finder** and **Dungeon Builder** have no genre.
3. **Result**
4. **Save to list**, **Copy**, **Insert**, **New note:** see [Using results](#using-results).
5. **Session results:** the results you saved to the list.

A new result replaces the one shown. Save it to the list first if you want to keep it.

## Generators

| Generator | Contents |
| --- | --- |
| **NPC Forge** | A female and a male first name with a shared surname, age, lineage, goal, trait, origin, secret, rumor, companion; appearance with clothing, hat, posture, build, hair, hair color, beard and skin |
| **Tavern Builder** | Name, district and street, location, description, unique feature, rumor |
| **Shop Builder** | Name, type, size, location, exterior, interior, special item |
| **Place Finder** | Description, former inhabitants and what became of them, new inhabitants, adventure hook |
| **Faction Builder** | Name, type, trait, goal, ally, enemy, each with a short explanation |
| **Dungeon Builder** | Name, surroundings, old and new inhabitants, five rooms |

Some parts depend on each other:

- **Characters:** hair, beard, skin, clothing, goal and trait suit age, lineage and build.
- **Taverns and shops:** size and building match the wealth of the district in about 80 % of cases. The rest is meant to surprise. The
  special item of a shop suits its type.
- **Places:** condition, inhabitants and adventure hook suit the landscape.
- **Factions:** trait, goal, ally and enemy suit the type.
- **Dungeons:** old and new inhabitants are good, neutral or evil. The rooms, the guardian, the climax and the reward follow the new
  inhabitants.

The five rooms always have the same roles: **Entrance & Guardian**, **Puzzle & Roleplaying**, **Trick & Setback**, **Climax & Boss** and
**Reward & Revelation**.

## Genre

You choose between **Fantasy**, **Sci-Fi** and **Cyberpunk**. The choice applies from the next click on **Generate**.

| Generator | What the genre changes |
| --- | --- |
| **NPC Forge** | Names, clothing, hats and hairstyles. The rest is always fantasy. |
| **Tavern Builder**, **Shop Builder** | Only the name. The descriptions are always fantasy. |
| **Faction Builder** | Name, type, trait, goal, ally and enemy |

## Using results

| Button | Effect |
| --- | --- |
| **Save to list** | Adds the result to **Session results**. A click on an entry shows it again, ✕ removes it. |
| **Copy** | Copies the result to the clipboard as Markdown |
| **Insert** | Inserts the result at the cursor in the note you used last. Selected text is replaced. |
| **New note** | Creates a note with the result and opens it in a new tab |

For **New note**, the folder and the name come from the [settings](#settings). The plugin creates a missing folder. If the name is taken, it
adds a number. It removes characters that are not allowed in file names or links, and dots at the beginning.

The list only lasts until you close the panel or Obsidian. Whatever should stay belongs in a note.

## Format of the results

Results are normal Markdown without properties and without a link back to the plugin. A shortened example:

```markdown
# The Golem and the Tome
_in the garrison quarter, on Chime Street_
**Location:** The door opens onto Chime Street, beside the glowing pool of a moonwell. …
## Description
From the outside it is a spacious repurposed guildhall with a moss-covered roof. …
## Rumor
A myriad of ghouls was turned away at the gates of Hollowroot Forest.
```

## Settings

| Setting | Default | Effect |
| --- | --- | --- |
| **Note folder** | empty | Where **New note** puts notes, for example `World/Taverns`. Empty means the top level of the vault. |
| **Note name format** | `{{name}}` | Name of new notes. `{{name}}` stands for the title of the result, `{{tool}}` for the generator, for example `{{tool}} - {{name}}`. |
| **About this plugin** | | Version and links to this manual, the repository and the license |

<img src="images/settings.jpg" width="675" alt="Settings page with Note folder, Note name format and the section About this plugin with three buttons">

## Limits

- The interface and the generated texts are only available in English.
- The texts are put together from building blocks. Now and then a sentence is a little bumpy or contradicts another one.
- You cannot add your own entries, and you cannot regenerate single parts of a result.
- The plugin does not remember the genre or the last generator after a restart.
- Places have no name of their own; new notes are called “Place”, “Place 1” and so on.

## Repository and license

Source code, new versions and bug reports: [github.com/MorastBlitz/house-of-random](https://github.com/MorastBlitz/house-of-random)

The plugin, the texts of the generators and this manual are under the [MIT License](../LICENSE), © 2026 MorastBlitz.
