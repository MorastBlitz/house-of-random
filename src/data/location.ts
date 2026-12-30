/**
 * Location generator for buildings (taverns, shops).
 * Ported from `builder/location.php` (original: House of Random).
 * Some entries were rewritten for this plugin and differ from the web app.
 */

import { pick } from "../util/random";

export type DistrictTier = "low" | "mid" | "high";

export interface LocationContext {
	text: string;
	tier: DistrictTier;
	district: string;
}

interface LocationTemplate {
	template: string;
	keys: readonly string[];
}

const LOCATION_TEMPLATES: readonly LocationTemplate[] = [
	{ template: "Found in the %s, amid %s. Right next door: %s.", keys: ["areaType", "surroundings", "neighbors"] },
	{ template: "The door opens onto %s, %s. Right next door: %s.", keys: ["streetName", "locationDetail", "neighbors"] },
	{ template: "Look for it in the %s, %s. The lane in front is %s.", keys: ["areaType", "locationDetail", "externalDetail"] },
	{ template: "Look for it on %s, %s. The lane in front is %s.", keys: ["streetName", "locationDetail", "externalDetail"] },
	{ template: "Somewhere in the %s, %s. It shares a wall with %s.", keys: ["areaType", "locationDetail", "neighbors"] },
	{ template: "Somewhere in the %s, %s. It shares a wall with %s, and the lane in front is %s.", keys: ["areaType", "locationDetail", "neighbors", "externalDetail"] },
	{ template: "On %s in the %s, %s. Across the way: %s.", keys: ["streetName", "areaType", "locationDetail", "neighbors"] },
	{ template: "Hidden in the %s among %s. The lane in front is %s.", keys: ["areaType", "surroundings", "externalDetail"] },
	{ template: "You reach it by way of %s, %s. Across the way: %s.", keys: ["streetName", "locationDetail", "neighbors"] },
	{ template: "Right in the middle of the %s, %s. Across the way: %s.", keys: ["areaType", "locationDetail", "neighbors"] },
];

