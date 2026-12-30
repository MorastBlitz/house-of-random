/** Texts for the Shop Builder. */

import { DistrictTier } from "./location";

/** Goods that belong to certain shops, with adjectives and properties that suit them. */
interface Goods {
	types: readonly string[];
	adjectives: readonly string[];
	items: readonly string[];
	properties: readonly string[];
}

interface ShopTexts {
	sizes: Record<DistrictTier, readonly string[]>;
	buildings: Record<DistrictTier, readonly string[]>;
	/** Unusual buildings as pairs of size and building. */
	specials: ReadonlyArray<readonly string[]>;
	features: readonly string[];
	lights: readonly string[];
	interiors: readonly string[];
	exteriors: readonly string[];
	insides: readonly string[];
	offers: readonly string[];
	/** Properties that suit any item. */
	general: readonly string[];
	goods: readonly Goods[];
}

export const SHOP: ShopTexts = {
	sizes: {
		low: ["tiny", "small", "narrow", "cramped", "humble", "crooked", "low-ceilinged", "drafty"],
		mid: ["modest", "roomy", "sturdy", "two-storey", "comfortable", "sizable", "plain", "solid"],
		high: ["grand", "large", "stately", "majestic", "magnificent", "imposing", "exquisite", "elegant"],
	},
	buildings: {
		low: [
			"wooden shack", "weathered barn", "log cabin", "brick house", "cottage", "converted stable",
			"half-collapsed house", "old storefront", "timber house",
		],
		mid: [
			"half-timbered house", "stone house", "timber and brick house", "whitewashed house", "townhouse",
			"brick building", "former guildhall", "arcade building", "cobblestone building", "former chapel",
		],
		high: [
			"villa", "mansion", "manor house", "townhouse", "marble-columned hall", "gilded emporium",
			"domed rotunda", "crystal-roofed pavilion", "former palace",
		],
	},
	specials: [
		["narrow", "former lighthouse"],
		["round", "hollow stump of a giant tree"],
		["small", "converted windmill"],
		["spacious", "former bathhouse"],
		["lofty", "former griffin aerie"],
		["spacious", "druid-grown hall of living wood"],
		["narrow", "mushroom tower"],
		["spacious", "former observatory"],
	],
	features: [
		"a weathered gargoyle above the entrance",
		"a colorful mural of old legends",
		"an intricately carved archway",
		"a glowing sigil on the wall",
		"an oversized clock that chimes at dusk",
		"a crumbling stone relief of forgotten gods",
		"an ancient tree that has grown right through the front wall",
		"a pair of glowing orbs that hover beside the door",
		"a mosaic that tells the story of a lost city",
		"a stone statue that guards the door",
		"an iron gate covered in runes",
		"flowering vines that frame the doorway",
		"a wind chime made of enchanted glass",
		"two ghostly guards who greet every customer",
		"a brazier that burns with a blue flame",
		"an illusion on the front wall that changes by the hour",
		"a mechanical sign that waves at passersby",
		"crystals that grow from the masonry",
		"a sundial set into the cobblestones before the door",
		"a doorway framed by dragon bones",
		"a living mural of moss that changes with the seasons",
		"two iron serpents coiled around the doorposts",
		"a coat of arms that rearranges itself for each visitor",
		"a curtain of rain that parts as you approach",
		"a bronze door with a map that redraws itself",
		"a ring of candles that floats around the chimney",
		"a sign that rearranges its letters",
		"a stone golem that nods at passersby",
		"glowing vines that pulse in a steady rhythm",
	],
	lights: [
		"soft candlelight",
		"floating orbs",
		"the fire in a wide hearth",
		"the glow of stained glass windows",
		"flickering torches along the walls",
		"strings of fairy lights",
		"enchanted lanterns",
		"moonlight caught in crystal orbs",
		"veins of glowing crystal in the walls",
		"candles that drift lazily through the air",
		"a large skylight",
		"dozens of glowing mushrooms in decorative pots",
		"oil lamps with cut-glass chimneys",
		"glowing moss in wall sconces",
		"lanterns filled with captured lightning",
		"a slowly turning crystal chandelier",
		"glowing runes on the ceiling beams",
		"a will-o'-the-wisp that follows the customers",
		"mirrors that multiply the light of a single candle",
	],
	interiors: [
		"a fountain that bubbles with magical water",
		"a tapestry that tells a forgotten tale",
		"an orb that floats and gently pulses",
		"an old mirror that shows glimpses of the past",
		"a spiral staircase that leads further down than it should",
		"a cozy corner with far too many cushions",
		"a rune-carved pedestal that hums softly",
		"a talking raven on a brass perch",
		"an indoor garden with glowing plants",
		"a clockwork assistant that polishes the display cases",
		"a wall of tiny drawers, each labeled in a different language",
		"a birdcage with a shimmering, silent songbird",
		"a teapot that never empties",
		"a flying carpet parked near the counter",
		"a suit of armor that bows to customers",
		"a ghostly cat asleep on a velvet cushion",
		"a rose bush that grows from a crack in the floor",
		"an hourglass the size of a man, its sand flowing upward",
		"a hearth whose flames change color with the mood of the shopkeeper",
		"a harp that plays by itself",
		"a glass jar with its own weather inside",
		"a quill that writes every order into a floating ledger",
		"a cabinet that whispers trading advice",
	],
	exteriors: [
		"The building is a {size} {building}. What sets it apart: {feature}.",
		"You find a {size} {building} with {feature}.",
		"Before you stands a {size} {building}, easily recognized by {feature}.",
		"A sign swings above the door of a {size} {building}, but people remember it for {feature}.",
		"From the street, you see a {size} {building} and {feature}.",
		"A {size} {building} stands out from its neighbors thanks to {feature}.",
		"Everyone in the quarter knows this {size} {building}, if only for {feature}.",
		"You are looking for a {size} {building}, and you know you have found it when you see {feature}.",
	],
	insides: [
		"Inside, the room is lit by {light}. The first thing you notice is {interior}.",
		"The shop is lit by {light}, and your eyes go straight to {interior}.",
		"Stepping inside, you find a room lit by {light} and {interior}.",
		"Customers always ask about {interior}. The room is lit by {light}.",
		"Lit by {light}, the shop feels larger than it is. In the back you see {interior}.",
		"The shelves are full, the room is lit by {light}, and between the goods you discover {interior}.",
		"Every visitor remembers {interior}. The rest of the shop is lit by {light}.",
	],
	offers: [
		"Among the goods is {item}.",
		"The most notable item for sale is {item}.",
		"On display is {item}, waiting for a new owner.",
		"The shopkeeper points to {item}.",
		"Near the counter, your eyes are drawn to {item}.",
		"Half hidden behind the counter, you spot {item}.",
		"The finest piece on offer is clearly {item}.",
		"Pride of place goes to {item}.",
		"The shopkeeper lowers their voice and shows you {item}.",
		"A locked grille protects {item}.",
		"Only regular customers get to see {item}.",
	],
	general: [
		"glows faintly in the dark",
		"whispers secrets of the past",
		"feels unnaturally cold to the touch",
		"grows warm when danger is near",
		"trembles when somebody lies",
		"smells faintly of distant rain",
		"leaves frost on everything it touches",
		"shows brief visions to whoever holds it at dusk",
		"casts no shadow",
		"hums an old tune at midnight",
		"feels heavier in the hands of a thief",
		"can only be seen clearly from the corner of the eye",
	],
	goods: [
		{
			types: ["Weapon Shop"],
			adjectives: [
				"ancient", "enchanted", "rare", "cursed", "blessed", "legendary", "haunted", "forgotten", "rune-etched",
				"frost-forged", "star-forged", "ornate", "pristine", "time-worn",
			],
			items: ["sword", "dagger", "warhammer", "battle axe", "spear", "mace", "rapier"],
			properties: [
				"sings when it is swung",
				"adapts to its wielder's fighting style",
				"refuses to be wielded by a coward",
				"shows the faces of everyone who carried it before",
				"cannot be put down until it has been thanked",
			],
		},
		{
			types: ["Armor Shop"],
			adjectives: [
				"ancient", "enchanted", "rare", "cursed", "blessed", "legendary", "haunted", "forgotten", "rune-etched",
				"frost-forged", "star-forged", "ornate", "pristine", "time-worn",
			],
			items: ["shield", "helm", "breastplate", "pair of gauntlets", "pair of greaves", "suit of chainmail"],
			properties: [
				"fits whoever wears it",
				"makes no sound at all",
				"repairs itself overnight",
				"folds up to the size of a fist",
				"bears a dent that keeps coming back",
			],
		},
		{
			types: ["General Store"],
			adjectives: ["old", "enchanted", "strange", "cursed", "well-used", "curious"],
			items: [
				"lantern", "kettle", "hand mirror", "pocket knife", "coil of rope", "umbrella", "door key",
				"wooden bucket",
			],
			properties: [
				"always finds its way back to its owner",
				"never needs repair",
				"was returned by five customers",
				"works only on market days",
				"does the opposite of what it should",
			],
		},
		{
			types: ["Alchemy Shop", "Potion Shop"],
			adjectives: ["glowing", "bitter", "bubbling", "smoking", "midnight-blue", "honey-gold", "forbidden"],
			items: ["potion", "elixir", "tonic", "draught", "flask of liquid smoke", "philter"],
			properties: [
				"tastes different to everyone",
				"changes color with the phases of the moon",
				"whispers when the bottle is opened",
				"refills itself, very slowly",
				"must be drunk under water",
				"makes the drinker tell the truth for an hour",
			],
		},
		{
			types: ["Magic Shop", "Enchantment Shop"],
			adjectives: [
				"ancient", "enchanted", "rare", "cursed", "legendary", "temperamental", "forbidden", "ornate",
				"second-hand",
			],
			items: ["wand", "staff", "orb", "crystal ball", "talisman", "pointed hat", "broom"],
			properties: [
				"obeys only on every second try", "points toward the nearest treasure", "snuffs out all candles nearby",
				"has a will of its own", "floats just above any surface", "remembers every spell cast with it",
			],
		},
		{
			types: ["Book Shop", "Scroll Shop"],
			adjectives: ["ancient", "forbidden", "annotated", "unfinished", "cursed", "rare", "singed"],
			items: [
				"spellbook", "scroll", "travel diary", "grimoire", "collection of ballads", "atlas", "book of prophecies",
			],
			properties: [
				"has pages that change with every reading",
				"ends in the middle of a sentence",
				"is written in the reader's own handwriting",
				"can only be read by moonlight",
				"closes itself when it is bored",
				"describes tomorrow with great accuracy",
			],
		},
		{
			types: ["Jewelry Shop"],
			adjectives: [
				"ancient", "enchanted", "rare", "cursed", "blessed", "legendary", "haunted", "forgotten", "rune-etched",
				"frost-forged", "star-forged", "ornate", "pristine", "time-worn",
			],
			items: ["amulet", "ring", "diadem", "brooch", "necklace", "bracelet", "pair of earrings"],
			properties: [
				"cannot be taken off before sunrise",
				"glitters only for its rightful owner",
				"has been reported stolen in four cities",
				"beats in time with the wearer's heart",
				"makes flowers turn toward the wearer",
			],
		},
		{
			types: ["Curio Shop", "Relic Shop", "Artifact Dealer"],
			adjectives: ["ancient", "cursed", "mysterious", "forgotten", "sacred", "haunted", "nameless"],
			items: ["chalice", "idol", "censer", "music box", "mask", "reliquary", "bronze bell", "scepter", "puppet"],
			properties: [
				"moves when nobody is looking",
				"was found in a tomb that does not exist anymore",
				"answers one question a year",
				"weeps a single tear at dawn",
				"is older than the kingdom itself",
				"must never face north",
			],
		},
		{
			types: ["Artificer's Workshop", "Clockwork Shop"],
			adjectives: ["intricate", "delicate", "brass", "experimental", "miniature", "unfinished", "ingenious"],
			items: ["compass", "pocket watch", "songbird", "music box", "mechanical spider", "walking doll", "toy knight"],
			properties: [
				"runs backward on rainy days",
				"winds itself up at midnight",
				"points to whatever its owner has lost",
				"has one gear too many and works anyway",
				"learns a new trick every week",
				"ticks faster when danger is near",
			],
		},
		{
			types: ["Tailor Shop"],
			adjectives: ["elegant", "enchanted", "moth-eaten", "silver-threaded", "shadow-woven", "ceremonial", "feather-light"],
			items: ["cloak", "pair of gloves", "hat", "scarf", "waistcoat", "ball gown", "pair of boots", "belt"],
			properties: [
				"fits whoever puts it on",
				"changes color with the mood of its wearer",
				"never gets wet",
				"keeps its wearer warm in any weather",
				"has more pockets than it should",
				"always looks like the latest fashion",
			],
		},
		{
			types: ["Fletcher"],
			adjectives: ["ancient", "elven", "rare", "cursed", "blessed", "rune-carved", "legendary", "ornate"],
			items: ["longbow", "shortbow", "crossbow", "hunting bow", "recurve bow"],
			properties: [
				"never misses on a windless day",
				"hums when a target is in reach",
				"was carved from a tree struck by lightning",
				"returns to its owner by sunset",
				"makes no sound at all",
			],
		},
		{
			types: ["Rune Shop"],
			adjectives: ["ancient", "glowing", "cracked", "blood-red", "forbidden", "polished", "unfinished"],
			items: ["runestone", "rune tablet", "set of casting runes", "rune-carved bone", "sigil stone"],
			properties: [
				"adds a new rune at each full moon",
				"can only be read aloud once",
				"spells out the name of whoever touches it",
				"grows heavier with every lie",
				"is missing exactly one symbol",
			],
		},
		{
			types: ["Herbalist"],
			adjectives: ["fragrant", "pungent", "rare", "fresh", "bitter", "moon-blessed", "sweet-smelling"],
			items: [
				"bundle of herbs", "jar of petals", "healing salve", "root shaped like a hand", "pouch of seeds",
				"blend of tea",
			],
			properties: [
				"calms even the wildest beast", "cures hiccups and heartbreak", "only works if it was a gift",
				"keeps ghosts away", "brings back a forgotten memory",
			],
		},
		{
			types: ["Poisoner's Shop"],
			adjectives: [
				"innocent-looking", "dusty", "suspicious", "very expensive", "forbidden", "surprisingly tasty", "elegant",
			],
			items: [
				"vial of venom", "powder in a silver box", "bottle of bitter wine", "box of candied fruit",
				"jar of ointment", "bouquet of black flowers",
			],
			properties: [
				"works only on liars",
				"comes with an antidote, sold separately",
				"leaves no trace",
				"puts the victim to sleep for a hundred hours",
				"turns harmless after midnight",
				"has a very long waiting list",
			],
		},
	],
};
