/**
 * Tavern Builder data pools.
 * Ported from `builder/taverns.php` (original: House of Random).
 * Some entries were rewritten for this plugin and differ from the web app.
 */

import { DistrictTier } from "./location";

export interface Template {
	template: string;
	keys: readonly string[];
}

export const TAVERN_DESCRIPTION_TEMPLATES: readonly Template[] = [
	{ template: "From the outside it is a %s %s with a %s. Regulars mention %s first. For the night, the house offers %s. %s", keys: ["size", "buildingType", "roof", "feature", "accommodation", "additional"] },
	{ template: "Behind the sign waits a %s %s with %s. The place is %s and %s. If you want to stay, you get %s.", keys: ["size", "buildingType", "feature", "cleanliness", "lighting", "accommodation"] },
	{ template: "Picture a %s %s, %s. The house offers %s. %s", keys: ["size", "buildingType", "cleanliness", "accommodation", "additional"] },
	{ template: "Under its %s, this %s %s offers %s. The taproom is %s.", keys: ["roof", "size", "buildingType", "accommodation", "lighting"] },
	{ template: "People come to this %s %s for %s. It is %s. Tired guests are offered %s.", keys: ["size", "buildingType", "feature", "cleanliness", "accommodation"] },
	{ template: "A %s %s with %s catches your eye. It is %s and %s. For the night, you get %s.", keys: ["size", "buildingType", "feature", "cleanliness", "lighting", "accommodation"] },
	{ template: "This %s %s has a %s and %s. The common room is %s. Guests are offered %s.", keys: ["size", "buildingType", "roof", "feature", "lighting", "accommodation"] },
	{ template: "The %s %s has %s. It is %s and %s. For the night, there is a choice: %s, or the street.", keys: ["size", "buildingType", "feature", "cleanliness", "lighting", "accommodation"] },
	{ template: "A %s %s with a %s, %s. Tired guests get %s. %s", keys: ["size", "buildingType", "roof", "cleanliness", "accommodation", "additional"] },
	{ template: "You spot a %s %s, %s and %s. It offers %s.", keys: ["size", "buildingType", "cleanliness", "lighting", "accommodation"] },
	{ template: "A %s %s, complete with %s. The place is %s and %s. The house offers %s.", keys: ["size", "buildingType", "feature", "cleanliness", "lighting", "accommodation"] },
	{ template: "The %s %s is known for its %s. Inside, it's %s. For the night, you get %s.", keys: ["size", "buildingType", "roof", "lighting", "accommodation"] },
	{ template: "A %s %s, %s, with %s. %s Guests find %s.", keys: ["size", "buildingType", "cleanliness", "feature", "additional", "accommodation"] },
	{ template: "This %s %s is %s and has a %s. Guests are offered %s.", keys: ["size", "buildingType", "cleanliness", "roof", "accommodation"] },
	{ template: "You enter a %s %s and notice %s. It is %s. The house offers %s.", keys: ["size", "buildingType", "feature", "lighting", "accommodation"] },
	{ template: "A lantern swings above the door of a %s %s, its %s barely visible in the gloom. Inside, it's %s. Tired guests get %s.", keys: ["size", "buildingType", "roof", "lighting", "accommodation"] },
	{ template: "The %s %s stands beneath a %s. It is %s and offers %s. %s", keys: ["size", "buildingType", "roof", "cleanliness", "accommodation", "additional"] },
	{ template: "Through the fog, a %s %s emerges, %s and %s. For the night, you get %s.", keys: ["size", "buildingType", "cleanliness", "lighting", "accommodation"] },
	{ template: "A %s %s, known to travelers for %s. Inside, it is %s. The house offers %s.", keys: ["size", "buildingType", "feature", "lighting", "accommodation"] },
	{ template: "You find a %s %s tucked between larger buildings. Inside, you notice %s. It's %s. Guests get %s.", keys: ["size", "buildingType", "feature", "cleanliness", "accommodation"] },
	{ template: "The %s %s with its %s welcomes you, %s. The house offers %s.", keys: ["size", "buildingType", "roof", "lighting", "accommodation"] },
	{ template: "Rain drips off this %s %s and its %s. %s Inside, you'll find %s.", keys: ["size", "buildingType", "roof", "additional", "accommodation"] },
	{ template: "Set back from the road, a %s %s invites travelers with %s. It is %s. For the night, you get %s.", keys: ["size", "buildingType", "feature", "cleanliness", "accommodation"] },
	{ template: "A %s %s, %s and %s. The first thing you see is %s. Guests are offered %s.", keys: ["size", "buildingType", "cleanliness", "lighting", "feature", "accommodation"] },
	{ template: "The %s %s has seen better days, but its %s still looks inviting. It is %s. Tired guests get %s.", keys: ["size", "buildingType", "roof", "lighting", "accommodation"] },
];

