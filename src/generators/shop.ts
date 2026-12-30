/** Shop Builder generator. */

import { Genre, Shop } from "../types";
import { generateBuildingName } from "../data/names";
import { getRandomLocationWithContext } from "../data/location";
import { SHOP } from "../data/shop";
import { chance, fillTemplate, pick, tidyText } from "../util/random";

/** Roll a complete shop for the given name genre. */
export function generateShop(genre: Genre): Shop {
	const type = pick(SHOP.goods.flatMap((goods) => goods.types));
	const goods = SHOP.goods.find((entry) => entry.types.includes(type)) ?? SHOP.goods[0];

	const loc = getRandomLocationWithContext();

	// Usually a building that matches the district, in one of five cases an unusual one.
	const [size, building] = chance(0.8)
		? [pick(SHOP.sizes[loc.tier]), pick(SHOP.buildings[loc.tier])]
		: pick(SHOP.specials);

	const buildingDescription = fillTemplate(pick(SHOP.exteriors), {
		size,
		building,
		feature: pick(SHOP.features),
	});

	const interiorDescription = fillTemplate(pick(SHOP.insides), {
		light: pick(SHOP.lights),
		interior: pick(SHOP.interiors),
	});

	const adjective = chance(0.5) ? `${pick(goods.adjectives)} ` : "";
	const property = pick(chance(0.7) ? goods.properties : SHOP.general);
	const specialItem = fillTemplate(pick(SHOP.offers), {
		item: `a ${adjective}${pick(goods.items)} that ${property}`,
	});

	return {
		name: generateBuildingName(genre),
		location: loc.text,
		type,
		size,
		buildingDescription: tidyText(buildingDescription),
		interiorDescription: tidyText(interiorDescription),
		specialItem: tidyText(specialItem),
	};
}
