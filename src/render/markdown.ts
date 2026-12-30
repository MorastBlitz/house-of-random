/** Serialise generated results to Obsidian-flavoured Markdown. */

import { Dungeon, DungeonRoom, Faction, Npc, Place, Shop, Tavern } from "../types";
import { GeneratedResult } from "../generators";

/** Human-readable title for a result, used for headings and note names. */
export function resultTitle(result: GeneratedResult): string {
	switch (result.tool) {
		case "npc":
			return `${result.data.name.female} or ${result.data.name.male} ${result.data.name.lastname}`;
		case "tavern":
			return result.data.name;
		case "shop":
			return result.data.name;
		case "place":
			return "Place";
		case "faction":
			return result.data.name;
		case "dungeon":
			return result.data.name;
	}
}

/** Serialise a result to Markdown. */
export function toMarkdown(result: GeneratedResult): string {
	switch (result.tool) {
		case "npc":
			return npcToMarkdown(result.data);
		case "tavern":
			return tavernToMarkdown(result.data);
		case "shop":
			return shopToMarkdown(result.data);
		case "place":
			return placeToMarkdown(result.data);
		case "faction":
			return factionToMarkdown(result.data);
		case "dungeon":
			return dungeonToMarkdown(result.data);
	}
}

function line(label: string, value: string): string {
	return `**${label}:** ${value}`;
}

function labelled(label: string, value: string, description: string): string {
	return description ? `${line(label, value)} — ${description}` : line(label, value);
}

function npcToMarkdown(npc: Npc): string {
	const parts: string[] = [];
	parts.push(`# ${npc.name.female} or ${npc.name.male} ${npc.name.lastname}`);
	parts.push("");
	parts.push(labelled("Age", npc.age, npc.ageDescription));
	parts.push(labelled("Lineage", npc.lineage, npc.lineageDescription));
	parts.push(line("Goal", npc.goal));
	parts.push(line("Trait", npc.trait));
	parts.push("");
	parts.push("## Origin");
	parts.push(labelled("Origin", npc.origin, npc.originDescription));
	parts.push("");
	parts.push("## Secrets");
	parts.push(labelled("Secret", npc.secrets, npc.secretsDescription));
	parts.push("");
	parts.push("## Rumors");
	parts.push(labelled("Rumor", npc.rumors, npc.rumorsDescription));
	parts.push("");
	parts.push("## Companions");
	parts.push(labelled("Companion", npc.companions, npc.companionsDescription));
	parts.push("");
	parts.push("## Appearance");
	parts.push(`- ${labelled("Clothing", npc.clothing, npc.clothingDescription)}`);
	parts.push(`- ${labelled("Hats", npc.hats, npc.hatsDescription)}`);
	parts.push(`- ${labelled("Posture", npc.posture, npc.postureDescription)}`);
	parts.push(`- ${labelled("Body type", npc.bodytype, npc.bodytypeDescription)}`);
	parts.push(`- ${labelled("Hair", npc.hair, npc.hairDescription)}`);
	parts.push(`- ${labelled("Hair color", npc.haircolor, npc.haircolorDescription)}`);
	parts.push(`- ${labelled("Beard", npc.beard, npc.beardDescription)}`);
	parts.push(`- ${labelled("Skin", npc.skin, npc.skinDescription)}`);
	return parts.join("\n");
}

function tavernToMarkdown(tavern: Tavern): string {
	return [
		`# ${tavern.name}`,
		tavern.district ? `_${tavern.district}_` : "",
		"",
		line("Location", tavern.location),
		"",
		"## Description",
		tavern.description,
		"",
		"## Unique Feature",
		tavern.unique,
		"",
		"## Rumor",
		tavern.rumor,
	]
		.filter((entry) => entry !== "")
		.join("\n");
}

function shopToMarkdown(shop: Shop): string {
	return [
		`# ${shop.name}`,
		`**Type:** ${shop.type} · **Size:** ${shop.size}`,
		"",
		line("Location", shop.location),
		"",
		"## Exterior",
		shop.buildingDescription,
		"",
		"## Interior",
		shop.interiorDescription,
		"",
		"## Special Item",
		shop.specialItem,
	].join("\n");
}

function placeToMarkdown(place: Place): string {
	const former = place.oldRole
		? `${place.formerInhabitants}\n\n*${place.oldRole}*`
		: place.formerInhabitants;
	const current = place.newRole
		? `${place.newInhabitants}\n\n*${place.newRole}*`
		: place.newInhabitants;
	return [
		"# Place",
		"",
		"## Description",
		place.description,
		"",
		"## Former Inhabitants",
		former,
		"",
		"## New Inhabitants",
		current,
		"",
		"## Adventure Hooks",
		place.adventureHooks,
	].join("\n");
}

function factionToMarkdown(faction: Faction): string {
	return [
		`# ${faction.name}`,
		"",
		labelled("Type", faction.type, faction.typeDescription),
		labelled("Trait", faction.trait, faction.traitDescription),
		labelled("Goal", faction.goal, faction.goalDescription),
		labelled("Ally", faction.ally, faction.allyDescription),
		labelled("Enemy", faction.enemy, faction.enemyDescription),
	].join("\n");
}

function dungeonRoomToMarkdown(room: DungeonRoom, index: number): string {
	const parts: string[] = [];
	parts.push(`### Room ${index + 1}: ${room.role}`);
	parts.push("");
	parts.push(line("Room", room.room));
	parts.push(line("Detail", room.roomDetail));
	parts.push(line("Usage", room.usage));
	parts.push(line("Decay", room.degreeOfDecay));
	parts.push(line("Added", room.addedParts));
	if (room.caveDescription) {
		parts.push(line("Cave", room.caveDescription));
	}
	if (room.entranceDescription) {
		parts.push(line("Entrance", room.entranceDescription));
	}
	if (room.guardianName) {
		const alignment = room.guardianAlignment ? ` (${room.guardianAlignment})` : "";
		parts.push(`**Guardian:** ${room.guardianName}${alignment} — ${room.guardianDesc}`);
	}
	if (room.puzzleIdea) {
		parts.push(line("Puzzle / Riddle", room.puzzleIdea));
	}
	if (room.npcConcept) {
		parts.push(line("NPC", room.npcConcept));
	}
	if (room.trapSetback) {
		parts.push(line("Trap / Setback", room.trapSetback));
	}
	if (room.climaxDescription) {
		const label = room.climaxType === "boss" ? "Boss Encounter" : "Challenge";
		parts.push(line(label, room.climaxDescription));
	}
	if (room.rewardRevelation) {
		parts.push(line("Reward & Revelation", room.rewardRevelation));
	}
	return parts.join("\n");
}

function dungeonToMarkdown(dungeon: Dungeon): string {
	const parts: string[] = [];
	parts.push(`# ${dungeon.name}`);
	parts.push(`_${dungeon.environment}_`);
	parts.push("");
	parts.push(`**Old Inhabitants:** ${dungeon.oldInhabitants} (${dungeon.oldAlignment})`);
	parts.push(`**New Inhabitants:** ${dungeon.newInhabitants} (${dungeon.newAlignment})`);
	parts.push("");
	dungeon.rooms.forEach((room, index) => {
		parts.push(dungeonRoomToMarkdown(room, index));
		parts.push("");
	});
	return parts.join("\n").trimEnd();
}