export const TAVERN_UNIQUE_TEMPLATES: readonly Template[] = [
	{ template: "A %s %s is %s in the %s.", keys: ["adjective", "uniqueThing", "position", "location"] },
	{ template: "In the %s, you notice a %s.", keys: ["location", "uniqueThing"] },
	{ template: "Customers are drawn to a %s %s that %s.", keys: ["adjective", "uniqueThing", "action"] },
	{ template: "Hanging prominently from the %s is a %s %s.", keys: ["surface", "adjective", "uniqueThing"] },
	{ template: "Behind the counter, a %s %s quietly %s.", keys: ["adjective", "uniqueThing", "action"] },
	{ template: "Near the %s, a %s %s %s.", keys: ["location", "adjective", "uniqueThing", "action"] },
	{ template: "A %s %s %s, drawing the eye of every patron.", keys: ["adjective", "uniqueThing", "action"] },
	{ template: "The %s is adorned with a %s %s.", keys: ["surface", "adjective", "uniqueThing"] },
	{ template: "%s on the %s, a %s %s catches your attention.", keys: ["position", "surface", "adjective", "uniqueThing"] },
	{ template: "Above the %s, a %s %s %s.", keys: ["location", "adjective", "uniqueThing", "action"] },
	{ template: "A %s %s rests %s against the %s.", keys: ["adjective", "uniqueThing", "position", "surface"] },
	{ template: "Patrons whisper about the %s %s %s in the %s.", keys: ["adjective", "uniqueThing", "position", "location"] },
	{ template: "Mounted %s is a %s %s, %s.", keys: ["position", "adjective", "uniqueThing", "action"] },
	{ template: "Every newcomer stops to stare at the %s %s that %s near the %s.", keys: ["adjective", "uniqueThing", "action", "location"] },
	{ template: "A %s %s, %s from the %s, seems to watch the room.", keys: ["adjective", "uniqueThing", "position", "surface"] },
	{ template: "The innkeeper proudly gestures toward a %s %s %s on the %s.", keys: ["adjective", "uniqueThing", "position", "surface"] },
	{ template: "Local legend claims that the %s %s %s each night at midnight.", keys: ["adjective", "uniqueThing", "action"] },
	{ template: "Set into the %s, a %s %s %s whenever someone enters.", keys: ["surface", "adjective", "uniqueThing", "action"] },
	{ template: "A %s %s sits %s in the %s, surrounded by offerings from grateful travelers.", keys: ["adjective", "uniqueThing", "position", "location"] },
	{ template: "Few notice the %s %s %s above the %s, but those who do can't look away.", keys: ["adjective", "uniqueThing", "position", "surface"] },
];

