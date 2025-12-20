// src/world/room.js
import { EntityManager } from "../core/entityManager.js";

// room.js
export class Room {
	constructor(mapData) {
		this.mapData = mapData;
		this.entities = new EntityManager(); // Asume que tienes esto
		this.transports = [];
		this.triggers = [];
		this.objects = [];

		// Propiedades del mapa
		this.width = mapData.width;
		this.height = mapData.height;
		this.tileSize = mapData.tileSize || 16;
		this.layers = mapData.layers;
	}

	addEntity(entity) {
		if (entity) {
			this.entities.add(entity);
		}
	}

	addTransport(transport) {
		this.transports.push(transport);
	}

	addTrigger(trigger) {
		this.triggers.push(trigger);
	}

	addObject(object) {
		if (object) {
			this.objects.push(object);
		}
	}

	checkTransport(player) {
		for (let transport of this.transports) {
			if (this._checkCollision(player, transport)) {
				return transport;
			}
		}
		return null;
	}

	checkTriggers(player) {
		const activeTriggers = [];
		for (let trigger of this.triggers) {
			if (this._checkCollision(player, trigger)) {
				activeTriggers.push(trigger);
			}
		}
		return activeTriggers;
	}

	_checkCollision(entity, zone) {
		return (
			entity.x < zone.x + zone.width &&
			entity.x + entity.width > zone.x &&
			entity.y < zone.y + zone.height &&
			entity.y + entity.height > zone.y
		);
	}

	checkInteractions(player, input) {
		// Si el jugador presiona la tecla de interacción (ej: Space o E)
		if (input.interact) {
			for (let obj of this.objects) {
				if (!obj.interactive) continue;

				// Verificar si el jugador está cerca del objeto
				const distance = Math.hypot(
					player.x + player.width / 2 - (obj.x + obj.width / 2),
					player.y + player.height / 2 - (obj.y + obj.height / 2)
				);

				if (distance < 24) {
					// Rango de interacción
					const result = obj.interact(player);
					if (result) {
						return result;
					}
				}
			}
		}
		return null;
	}

	update(dt, input) {
		// Actualizar entidades
		this.entities.update(dt, input, this);

		// Actualizar objetos
		this.objects.forEach((obj) => obj.update?.(dt));

		// Verificar interacciones
		const player = this.entities.getPlayer();
		if (player) {
			const interaction = this.checkInteractions(player, input);
			if (interaction) {
				this.handleInteraction(interaction, player);
			}

			// Verificar triggers
			const triggers = this.checkTriggers(player);
			triggers.forEach((trigger) => this.handleTrigger(trigger));
		}
	}

	handleTrigger(trigger) {
		console.log("[Room] Trigger activated:", trigger.name);
		// Implementar lógica de triggers aquí
	}

	handleInteraction(interaction, player) {
		console.log("[Room] Interaction:", interaction);
		// Aquí puedes manejar diferentes tipos de interacciones
		// Por ejemplo, mostrar diálogos, añadir items, etc.
	}

	render(ctx) {
		// Renderizar capa de ground
		this.renderLayer(ctx, "ground");

		// Renderizar objetos
		this.objects.forEach((obj) => obj.render?.(ctx));

		// Renderizar entidades
		this.entities.render(ctx);

		// Renderizar transports (debug)
		if (window.DEBUG_MODE) {
			this.renderDebugTransports(ctx);
		}
	}

	renderLayer(ctx, layerName) {
		const layer = this.layers[layerName];
		if (!layer) return;

		const tileset = this.getTileset(); // Método para obtener tileset

		for (let y = 0; y < this.height; y++) {
			for (let x = 0; x < this.width; x++) {
				const index = y * this.width + x;
				const tileId = layer[index];
				const tile = tileset?.tiles[tileId];

				if (tile) {
					ctx.fillStyle = tile.color || "#000";
					ctx.fillRect(x * this.tileSize, y * this.tileSize, this.tileSize, this.tileSize);
				}
			}
		}
	}

	getTileset() {
		// Obtener tileset desde AssetLoader
		return window.AssetLoader?.get("tilesets");
	}

	renderDebugTransports(ctx) {
		ctx.strokeStyle = "#00ff00";
		ctx.lineWidth = 2;

		this.transports.forEach((transport) => {
			ctx.strokeRect(transport.x, transport.y, transport.width, transport.height);
			ctx.fillStyle = "#00ff00";
			ctx.font = "10px monospace";
			ctx.fillText("→", transport.x + 2, transport.y + 12);
		});

		ctx.strokeStyle = "#ffff00";
		this.triggers.forEach((trigger) => {
			ctx.strokeRect(trigger.x, trigger.y, trigger.width, trigger.height);
		});
	}

	isWalkable(x, y) {
		const tileX = Math.floor(x / this.tileSize);
		const tileY = Math.floor(y / this.tileSize);

		if (tileX < 0 || tileX >= this.width || tileY < 0 || tileY >= this.height) {
			return false;
		}

		const collisionLayer = this.layers.collision;
		if (!collisionLayer) return true;

		const index = tileY * this.width + tileX;
		return collisionLayer[index] === 0;
	}
}
