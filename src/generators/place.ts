/** Place Finder generator. */

import { Place } from "../types";
import { PLACE } from "../data/places";
import { fillTemplate, pick, pickFitting, pickText, tidyText } from "../util/random";

/** Roll a complete place with layered lore. */
export function generatePlace(): Place {
	const where = pickFitting(PLACE.wheres, []);
	const tags = typeof where === "string" ? [] : where.tags ?? [];
	const kind = pick(PLACE.kinds);

	const description = fillTemplate(pick(PLACE.descriptions), {
		where: typeof where === "string" ? where : where.text,
		verb: kind.verb,
		status: pickText(kind.status, tags),
		name: pick(kind.names),
		detail: pick(kind.details),
	});

	const oldRole = pick(PLACE.oldRoles);
	const newRole = pickText(PLACE.newRoles, tags);
	const special = pick(PLACE.specials);

	const formerInhabitants = fillTemplate(pick(PLACE.stories), {
		role: oldRole,
		reason: pick(PLACE.reasons),
		remains: pick(PLACE.remains),
	});

	const newInhabitants = fillTemplate(pick(PLACE.newcomers), {
		role: newRole,
		attitude: pick(PLACE.attitudes),
		special,
	});

	// The hook mentions the special for the second time: "the crystal", not "a crystal".
	const adventureHooks = fillTemplate(pickText(PLACE.hooks, tags), {
		role: newRole,
		special: special.replace(/^an? /, "the "),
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
