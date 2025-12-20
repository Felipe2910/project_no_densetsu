// src/entities/objects.js

export class Chest {
	constructor(data) {
		this.type = "chest";
		this.x = data.x;
		this.y = data.y;
		this.width = 16;
		this.height = 16;
		this.item = data.item;
		this.opened = data.opened || false;
		this.interactive = true;
	}

	update(dt) {
		// Chest es estático
	}

	interact(player) {
		if (!this.opened) {
			this.opened = true;
			console.log(`[Chest] Player obtained: ${this.item}`);
			// Aquí añadirías el item al inventario del player
			// player.inventory.add(this.item);
			return { type: "item", item: this.item };
		}
		return null;
	}

	render(ctx) {
		ctx.fillStyle = this.opened ? "#8b4513" : "#d4af37";
		ctx.fillRect(this.x, this.y, this.width, this.height);

		// Tapa del cofre
		ctx.fillStyle = this.opened ? "#654321" : "#b8860b";
		ctx.fillRect(this.x, this.y, this.width, this.height / 2);

		if (!this.opened) {
			// Cerradura
			ctx.fillStyle = "#000";
			ctx.fillRect(this.x + 6, this.y + 6, 4, 4);
		}
	}
}

export class Sign {
	constructor(data) {
		this.type = "sign";
		this.x = data.x;
		this.y = data.y;
		this.width = 16;
		this.height = 16;
		this.text = data.text;
		this.interactive = true;
		this.showingText = false;
		this.textTimer = 0;
	}

	update(dt) {
		if (this.textTimer > 0) {
			this.textTimer -= dt;
			if (this.textTimer <= 0) {
				this.showingText = false;
			}
		}
	}

	interact(player) {
		this.showingText = true;
		this.textTimer = 3000; // Mostrar por 3 segundos
		console.log(`[Sign] ${this.text}`);
		return { type: "text", text: this.text };
	}

	render(ctx) {
		// Poste
		ctx.fillStyle = "#8b4513";
		ctx.fillRect(this.x + 6, this.y + 8, 4, 8);

		// Letrero
		ctx.fillStyle = "#d2691e";
		ctx.fillRect(this.x, this.y, this.width, 10);

		ctx.strokeStyle = "#654321";
		ctx.lineWidth = 1;
		ctx.strokeRect(this.x, this.y, this.width, 10);

		// Mostrar texto si está activo
		if (this.showingText) {
			this.renderText(ctx);
		}
	}

	renderText(ctx) {
		const padding = 8;
		const textWidth = Math.min(200, ctx.measureText(this.text).width + padding * 2);
		const textHeight = 30;

		const boxX = this.x + this.width / 2 - textWidth / 2;
		const boxY = this.y - textHeight - 10;

		// Fondo del texto
		ctx.fillStyle = "rgba(0, 0, 0, 0.8)";
		ctx.fillRect(boxX, boxY, textWidth, textHeight);

		// Borde
		ctx.strokeStyle = "#fff";
		ctx.lineWidth = 2;
		ctx.strokeRect(boxX, boxY, textWidth, textHeight);

		// Texto
		ctx.fillStyle = "#fff";
		ctx.font = "12px monospace";
		ctx.textAlign = "center";
		ctx.fillText(this.text, boxX + textWidth / 2, boxY + textHeight / 2 + 4);
		ctx.textAlign = "left";
	}
}

export class Bush {
	constructor(data) {
		this.type = "bush";
		this.x = data.x;
		this.y = data.y;
		this.width = 16;
		this.height = 16;
		this.drops = data.drops || [];
		this.cut = false;
		this.interactive = true;
	}

	update(dt) {
		// Bush es estático
	}

	interact(player) {
		if (!this.cut) {
			this.cut = true;
			console.log(`[Bush] Dropped:`, this.drops);

			// Aquí podrías spawner items en el mundo
			return { type: "drops", items: this.drops };
		}
		return null;
	}

	render(ctx) {
		if (this.cut) return;

		// Arbusto
		ctx.fillStyle = "#2d5016";
		ctx.beginPath();
		ctx.arc(this.x + 8, this.y + 8, 8, 0, Math.PI * 2);
		ctx.fill();

		// Detalles
		ctx.fillStyle = "#3d6026";
		ctx.beginPath();
		ctx.arc(this.x + 5, this.y + 6, 4, 0, Math.PI * 2);
		ctx.fill();
		ctx.beginPath();
		ctx.arc(this.x + 11, this.y + 6, 4, 0, Math.PI * 2);
		ctx.fill();
	}
}

export class Rock {
	constructor(data) {
		this.type = "rock";
		this.x = data.x;
		this.y = data.y;
		this.width = 16;
		this.height = 16;
		this.solid = true;
	}

	update(dt) {
		// Rock es estático
	}

	render(ctx) {
		ctx.fillStyle = "#6b7280";
		ctx.fillRect(this.x, this.y, this.width, this.height);

		// Sombra
		ctx.fillStyle = "#4b5563";
		ctx.fillRect(this.x, this.y + 12, this.width, 4);

		// Highlights
		ctx.fillStyle = "#9ca3af";
		ctx.fillRect(this.x + 2, this.y + 2, 6, 6);
	}
}
