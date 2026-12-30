/** Place Finder generator. */

import { Place } from "../types";
import { generateBuildingName } from "../data/names";
import {
	PLACE_ADVENTURE_HOOKS,
	PLACE_ATTITUDES,
	PLACE_NATURAL_FEATURES,
	PLACE_NEW_IDENTITY_ROLES,
	PLACE_NEW_TEMPLATES,
	PLACE_OLD_IDENTITY_ROLES,
	PLACE_REASONS,
	PLACE_REMAINS,
	PLACE_RUIN_STATUS,
	PLACE_SPECIALS,
	PLACE_STORY_TEMPLATES,
	PLACE_STRUCTURES,
	PLACE_TEMPLATES,
	PLACE_LOCATION_TYPES,
} from "../data/places";
import { fillTemplate, pick, tidyText } from "../util/random";

/** Roll a complete place with layered lore. */
export function generatePlace(): Place {
	const description = fillTemplate(pick(PLACE_TEMPLATES), {
		location_type: pick(PLACE_LOCATION_TYPES),
		structure: pick(PLACE_STRUCTURES),
		ruin_status: pick(PLACE_RUIN_STATUS),
		natural_feature: pick(PLACE_NATURAL_FEATURES),
	});

	const oldName = generateBuildingName("fantasy");
	const oldRole = pick(PLACE_OLD_IDENTITY_ROLES);
	const newName = generateBuildingName("fantasy");
	const newRole = pick(PLACE_NEW_IDENTITY_ROLES);
	const special = pick(PLACE_SPECIALS);

	const formerInhabitants = fillTemplate(pick(PLACE_STORY_TEMPLATES), {
		inhabitants: oldName,
		reason: pick(PLACE_REASONS),
		remains: pick(PLACE_REMAINS),
	});

	const newInhabitants = fillTemplate(pick(PLACE_NEW_TEMPLATES), {
		inhabitants: newName,
		attitude: pick(PLACE_ATTITUDES),
		special,
	});

	const adventureHooks = fillTemplate(pick(PLACE_ADVENTURE_HOOKS), {
		inhabitants: newName,
		role: newRole,
		specials: special,
	});

	return {
		description: tidyText(description),
		formerInhabitants: tidyText(formerInhabitants),
		oldRole,
		newInhabitants: tidyText(newInhabitants),
		newRole,
		adventureHooks: tidyText(adventureHooks),
	};
}
