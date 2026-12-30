/** Faction Builder generator. */

import { Faction, Genre } from "../types";
import { EntryMap, FACTION, ThemeMap } from "../data/factions";
import { fillTemplate, pick } from "../util/random";

interface PickedEntry {
	key: string;
	description: string;
}

/**
 * Pick a random entry that suits the theme and contradicts none of the tags.
 * `exclude` lists names that are already taken, so that no faction is its own ally.
 */
function pickThemed(pool: EntryMap, themeMap: ThemeMap, theme: string, tags: readonly string[], exclude: readonly string[] = []): PickedEntry {
	const possible = Object.keys(pool).filter(
		(key) => !exclude.includes(key) && !(FACTION.not[key] ?? []).some((tag) => tags.includes(tag))
	);
	const suitable = possible.filter((key) => themeMap[key]?.includes(theme) ?? true);
	const key = pick(suitable.length > 0 ? suitable : possible);
	return { key, description: pool[key] };
}

function generateFactionName(genre: Genre): string {
	const lists = FACTION.names[genre];
	const words: Record<string, string> = {};
	for (const key of Object.keys(lists)) {
		words[key] = pick(lists[key]);
	}
	if (words.symbol) {
		words.symbol2 = pick(lists.symbol.filter((symbol) => symbol !== words.symbol));
	}
	return fillTemplate(words.templates, words);
}

/** Roll a complete faction for the given genre. */
export function generateFaction(genre: Genre): Faction {
	const type = pick(Object.keys(FACTION.types[genre]));
	const theme = FACTION.typeThemes[type] ?? "general";
	const typeTags = FACTION.typeTags[type] ?? [];

	const trait = pickThemed(FACTION.traits[genre], FACTION.traitThemes, theme, typeTags);
	const tags = [...typeTags, ...(FACTION.traitTags[trait.key] ?? [])];
	const goal = pickThemed(FACTION.goals[genre], FACTION.goalThemes, theme, tags);
	const ally = pickThemed(FACTION.allies[genre], FACTION.allyThemes, theme, tags, [type]);
	const enemy = pickThemed(FACTION.enemies[genre], FACTION.enemyThemes, theme, tags, [type, ally.key]);

	return {
		name: generateFactionName(genre),
		type,
		typeDescription: FACTION.types[genre][type],
		trait: trait.key,
		traitDescription: trait.description,
		goal: goal.key,
		goalDescription: goal.description,
		ally: ally.key,
		allyDescription: ally.description,
		enemy: enemy.key,
		enemyDescription: enemy.description,
	};
}
