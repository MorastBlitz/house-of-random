/** Tavern Builder generator. */

import { Genre, Tavern } from "../types";
import { generateBuildingName } from "../data/names";
import { getRandomLocationWithContext, pickBuildingTier } from "../data/location";
import { TAVERN } from "../data/tavern";
import { chance, fillTemplate, pick, pickText, tidyText } from "../util/random";

/** Either a being with its own sentence or a thing in a place that suits it. */
function rollUnique(): string {
	if (chance(0.12)) {
		return pick(TAVERN.uniqueBeings);
	}
	const group = pick(TAVERN.uniqueThings);
	return fillTemplate(pick(TAVERN.uniques), {
		adjective: pick(TAVERN.uniqueAdjectives),
		thing: pick(group.things),
		verb: group.verb,
		place: pick(group.places),
		action: pick(TAVERN.uniqueActions),
	});
}

function rollRumor(): string {
	const words: Record<string, string> = {};
	for (const key of Object.keys(TAVERN.words)) {
		words[key] = pick(TAVERN.words[key]);
	}
	words.building2 = pick(TAVERN.words.building.filter((building) => building !== words.building));
	return fillTemplate(pick(TAVERN.rumors), words);
}

/** Roll a complete tavern for the given name genre. */
export function generateTavern(genre: Genre): Tavern {
	const loc = getRandomLocationWithContext();

	// Size, building, roof and beds always come from the same tier.
	const tier = pickBuildingTier(loc.tier);
	const description = fillTemplate(pick(TAVERN.descriptions), {
		size: pick(TAVERN.sizes[tier]),
		building: pick(TAVERN.buildings[tier]),
		roof: pick(TAVERN.roofs[tier]),
		beds: pick(TAVERN.beds[tier]),
		feature: pick(TAVERN.features),
		state: pickText(TAVERN.states, [tier]),
		light: pick(TAVERN.lights),
		extra: pick(TAVERN.extras),
	});

	return {
		name: generateBuildingName(genre),
		district: loc.district,
		location: loc.text,
		description: tidyText(description),
		unique: tidyText(rollUnique()),
		rumor: tidyText(rollRumor()),
	};
}
