/** Tavern Builder generator. */

import { Genre, Tavern } from "../types";
import { generateBuildingName } from "../data/names";
import { getRandomLocationWithContext } from "../data/location";
import {
	TAVERN_BUILDING_TYPES_BY_TIER,
	TAVERN_DESC_WORDS,
	TAVERN_DESCRIPTION_TEMPLATES,
	TAVERN_RUMOR_TEMPLATES,
	TAVERN_RUMOR_WORDS,
	TAVERN_SIZES_BY_TIER,
	TAVERN_UNIQUE_TEMPLATES,
	TAVERN_UNIQUE_WORDS,
	Template,
} from "../data/tavern";
import { capitalize, chance, fixFirstArticle, pick, tidyText } from "../util/random";

function pickWords(keys: readonly string[], lists: Record<string, readonly string[]>): string[] {
	return keys.map((key) => {
		const list = lists[key];
		return list && list.length ? pick(list) : `[${key}]`;
	});
}

function fillWords(template: string, words: readonly string[]): string {
	let index = 0;
	return template.replace(/%s/g, () => words[index++] ?? "");
}

/** Fill a template with fresh random words for each placeholder. */
function doRandomStuff(templates: readonly Template[], lists: Record<string, readonly string[]>): string {
	const td = pick(templates);
	const words = pickWords(td.keys, lists);
	return fillWords(td.template, words);
}

/** Roll a complete tavern for the given name genre. */
export function generateTavern(genre: Genre): Tavern {
	const loc = getRandomLocationWithContext();

	// Filter building type and size to match the district (20% wildcard).
	const descWords: Record<string, readonly string[]> = { ...TAVERN_DESC_WORDS };
	if (!chance(0.2)) {
		descWords.size = TAVERN_SIZES_BY_TIER[loc.tier];
		descWords.buildingType = TAVERN_BUILDING_TYPES_BY_TIER[loc.tier];
	}

	const description = doRandomStuff(TAVERN_DESCRIPTION_TEMPLATES, descWords);

	const uniqueTemplate = pick(TAVERN_UNIQUE_TEMPLATES);
	const uniqueWords = pickWords(uniqueTemplate.keys, TAVERN_UNIQUE_WORDS);
	const uniqueFixed = fixFirstArticle(uniqueTemplate.template, uniqueWords);
	const unique = capitalize(fillWords(uniqueFixed, uniqueWords));

	const rumorTemplate = pick(TAVERN_RUMOR_TEMPLATES);
	const rumorWords = pickWords(rumorTemplate.keys, TAVERN_RUMOR_WORDS);
	const rumorFixed = fixFirstArticle(rumorTemplate.template, rumorWords);
	const rumor = fillWords(rumorFixed, rumorWords);

	return {
		name: generateBuildingName(genre),
		district: loc.district,
		location: loc.text,
		description: tidyText(description),
		unique: tidyText(unique),
		rumor: tidyText(rumor),
	};
}
