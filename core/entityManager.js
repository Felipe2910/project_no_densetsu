export class EntityManager {
	constructor() {
		this.entities = [];
	}

	add(entity) {
		this.entities.push(entity);
	}

	update(dt, input) {
		for (const e of this.entities) {
			if (e.dead) continue;

			if (e.update.length === 2) {
				e.update(dt, input);
			} else {
				e.update(dt);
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
}