const LOCATION_WORDS: Record<string, readonly string[]> = {
	areaType: [
		"residential district", "warehouse district", "slum ward", "theater ward", "adventurers quarter",
		"caravan ward", "market district", "temple ward", "university quarter", "noble district",
		"civic ward", "arcane ward", "industrial district", "artisan quarter", "merchant district",
		"riverside district", "port district", "gardens district", "old town", "royal quarter",
		"craftsman ward", "docks district", "suburban area", "military district", "embassy quarter",
		"entertainment ward", "prison district", "graveyard ward", "tanners quarter", "brewers district",
		"forgotten ward", "catacomb quarter", "amphitheater district", "healers quarter", "scribes ward",
		"diplomatic quarter", "lamplighters district", "refugee ward", "garrison quarter", "harbor ward",
		"miners district", "pilgrims quarter", "executioners ward", "silk quarter", "bellfounders district",
		"gladiatorial ward", "fisherfolk quarter", "ivory district", "observatory ward", "clockmakers quarter",
	],
	surroundings: [
		"leaning gables and lines of drying laundry", "bakeries, barbers and open front doors", "steep steps and houses stacked like crates", "warehouses with bricked-up windows", "tidy front gardens and freshly painted shutters",
		"workshops that hammer until well after dark", "taverns that never quite close", "high walls with broken glass on top", "schoolyards and noisy pigeon lofts", "half-finished houses and forgotten scaffolding",
		"bookbinders, instrument makers and quiet courtyards", "market stalls that have slowly turned into houses", "stables, haylofts and wheelwrights", "rows of identical doors in different colors", "rain barrels, vegetable patches and suspicious geese",
		"crumbling archways and overgrown statues", "fog-shrouded alleys and gargoyle-adorned rooftops", "elegant colonnades and marble fountains", "crooked stairways and hanging gardens", "moss-covered walls and trickling gutters",
		"squalid hovels and refuse-strewn gutters", "grand plazas and towering clock-spires", "labyrinthine passages and echoing tunnels", "boarded-up windows and flickering gaslamps", "pristine hedgerows and wrought-iron gates",
		"smoke-belching chimneys and clattering machinery", "canal-side paths and arched stone bridges", "overgrown ruins and wild thickets", "barricaded streets and watchful guard posts", "silk-draped balconies and gilded statues",
		"flooded cellars and sagging rooftops", "crystal lanterns and mosaic-covered walls", "rattling drawbridges and murky moats", "ivory towers and manicured hedge mazes", "soot-stained brickwork and cramped courtyards",
		"cobweb-draped archways and sunken foundations", "elevated walkways and subterranean passages", "abandoned shrines and toppled obelisks", "festooned balconies and colorful awnings", "brass-plated doors and polished granite steps",
		"weathered tombstones and twisted yew trees", "echoing arcades and shuttered windows",
	],
	streetName: [
		"Butterchurn Lane", "Three Steps Down", "Widow's Bend", "Copperpot Street", "Foxglove Row",
		"Old Toll Road", "Kettlemaker's Hill", "Sparrow Steps", "Cinder Lane", "Halfpenny Bridge",
		"Miller's Turn", "Mousehole Passage", "Turnip Square", "Lower Bell Street", "Upper Bell Street",
		"Hushabye Lane", "Barrel Run", "Weaver's Knot", "Thimble Court", "Long Shadow Street",
		"Nettle Path", "Cobbler's Mile", "Rooster Gate", "Plum Tree Close", "Salt Stairs",
		"Anvil Street", "Two Moons Lane", "Juggler's Corner", "Pepper Wharf", "Wagon Loop",
		"Owl Yard", "Broken Wheel Road", "Lute Street", "Hedgehog Walk", "Mortar Row",
		"Sunday Street", "Goosefeather Lane", "Windlass Way", "Inkwell Alley", "Lost Boot Lane",
		"Crooked Mile", "Copper Kettle Lane", "Griffin's Perch", "Bellwether Row", "Deadman's Stile",
		"Ropewalk", "Hangman's Arch", "Dewpond Lane", "Crow's End", "Blind Court",
		"Tallow Street", "Ferryman's Stairs", "Pigeon Walk", "Saltpetre Lane", "Lantern Yard",
		"Pickle Alley", "Splinter Bridge", "Needle Street", "Potter's Croft", "Wheat Sheaf Alley",
		"Chandler's Wynd", "Blackpowder Lane", "Chime Street", "Ragpicker's Row", "Coalbrook Lane",
		"Loom Street", "Glazier's Court", "Oyster Row", "Tumbler's Yard", "Minstrel's Passage",
		"Leadenhall Way", "Curfew Street", "Bone Lane", "Welldark Road", "Eel Pie Close",
		"Snuffbox Lane", "Gin Alley", "Honeysuckle Court", "Pewter Lane", "Harpstring Row",
		"Briar Lane", "Pilgrim's Rest", "Watchman's Way", "Thrushcross Avenue",
	],
	locationDetail: [
		"two doors down from a public well", "where the street narrows to the width of a cart", "behind a row of plane trees", "just inside the eastern gate", "at the bottom of a flight of uneven steps",
		"opposite a theater without a roof", "where the ox carts turn around", "next to a bridge that no longer crosses anything", "in the bend of a covered stream", "between a bell foundry and a school",
		"above an old cistern", "at a corner where five streets meet", "in a courtyard with only one entrance", "right under the arches of the grain market", "one street behind the parade ground",
		"overlooking the old execution grounds", "at the foot of a crumbling watchtower", "beneath the shadow of an ancient aqueduct", "beside a stagnant canal", "atop a windswept hill overlooking the harbor",
		"in the lee of the great cathedral", "tucked between two rival guild halls", "hidden behind a cascading waterfall", "at the edge of the whispering woods", "perched on the rim of a deep chasm",
		"along the banks of the serpentine river", "within earshot of the clanging foundries", "nestled against the old city wall", "at the center of a labyrinthine bazaar", "near the creaking gallows on Gallows Hill",
		"beneath a sky-bridge connecting two towers", "in the shadow of a petrified giant's skeleton", "on a floating platform moored to the docks", "at a dizzying height within a cliff-face", "along a precarious rope-bridge spanning a gorge",
		"beside a steaming geothermal vent", "amidst the wreckage of a fallen airship", "within a hollowed-out colossal tree stump", "at the convergence of three ley lines", "on an island in the middle of the harbor",
		"beneath the bleachers of the grand arena", "in the overgrown courtyard of a ruined manor", "behind a false wall in the old catacombs", "at the end of a forgotten pier", "deep within a canyon carved by a vanished river",
		"beside the glowing pool of a moonwell", "on a terrace carved into the mountainside", "within a bubble of magically sustained air underwater",
	],
	neighbors: [
		"a candlemaker who works at night and a shuttered puppet theater", "a retired ship's cook who rents out rooms and a very small zoo", "a clubhouse of unemployed heralds", "a rope maker's yard and a chapel without a priest", "a cheese cellar with a guard dog and a matchmaker's office",
		"a school for falconers and a house that has been for sale for ten years", "a mask carver and a storehouse full of unclaimed luggage", "a goat pen and the practice room of a brass band", "an office for lost property and a cartographer who never leaves the house", "a midwife with a famous herb garden and a disused sentry box",
		"an overgrown cemetery guarded by stone gargoyles and the tower of a reclusive astronomer", "a bustling fish market and the ornate guildhall of the Shipwrights' League", "the crumbling mansion of a disgraced noble family and a public bathhouse", "a fletcher's workshop overflowing with arrow shafts and a shrine to the god of travelers", "an illegal fighting pit hidden beneath a laundromat and a dwarven-run brewery",
		"the smoke-belching forge of a tiefling blacksmith named Vorash and a halfling pie shop", "a library of forbidden tomes watched by silent monks and the studio of a blind sculptor", "the barracks of the city watch and a secret meeting-house for a thieves' guild", "a vivisectionist's laboratory emanating faint screams and a gnome-run clockwork emporium", "the overgrown ruins of a druidic circle and a kennel breeding war-mastiffs",
		"a gilded temple with perpetually ringing bells and the pawnshop of a retired adventurer", "a silk warehouse patrolled by armed mercenaries and a teahouse run by a dragonborn sage", "the charred remains of a witch's cottage and a newly built lending library", "a subterranean mushroom farm and the embassy of a distant elven kingdom", "a bathhouse heated by natural hot springs and the workshop of a half-orc glassblower",
		"a dovecote-turned-laboratory for homunculus breeding and a halfling-run gambling den", "the singing grove of a dryad oracle and a smithy specializing in silvered weapons", "a towering granary guarded by scarecrow constructs and the studio of a tattooist for the nobility", "the electrified cage of a captured storm serpent and a quiet tearoom frequented by scholars", "a perfumery distilled from rare jungle flowers and the barracks of an elite griffon-riding unit",
	],
	externalDetail: [
		"blocked by a cart with a broken axle", "so narrow that the roofs touch overhead", "swept clean every morning by somebody nobody has ever seen", "full of children playing siege", "noisy with the hammering of coopers",
		"damp and smelling of river water", "decorated for a festival that ended weeks ago", "lined with benches full of old card players", "torn open for repairs that never seem to end", "guarded by a goose with a bad temper",
		"patrolled by city watch in gleaming breastplates", "echoing with the haunting melody of a street musician", "illuminated by drifting motes of magical light", "slick with an oily substance leaking from a nearby alchemist's shop", "adorned with fluttering prayer flags",
		"constantly shadowed by a circling flock of crows", "paved with mismatched mosaic tiles of uncertain origin", "permeated by the mouthwatering aroma of roasting meat", "shrouded in an unnatural, clinging mist", "bustling with messengers carrying wax-sealed scrolls",
		"watched by silent figures in dark cloaks", "carpeted with fallen petals from overhanging flower boxes", "resonating with a low, rhythmic thrumming from below ground", "sticky with spilled mead from a broken barrel", "dotted with puddles reflecting a sky that does not match the one above",
		"strewn with discarded love letters and broken signet rings", "buzzing with the chatter of a hundred different languages", "covered in chalk glyphs drawn by street urchins", "filled with the metallic tang of freshly-spilled magic residue", "flooded ankle-deep with water from a burst cistern",
		"lined with cages holding exotic birds from faraway lands", "strewn with gears and springs from a collapsed automaton", "covered in a thin layer of frost even in summer", "flickering with the light of dozens of prayer candles",
	],
};

