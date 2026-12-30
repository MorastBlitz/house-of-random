/**
 * Shop Builder data pools.
 * Ported from `builder/shops.php` (original: House of Random).
 */

import { DistrictTier } from "./location";

export const SHOP_TYPES: readonly string[] = [
	"Weapon Shop", "Armor Shop", "General Store", "Alchemy Shop", "Magic Shop",
	"Book Shop", "Jewelry Shop", "Enchantment Shop", "Curio Shop", "Artificer's Workshop",
	"Potion Shop", "Scroll Shop", "Tailor Shop", "Fletcher", "Rune Shop",
	"Relic Shop", "Herbalist", "Poisoner's Shop", "Artifact Dealer", "Clockwork Shop",
];

export const SHOP_BUILDING_TYPES_BY_TIER: Record<DistrictTier, readonly string[]> = {
	low: [
		"wooden shack", "weathered barn", "crumbling ruin", "rustic cabin", "old-world brick house",
		"building of stone walls", "building of timber and brick walls", "rustic cottage", "converted stable", "ramshackle lean-to",
		"patchwork tent", "abandoned storefront",
	],
	mid: [
		"half-timbered building", "stone-walled building", "timber and brick building", "building of stone walls", "building of timber and brick walls",
		"rustic cottage", "quaint lodge", "modern brick structure", "eclectic townhouse", "old-world brick house",
		"elegant townhouse", "sturdy stone edifice", "urban loft", "sleek glass building", "guild-style hall",
		"mercantile frontage", "covered arcade shop", "vaulted gallery",
	],
	high: [
		"ornate villa", "sprawling mansion", "grand palace", "elaborate manor", "elegant townhouse",
		"fabled castle", "sturdy stone edifice", "ancient fortress", "sleek glass building", "gilded emporium",
		"marble-columned hall", "floating platform", "crystal-spired pavilion", "domed rotunda",
	],
};

export const SHOP_SIZES_BY_TIER: Record<DistrictTier, readonly string[]> = {
	low: ["tiny", "minuscule", "diminutive", "small", "modest", "humble", "smallish", "compact", "simple", "petite", "minute", "narrow", "cramped", "makeshift", "squeezed-in"],
	mid: ["modest", "simple", "single-storey", "two-storey", "standard", "small", "compact", "spacious", "ample", "sizable", "smallish", "grand", "well-appointed", "comfortable", "roomy"],
	high: ["grand", "large", "spacious", "enormous", "colossal", "immense", "massive", "stately", "majestic", "grandiose", "ample", "vast", "exquisite", "magnificent", "towering", "magnificent"],
};

export const SHOP_BUILDING_TYPES: readonly string[] = [
	"wooden shack", "half-timbered building", "stone-walled building", "timber and brick building", "building of stone walls",
	"building of timber and brick walls", "ornate villa", "rustic cottage", "modern brick structure", "ancient fortress",
	"sprawling mansion", "quaint lodge", "sturdy stone edifice", "weathered barn", "sleek glass building",
	"elaborate manor", "eclectic townhouse", "rustic cabin", "grand palace", "crumbling ruin",
	"urban loft", "old-world brick house", "elegant townhouse", "fabled castle", "converted windmill",
	"former chapel", "repurposed bathhouse", "sunken gallery", "floating emporium", "gilded pavilion",
	"ivy-draped tower", "domed observatory", "subterranean vault", "hanging garden terrace", "crystal-studded geodesic dome",
	"cantilevered cliffside structure", "former lighthouse", "reclaimed warehouse", "floating barge converted to storefront", "hollowed-out colossal tree stump",
	"inverted pyramid pavilion", "carved obsidian tower", "living wood hall shaped by elven druids", "enchanted wagon that moves on its own", "converted griffin aerie",
	"adamantine-framed atelier", "runestone-encrusted hexagonal chamber", "illusory storefront woven from glamour magic", "living fungal tower", "crystalline growth formation",
	"void-touched blackstone edifice",
];

