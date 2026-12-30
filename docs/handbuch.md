# Handbuch

[English](manual.md) · Deutsch · [Zurück zur Übersicht](../README.de.md)

Die Oberfläche ist englisch. Dieses Handbuch nennt die englischen Beschriftungen in „Anführungszeichen“, wo nötig mit Übersetzung.

- [Befehle](#befehle)
- [Die Ansicht](#die-ansicht)
- [Generatoren](#generatoren)
- [Genre](#genre)
- [Ergebnisse verwenden](#ergebnisse-verwenden)
- [Format der Ergebnisse](#format-der-ergebnisse)
- [Einstellungen](#einstellungen)
- [Grenzen](#grenzen)
- [Repository und Lizenz](#repository-und-lizenz)

## Befehle

Die Befehle findest du in der Befehlspalette (`Strg/Cmd+P`), alle beginnen mit „House of Random:“.

| Befehl | Wirkung |
| --- | --- |
| „Open House of Random“ (öffnen) | Öffnet die Ansicht, wie der Würfel im Menüband |
| „Generate: NPC Forge“, „Generate: Tavern Builder“, „Generate: Shop Builder“, „Generate: Place Finder“, „Generate: Faction Builder“, „Generate: Dungeon Builder“ | Öffnet die Ansicht, wechselt zu diesem Generator und erzeugt sofort ein Ergebnis |

Unter Einstellungen → Tastenkürzel kannst du allen Befehlen Tasten zuweisen.

## Die Ansicht

Die Ansicht öffnet sich in der rechten Seitenleiste und erzeugt gleich eine Figur. Von oben nach unten:

1. **Generatoren:** Ein Klick wechselt und erzeugt sofort ein neues Ergebnis.
2. **„Genre“** und **„Generate“** (erzeugen): siehe [Genre](#genre). „Place Finder“ und „Dungeon Builder“ haben kein Genre.
3. **Ergebnis**
4. **„Save to list“** (in die Liste), **„Copy“** (kopieren), **„Insert“** (einfügen), **„New note“** (neue Notiz): siehe
   [Ergebnisse verwenden](#ergebnisse-verwenden).
5. **„Session results“** (Ergebnisse dieser Sitzung): was du in die Liste gelegt hast.

Ein neues Ergebnis ersetzt das angezeigte. Willst du es behalten, lege es vorher in die Liste.

## Generatoren

| Generator | Inhalt |
| --- | --- |
| „NPC Forge“ (Figuren) | Ein weiblicher und ein männlicher Vorname mit gemeinsamem Nachnamen, Alter, Abstammung, Ziel, Merkmal, Herkunft, Geheimnis, Gerücht, Begleitung; Aussehen mit Kleidung, Hut, Haltung, Statur, Haar, Haarfarbe, Bart und Haut |
| „Tavern Builder“ (Tavernen) | Name, Viertel und Straße, Lage, Beschreibung, Besonderheit, Gerücht |
| „Shop Builder“ (Läden) | Name, Art, Größe, Lage, Äußeres, Inneres, besonderer Gegenstand |
| „Place Finder“ (Orte) | Beschreibung, frühere Bewohner und ihr Schicksal, neue Bewohner, Aufhänger für ein Abenteuer |
| „Faction Builder“ (Fraktionen) | Name, Art, Merkmal, Ziel, Verbündete, Feinde, jeweils mit kurzer Erklärung |
| „Dungeon Builder“ (Dungeons) | Name, Umgebung, alte und neue Bewohner, fünf Räume |

Manche Teile hängen zusammen:

- **Figuren:** Haar, Bart, Haut, Kleidung, Ziel und Merkmal passen zu Alter, Abstammung und Statur.
- **Tavernen und Läden:** Größe und Gebäude passen in rund 80 % der Fälle zum Wohlstand des Viertels. Der Rest soll überraschen. Der
  besondere Gegenstand eines Ladens passt zu dessen Art.
- **Orte:** Zustand, Bewohner und Aufhänger passen zur Landschaft.
- **Fraktionen:** Merkmal, Ziel, Verbündete und Feinde passen zur Art.
- **Dungeons:** Alte und neue Bewohner sind gut, neutral oder böse. Räume, Wächter, Höhepunkt und Belohnung richten sich nach den neuen
  Bewohnern.

Die fünf Räume haben immer dieselben Rollen: „Entrance & Guardian“ (Eingang und Wächter), „Puzzle & Roleplaying“ (Rätsel und Rollenspiel),
„Trick & Setback“ (Falle und Rückschlag), „Climax & Boss“ (Höhepunkt und Endgegner) und „Reward & Revelation“ (Belohnung und Enthüllung).

## Genre

Zur Wahl stehen „Fantasy“, „Sci-Fi“ und „Cyberpunk“. Die Auswahl gilt ab dem nächsten Klick auf „Generate“.

| Generator | Was das Genre ändert |
| --- | --- |
| „NPC Forge“ | Namen, Kleidung, Hüte und Frisuren. Der Rest ist immer Fantasy. |
| „Tavern Builder“, „Shop Builder“ | Nur den Namen. Die Beschreibungen sind immer Fantasy. |
| „Faction Builder“ | Name, Art, Merkmal, Ziel, Verbündete und Feinde |

## Ergebnisse verwenden

| Knopf | Wirkung |
| --- | --- |
| „Save to list“ | Legt das Ergebnis unter „Session results“ ab. Ein Klick auf einen Eintrag zeigt ihn wieder an, ✕ entfernt ihn. |
| „Copy“ | Kopiert das Ergebnis als Markdown in die Zwischenablage |
| „Insert“ | Fügt das Ergebnis am Cursor der zuletzt benutzten Notiz ein. Markierter Text wird ersetzt. |
| „New note“ | Legt eine Notiz mit dem Ergebnis an und öffnet sie in einem neuen Tab |

Bei „New note“ kommen Ordner und Name aus den [Einstellungen](#einstellungen). Einen fehlenden Ordner legt das Plugin an. Gibt es den Namen
schon, hängt es eine Zahl an. Zeichen, die in Dateinamen oder Links nicht erlaubt sind, und Punkte am Anfang entfernt es.

Die Liste bleibt nur erhalten, bis du die Ansicht oder Obsidian schließt. Was bleiben soll, gehört in eine Notiz.

## Format der Ergebnisse

Ergebnisse sind normales Markdown ohne Eigenschaften und ohne Verbindung zum Plugin. Ein gekürztes Beispiel:

```markdown
# The Golem and the Tome
_in the garrison quarter, on Chime Street_
**Location:** The door opens onto Chime Street, beside the glowing pool of a moonwell. …
## Description
From the outside it is a spacious repurposed guildhall with a moss-covered roof. …
## Rumor
A myriad of ghouls was turned away at the gates of Hollowroot Forest.
```

## Einstellungen

| Einstellung | Standard | Wirkung |
| --- | --- | --- |
| „Note folder“ (Ordner für Notizen) | leer | Ziel für „New note“, etwa `World/Taverns`. Leer heißt oberste Ebene des Vaults. |
| „Note name format“ (Namensmuster) | `{{name}}` | Name neuer Notizen. `{{name}}` steht für den Titel des Ergebnisses, `{{tool}}` für den Generator, etwa `{{tool}} - {{name}}`. |
| „About this plugin“ (über dieses Plugin) | | Version und Links zum englischen Handbuch, zum Repository und zur Lizenz |

<img src="images/settings.jpg" width="675" alt="Einstellungsseite mit Note folder, Note name format und dem Abschnitt About this plugin mit drei Knöpfen">

## Grenzen

- Die Oberfläche und die erzeugten Texte gibt es nur auf Englisch.
- Die Texte werden aus Bausteinen zusammengesetzt. Ab und zu holpert ein Satz oder widerspricht einem anderen.
- Eigene Einträge lassen sich nicht ergänzen, einzelne Teile eines Ergebnisses nicht neu auswürfeln.
- Genre und zuletzt benutzten Generator merkt sich das Plugin nicht über einen Neustart hinweg.
- Orte haben keinen eigenen Namen; neue Notizen heißen „Place“, „Place 1“ und so weiter.

## Repository und Lizenz

Quellcode, neue Versionen und Fehlermeldungen: [github.com/MorastBlitz/house-of-random](https://github.com/MorastBlitz/house-of-random)

Das Plugin, die Texte der Generatoren und diese Anleitung stehen unter der [MIT-Lizenz](../LICENSE), © 2026 MorastBlitz.