export const TAVERN_RUMOR_TEMPLATES: readonly Template[] = [
	{ template: "Fishermen swear that a %s light made of %s drifts %s %s.", keys: ["adjective", "element", "preposition", "location"] },
	{ template: "Someone paid a fortune to have the %s on %s searched for a %s %s.", keys: ["building", "street", "quality", "item"] },
	{ template: "%s was never buried. The grave %s %s is empty.", keys: ["hero", "preposition", "location"] },
	{ template: "%s lost %s and blames it on %s.", keys: ["subject", "currency", "expense"] },
	{ template: "Do not trust the %s. The last ones who came through here were %s.", keys: ["group", "attribute"] },
	{ template: "The %s have started digging in the %s %s %s.", keys: ["group", "placeType", "preposition", "location"] },
	{ template: "A %s of %s was turned away at the gates of %s.", keys: ["quantity", "group", "location"] },
	{ template: "Half of the %s in %s used to be %s.", keys: ["group", "location", "occupation"] },
	{ template: "%s came back from %s and has not spoken a word since.", keys: ["subject", "location"] },
	{ template: "Whoever sleeps near the %s in %s wakes up somewhere else.", keys: ["magicalThing", "location"] },
	{ template: "Beware the %s %s that dwells %s the %s.", keys: ["adjective", "creature", "preposition", "location"] },
	{ template: "A %s %s can be found %s %s, guarded by %s.", keys: ["quality", "item", "preposition", "location", "group"] },
	{ template: "The %s of %s is %s, according to local tales.", keys: ["building", "location", "state"] },
	{ template: "Rumor has it that %s %s the %s with %s.", keys: ["subject", "state", "building", "nounPlural"] },
	{ template: "Deep %s %s, %s are %s.", keys: ["preposition", "location", "group", "attribute"] },
	{ template: "The %s on %s is said to contain a %s %s.", keys: ["building", "street", "quality", "container"] },
	{ template: "Local legends speak of %s %s, %s beneath %s.", keys: ["adjective", "group", "state", "location"] },
	{ template: "A %s %s was recently discovered %s %s.", keys: ["quality", "itemAlt", "preposition", "location"] },
	{ template: "The %s of %s is rumored to have been %s by a %s.", keys: ["building", "location", "state", "creature"] },
	{ template: "Some say the %s on %s holds a %s %s.", keys: ["building", "street", "adjective", "noun"] },
	{ template: "A %s %s lies hidden %s the %s, guarded by %s.", keys: ["adjective", "container", "preposition", "building", "group"] },
	{ template: "Travelers tell of a %s %s that appears only during %s in %s.", keys: ["adjective", "item", "element", "location"] },
	{ template: "The %s on %s was built atop the ruins of an %s %s.", keys: ["building", "street", "adjective", "building"] },
	{ template: "Nobody dares enter the %s on %s after %s struck a bargain there.", keys: ["building", "street", "subject"] },
	{ template: "A %s %s was last seen heading toward %s with %s.", keys: ["adjective", "group", "location", "nounPlural"] },
	{ template: "The %s in %s is said to grant %s to those who %s.", keys: ["magicalThing", "location", "nounPlural", "attribute"] },
	{ template: "The %s on %s is said to be guarded by a %s %s.", keys: ["building", "street", "adjective", "creature"] },
	{ template: "A %s %s is rumored to be buried %s %s.", keys: ["quality", "container", "preposition", "location"] },
	{ template: "The %s has been %s since the %s passed through.", keys: ["building", "state", "group"] },
	{ template: "Some claim the %s of %s are really %s in disguise.", keys: ["group", "location", "occupation"] },
	{ template: "At the bottom of the %s, a %s %s awaits discovery.", keys: ["location", "adjective", "item"] },
	{ template: "Long ago, %s made a pact with a %s beneath the %s.", keys: ["hero", "creature", "building"] },
	{ template: "The %s on %s moves to another spot after every night of %s.", keys: ["building", "street", "element"] },
	{ template: "A %s %s preys on travelers along the road to %s.", keys: ["adjective", "creature", "location"] },
	{ template: "Hidden within the %s on %s is a map leading to the %s of %s.", keys: ["building", "street", "building", "location"] },
	{ template: "The %s pay tribute to a %s %s that dwells %s %s.", keys: ["group", "adjective", "creature", "preposition", "location"] },
];