const AREA_TYPE_TIERS: Record<string, DistrictTier> = {
	// Low-tier: poor, industrial, dangerous
	"warehouse district": "low", "slum ward": "low", "docks district": "low",
	"port district": "low", "industrial district": "low", "caravan ward": "low",
	"adventurers quarter": "low", "prison district": "low", "graveyard ward": "low",
	"tanners quarter": "low", "forgotten ward": "low", "catacomb quarter": "low",
	"refugee ward": "low", "executioners ward": "low", "miners district": "low",
	"gladiatorial ward": "low", "fisherfolk quarter": "low",
	// Mid-tier: ordinary, respectable
	"residential district": "mid", "market district": "mid", "artisan quarter": "mid",
	"merchant district": "mid", "riverside district": "mid", "suburban area": "mid",
	"craftsman ward": "mid", "civic ward": "mid", "theater ward": "mid",
	"university quarter": "mid", "temple ward": "mid", "old town": "mid",
	"military district": "mid", "entertainment ward": "mid", "brewers district": "mid",
	"healers quarter": "mid", "scribes ward": "mid", "lamplighters district": "mid",
	"garrison quarter": "mid", "harbor ward": "mid", "pilgrims quarter": "mid",
	"bellfounders district": "mid", "clockmakers quarter": "mid", "embassy quarter": "mid",
	"amphitheater district": "mid", "diplomatic quarter": "mid",
	// High-tier: wealthy, elite, prestigious
	"noble district": "high", "royal quarter": "high", "gardens district": "high",
	"arcane ward": "high", "silk quarter": "high", "ivory district": "high",
	"observatory ward": "high",
};

