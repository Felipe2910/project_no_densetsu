// src/world/room.js
import { EntityManager } from "../core/entityManager.js";
import { TileMap } from "./tilemap.js";

export class Room {
	constructor(mapData) {
		this.tileMap = new TileMap(mapData);
		this.entities = new EntityManager();

		this.transports = mapData.transports || [];

		this.id = null;
		this.worldId = null;
	}

	addEntity(entity) {
		this.entities.add(entity);
	}

	update(dt, input) {
		// Guardar posición previa
		for (const e of this.entities.getAll()) {
			e.prevX = e.x;
			e.prevY = e.y;
		}

		this.entities.update(dt, input);

		// Colisiones con tiles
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
				const i = y * this.tileMap.width + x;
				if (this.tileMap.tiles[i] === 1) {
					ctx.fillStyle = "#2c2c2c";
					ctx.fillRect(x * ts, y * ts, ts, ts);
				}
			}
		}
	}

	// 🔑 Detecta si el jugador pisa un transporte
	checkTransport(player) {
		for (const t of this.transports) {
			if (
				player.x < t.x + t.width &&
				player.x + player.width > t.x &&
				player.y < t.y + t.height &&
				player.y + player.height > t.y
			) {
				return {
					target: {
						world: t.targetWorld,
						room: t.targetRoom,
						spawn: null, // El spawn se toma del mapa
					},
				};
			}
		}
		return null;
	}
}