export const SHOP_UNIQUE_BUILDING_FEATURES: readonly string[] = [
	"a weathered gargoyle watching over the entrance", "a vibrant mural depicting epic legends", "an intricately carved archway", "a mysterious, glowing sigil etched into the wall", "a peculiar, oversized clock that chimes at dusk",
	"a crumbling stone relief of forgotten deities", "an ancient tree growing through the building's façade", "a pair of luminescent orbs hovering near the doorway", "a delicate mosaic that tells the tale of lost civilizations", "a gargantuan statue guarding the main door",
	"an elaborate wrought iron gate encrusted with runes", "a shimmering portal etched into the exterior wall", "a cascade of flowering vines framing the doorway", "a tinkling wind chime made of enchanted glass", "a pair of spectral guardians flanking the entrance",
	"a perpetually burning brazier of blue flame", "an ever-changing illusion painted across the front", "a mechanical sign that waves at passersby", "a crystalline growth spreading across the stonework", "an ornate sundial embedded in the cobblestones before the door",
	"a slowly rotating orrery suspended above the roofline", "a doorway framed by interwoven dragon bones", "a cascade of liquid starlight spilling from a rooftop cistern", "a massive dreamcatcher woven from silver thread spanning the façade", "a living mural of moss that reshapes itself with the seasons",
	"a pair of wrought iron serpents that coil around the entrance pillars", "a floating keystone that hums with gravitational energy", "an animated coat of arms that rearranges itself for each visitor", "a perpetual rain curtain that parts as you approach", "a stained glass window depicting a prophecy yet unfulfilled",
	"a bronze door etched with a map that updates in real time", "a ring of floating candles orbiting the chimney", "a floating parchment that writes and rewrites its own inventory", "a wrought iron sign that rearranges its letters by itself", "a miniature windmill whose blades are enchanted to never stop turning",
	"a bio-luminescent vine network pulsing in rhythmic patterns", "a stone golem frozen mid-stride who nods at passersby", "a canopy of interwoven branches that parts for those who speak the password", "a petrified iron golem serving as a silent sentinel",
];

export const SHOP_INSIDE_LIGHTING: readonly string[] = [
	"soft candlelight", "mystical glowing orbs", "warm firelight from a central hearth", "ethereal, ambient luminescence", "magical light refracted through stained glass",
	"flickering torches lining the walls", "a cascade of shimmering fairy lights", "dappled sunlight filtering through colored glass", "a gentle glow from enchanted lanterns", "diffused moonlight captured in crystal orbs",
	"pulsing veins of luminescent crystal in the walls", "floating candles that drift lazily through the air", "a central skylight bathing the room in natural light", "dozens of phosphorescent fungi in decorative pots", "a softly humming sphere of pure light",
	"dancing motes of golden dust suspended midair", "the warm amber glow of oil lamps with cut-crystal chimneys", "a lattice of thin light-beams crisscrossing from wall-mounted prisms", "bioluminescent moss growing in elegant wall sconces", "hanging lanterns filled with captured lightning",
	"a gently rotating crystal chandelier casting prismatic patterns", "glowing runes carved into the ceiling beams", "a massive geode split open, radiating inner light", "wisps of foxfire that brighten as you approach", "enchanted stained glass panels that shift through the colors of dawn",
	"mirrors that capture and amplify the light of a single ever-burning candle", "silver-threaded vines woven through the rafters, glowing with captured starlight", "a will-o'-wisp that drifts alongside customers, lighting their path", "glowing rune-strips carved into the stone alcoves", "the gentle radiance of suspended moonstone shards",
];

export const SHOP_UNIQUE_INTERIOR_FEATURES: readonly string[] = [
	"a secret passage hidden behind a bookshelf", "an enchanted fountain bubbling with magical water", "a hidden alcove filled with ancient relics", "a mesmerizing tapestry telling forgotten tales", "a levitating orb that gently pulses with power",
	"a vintage mirror that reveals glimpses of the past", "a spiral staircase leading to unknown levels", "a peculiar collection of ancient tomes and scrolls", "a cozy nook lined with plush, velvety cushions", "a mysterious, rune-carved pedestal that hums softly",
	"a talking raven perched on a brass stand", "a miniature indoor garden with glowing plants", "a clockwork assistant polishing a display case", "a wall of drawers that rearranges itself periodically", "an ornate birdcage housing a shimmering, silent songbird",
	"a steaming teapot that never empties, set on a side table", "a floating carpet parked near the counter", "a ceiling painted with a living star chart", "a suit of animated armor that bows to customers", "a bubbling alchemical apparatus emitting fragrant vapors",
	"a well-worn summoning circle etched into the floorboards", "a spectral cat lounging on a velvet cushion that only some can see", "a perpetually blooming rose bush growing from a crack in the floor", "an hourglass the size of a man, its sands flowing upward", "a wall of tiny drawers, each labeled in a different language",
	"a scrying pool set into the countertop showing distant lands", "a massive hearth with flames that shift color with the shopkeeper's mood", "a chandelier made of interlocked antlers from mythical beasts", "a self-playing harp that adjusts its melody for each patron", "a terrarium housing a miniature weather system",
	"an enchanted sand table that sculpts miniature illusions of the wares", "a spectral quill that writes orders into a hovering ledger", "a tapestry that rearranges its woven images to display the shop's inventory", "a scrying basin that shows you wielding each item before purchase", "a transmutation circle etched in silver, humming with transmutative energy",
	"an enchanted cabinet that offers cryptic trading advice in a whisper", "a floor-to-ceiling apothecary cabinet with drawers labeled in glowing script", "a levitating display sphere where treasures orbit in midair", "an alchemical incubator slowly growing custom homunculi",
];