function pickWord(key: string, words: Record<string, readonly string[]>): string {
	const list = words[key];
	if (!list || list.length === 0) {
		return `[${key}]`;
	}
	return pick(list);
}

/** Generate a plain random location description string. */
export function getRandomLocation(): string {
	const template = pick(LOCATION_TEMPLATES);
	const replacements = template.keys.map((key) => pickWord(key, LOCATION_WORDS));
	return sprintf(template.template, replacements);
}

/**
 * Generate a location together with its district tier and label.
 *
 * The area type and street name are pinned so the sentence and the district
 * label stay consistent, matching `getRandomLocationWithContext()` in PHP.
 */
export function getRandomLocationWithContext(): LocationContext {
	const areaType = pick(LOCATION_WORDS.areaType);
	const tier = AREA_TYPE_TIERS[areaType] ?? "mid";
	const street = pick(LOCATION_WORDS.streetName);

	const district = `in the ${areaType}, on ${street}`;

	const template = pick(LOCATION_TEMPLATES);
	const pinned: Record<string, readonly string[]> = {
		...LOCATION_WORDS,
		areaType: [areaType],
		streetName: [street],
	};
	const replacements = template.keys.map((key) => pickWord(key, pinned));
	const text = sprintf(template.template, replacements);

	return { text, tier, district };
}

/** Minimal `sprintf`-style helper for the `%s` placeholders used above. */
function sprintf(template: string, replacements: readonly string[]): string {
	let index = 0;
	return template.replace(/%s/g, () => replacements[index++] ?? "");
}
