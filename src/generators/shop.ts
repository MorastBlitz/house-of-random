/** Shop Builder generator. */

import { Genre, Shop } from "../types";
import { generateBuildingName } from "../data/names";
import { getRandomLocationWithContext } from "../data/location";
import {
	SHOP_BUILDING_TYPES,
	SHOP_BUILDING_TYPES_BY_TIER,
	SHOP_EXTERIOR_TEMPLATES,
	SHOP_INTERIOR_TEMPLATES,
	SHOP_INSIDE_LIGHTING,
	SHOP_ITEM_ADJECTIVES,
	SHOP_ITEM_PROPERTIES,
	SHOP_ITEM_TEMPLATES,
	SHOP_ITEM_TYPES,
	SHOP_SIZES_BY_TIER,
	SHOP_TYPES,
	SHOP_UNIQUE_BUILDING_FEATURES,
	SHOP_UNIQUE_INTERIOR_FEATURES,
} from "../data/shop";
import { chance, fillTemplate, indefiniteArticle, pick, tidyText } from "../util/random";

/** Roll a complete shop for the given name genre. */
export function generateShop(genre: Genre): Shop {
	const selectedShopType = pick(SHOP_TYPES);

	const loc = getRandomLocationWithContext();

	let size: string;
	let buildingType: string;
	if (!chance(0.2)) {
		size = pick(SHOP_SIZES_BY_TIER[loc.tier]);
		buildingType = pick(SHOP_BUILDING_TYPES_BY_TIER[loc.tier]);
	} else {
		// Wildcard: draw from all tiers for surprising combinations.
		const allSizes = [
			...SHOP_SIZES_BY_TIER.low,
			...SHOP_SIZES_BY_TIER.mid,
			...SHOP_SIZES_BY_TIER.high,
		];
		size = pick(allSizes);
		buildingType = pick(SHOP_BUILDING_TYPES);
	}

	const buildingDescription = fillTemplate(pick(SHOP_EXTERIOR_TEMPLATES), {
		building_type: buildingType,
		unique_building_feature: pick(SHOP_UNIQUE_BUILDING_FEATURES),
	});

	const interiorDescription = fillTemplate(pick(SHOP_INTERIOR_TEMPLATES), {
		inside_lighting: pick(SHOP_INSIDE_LIGHTING),
		unique_interior_feature: pick(SHOP_UNIQUE_INTERIOR_FEATURES),
	});

	const adjective = pick(SHOP_ITEM_ADJECTIVES);
	const itemType = pick(SHOP_ITEM_TYPES);
	const property = pick(SHOP_ITEM_PROPERTIES);
	const useAdjective = chance(0.5);
	const composedItem = useAdjective
		? `${indefiniteArticle(adjective)} ${adjective} ${itemType} that ${property}`
		: `${indefiniteArticle(itemType)} ${itemType} that ${property}`;

	const specialItem = fillTemplate(pick(SHOP_ITEM_TEMPLATES), {
		unique_item: composedItem,
	});

	return {
		name: generateBuildingName(genre),
		location: loc.text,
		type: selectedShopType,
		size,
		buildingDescription: tidyText(buildingDescription),
		interiorDescription: tidyText(interiorDescription),
		specialItem: tidyText(specialItem),
	};
}