export const TAVERN_DESC_WORDS: Record<string, readonly string[]> = {
	size: [
		"small", "modest", "simple", "single-storey", "two-storey", "grand", "large", "tiny", "compact", "spacious",
		"enormous", "humble", "massive", "stately", "majestic", "narrow", "low-ceilinged", "cozy", "cramped", "cavernous",
		"looming", "towering", "ramshackle", "dilapidated", "sturdy", "imposing", "sprawling", "three-storey", "vaulted", "low-slung",
	],
	buildingType: [
		"wooden shack", "half-timbered building", "stone-walled building", "timber and brick building", "building of stone walls",
		"ornate villa", "rustic cottage", "modern brick structure", "ancient fortress", "sprawling mansion",
		"quaint lodge", "sturdy stone edifice", "converted warehouse", "former chapel", "converted mill",
		"riverside tavern", "cliffside inn", "cobblestone building", "log cabin", "wattle-and-daub house",
		"repurposed guildhall", "whitewashed building", "crumbling tower house", "timber-framed hall", "thatched longhouse",
		"ivy-covered manor",
	],
	roof: [
		"poorly-thatched roof", "green tile roof", "heather-thatched roof", "gray tile roof", "white tile roof",
		"red tile roof", "slate roof", "copper roof", "gabled roof", "hipped roof",
		"flat roof", "steeply pitched roof", "arched roof", "moss-covered roof", "shingled roof",
		"turreted roof", "domed roof", "vaulted roof", "tiled mansard roof", "wooden shingle roof",
		"leaking roof", "freshly repaired roof", "sagging roof",
	],
	feature: [
		"a counter made from an old rowboat", "a wall full of forgotten hats", "a kitchen that is open to the taproom", "long tables carved with the names of guests", "a staircase that is far too steep for drinkers",
		"a well in the middle of the room", "round windows from a wrecked ship", "a back door that everyone pretends not to see", "a tiled stove with a bench around it", "a board with unpaid tabs, sorted by excuse",
		"a roaring stone hearth", "a carved mahogany bar counter", "trophies of past hunts mounted on the walls", "a small stage for traveling minstrels", "a well-stocked wine rack behind the bar",
		"a massive beer barrel tapped in the corner", "animal heads mounted above the fireplace", "a hidden trapdoor behind the bar", "stained glass windows depicting local legends", "a heavy oak door studded with iron nails",
	],
	cleanliness: [
		"clean only where the landlord happens to look", "so tidy that guests take off their boots", "sticky up to knee height", "in better shape than its reputation", "shared with a large and confident family of mice",
		"visited nightly by something that rearranges the chairs", "full of draughts and strange noises", "famous for a drinking song that nobody may leave during", "surprisingly tidy for such a rough establishment", "strewn with sawdust and peanut shells",
		"spotlessly scrubbed from floor to ceiling", "thick with pipe smoke and the smell of ale", "notorious for its sticky floors", "kept immaculate by a fussy halfling innkeeper", "dusty and neglected in the corners",
	],
	lighting: [
		"lit by candles stuck into old bottles", "only as bright as the kitchen fire allows", "bright enough to read the small print on the bill", "lit by a ship's lantern that sways without any wind", "lit by jars full of fireflies",
		"flickering under candlelight", "bathed in warm firelight from a massive hearth", "illuminated by hanging lanterns of colored glass", "cast in the soft glow of enchanted crystals", "lit by dozens of beeswax candles on every table",
		"shadowy save for a single lantern at the bar", "lit by floating motes of magical light", "bathed in sunlight streaming through tall windows",
	],
	accommodation: [
		"box beds built into the walls of the taproom", "sleeping places on the warm kitchen floor", "a loft full of hay and one very good mattress", "narrow chambers with a door bolt on the inside", "wall benches with sheepskins",
		"rooms named after former guests", "private rooms upstairs with feather beds", "a dormitory with a dozen straw pallets", "a handful of curtained alcoves with cots", "a few rooms with creaking iron bedframes",
		"several booths lining the walls with benches", "a common sleeping loft above the main hall", "a few sturdy oak tables and mismatched chairs",
	],
	additional: [
		"Room four is never rented out, and nobody explains why.", "A dice game in the back room has been going on for three days.", "The stuffed bear by the door is wearing a hat that changes daily.", "Horses are looked after better here than their riders.", "Someone has painted small eyes on every beam.",
		"The house used to be a customs post, and the landlord still likes to search bags.", "A trapdoor behind the bar leads to a smuggler's tunnel.", "The innkeeper keeps a blink dog as a pet.", "An old bard sits in the corner, always ready with a tale.", "The cellar doubles as a secret meeting place for a local faction.",
		"A talking raven perched near the door greets every visitor.", "The floorboards creak in a pattern that almost sounds like music.", "A wishing well in the courtyard is said to grant minor boons.", "The kitchen is famous for its spiced meat pies.",
	],
};