export const SHOP_EXTERIOR_TEMPLATES: readonly string[] = [
	"The building is a {building_type} that boasts {unique_building_feature}.",
	"You find a {building_type} with {unique_building_feature} gracing its facade.",
	"Standing before you is a {building_type}, marked by {unique_building_feature}.",
	"This {building_type} is distinguished by {unique_building_feature}.",
	"Before you lies a {building_type}, its entrance highlighted by {unique_building_feature}.",
	"A {building_type} welcomes you, featuring {unique_building_feature} as its signature detail.",
	"The {building_type} catches your eye with {unique_building_feature}.",
	"A {building_type} reveals itself, {unique_building_feature}.",
	"You are drawn to a {building_type} that proudly displays {unique_building_feature}.",
	"The facade of this {building_type} is notable for {unique_building_feature}.",
	"From the street, you spot a {building_type} distinguished by {unique_building_feature}.",
	"Nestled among its neighbors, a {building_type} stands out thanks to {unique_building_feature}.",
	"A {building_type} rises before you, and {unique_building_feature} immediately draws your attention.",
	"The {building_type} before you makes an impression with {unique_building_feature}.",
	"A sign swings above a {building_type}, but it's {unique_building_feature} that truly defines this place.",
	"You approach a {building_type} where {unique_building_feature} hints at wonders within.",
	"Tucked away on the corner stands a {building_type}, easily recognized by {unique_building_feature}.",
];

export const SHOP_INTERIOR_TEMPLATES: readonly string[] = [
	"Inside, {inside_lighting} casts a warm glow over {unique_interior_feature}.",
	"Within, {inside_lighting} sets the mood, while {unique_interior_feature} catches the eye.",
	"The interior is bathed in {inside_lighting}, which highlights {unique_interior_feature}.",
	"Inside the shop, {unique_interior_feature} is illuminated by {inside_lighting}.",
	"Stepping inside, you find {unique_interior_feature} and {inside_lighting}.",
	"The space is filled with {inside_lighting}, revealing {unique_interior_feature}.",
	"Within these walls, {unique_interior_feature} stands out under {inside_lighting}.",
	"As you enter, {inside_lighting} draws your gaze to {unique_interior_feature}.",
	"You step into a room lit by {inside_lighting}, where {unique_interior_feature} dominates the space.",
	"Crossing the threshold, you notice {inside_lighting} and, beneath it, {unique_interior_feature}.",
	"The first thing you register is {inside_lighting}; then you spot {unique_interior_feature}.",
	"{unique_interior_feature} anchors the room, wrapped in the glow of {inside_lighting}.",
	"Under {inside_lighting}, every detail of {unique_interior_feature} seems to come alive.",
	"The warm embrace of {inside_lighting} leads your eyes inevitably to {unique_interior_feature}.",
];

