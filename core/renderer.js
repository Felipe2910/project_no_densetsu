import { CONFIG } from "../config.js"

export class Renderer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");

        this.baseWidth = CONFIG.BASE_WIDTH;
        this.baseHeight = CONFIG.BASE_HEIGHT;

        this.resize();
        window.addEventListener("resize", () => this.resize());
    }

    resize() {
        const scaleX = window.innerWidth / this.baseWidth;
        const scaleY = window.innerHeight / this.baseHeight;
        this.scale = Math.floor(Math.min(scaleX, scaleY));

        if (this.scale < 1) this.scale = 1;

        this.canvas.width = this.baseWidth;
        this.canvas.height = this.baseHeight;

        this.canvas.style.width = `${this.baseWidth * this.scale}px`;
        this.canvas.style.height = `${this.baseHeight * this.scale}px`;

        this.ctx.imageSmoothingEnabled = false;
    }

    clear(color = "#000") {
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.baseWidth, this.baseHeight);
    }
}