export const TAVERN_UNIQUE_WORDS: Record<string, readonly string[]> = {
	adjective: [
		"ancient", "mysterious", "whimsical", "eerie", "charming", "magical", "peculiar", "enigmatic", "strange", "unusual",
		"sinister", "ethereal", "grotesque", "beautiful", "intricate", "forgotten", "gleaming", "battered", "pristine", "otherworldly",
	],
	uniqueThing: [
		"dragon skull", "talking fireplace", "enchanted mirror", "singing fountain", "cursed painting", "animated suit of armor", "magical clock", "mysterious tapestry", "floating orb", "spectral bartender",
		"crystal chandelier", "carved totem pole", "golden harp", "phantom pianist", "living tree", "bubbling cauldron", "glowing runestone", "taxidermied owlbear", "haunted music box", "floating chandelier",
		"mermaid figurehead", "stained glass window", "mummified hand", "mechanical contraption", "ancient sarcophagus",
	],
	position: [
		"suspended", "displayed", "mounted", "set", "fixed", "hanging", "affixed", "prominently placed", "draped", "ensconced",
		"leaning", "propped", "nestled", "wedged", "dangling", "perched", "resting", "bolted", "chained", "protruding",
	],
	location: [
		"bar", "corner", "counter", "entrance", "backroom", "lobby", "main hall", "side room", "pub", "booth",
		"tavern", "saloon", "parlor", "reception", "stairwell", "hearth", "balcony", "cloakroom", "cellar", "gallery",
	],
	action: [
		"glows softly", "hums a tune", "whispers secrets", "emits a soft chime", "flickers mysteriously", "gives off an eerie light", "seems to breathe", "shimmers", "radiates a soft glow", "sings quietly",
		"pulses rhythmically", "changes color", "floats gently", "emits wisps of smoke", "drips glowing liquid", "hums with arcane energy", "casts shifting shadows", "levitates slowly", "sparks intermittently", "pulses with a heartbeat-like rhythm",
	],
	surface: [
		"ceiling", "wall", "overhead beam", "doorframe", "shelf", "plaster", "mantelpiece", "archway", "window sill", "rafters",
		"pillar", "lintel", "pedestal", "balustrade", "cornice",
	],
};

