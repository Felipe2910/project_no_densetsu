import { Room } from "./room.js";
import { EnemyFactory } from "../systems/enemyFactory.js";
import { Player } from "../entities/player.js";
import { AssetLoader } from "../core/assetLoader.js";

export class WorldLoader {
	static async load(worldId, roomId = null) {
		console.log("[WorldLoader] load()", worldId);

		const world = await AssetLoader.loadJSON(`./data/worlds/${worldId}.json`);

		const roomKey = roomId ?? world.startRoom;
		const roomData = world.rooms[roomKey];

		if (!roomData) throw new Error(`Room not found: ${roomKey}`);

		return this._createRoom(worldId, roomKey, roomData);
	}

	static _createRoom(worldId, roomKey, roomData) {
		console.log("[WorldLoader] _createRoom()", roomKey);

		// 👇 MAP JSON
		return AssetLoader.loadJSON(`./world/maps/${roomData.map}.json`).then((mapData) => {
			const room = new Room(mapData);
			room.id = roomKey;
			room.worldId = worldId;
			room.setDoors(roomData.doors);

			console.log("[WorldLoader] Room created:", worldId, roomKey);

			if (mapData.markers?.playerSpawn) {
				const { x, y } = mapData.markers.playerSpawn;
				room.addEntity(new Player(x, y));
				console.log("[WorldLoader] Player spawned", x, y);
			}

			roomData.enemies?.forEach((type, i) => {
				const spawn = mapData.markers.enemySpawns?.[i];
				if (!spawn) return;
				room.addEntity(EnemyFactory.create(type, spawn.x, spawn.y));
			});

			return room;
		});
	}
}
