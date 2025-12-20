import { Room } from "./room.js";
import { AssetLoader } from "../core/assetLoader.js";
import { EntityFactory } from "../systems/entityFactory.js";

export class WorldLoader {
	static async load(worldId, roomId = null) {
		// Cargar metadata del mundo
		const world = await AssetLoader.loadWorld(worldId);
		const roomKey = roomId ?? world.startRoom;
		const roomData = world.rooms[roomKey];

		if (!roomData) {
			throw new Error(`Room '${roomKey}' not found in world '${worldId}'`);
		}

		// Cargar mapa
		const mapData = await AssetLoader.loadMap(roomData.map);

		return this._createRoom(worldId, roomKey, roomData, mapData);
	}

	static _createRoom(worldId, roomKey, roomData, mapData) {
		const room = new Room(mapData);
		room.id = roomKey;
		room.worldId = worldId;
		room.name = roomData.name || roomKey;

		// Procesar zonas del mapa
		this._processZones(room, mapData.zones, roomData);

		// Procesar objetos
		this._processObjects(room, mapData.objects);

		return room;
	}

	static _processZones(room, zones, roomData) {
		if (!zones) return;

		zones.forEach((zone, index) => {
			switch (zone.type) {
				case "spawn":
					this._handleSpawn(room, zone, roomData, index);
					break;
				case "transport":
					room.addTransport(zone);
					break;
				case "trigger":
					room.addTrigger(zone);
					break;
			}
		});
	}

	static _handleSpawn(room, zone, roomData, index) {
		if (zone.name === "player") {
			room.addEntity(EntityFactory.createPlayer(zone.x, zone.y));
		} else if (zone.name.startsWith("enemy_")) {
			const enemyIndex = parseInt(zone.name.split("_")[1]);
			const enemyType = roomData.enemies?.[enemyIndex];
			if (enemyType) {
				room.addEntity(EntityFactory.createEnemy(enemyType, zone.x, zone.y));
			}
		}
	}

	static _processObjects(room, objects) {
		if (!objects) return;

		objects.forEach((obj) => {
			room.addObject(EntityFactory.createObject(obj));
		});
	}
}
