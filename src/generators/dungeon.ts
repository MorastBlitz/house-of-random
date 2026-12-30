/** Dungeon Builder generator (5-Room Dungeon). */

import { Alignment, Dungeon, DungeonRoom } from "../types";
import {
	DUNGEON_ADDED_PARTS,
	DUNGEON_ALIGNMENTS,
	DUNGEON_CAVE_DESCRIPTIONS,
	DUNGEON_CLIMAX_CONTENT,
	DUNGEON_DECAY_DEGREES,
	DUNGEON_ENTRANCE_DESCRIPTIONS,
	DUNGEON_ENVIRONMENTS,
	DUNGEON_FIVE_ROOM_ROLES,
	DUNGEON_GUARDIANS,
	DUNGEON_NAMES,
	DUNGEON_NEW_INHABITANTS,
	DUNGEON_NPC_CONCEPTS,
	DUNGEON_OLD_INHABITANTS,
	DUNGEON_PUZZLE_IDEAS,
	DUNGEON_REWARD_REVELATIONS,
	DUNGEON_ROOM_ALIGNMENTS,
	DUNGEON_ROOM_DETAILS,
	DUNGEON_TRAP_SETBACKS,
	DUNGEON_USAGE_PURPOSES,
	DUNGEON_USAGE_TEMPLATES,
	Guardian,
	Inhabitant,
} from "../data/dungeons";
import { chance, fillTemplate, pick } from "../util/random";

/** Rooms not listed in the alignment map are compatible with every alignment. */
function roomFitsAlignment(roomName: string, alignment: Alignment): boolean {
	const allowed = DUNGEON_ROOM_ALIGNMENTS[roomName];
	if (!allowed) {
		return true;
	}
	return allowed.includes(alignment);
}

/** Pick a random entry matching the alignment, falling back to the whole pool. */
function pickByAlignment<T extends Inhabitant | Guardian>(pool: readonly T[], alignment: Alignment): T {
	const compatible = pool.filter((entry) => entry.alignment === alignment);
	return pick(compatible.length > 0 ? compatible : pool);
}

function generateUsage(): string {
	return fillTemplate(pick(DUNGEON_USAGE_TEMPLATES), { purpose: pick(DUNGEON_USAGE_PURPOSES) });
}

/** Roll a complete 5-room dungeon. */
export function generateDungeon(): Dungeon {
	const oldInhabitant = pick(DUNGEON_OLD_INHABITANTS);
	const oldAlignment = oldInhabitant.alignment;

	let newInhabitant: Inhabitant;
	if (chance(0.5)) {
		newInhabitant = pickByAlignment(DUNGEON_NEW_INHABITANTS, oldAlignment);
	} else {
		// Favour a contrasting alignment for drama.
		const others = DUNGEON_ALIGNMENTS.filter((a) => a !== oldAlignment);
		newInhabitant = pickByAlignment(DUNGEON_NEW_INHABITANTS, pick(others));
	}
	const newAlignment = newInhabitant.alignment;

	const rooms: DungeonRoom[] = [];
	for (const roleDef of DUNGEON_FIVE_ROOM_ROLES) {
		const compatible = roleDef.pool.filter((room) => roomFitsAlignment(room, newAlignment));
		const pool = compatible.length > 0 ? compatible : roleDef.pool;
		const roomName = pick(pool);

		const room: DungeonRoom = {
			role: roleDef.role,
			room: roomName,
			roomDetail: pick(DUNGEON_ROOM_DETAILS),
			usage: generateUsage(),
			degreeOfDecay: pick(DUNGEON_DECAY_DEGREES),
			addedParts: pick(DUNGEON_ADDED_PARTS),
		};

		if (chance(0.5)) {
			room.caveDescription = pick(DUNGEON_CAVE_DESCRIPTIONS);
		}

		switch (roleDef.extraType) {
			case "guardian": {
				room.entranceDescription = pick(DUNGEON_ENTRANCE_DESCRIPTIONS);
				const guardian = pickByAlignment(DUNGEON_GUARDIANS, newAlignment);
				room.guardianName = guardian.name;
				room.guardianDesc = guardian.desc;
				room.guardianAlignment = guardian.alignment;
				break;
			}
			case "puzzle_npc": {
				if (chance(0.5)) {
					room.puzzleIdea = pick(DUNGEON_PUZZLE_IDEAS);
				} else {
					room.npcConcept = pick(DUNGEON_NPC_CONCEPTS);
				}
				break;
			}
			case "trap": {
				room.trapSetback = pick(DUNGEON_TRAP_SETBACKS);
				break;
			}
			case "climax": {
				const content = DUNGEON_CLIMAX_CONTENT[newAlignment] ?? DUNGEON_CLIMAX_CONTENT.neutral;
				room.climaxType = content.type;
				room.climaxDescription = pick(content.entries);
				break;
			}
			case "reward": {
				const pool = DUNGEON_REWARD_REVELATIONS[newAlignment] ?? DUNGEON_REWARD_REVELATIONS.neutral;
				room.rewardRevelation = pick(pool);
				break;
			}
		}

		rooms.push(room);
	}

	return {
		name: pick(DUNGEON_NAMES),
		environment: pick(DUNGEON_ENVIRONMENTS),
		oldInhabitants: oldInhabitant.name,
		oldAlignment,
		newInhabitants: newInhabitant.name,
		newAlignment,
		rooms,
	};
}