export const TAVERN_RUMOR_WORDS: Record<string, readonly string[]> = {
	adjective: [
		"seething", "mysterious", "ancient", "hidden", "forgotten", "cursed", "smoldering", "radiant", "arcane", "shrouded",
		"haunted", "shadowed", "twisted", "eldritch", "primordial", "whispering", "spectral", "abyssal", "frozen", "burning",
		"ethereal", "corrupted", "celestial", "netherworld", "void-touched",
	],
	element: [
		"lava and fire", "ice and shadow", "storm and thunder", "embers and smoke", "frost and mist",
		"lightning and storm", "ashes and cinder", "blood and iron", "moonlight and void", "crystal and starlight",
		"acid and venom", "shadow and silence", "earth and bone", "water and memory", "sand and time",
	],
	preposition: [
		"beneath", "within", "around", "deep within", "above", "behind", "beyond", "among", "through", "underneath",
		"alongside", "atop", "beside", "across", "below",
	],
	location: [
		"Lower Quern", "Glass Dunes", "Lantern Abbey", "Sunless Stairs", "Needles of Oru",
		"Hollowroot Forest", "Smugglers' Caves", "Leaning Tower of Pell", "Cold Anvil Hills", "Drumming Jungle",
		"Shepherd's Teeth", "White Saddle", "Sunken Temple of Vorlag", "Whispering Marshes", "Thornwood Thicket",
		"Obsidian Depths", "Cloudpeak Monastery", "Drowned City of Ith-Amar", "Shattered Steppes", "Vale of Black Roses",
	],
	building: [
		"warehouse", "tower", "tavern", "castle", "abbey", "ruined tower", "fortress", "barracks", "guild hall", "sanctum",
		"outpost", "monastery", "citadel", "vault", "library", "cathedral", "watchtower", "mausoleum", "granary", "shipyard",
	],
	street: [
		"Pickaxe Lane", "Old Orchard Way", "Mirror Street", "Seven Bells Road", "Duskwatch Road",
		"Runeblade Alley", "Moonlit Path", "Ironbound Street", "Gallows Way", "Thieves' Row",
		"Merchant's Parade", "Shadowmere Lane", "Kingmaker Boulevard", "Beggar's Bend", "Rosethorn Close",
	],
	quality: [
		"flying", "enchanted", "mysterious", "invisible", "cursed", "blessed", "whispering", "flaming", "ethereal", "ancient",
		"radiant", "frostbitten", "shadowed", "shifting", "singing", "bleeding", "phasing", "levitating", "sentient", "glowing",
	],
	item: [
		"ship", "portal", "artifact", "workshop", "sigil", "chalice", "relic", "crystal", "crown", "scepter",
		"amulet", "idol", "grimoire", "talisman", "scroll", "key", "blade", "mirror", "gem", "bell",
	],
	hero: [
		"Brannick the Late", "Ysolde Threefingers", "Old Captain Marrow", "Tamsin of the Ford", "Hobb the Giant-Friend",
		"Ottiline Rook", "Vaelor", "Thaliel", "Ormus", "Zorvan",
		"Tyrren", "Lazriel", "Gideon", "Aridan", "Selene Dawnbreaker",
		"Korgath Ironshield", "Elowen Starweaver", "Draven Blackthorn", "Magnus the Unbroken",
	],
	subject: [
		"Nell Harrow", "Old Bettany", "Barnaby Stope", "Joss Ferrier", "Linnet Quade",
		"Aunt Perrin", "Odo Wickham", "Wendel Crake", "Sister Amity", "Little Tobin",
		"Hob Carillon", "Doctor Quillon", "Marthe Brindle", "Hester Vane", "Silas Grubb",
		"Rufus Tallow", "Delia", "Corbin", "Mira", "Petyr",
	],
	currency: [
		"a whole month's wages", "the family silver", "a purse full of gold", "a prize-winning pig", "jewels",
		"platinum", "obsidian coins", "arcane credits", "golden doubloons", "electrum bars",
		"dragon scales", "soul gems", "starmetal ingots", "coral pearls",
	],
	expense: [
		"loaded dice", "a badly drawn treasure map", "the wrong advice", "forbidden tomes", "arcane reagents",
		"gambling debts", "arcane relics", "exotic poisons", "rare spell components", "dragon eggs",
		"silk from foreign lands", "enchanted gemstones", "illegal magical artifacts",
	],
	group: [
		"town guards", "dwarven miners", "spiders", "goblins", "trolls", "ghouls", "nymphs", "clerics", "elves", "miners",
		"warlocks", "necromancers", "cultists", "bandits", "smugglers", "mercenaries", "knights", "bounty hunters", "lycanthropes", "sprites",
	],
	attribute: [
		"cannibals", "powerful", "easily bribed", "evil", "wanted in three towns",
		"cursed", "cruel", "twisted", "shadowy", "ancient",
		"eldritch", "venomous", "undead", "mindless", "feral",
		"mutated", "demonic", "ethereal", "possessed", "cannibalistic",
	],
	placeType: [
		"crypts", "catacombs", "ruins", "tunnels", "lairs", "groves", "strongholds", "sepulchers", "burial grounds", "caverns",
		"dungeons", "tombs", "mines", "temples", "swamps",
	],
	quantity: [
		"horde", "swarm", "legion", "pack", "scores", "dozens", "hundreds", "multitude", "army", "flock",
		"band", "cluster", "throng", "myriad", "plethora",
	],
	occupation: [
		"assassins", "spellcasters", "enchanters", "sorcerers", "bounty hunters", "shadow dancers", "summoners", "illusionists", "necromancers", "shapeshifters",
		"doppelgangers", "vampires", "werebeasts", "poltergeists", "spirits",
	],
	magicalThing: [
		"magical portal", "enchanted gateway", "mystic door", "cursed mirror", "floating citadel", "arcane rift", "glowing rune", "ethereal staircase", "phantom bridge", "living portal",
		"singing crystal", "time-warped archway",
	],
	container: [
		"clay urn", "forgotten vault", "hidden chamber", "runed chest", "arcane reliquary",
		"ironclad safe", "enchanted coffin", "obsidian casket", "warded strongbox", "crystal sarcophagus",
		"iron maiden", "petrified egg",
	],
	state: [
		"invisible", "transformed", "mutated", "ascended", "possessed", "corrupted", "shadow-bound", "enchanted", "cursed", "petrified",
		"frozen in time", "trapped in amber", "bound to the void", "lost between worlds", "enslaved", "awakened",
	],
	itemAlt: [
		"gems", "jewelry", "dragon teeth", "obsidian shards", "enchanted rings", "witch stones", "crystals", "runes", "soul coins", "phoenix feathers",
		"unicorn horns", "basilisk scales", "moonstone pendants",
	],
	creature: [
		"dragon", "doppelganger", "werewolf", "giant", "vampire",
		"demon lord", "wraith", "gargoyle", "specter", "troll",
		"lich", "basilisk", "chimera", "manticore", "griffin",
	],
	noun: [
		"font", "collection", "entrance", "workshop", "altar", "codex", "pillar", "monolith", "tome", "reliquary",
		"nexus", "obelisk", "sanctuary", "gateway", "labyrinth",
	],
	nounPlural: [
		"wishes", "visions", "potions", "elixirs", "tools", "pets", "slaves", "artifacts", "manuscripts", "sigils",
		"souls", "treasures", "memories", "prophecies", "curses",
	],
};