export const SHOP_ITEM_TEMPLATES: readonly string[] = [
	"Among the goods is {unique_item}.",
	"A notable item for sale is {unique_item}.",
	"You can't miss {unique_item} among the wares.",
	"On display, there is {unique_item} waiting for a new owner.",
	"One of the most intriguing items is {unique_item}.",
	"The shopkeeper gestures toward {unique_item}.",
	"Your eyes are immediately drawn to {unique_item} on a velvet cushion.",
	"Nestled in a display case, you spot {unique_item}.",
	"The finest piece on offer is clearly {unique_item}.",
	"Pride of place goes to {unique_item}, showcased on a pedestal of its own.",
	"In the corner, a spotlight seems to fall naturally on {unique_item}.",
	"The shopkeeper carefully unwraps a cloth to reveal {unique_item}.",
	"A quiet hum of power emanates from {unique_item} sitting on the counter.",
	"Resting on a bed of silk, {unique_item} seems to wait for the right buyer.",
	"{unique_item} hangs from a hook, spinning slowly as if caught in an invisible breeze.",
	"Behind a locked glass pane, {unique_item} glimmers with quiet promise.",
];

export const SHOP_ITEM_ADJECTIVES: readonly string[] = [
	"mystical", "ancient", "enchanted", "legendary", "rare", "mythical", "cursed", "blessed", "ornate", "forgotten",
	"celestial", "shadowy", "divine", "arcane", "eldritch", "haunted", "runed", "pristine", "corrupted", "shimmering",
	"translucent", "luminous", "primal", "ethereal", "otherworldly", "void-touched", "star-forged", "dragon-carved", "fey-wrought", "soul-bound",
	"time-worn", "blood-forged", "storm-charged", "dream-woven", "phantom", "ember-lit", "rune-etched", "crystal-studded", "necrotic", "astral",
	"chromatic", "resonant", "vorpal", "fractal", "phase-shifted", "fate-bound", "sunfire-infused", "alchemically-grown", "mind-bonded", "illusory",
	"petal-forged", "shadow-weave", "prophecy-tuned", "spell-weave", "frost-forged", "gravity-defying", "awakened",
];

export const SHOP_ITEM_TYPES: readonly string[] = [
	"sword", "armor", "potion", "spellbook", "amulet", "ring", "dagger", "shield", "staff", "wand",
	"talisman", "cloak", "boots", "helm", "gauntlets", "bracers", "belt", "orb", "tome", "relic",
	"hourglass", "crystal ball", "quill", "lantern", "compass", "crossbow", "warhammer", "scepter", "chalice", "crown",
	"mask", "monocle", "lute", "horn", "brazier", "censer", "phylactery", "totem", "sigil stone", "runestone",
	"grimoire", "codex", "manacles", "diadem", "pauldron", "greaves", "vambraces", "gorget", "longbow", "hand crossbow",
	"scrying tablet", "illusion prism", "spell matrix", "mind crystal", "animated harness", "homunculus whistle", "transmutation crucible", "ethereal blade", "levitation stone", "divining lens",
	"warding charm", "alchemical syringe", "invisibility shroud", "bound spirit gem",
];

export const SHOP_ITEM_PROPERTIES: readonly string[] = [
	"sings when swung", "adapts to its wearer's form", "shimmers with every color of the rainbow", "has pages that change with every reading", "glows with ancient power",
	"whispers secrets of the past", "emits a faint, eerie hum", "feels unnaturally cold to the touch", "warms in the presence of danger", "reveals hidden runes under moonlight",
	"floats just above any surface it is placed upon", "grows warm when pointed toward treasure", "weeps tears of glowing liquid at dawn", "casts no shadow in any light", "vibrates softly when lies are spoken nearby",
	"flickers between solid and translucent form", "smells faintly of ozone and distant rain", "leaves frost patterns on nearby surfaces", "draws tiny motes of light from the surrounding air", "grants fleeting visions of possible futures when held",
	"turns invisible in direct sunlight", "grows heavier the closer you are to your destination", "lets out a mournful note when blood is spilled nearby", "etches a single new rune into its surface at each full moon", "refuses to be wielded by the unworthy, becoming impossibly heavy",
	"absorbs the last words spoken to it and whispers them back at dawn", "reverses its own age, growing newer with each use", "can only be seen in peripheral vision", "screams silently when touched by a liar", "emits a pulse that briefly stops time for nearby insects",
	"conjures ghostly silhouettes of every wielder who came before", "reshapes itself to match the wielder's fighting style", "emits a deep resonant tone that snuffs out nearby magical lights", "can be folded into a palm-sized cube when not in use", "shows a vision of its previous owner's final moments when held at dusk",
	"binds itself to a new wielder's blood after each use", "hums a warning melody that grows louder as danger approaches", "phases out of sync with reality for exactly three seconds every hour", "hums a different popular tune from a century ago each time it is activated",
];
