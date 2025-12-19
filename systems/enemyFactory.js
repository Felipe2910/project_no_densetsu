import { DataRegistry } from "../core/dataRegistry.js";
import { Enemy } from "../entities/enemy.js";

export class EnemyFactory {
	static create(type, x, y) {
		const data = DataRegistry.enemies?.[type];

		if (!data) {
			throw new Error(`Enemy '${type}' no existe en enemies.json`);
		}

		return new Enemy(x, y, data);
	}
}
