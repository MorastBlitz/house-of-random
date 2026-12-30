# House of Random

[![MIT-Lizenz](https://img.shields.io/badge/Lizenz-MIT-blue)](LICENSE)

[English](README.md) · Deutsch

Ein Plugin für [Obsidian](https://obsidian.md), das Ideen für deine Rollenspiel-Kampagne auswürfelt: Figuren, Tavernen, Läden, Orte,
Fraktionen und Dungeons mit fünf Räumen. Die Ergebnisse kopierst du, fügst sie in eine Notiz ein oder machst eine neue daraus. **Die
Oberfläche und alle erzeugten Texte sind englisch.** Alles funktioniert offline und mit jedem Spielsystem.

<img src="docs/images/overview.jpg" width="100%" alt="Bildschirmfoto: rechts die Seitenleiste mit sechs Generatoren und einer erzeugten Taverne, links eine Notiz, in die diese Taverne eingefügt wurde">

## Was du brauchst

| | |
| --- | --- |
| **Obsidian** | Version 1.7.2 oder neuer. Geprüft mit 1.16.2 auf dem Mac; auf Mobilgeräten ungetestet. |
| **Sprache** | Englisch |

## Installation

1. Lege in deinem Vault den Ordner `.obsidian/plugins/house-of-random` an.
2. Kopiere `main.js`, `manifest.json` und `styles.css` aus dem
   [neuesten Release](https://github.com/MorastBlitz/house-of-random/releases/latest) hinein.
3. Starte Obsidian neu, falls es geöffnet war.
4. Aktiviere **House of Random** unter Einstellungen → Externe Erweiterungen.

Zum Aktualisieren ersetzt du die drei Dateien. Deine Einstellungen stehen im selben Ordner in `data.json`; diese Datei bleibt, wie sie
ist.

## Erste Schritte

1. Öffne eine Notiz und setze den Cursor an die Stelle, an der der Text stehen soll.
2. Klicke im Menüband links auf den Würfel. Die Ansicht öffnet sich in der rechten Seitenleiste und zeigt eine erste Figur.
3. Wähle oben einen Generator, zum Beispiel „Tavern Builder“ (Taverne), und klicke auf „Generate“ (erzeugen), bis dir das Ergebnis gefällt.
4. Klicke auf „Insert“ (einfügen). Die Taverne steht jetzt als normales Markdown in deiner Notiz und lässt sich bearbeiten.

## Was es kann

| Generator | Ergebnis |
| --- | --- |
| „NPC Forge“ (Figuren) | Zwei Vornamen zur Auswahl mit Nachname, Alter, Abstammung, Ziel, Merkmal, Herkunft, Geheimnis, Gerücht, Begleitung und Aussehen |
| „Tavern Builder“ (Tavernen) | Name, Viertel, Lage, Beschreibung, Besonderheit und Gerücht |
| „Shop Builder“ (Läden) | Name, Art, Größe, Lage, Äußeres, Inneres und ein besonderer Gegenstand |
| „Place Finder“ (Orte) | Beschreibung, frühere und neue Bewohner, Aufhänger für ein Abenteuer |
| „Faction Builder“ (Fraktionen) | Name, Art, Merkmal, Ziel, Verbündete und Feinde |
| „Dungeon Builder“ (Dungeons) | Name, Umgebung, alte und neue Bewohner und fünf Räume, vom Wächter bis zur Belohnung |

- Namen in drei Genres: Fantasy, Sci-Fi und Cyberpunk; bei Fraktionen gilt das Genre für alles
- Passende Ergebnisse: Eine Taverne im Armenviertel ist selten ein Palast, und die Ziele einer Fraktion passen meist zu ihrer Art
- Eine Liste für gute Ergebnisse, damit du weiterwürfeln kannst, ohne sie zu verlieren
- Neue Notizen mit einem Klick, Ordner und Namensmuster bestimmst du
- Ein Befehl je Generator, zum Beispiel für Tastenkürzel

| Eine Figur | Ein Dungeon |
| --- | --- |
| <img src="docs/images/npc.jpg" width="400" alt="NPC Forge mit einer erzeugten Figur: Name, Alter, Abstammung, Ziel, Merkmal, Herkunft, Geheimnis und Gerücht"> | <img src="docs/images/dungeon.jpg" width="400" alt="Dungeon Builder mit Name, Umgebung, Bewohnern und dem ersten von fünf Räumen"> |

## Dokumentation

| | Deutsch | English |
| --- | --- | --- |
| Das Plugin benutzen: Ansicht, Generatoren, Notizen, Einstellungen | [Handbuch](docs/handbuch.md) | [Manual](docs/manual.md) |
| Am Plugin arbeiten: Bauen, Aufbau, Release | [Entwicklung](docs/entwicklung.md) | [Development](docs/development.md) |

Die Einstellungen des Plugins verweisen auf dieses Repository, das englische Handbuch und die Lizenz.

## Stand

Alle sechs Generatoren sind fertig. Was das Plugin nicht kann, steht im [Handbuch](docs/handbuch.md#grenzen). Probleme bitte als
[Issue](../../issues) melden.

## Ursprung und Dank

- Das Plugin beruht auf meiner Webanwendung [House of Random](https://netz-co.de/hor/). Dort gibt es zusätzlich einen Würfel und eine
  Linksammlung, im Plugin nicht.
- Die Dungeons folgen dem Muster des [Fünf-Raum-Dungeons](https://blackcitadelrpg.com/5-room-dungeon/).

## Lizenz

[MIT-Lizenz](LICENSE), © 2026 MorastBlitz. Sie gilt für den Code und die Texte der Generatoren. Erzeugte Ergebnisse darfst du in deiner
Kampagne frei verwenden. Die Webanwendung hat eine eigene Lizenz. Die Notiz in den Bildschirmfotos ist erfunden.
