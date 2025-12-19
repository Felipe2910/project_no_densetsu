export class Entity {
	constructor(x, y, w = 16, h = 16) {
		this.x = x;
		this.y = y;
		this.width = w;
		this.height = h;

		this.solid = true;
		this.dead = false;
	}

	update(dt) {}
	render(ctx) {}

	getBounds() {
		return {
			x: this.x,
			y: this.y,
			w: this.width,
			h: this.height,
		};
	}
}
