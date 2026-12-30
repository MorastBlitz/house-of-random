# Entwicklung

[English](development.md) · Deutsch · [Zurück zur Übersicht](../README.de.md)

## Bauen

Du brauchst Node.js mit npm.

```sh
git clone https://github.com/MorastBlitz/house-of-random && cd house-of-random
npm ci
npm run build
```

| Befehl | Wirkung |
| --- | --- |
| `npm run dev` | Baut `main.js` bei jeder Änderung neu, ohne Typprüfung |
| `npm run build` | Typprüfung und fertiges `main.js` |

Zum Ausprobieren kopierst du `main.js`, `manifest.json` und `styles.css` nach `.obsidian/plugins/house-of-random` in einem Test-Vault und
lädst Obsidian neu. Automatische Tests gibt es nicht.

## Aufbau

| Pfad | Inhalt |
| --- | --- |
| `src/main.ts` | Einstieg: Ansicht, Befehle, Menüband, Anlegen von Notizen, Laden und Speichern der Einstellungen |
| `src/view.ts` | Die Ansicht mit Generatoren, Ergebnis, Knöpfen und Liste |
| `src/settings.ts` | Einstellungen mit den Links zu Handbuch, Repository und Lizenz |
| `src/types.ts` | Typen der Ergebnisse, Genres und die Liste der Generatoren |
| `src/generators/` | Eine Datei je Generator; `index.ts` ruft den passenden auf |
| `src/data/` | Die Texte: Wortlisten und Satzvorlagen. `names.ts`, `npcNames.ts` und `location.ts` setzen auch Namen und Lagen zusammen. |
| `src/render/markdown.ts` | Macht aus Ergebnissen Markdown |
| `src/util/random.ts` | Zufallsauswahl und Ausfüllen der Vorlagen |

In den Vault schreibt das Plugin an zwei Stellen: beim Einfügen in eine Notiz und beim Anlegen einer neuen.

## Texte ändern

Neue Einträge kommen in die Listen unter `src/data/`. Manche Listen hängen zusammen:

- Listen mit `low`, `mid` und `high` richten sich nach dem Wohlstand des Viertels.
- Vorlagen enthalten Platzhalter wie `{building}`. Ein neuer Eintrag muss in jeden Satz passen, der seinen Platzhalter verwendet.
- Einträge können Bedingungen haben: `need` nennt Stichwörter, die gelten müssen, `not` solche, die nicht gelten dürfen, und `tags` die, die
  der Eintrag selbst mitbringt. Beispiel: „Bald“ bringt `bald` mit, und die Haarfarben schließen `bald` aus.
- Arten, Merkmale, Ziele, Verbündete und Feinde in `factions.ts` haben Themen in den Tabellen `*Themes`. Einträge ohne Thema passen zu
  allem. Die Tabelle `not` schließt Widersprüche zusätzlich aus.

Nimm nur Texte auf, die du selbst geschrieben hast oder die unter der MIT-Lizenz veröffentlicht werden dürfen. Ursprünglich stammen die Texte
aus der [Webanwendung](https://netz-co.de/hor/), die getrennt gepflegt wird. Dort stehen dieselben
Listen unter `builder/data/` und `npcforge/data/`. Änderungen übertragen sich nicht von selbst.

## Release

1. Version in `package.json`, `package-lock.json` und `manifest.json` erhöhen und in `versions.json` mit der kleinsten unterstützten
   Obsidian-Version eintragen.
2. `npm run build` ausführen, dann committen und pushen. `main.js` gehört nicht ins Repository, nur ins Release.
3. Einen Tag mit genau dieser Versionsnummer ohne vorangestelltes `v` setzen; so erwartet es Obsidian.
4. Ein Release zu diesem Tag anlegen und `main.js`, `manifest.json` und `styles.css` anhängen.

## Lizenz

[MIT-Lizenz](../LICENSE), © 2026 MorastBlitz.
