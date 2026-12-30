/** Shared types for all House of Random generators. */

export type Genre = "fantasy" | "scifi" | "cyberpunk";

export const GENRES: Genre[] = ["fantasy", "scifi", "cyberpunk"];

export const GENRE_LABELS: Record<Genre, string> = {
	fantasy: "Fantasy",
	scifi: "Sci-Fi",
	cyberpunk: "Cyberpunk",
};

export interface NpcName {
	male: string;
	female: string;
	lastname: string;
}

export interface Npc {
	name: NpcName;
	goal: string;
	trait: string;
	age: string;
	ageDescription: string;
	lineage: string;
	lineageDescription: string;
	origin: string;
	originDescription: string;
	secrets: string;
	secretsDescription: string;
	rumors: string;
	rumorsDescription: string;
	companions: string;
	companionsDescription: string;
	clothing: string;
	clothingDescription: string;
	hats: string;
	hatsDescription: string;
	posture: string;
	postureDescription: string;
	bodytype: string;
	bodytypeDescription: string;
	hair: string;
	hairDescription: string;
	haircolor: string;
	haircolorDescription: string;
	beard: string;
	beardDescription: string;
	skin: string;
	skinDescription: string;
}

export interface Tavern {
	name: string;
	district: string;
	location: string;
	description: string;
	unique: string;
	rumor: string;
}

export interface Shop {
	name: string;
	location: string;
	type: string;
	size: string;
	buildingDescription: string;
	interiorDescription: string;
	specialItem: string;
}

export interface Place {
	description: string;
	formerInhabitants: string;
	oldRole: string;
	newInhabitants: string;
	newRole: string;
	adventureHooks: string;
}

export interface Faction {
	name: string;
	type: string;
	typeDescription: string;
	trait: string;
	traitDescription: string;
	goal: string;
	goalDescription: string;
	ally: string;
	allyDescription: string;
	enemy: string;
	enemyDescription: string;
}

export type Alignment = "evil" | "neutral" | "good";

export interface DungeonRoom {
	role: string;
	room: string;
	roomDetail: string;
	usage: string;
	degreeOfDecay: string;
	addedParts: string;
	caveDescription?: string;
	entranceDescription?: string;
	guardianName?: string;
	guardianDesc?: string;
	guardianAlignment?: Alignment;
	puzzleIdea?: string;
	npcConcept?: string;
	trapSetback?: string;
	climaxType?: "boss" | "challenge";
	climaxDescription?: string;
	rewardRevelation?: string;
}

export interface Dungeon {
	name: string;
	environment: string;
	oldInhabitants: string;
	oldAlignment: Alignment;
	newInhabitants: string;
	newAlignment: Alignment;
	rooms: DungeonRoom[];
}

/** Tool identifiers, used for the tab bar, commands and note naming. */
export type ToolId = "npc" | "tavern" | "shop" | "place" | "faction" | "dungeon";

export interface ToolDefinition {
	id: ToolId;
	label: string;
	ribbon: string;
	hasGenre: boolean;
}

export const TOOLS: ToolDefinition[] = [
	{ id: "npc", label: "NPC Forge", ribbon: "person", hasGenre: true },
	{ id: "tavern", label: "Tavern Builder", ribbon: "beer", hasGenre: true },
	{ id: "shop", label: "Shop Builder", ribbon: "shopping-bag", hasGenre: true },
	{ id: "place", label: "Place Finder", ribbon: "map-pin", hasGenre: false },
	{ id: "faction", label: "Faction Builder", ribbon: "flag", hasGenre: true },
	{ id: "dungeon", label: "Dungeon Builder", ribbon: "castle", hasGenre: false },
];
