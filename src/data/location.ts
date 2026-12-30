/** Locations of taverns and shops. */

import { fillTemplate, pick } from "../util/random";

/** Wealth of a district. It decides which buildings, neighbors and surroundings fit. */
export type DistrictTier = "low" | "mid" | "high";

export interface LocationContext {
	text: string;
	tier: DistrictTier;
	district: string;
}

interface LocationTexts {
	templates: readonly string[];
	areas: Record<DistrictTier, readonly string[]>;
	surroundings: Record<DistrictTier, readonly string[]>;
	details: readonly string[];
	neighbors: Record<DistrictTier, readonly string[]>;
	lanes: readonly string[];
	streets: readonly string[];
}

const LOCATION: LocationTexts = {
	templates: [
		"Found in the {area}, amid {surroundings}. Right next door: {neighbors}.",
		"The door opens onto {street}, {detail}. Right next door: {neighbors}.",
		"Look for it in the {area}, {detail}. The street outside is {lane}.",
		"Look for it on {street}, {detail}. The street outside is {lane}.",
		"Somewhere in the {area}, {detail}. Its neighbors are {neighbors}.",
		"Somewhere in the {area}, amid {surroundings}. Its neighbors are {neighbors}, and the street outside is {lane}.",
		"On {street} in the {area}, {detail}. Across the way: {neighbors}.",
		"Hidden in the {area} among {surroundings}. The street outside is {lane}.",
		"You reach it by way of {street}, {detail}. Across the way: {neighbors}.",
		"Right in the middle of the {area}, {detail}. Across the way: {neighbors}.",
	],
	areas: {
		low: [
			"warehouse district", "slum ward", "docks district", "port district", "industrial district",
			"caravan ward", "adventurers quarter", "prison district", "graveyard ward", "tanners quarter",
			"forgotten ward", "catacomb quarter", "refugee ward", "executioners ward", "miners district",
			"gladiatorial ward", "fisherfolk quarter",
		],
		mid: [
			"residential district", "market district", "artisan quarter", "merchant district", "riverside district",
			"outer district", "craftsman ward", "civic ward", "theater ward", "university quarter", "temple ward",
			"old town", "military district", "entertainment ward", "brewers district", "healers quarter",
			"scribes ward", "lamplighters district", "garrison quarter", "harbor ward", "pilgrims quarter",
			"bellfounders district", "clockmakers quarter", "amphitheater district",
		],
		high: [
			"noble district", "royal quarter", "gardens district", "arcane ward", "silk quarter", "ivory district",
			"observatory ward", "embassy quarter", "diplomatic quarter",
		],
	},
	surroundings: {
		low: [
			"leaning gables and lines of drying laundry",
			"steep steps and houses stacked like crates",
			"warehouses with bricked-up windows",
			"workshops that hammer until well after dark",
			"taverns that never quite close",
			"half-finished houses and forgotten scaffolding",
			"stables, haylofts and wheelwrights",
			"crumbling archways and overgrown statues",
			"moss-covered walls and trickling gutters",
			"squalid hovels and refuse-strewn gutters",
			"boarded-up windows and flickering lamps",
			"smoking chimneys and clattering machinery",
			"barricaded alleys and watchful guard posts",
			"flooded cellars and sagging rooftops",
			"soot-stained brickwork and cramped courtyards",
			"weathered tombstones and twisted yew trees",
		],
		mid: [
			"bakeries, barbers and open front doors",
			"tidy front gardens and freshly painted shutters",
			"workshops that hammer until well after dark",
			"taverns that never quite close",
			"schoolyards and noisy pigeon lofts",
			"bookbinders, instrument makers and quiet courtyards",
			"market stalls that have slowly turned into houses",
			"stables, haylofts and wheelwrights",
			"rows of identical doors in different colors",
			"rain barrels, vegetable patches and suspicious geese",
			"crooked stairways and window boxes full of herbs",
			"canal-side paths and arched stone bridges",
			"festooned balconies and colorful awnings",
			"echoing arcades and shuttered windows",
		],
		high: [
			"high walls with broken glass on top",
			"elegant colonnades and marble fountains",
			"grand plazas and tall clock towers",
			"pristine hedgerows and wrought-iron gates",
			"silk-draped balconies and gilded statues",
			"crystal lanterns and mosaic-covered walls",
			"ivory towers and manicured hedge mazes",
			"brass-plated doors and polished granite steps",
			"private gardens and servants in a hurry",
			"coach houses that are larger than most homes",
		],
	},
	details: [
		"two doors down from a public well",
		"where the street narrows to the width of a cart",
		"behind a row of plane trees",
		"just inside the eastern gate",
		"at the bottom of a flight of uneven steps",
		"opposite a theater without a roof",
		"where the ox carts turn around",
		"next to a bridge that no longer crosses anything",
		"in the bend of a covered stream",
		"between a bell foundry and a school",
		"above an old cistern",
		"at a corner where five streets meet",
		"in a courtyard with only one entrance",
		"right under the arches of the grain market",
		"one street behind the parade ground",
		"with a view of the old execution grounds",
		"at the foot of a crumbling watchtower",
		"beneath the arches of an ancient aqueduct",
		"beside a stagnant canal",
		"in the shadow of the great cathedral",
		"tucked between two rival guild halls",
		"within earshot of the foundries",
		"built against the old city wall",
		"near the creaking gallows",
		"beneath a footbridge that connects two towers",
		"at the end of a dead-end alley",
		"behind a statue whose name has been scratched out",
		"where the street lamps are always lit first",
		"next to a gate that is only opened for funerals",
		"at the top of a hill too steep for carts",
		"beside a fountain that has run dry",
		"across from a house with no door",
	],
	neighbors: {
		low: [
			"a candlemaker who works at night and a shuttered puppet theater",
			"a retired ship's cook who rents out rooms and a very small zoo",
			"a rope maker's yard and a chapel without a priest",
			"a cheese cellar with a guard dog and a matchmaker's office",
			"a mask carver and a storehouse full of unclaimed luggage",
			"a goat pen and the practice room of a brass band",
			"a midwife with a famous herb garden and a disused sentry box",
			"an overgrown cemetery and the tower of a reclusive astronomer",
			"a noisy fish market and the hall of the shipwrights",
			"an illegal fighting pit beneath a laundry and a dwarven brewery",
			"a smoky forge and a halfling's pie shop",
			"the barracks of the city watch and a secret meeting-house of thieves",
			"a kennel that breeds war-mastiffs and a pawnshop",
			"a mushroom cellar and a house that burned down last winter",
			"a halfling gambling den and a very discreet barber",
		],
		mid: [
			"a clubhouse of unemployed heralds and a bakery",
			"a school for falconers and a house that has been for sale for ten years",
			"a candlemaker who works at night and a shuttered puppet theater",
			"an office for lost property and a cartographer who never leaves the house",
			"a midwife with a famous herb garden and a disused sentry box",
			"a fletcher's workshop and a shrine to the god of travelers",
			"a smoky forge and a halfling's pie shop",
			"a library watched by silent monks and the studio of a blind sculptor",
			"a clockwork emporium run by gnomes and a dentist with a loud voice",
			"a temple with bells that never stop and the pawnshop of a retired adventurer",
			"a teahouse run by a dragonborn sage and a silk warehouse with armed guards",
			"a bathhouse heated by hot springs and the workshop of a half-orc glassblower",
			"a smithy that works only in silver and a quiet notary",
			"a granary guarded by scarecrows and a music school",
		],
		high: [
			"the crumbling mansion of a disgraced noble family and a public bathhouse",
			"a teahouse run by a dragonborn sage and a silk warehouse with armed guards",
			"the embassy of a distant elven kingdom and a newly built library",
			"a tattooist for the nobility and a tearoom full of scholars",
			"a perfumery and the stables of an elite griffon-riding unit",
			"a private museum that is always closed and the home of a retired general",
			"an opera singer who practices at dawn and a bank without a sign",
			"the walled garden of a dryad oracle and a dealer in antique mirrors",
			"a duchess's winter residence and a school for diplomats",
			"a portrait painter with a long waiting list and a very old wine cellar",
		],
	},
	lanes: [
		"blocked by a cart with a broken axle",
		"crisscrossed by washing lines",
		"swept clean every morning by somebody nobody has ever seen",
		"full of children playing siege",
		"noisy with the hammering of coopers",
		"damp and smelling of river water",
		"decorated for a festival that ended weeks ago",
		"lined with benches full of old card players",
		"torn open for repairs that never seem to end",
		"guarded by a goose with a bad temper",
		"patrolled by the city watch in gleaming breastplates",
		"echoing with the melody of a street musician",
		"illuminated by drifting motes of magical light",
		"slick with something that leaks from a nearby alchemist's shop",
		"hung with fluttering prayer flags",
		"watched by a flock of crows",
		"paved with mismatched mosaic tiles",
		"filled with the smell of roasting meat",
		"covered by a mist that never quite lifts",
		"busy with messengers carrying sealed scrolls",
		"watched by silent figures in dark cloaks",
		"carpeted with petals from the flower boxes above",
		"humming with a low, rhythmic sound from below ground",
		"sticky with spilled mead from a broken barrel",
		"dotted with puddles that reflect a different sky",
		"strewn with torn love letters",
		"buzzing with a dozen different languages",
		"covered in chalk drawings by the children of the quarter",
		"ankle-deep in water from a burst cistern",
		"lined with cages full of songbirds",
		"strewn with gears and springs from a collapsed automaton",
		"covered in a thin layer of frost, even in summer",
		"lit by dozens of prayer candles",
	],
	streets: [
		"Butterchurn Lane", "Three Steps Down", "Widow's Bend", "Copperpot Street", "Foxglove Row",
		"Old Toll Road", "Kettlemaker's Hill", "Sparrow Steps", "Cinder Lane", "Halfpenny Bridge",
		"Miller's Turn", "Mousehole Passage", "Turnip Square", "Lower Bell Street", "Upper Bell Street",
		"Hushabye Lane", "Barrel Run", "Weaver's Knot", "Thimble Court", "Long Shadow Street", "Nettle Path",
		"Cobbler's Mile", "Rooster Gate", "Plum Tree Close", "Salt Stairs", "Anvil Street", "Two Moons Lane",
		"Juggler's Corner", "Pepper Wharf", "Wagon Loop", "Owl Yard", "Broken Wheel Road", "Lute Street",
		"Hedgehog Walk", "Mortar Row", "Sunday Street", "Goosefeather Lane", "Windlass Way", "Inkwell Alley",
		"Lost Boot Lane", "Crooked Mile", "Copper Kettle Lane", "Griffin's Perch", "Bellwether Row",
		"Deadman's Stile", "Ropewalk", "Hangman's Arch", "Dewpond Lane", "Crow's End", "Blind Court",
		"Tallow Street", "Ferryman's Stairs", "Pigeon Walk", "Saltpetre Lane", "Lantern Yard", "Pickle Alley",
		"Splinter Bridge", "Needle Street", "Potter's Croft", "Wheat Sheaf Alley", "Chandler's Wynd",
		"Blackpowder Lane", "Chime Street", "Ragpicker's Row", "Coalbrook Lane", "Loom Street", "Glazier's Court",
		"Oyster Row", "Tumbler's Yard", "Minstrel's Passage", "Leadenhall Way", "Curfew Street", "Bone Lane",
		"Welldark Road", "Eel Pie Close", "Snuffbox Lane", "Gin Alley", "Honeysuckle Court", "Pewter Lane",
		"Harpstring Row", "Briar Lane", "Pilgrim's Rest", "Watchman's Way", "Thrushcross Avenue",
	],
};

/**
 * Generate a location together with its district tier and label.
 *
 * The district decides which surroundings and neighbors fit. Sentence and label
 * use the same district and street.
 */
export function getRandomLocationWithContext(): LocationContext {
	const districts = (Object.keys(LOCATION.areas) as DistrictTier[]).flatMap((tier) =>
		LOCATION.areas[tier].map((area) => ({ area, tier }))
	);
	const { area, tier } = pick(districts);
	const street = pick(LOCATION.streets);

	const text = fillTemplate(pick(LOCATION.templates), {
		area,
		street,
		surroundings: pick(LOCATION.surroundings[tier]),
		detail: pick(LOCATION.details),
		neighbors: pick(LOCATION.neighbors[tier]),
		lane: pick(LOCATION.lanes),
	});

	return { text, tier, district: `in the ${area}, on ${street}` };
}

/** Usually the given tier, in one of five cases another one as a surprise. */
export function pickBuildingTier(tier: DistrictTier): DistrictTier {
	const others = (["low", "mid", "high"] as DistrictTier[]).filter((other) => other !== tier);
	return Math.random() < 0.8 ? tier : pick(others);
}
