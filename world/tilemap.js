export class TileMap {
	constructor(mapData, tileSize = 16) {
		this.width = mapData.width;
		this.height = mapData.height;
		this.tiles = mapData.tiles;
		this.tileSize = tileSize;
	}

	isSolidTile(tx, ty) {
		if (tx < 0 || ty < 0 || tx >= this.width || ty >= this.height) return true;

		const index = ty * this.width + tx;
		return this.tiles[index] === 1;
	}

	resolveCollision(entity) {
		if (entity.solid === false) return;
		const ts = this.tileSize;

		const left = Math.floor(entity.x / ts);
		const right = Math.floor((entity.x + entity.width) / ts);
		const top = Math.floor(entity.y / ts);
		const bottom = Math.floor((entity.y + entity.height) / ts);

		if (
			this.isSolidTile(left, top) ||
			this.isSolidTile(right, top) ||
			this.isSolidTile(left, bottom) ||
			this.isSolidTile(right, bottom)
		) {
			// rollback simple
			entity.x = entity.prevX;
			entity.y = entity.prevY;
		}
	}
}
