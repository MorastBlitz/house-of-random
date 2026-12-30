/** Faction Builder generator. */

import { Faction, Genre } from "../types";
import { generateBuildingName } from "../data/names";
import {
	ALLY_THEMES,
	ENEMY_THEMES,
	EntryMap,
	FACTION_ALLIES,
	FACTION_ENEMIES,
	FACTION_GOALS,
	FACTION_TRAITS,
	FACTION_TYPES,
	GOAL_THEMES,
	ThemeMap,
	TRAIT_THEMES,
	TYPE_THEMES,
} from "../data/factions";
import { pick } from "../util/random";

interface PickedEntry {
	key: string;
	description: string;
}

/**
 * Pick a random entry, preferring theme-compatible ones.
 *
 * 70% of the time a compatible entry is chosen; otherwise the full pool is
 * used for variety. An entry whose theme entry is missing or `null` is
 * compatible with every theme.
 */
function pickThemed(pool: EntryMap, themeMap: ThemeMap, targetTheme: string): PickedEntry {
	const compatible: EntryMap = {};
	for (const key of Object.keys(pool)) {
		const themes = themeMap[key];
		if (themes === undefined || themes === null || themes.includes(targetTheme)) {
			compatible[key] = pool[key];
		}
	}

	const source = Object.keys(compatible).length > 0 && Math.random() < 0.7 ? compatible : pool;
	const key = pick(Object.keys(source));
	return { key, description: source[key] };
}

/** Roll a complete faction for the given name genre. */
export function generateFaction(genre: Genre): Faction {
	const name = generateBuildingName(genre);

	const typePool = FACTION_TYPES[genre];
	const typeKey = pick(Object.keys(typePool));
	const typeTheme = TYPE_THEMES[typeKey] ?? "general";

	const trait = pickThemed(FACTION_TRAITS[genre], TRAIT_THEMES, typeTheme);
	const goal = pickThemed(FACTION_GOALS[genre], GOAL_THEMES, typeTheme);
	const ally = pickThemed(FACTION_ALLIES[genre], ALLY_THEMES, typeTheme);

	let enemy = pickThemed(FACTION_ENEMIES[genre], ENEMY_THEMES, typeTheme);
	let retries = 20;
	while (enemy.key === ally.key && retries-- > 0) {
		enemy = pickThemed(FACTION_ENEMIES[genre], ENEMY_THEMES, typeTheme);
	}

	return {
		name,
		type: typeKey,
		typeDescription: typePool[typeKey],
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
