/** Texts for the Tavern Builder. */

import { DistrictTier } from "./location";
import { Entry } from "../util/random";

interface TavernTexts {
	sizes: Record<DistrictTier, readonly string[]>;
	buildings: Record<DistrictTier, readonly string[]>;
	roofs: Record<DistrictTier, readonly string[]>;
	beds: Record<DistrictTier, readonly string[]>;
	features: readonly string[];
	states: readonly Entry[];
	lights: readonly string[];
	extras: readonly string[];
	descriptions: readonly string[];
	/** Every group only contains things that can hang, stand or sit in its places. */
	uniqueThings: ReadonlyArray<{ verb: string; places: readonly string[]; things: readonly string[] }>;
	uniqueAdjectives: readonly string[];
	uniqueActions: readonly string[];
	uniques: readonly string[];
	uniqueBeings: readonly string[];
	rumors: readonly string[];
	words: Record<string, readonly string[]>;
}

export const TAVERN: TavernTexts = {
	sizes: {
		low: ["tiny", "small", "narrow", "low-ceilinged", "cramped", "cozy", "crooked", "drafty", "squat", "humble"],
		mid: ["modest", "roomy", "solid", "plain", "sizable", "broad", "two-storey", "spacious", "sturdy", "long"],
		high: ["grand", "large", "stately", "imposing", "elegant", "magnificent", "sprawling", "three-storey", "splendid"],
	},
	buildings: {
		low: [
			"wooden shack", "log cabin", "wattle-and-daub house", "converted barn", "former stable", "old net shed",
			"brick house", "timber house", "cottage",
		],
		mid: [
			"half-timbered house", "stone house", "timber and brick house", "brick building", "whitewashed house",
			"cobblestone building", "timber-framed hall", "converted mill", "former guildhall", "coaching inn",
			"former chapel",
		],
		high: [
			"villa", "mansion", "manor house", "former palace", "townhouse", "marble-fronted hall", "converted keep",
			"ivy-covered manor", "former embassy",
		],
	},
	roofs: {
		low: [
			"poorly thatched roof", "moss-covered roof", "sagging roof", "leaking roof", "patched roof",
			"crooked shingle roof", "thatched roof",
		],
		mid: [
			"slate roof", "red tile roof", "green tile roof", "gabled roof", "steeply pitched roof",
			"freshly repaired roof", "shingled roof", "gray tile roof",
		],
		high: [
			"copper roof", "turreted roof", "domed roof", "tiled mansard roof", "slate roof with gilded edges",
			"white tile roof", "roof full of tall chimneys",
		],
	},
	beds: {
		low: [
			"box beds built into the walls of the taproom",
			"sleeping places on the warm kitchen floor",
			"a loft full of hay and one very good mattress",
			"wall benches with sheepskins",
			"a handful of straw pallets behind a curtain",
			"hammocks under the rafters",
			"a few cots in curtained alcoves",
		],
		mid: [
			"narrow chambers with a door bolt on the inside",
			"rooms named after former guests",
			"a dormitory with a dozen straw pallets",
			"a few rooms with creaking iron beds",
			"private rooms upstairs with feather beds",
			"a common sleeping loft above the taproom",
			"box beds built into the walls of the taproom",
		],
		high: [
			"private rooms upstairs with feather beds",
			"suites with their own fireplaces",
			"rooms named after former guests",
			"four-poster beds with fresh linen",
			"quiet rooms that face the garden",
			"chambers with a bell to call the servants",
		],
	},
	features: [
		"a counter made from an old rowboat",
		"a wall full of forgotten hats",
		"a kitchen that is open to the taproom",
		"long tables carved with the names of guests",
		"a well in the middle of the room",
		"round windows from a wrecked ship",
		"a back door that everyone pretends not to see",
		"a tiled stove with a bench around it",
		"a board with unpaid tabs, sorted by excuse",
		"a roaring stone hearth",
		"a carved mahogany bar",
		"trophies of past hunts on the walls",
		"a small stage for traveling minstrels",
		"a wine rack that covers an entire wall",
		"a massive beer barrel in the corner",
		"stained glass windows that show local legends",
		"a heavy oak door studded with iron nails",
	],
	states: [
		{ text: "clean only where the landlord happens to look", not: ["high"] },
		"so tidy that guests take off their boots",
		{ text: "sticky up to knee height", not: ["high"] },
		"in better shape than its reputation",
		{ text: "shared with a large and confident family of mice", not: ["high"] },
		"visited nightly by something that rearranges the chairs",
		"full of strange noises",
		"famous for a drinking song that nobody may leave during",
		"surprisingly tidy",
		{ text: "strewn with sawdust and nutshells", not: ["high"] },
		"scrubbed spotless from floor to ceiling",
		"thick with pipe smoke and the smell of ale",
		{ text: "notorious for its sticky floors", not: ["high"] },
		"kept immaculate by a fussy halfling",
		{ text: "dusty in the corners", not: ["high"] },
	],
	lights: [
		"lit by candles stuck into old bottles",
		"only as bright as the kitchen fire allows",
		"bright enough to read the small print on the bill",
		"lit by a ship's lantern that sways without any wind",
		"lit by jars full of fireflies",
		"bathed in warm firelight",
		"lit by hanging lanterns of colored glass",
		"bathed in the soft glow of enchanted crystals",
		"lit by beeswax candles on every table",
		"dark except for a single lantern at the bar",
		"lit by floating motes of magical light",
	],
	extras: [
		"One table is always kept free, and nobody explains why.",
		"A dice game in the back room has been going on for three days.",
		"The stuffed bear by the door wears a hat that changes daily.",
		"Horses are looked after better here than their riders.",
		"Someone has painted small eyes on every beam.",
		"The landlord was once a customs officer and still likes to search bags.",
		"A trapdoor behind the bar leads to a smugglers' tunnel.",
		"The innkeeper keeps a blink dog as a pet.",
		"An old bard sits in the corner, always ready with a tale.",
		"The cellar doubles as a secret meeting place for a local faction.",
		"A talking raven near the door greets every visitor.",
		"The floorboards creak in a pattern that almost sounds like music.",
		"A wishing well in the courtyard is said to grant small favors.",
		"The kitchen is famous for its spiced meat pies.",
	],
	descriptions: [
		"From the outside it is a {size} {building} with a {roof}. Regulars mention {feature} first. For the night, the house offers {beds}. {extra}",
		"Behind the sign waits a {size} {building} with {feature}. The place is {state} and {light}. If you want to stay, you get {beds}.",
		"Picture a {size} {building}, {state}. The house offers {beds}. {extra}",
		"Under its {roof}, this {size} {building} offers {beds}. The taproom is {light}.",
		"People come to this {size} {building} for {feature}. It is {state}. Tired guests are offered {beds}.",
		"A {size} {building} with {feature} catches your eye. It is {state} and {light}. For the night, you get {beds}.",
		"This {size} {building} has a {roof} and {feature}. The common room is {light}. Guests are offered {beds}.",
		"The {size} {building} has {feature}. It is {state} and {light}. For the night, there is a choice: {beds}, or the street.",
		"A {size} {building} with a {roof}, {state}. Tired guests get {beds}. {extra}",
		"You spot a {size} {building}, {state} and {light}. It offers {beds}.",
		"The {size} {building} is known all over town for its {roof}. Inside, it is {light}. For the night, you get {beds}.",
		"A {size} {building}, {state}, with {feature}. {extra} Guests sleep well enough, because the house offers {beds}.",
		"This {size} {building} is {state} and has a {roof}. Guests are offered {beds}.",
		"You enter a {size} {building} and notice {feature}. It is {light}. The house offers {beds}.",
		"A lantern swings above the door of a {size} {building}, its {roof} barely visible in the dark. Inside, it is {light}. Tired guests get {beds}.",
		"Out of the evening fog comes a {size} {building}, {state} and {light}. For the night, you get {beds}.",
		"A {size} {building}, known to travelers for {feature}. Inside, it is {light}. The house offers {beds}.",
		"You hear this {size} {building} before you see it. Inside, you notice {feature}. It is {state}. Guests get {beds}.",
		"Rain drips from the {roof} of this {size} {building}. {extra} Inside, you will find {beds}.",
		"Most guests of this {size} {building} come back for {feature}. The rest come back for {beds}. {extra}",
	],
	uniqueThings: [
		{
			verb: "hangs",
			places: [
				"on the wall behind the bar", "above the mantelpiece", "beside the entrance", "between two windows",
				"halfway up the stairs",
			],
			things: [
				"dragon skull", "mirror", "painting of a stranger", "tapestry", "clock without hands",
				"mermaid figurehead", "owlbear head", "shield with a coat of arms", "mask with two faces",
			],
		},
		{
			verb: "stands",
			places: [
				"in the middle of the taproom", "beside the hearth", "in a corner of the common room",
				"at the foot of the stairs", "in the courtyard", "next to the bar",
			],
			things: [
				"suit of armor", "totem pole", "golden harp", "fountain", "iron cauldron", "stone sarcophagus",
				"runestone", "mechanical fortune-teller", "statue of a former guest", "grandfather clock",
			],
		},
		{
			verb: "hangs",
			places: ["above the bar", "over the longest table", "high above the taproom", "just inside the door"],
			things: [
				"crystal chandelier", "ship's lantern", "model ship", "bronze bell", "stuffed crocodile",
				"wagon wheel full of candles", "birdcage without a bird",
			],
		},
		{
			verb: "sits",
			places: [
				"on the mantelpiece", "on a shelf behind the bar", "in an alcove by the door",
				"under a glass dome on the counter", "on the window sill",
			],
			things: [
				"music box", "mummified hand", "crystal orb", "silver tankard", "ship in a bottle", "brass automaton",
				"dragon egg", "carved idol", "hourglass",
			],
		},
	],
	uniqueAdjectives: [
		"ancient", "mysterious", "eerie", "peculiar", "strange", "blackened", "curious", "uncanny", "weathered",
		"unusual", "enchanted", "cursed", "remarkable",
	],
	uniqueActions: [
		"glows softly",
		"hums a tune nobody knows",
		"whispers",
		"gives off an eerie light",
		"seems to breathe",
		"changes color",
		"gives off thin wisps of smoke",
		"casts a shadow that moves on its own",
		"trembles as if it were cold",
		"chimes like a distant bell",
		"pulses like a heartbeat",
		"smells of the sea",
		"turns to face the door",
	],
	uniques: [
		"A {adjective} {thing} {verb} {place}. Now and then it {action}.",
		"Newcomers always stare at the {adjective} {thing} {place}. Sometimes it {action}.",
		"Regulars swear that the {adjective} {thing} {place} {action} whenever somebody lies.",
		"The innkeeper is very proud of the {adjective} {thing} {place}, although it {action} at the worst moments.",
		"Nobody admits to having put up the {adjective} {thing} {place}. At night, it {action}.",
		"Ask about the {adjective} {thing} {place}, and the whole room goes quiet.",
		"At closing time, the {adjective} {thing} {place} {action}.",
		"A {adjective} {thing} {verb} {place}, surrounded by small gifts from grateful travelers.",
		"Few guests notice the {adjective} {thing} {place}, but those who do cannot look away.",
		"Somebody has offered a fortune for the {adjective} {thing} that {verb} {place}.",
	],
	uniqueBeings: [
		"A spectral bartender still serves drinks after midnight and never forgets an order.",
		"A ghostly pianist plays every evening and only stops when somebody claps.",
		"The fireplace talks, mostly about the weather and mostly at night.",
		"A living tree grows through the taproom and drops a single golden leaf every autumn.",
		"An animated broom sweeps the floor and has no patience with slow drinkers.",
		"The landlord's cat has been dead for years, which has not changed its habits.",
		"A door on the upper floor leads to a different room every evening.",
	],
	rumors: [
		"Fishermen swear that a {light} drifts over {region} on nights of {night}.",
		"Someone paid a fortune to have the {building} on {street} searched for a {quality} {item}.",
		"{hero} was never buried. The grave near {region} is empty.",
		"{person} lost {loss} and blames it on {cause}.",
		"Do not trust the {people} who came through here last week. They are {trait}.",
		"A group of {people} has started digging beneath the {building} on {street}.",
		"A band of {people} was last seen on the road to {region}. Only one of them came back.",
		"Half of the {people} in this town used to be {formerly}.",
		"{person} came back from {region} and has not spoken a word since.",
		"Whoever falls asleep beside the {wonder} near {region} wakes up somewhere else.",
		"Beware the {nature} {creature} that lives beneath {region}.",
		"A {quality} {item} lies hidden near {region}, guarded by {people}.",
		"The {building} on {street} is {condition}, or so the neighbors say.",
		"The {building} on {street} is said to contain a {container}. Nobody has dared to open it.",
		"A sack of {loot} was found near {region}. The finder has not been seen since.",
		"The {building} on {street} was built on the ruins of a much older {building2}.",
		"Nobody dares to enter the {building} on {street} since {person} struck a bargain there.",
		"The {wonder} near {region} is said to grant {gift} to those who {deed}.",
		"Under the {building} on {street} lives a {nature} {creature}. The neighbors bring it food.",
		"A {container} is said to be buried near {region}. Three maps show the place, and no two of them agree.",
		"The {building} on {street} has been {condition} since a troop of {people} spent the night there.",
		"Some claim that the {people} on {street} are really {disguise}.",
		"Long ago, {hero} made a pact with a {creature} beneath the {building} on {street}.",
		"The {building} on {street} moves a few steps to the left after every night of {night}.",
		"A {nature} {creature} preys on travelers along the road to {region}.",
		"Hidden in the {building} on {street} is a map that leads to {region}.",
		"The {people} near {region} pay tribute to a {nature} {creature} that lives there.",
		"{person} bought a {quality} {item} from a stranger. The stranger wants it back.",
	],
	words: {
		region: [
			"Lower Quern", "the Glass Dunes", "Lantern Abbey", "the Sunless Stairs", "the Needles of Oru",
			"Hollowroot Forest", "the Smugglers' Caves", "the Leaning Tower of Pell", "the Cold Anvil Hills",
			"the Drumming Jungle", "the Shepherd's Teeth", "the White Saddle", "the Sunken Temple of Vorlag",
			"the Whispering Marshes", "the Thornwood", "the Obsidian Depths", "Cloudpeak Monastery",
			"the Drowned City of Ith-Amar", "the Shattered Steppes", "the Vale of Black Roses",
		],
		building: [
			"warehouse", "watchtower", "abbey", "guild hall", "granary", "library", "mausoleum", "chapel",
			"bathhouse", "counting house", "theater", "armory", "windmill", "courthouse",
		],
		street: [
			"Pickaxe Lane", "Old Orchard Way", "Mirror Street", "Seven Bells Road", "Duskwatch Road",
			"Runeblade Alley", "Ironbound Street", "Gallows Way", "Thieves' Row", "Merchant's Parade",
			"Shadowmere Lane", "Kingmaker Boulevard", "Beggar's Bend", "Rosethorn Close",
		],
		light: [
			"pale green light", "single red lantern", "ring of small blue flames", "golden glow",
			"light without a source", "procession of tiny lights",
		],
		night: ["heavy fog", "thunder", "falling stars", "black rain", "complete silence", "red moonlight", "heavy snow"],
		quality: [
			"cursed", "enchanted", "whispering", "glowing", "singing", "ancient", "bleeding", "blackened", "stolen",
			"sentient", "priceless",
		],
		item: [
			"chalice", "crown", "amulet", "scroll", "key", "blade", "mirror", "bell", "idol", "grimoire", "gem",
			"ring", "scepter",
		],
		container: [
			"runed chest", "sealed clay urn", "locked strongbox", "coffin that is far too heavy",
			"casket of obsidian", "petrified egg", "box made of lead", "crystal sarcophagus",
		],
		loot: [
			"basilisk scales", "phoenix feathers", "soul coins", "dragon teeth", "moonstones", "enchanted rings",
			"witch stones", "unicorn horns", "obsidian coins",
		],
		hero: [
			"Brannick the Late", "Ysolde Threefingers", "Old Captain Marrow", "Tamsin of the Ford",
			"Hobb the Giant-Friend", "Ottiline Rook", "Selene Dawnbreaker", "Korgath Ironshield", "Elowen Starweaver",
			"Draven Blackthorn", "Magnus the Unbroken",
		],
		person: [
			"Nell Harrow", "Old Bettany", "Barnaby Stope", "Joss Ferrier", "Linnet Quade", "Aunt Perrin",
			"Odo Wickham", "Wendel Crake", "Sister Amity", "Little Tobin", "Hob Carillon", "Doctor Quillon",
			"Marthe Brindle", "Hester Vane", "Silas Grubb", "Rufus Tallow",
		],
		loss: [
			"a whole month's wages", "the family silver", "a purse full of gold", "a prize-winning pig",
			"three dragon scales", "a chest of coral pearls", "the deed to the house", "a bar of starmetal",
			"two good horses", "an inherited vineyard",
		],
		cause: [
			"loaded dice", "a badly drawn treasure map", "bad advice", "gambling debts", "a love potion",
			"a forged letter", "a false priest", "silk that turned to dust", "a dragon egg that never hatched",
			"a very charming stranger",
		],
		people: [
			"miners", "smugglers", "cultists", "bandits", "mercenaries", "knights", "bounty hunters", "clerics",
			"warlocks", "pilgrims", "merchants", "goblins", "dwarves", "tinkers",
		],
		trait: [
			"easily bribed", "cursed", "wanted in three towns", "not entirely human", "possessed", "long dead",
			"armed to the teeth", "afraid of the dark", "far too friendly", "looking for someone",
		],
		formerly: ["pirates", "assassins", "soldiers", "thieves", "nobles", "executioners", "actors", "spies"],
		disguise: [
			"spies", "vampires", "shapeshifters", "doppelgangers", "necromancers", "ghosts", "runaway nobles",
			"werewolves", "assassins",
		],
		condition: [
			"cursed", "haunted", "enchanted", "invisible during a full moon", "locked from the inside",
			"colder than the street outside", "larger on the inside",
		],
		wonder: [
			"cursed mirror", "glowing runestone", "phantom bridge", "singing crystal", "archway without a wall",
			"living door", "ghostly staircase", "old wishing stone",
		],
		gift: ["three wishes", "visions", "good luck", "a long life", "lost memories", "true dreams"],
		deed: [
			"bring it a secret", "come alone", "can keep silent for a day", "leave behind something they love",
			"walk around it three times", "know its true name",
		],
		nature: ["very old", "blind", "sleepless", "vengeful", "lonely", "cursed", "cunning", "talkative", "homesick"],
		creature: [
			"dragon", "doppelganger", "werewolf", "giant", "vampire", "demon", "wraith", "gargoyle", "troll", "lich",
			"basilisk", "chimera", "manticore", "griffin",
		],
	},
};
