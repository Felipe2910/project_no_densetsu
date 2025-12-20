import { Player } from "../entities/player.js";
import { Enemy } from "../entities/enemy.js";
import { Chest, Sign, Bush, Rock } from "../entities/objects.js";
import { AssetLoader } from "../core/assetLoader.js";

export class EntityFactory {
	static createPlayer(x, y) {
		return new Player(x, y);
	}

	static createEnemy(type, x, y) {
		const enemyData = AssetLoader.get("enemies")?.[type];
		if (!enemyData) {
			console.warn(`Enemy type '${type}' not found`);
			return null;
		}
		return new Enemy(x, y, enemyData);
	}

	static createObject(objectData) {
		if (!objectData || !objectData.type) {
			console.warn("[EntityFactory] Invalid object data:", objectData);
			return null;
		}

		switch (objectData.type) {
			case "chest":
				return new Chest(objectData);
			case "sign":
				return new Sign(objectData);
			case "bush":
				return new Bush(objectData);
			case "rock":
				return new Rock(objectData);
			default:
				console.warn(`[EntityFactory] Unknown object type: ${objectData.type}`);
				return null;
		}
	}
}