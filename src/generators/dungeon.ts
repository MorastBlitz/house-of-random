/** Dungeon Builder generator (5-Room Dungeon). */

import { Alignment, Dungeon, DungeonRoom } from "../types";
import { DUNGEON, Inhabitant } from "../data/dungeons";
import { chance, fillTemplate, pick, pickText } from "../util/random";

/** Rooms not listed in the alignment map are compatible with every alignment. */
function roomFitsAlignment(roomName: string, alignment: Alignment): boolean {
	return DUNGEON.roomAlignments[roomName]?.includes(alignment) ?? true;
}

/** Pick a random entry matching the alignment, falling back to the whole pool. */
function pickByAlignment<T extends Inhabitant>(pool: readonly T[], alignment: Alignment): T {
	const compatible = pool.filter((entry) => entry.alignment === alignment);
	return pick(compatible.length > 0 ? compatible : pool);
}

/** What the current inhabitants do with a room of the given role. */
function generateUsage(kind: string, roomName: string, alignment: Alignment): string {
	const usage = pickText(DUNGEON.usages[kind], [alignment, roomName]);
	return kind === "guardian" || kind === "puzzle"
		? fillTemplate(pick(DUNGEON.usageTemplates), { purpose: usage })
		: usage;
}

/** Roll a complete 5-room dungeon. */
export function generateDungeon(): Dungeon {
	const oldInhabitant = pick(DUNGEON.oldInhabitants);
	const oldAlignment = oldInhabitant.alignment;

	let newInhabitant: Inhabitant;
	if (chance(0.5)) {
		newInhabitant = pickByAlignment(DUNGEON.newInhabitants, oldAlignment);
	} else {
		// Favour a contrasting alignment for drama.
		const others = DUNGEON.alignments.filter((a) => a !== oldAlignment);
		newInhabitant = pickByAlignment(DUNGEON.newInhabitants, pick(others));
	}
	const newAlignment = newInhabitant.alignment;
	const tags = [newAlignment];

	const rooms: DungeonRoom[] = [];
	for (const roleDef of DUNGEON.roles) {
		const compatible = roleDef.pool.filter(
			(room) => roomFitsAlignment(room, newAlignment) && !rooms.some((other) => other.room === room)
		);
		const pool = compatible.length > 0 ? compatible : roleDef.pool;
		const roomName = pick(pool);

		const room: DungeonRoom = {
			role: roleDef.role,
			room: roomName,
			roomDetail: pickText(DUNGEON.details, tags),
			usage: generateUsage(roleDef.extra, roomName, newAlignment),
			degreeOfDecay: pick(DUNGEON.decays),
			addedParts: pickText(DUNGEON.additions, tags),
		};

		if (chance(0.5)) {
			room.caveDescription = pick(DUNGEON.caves);
		}

		switch (roleDef.extra) {
			case "guardian": {
				room.entranceDescription = pick(DUNGEON.entrances);
				const guardian = pickByAlignment(DUNGEON.guardians, newAlignment);
				room.guardianName = guardian.name;
				room.guardianDesc = guardian.desc;
				room.guardianAlignment = guardian.alignment;
				break;
			}
			case "puzzle": {
				if (chance(0.5)) {
					room.puzzleIdea = pick(DUNGEON.puzzles);
				} else {
					room.npcConcept = pickText(DUNGEON.npcs, tags);
				}
				break;
			}
			case "trap": {
				room.trapSetback = pick(DUNGEON.traps);
				break;
			}
			case "climax": {
				const content = DUNGEON.climax[newAlignment];
				room.climaxType = content.type;
				room.climaxDescription = pick(content.entries);
				break;
			}
			case "reward": {
				const pool = DUNGEON.rewards[newAlignment];
				room.rewardRevelation = pick(pool);
				break;
			}
		}

		rooms.push(room);
	}

	return {
		name: pick(DUNGEON.names),
		environment: pickText(DUNGEON.environments, tags),
		oldInhabitants: oldInhabitant.name,
		oldAlignment,
		newInhabitants: newInhabitant.name,
		newAlignment,
		rooms,
	};
}