export const TAVERN_BUILDING_TYPES_BY_TIER: Record<DistrictTier, readonly string[]> = {
	low: [
		"wooden shack", "rustic cottage", "quaint lodge", "sturdy stone edifice", "wattle-and-daub house",
		"log cabin", "converted warehouse", "crumbling tower house", "weathered barn",
	],
	mid: [
		"half-timbered building", "stone-walled building", "timber and brick building", "building of stone walls", "rustic cottage",
		"quaint lodge", "modern brick structure", "sturdy stone edifice", "whitewashed building", "cobblestone building",
		"timber-framed hall", "converted mill", "repurposed guildhall",
	],
	high: [
		"ornate villa", "sprawling mansion", "ancient fortress", "sturdy stone edifice", "half-timbered building",
		"stone-walled building", "ivy-covered manor", "grand palace", "elaborate manor", "elegant townhouse",
	],
};

export const TAVERN_SIZES_BY_TIER: Record<DistrictTier, readonly string[]> = {
	low: ["tiny", "small", "modest", "humble", "compact", "simple", "narrow", "low-ceilinged", "cramped", "cozy", "ramshackle"],
	mid: ["small", "modest", "simple", "single-storey", "two-storey", "compact", "spacious", "enormous", "humble", "sturdy", "low-slung", "sizable"],
	high: ["grand", "large", "spacious", "enormous", "massive", "stately", "majestic", "imposing", "towering", "cavernous", "three-storey", "sprawling", "vaulted"],
};
