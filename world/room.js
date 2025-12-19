import { EntityManager } from "../core/entityManager.js";
import { TileMap } from "./tilemap.js";

export class Room {
	constructor(mapData) {
		this.tileMap = new TileMap(mapData);
		this.entities = new EntityManager();

		this.doors = {};
		this.id = null;
	}

	setDoors(doors) {
		this.doors = doors || {};
	}

	hasDoor(direction) {
		return !!this.doors[direction];
	}

	getDoor(direction) {
		return this.doors[direction];
	}

	addEntity(entity) {
		this.entities.add(entity);
	}

	update(dt, input) {
		// Guarda posision previa a colision
		for (const e of this.entities.getAll()) {
			e.prevX = e.x;
			e.prevY = e.y;
		}

		this.entities.update(dt, input);

		// Colisiones entity-tiles
		for (const e of this.entities.getAll()) {
			if (e.solid !== false) {
				this.tileMap.resolveCollision(e);
			}
		}
	}

	render(ctx) {
		this.renderTiles(ctx);
		this.entities.render(ctx);
	}

	renderTiles(ctx) {
		const ts = this.tileMap.tileSize;

		for (let y = 0; y < this.tileMap.height; y++) {
			for (let x = 0; x < this.tileMap.width; x++) {
				const index = y * this.tileMap.width + x;
				const tile = this.tileMap.tiles[index];

				if (tile === 1) {
					ctx.fillStyle = "#2c2c2c";
					ctx.fillRect(x * ts, y * ts, ts, ts);
				}
			}
		}
	}
}
