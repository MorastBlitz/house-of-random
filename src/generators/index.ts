/** Central dispatch for all generators. */

import { Dungeon, Faction, Genre, Npc, Place, Shop, Tavern, ToolId } from "../types";
import { generateNpc } from "./npc";
import { generateTavern } from "./tavern";
import { generateShop } from "./shop";
import { generatePlace } from "./place";
import { generateFaction } from "./faction";
import { generateDungeon } from "./dungeon";

export type GeneratedResult =
	| { tool: "npc"; data: Npc }
	| { tool: "tavern"; data: Tavern }
	| { tool: "shop"; data: Shop }
	| { tool: "place"; data: Place }
	| { tool: "faction"; data: Faction }
	| { tool: "dungeon"; data: Dungeon };

/** Run the generator for a tool, using the given name genre where relevant. */
export function generateResult(tool: ToolId, genre: Genre): GeneratedResult {
	switch (tool) {
		case "npc":
			return { tool, data: generateNpc(genre) };
		case "tavern":
			return { tool, data: generateTavern(genre) };
		case "shop":
			return { tool, data: generateShop(genre) };
		case "place":
			return { tool, data: generatePlace() };
		case "faction":
			return { tool, data: generateFaction(genre) };
		case "dungeon":
			return { tool, data: generateDungeon() };
	}
}
