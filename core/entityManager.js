export class EntityManager {
	constructor() {
		this.entities = [];
	}

	add(entity) {
		this.entities.push(entity);
	}

	update(dt, input, room) {
		for (const e of this.entities) {
			if (e.dead) continue;

			// Detectar cuántos parámetros acepta el método update
			if (e.update.length === 3) {
				e.update(dt, input, room); // Player, Enemy con room
			} else if (e.update.length === 2) {
				e.update(dt, input); // Entidades simples
			} else {
				e.update(dt); // Items, efectos
			}
		}

		this.entities = this.entities.filter((e) => !e.dead);
	}

	render(ctx) {
		for (const e of this.entities) {
			e.render(ctx);
		}
	}

	getAll() {
		return this.entities;
	}

	getPlayer() {
		return this.entities.find((e) => e.type === "player");
	}

	getEnemies() {
		return this.entities.filter((e) => e.type === "enemy");
	}
}