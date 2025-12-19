import { CONFIG } from "./config.js";
import { Game } from "./core/game.js";
import { Input } from "./core/input.js";
import { Renderer } from "./core/renderer.js";
import { Scene } from "./core/scene.js";
import { AssetLoader } from "./core/assetLoader.js"; // ⬅️ Importar AssetLoader

let gameTitle = "Project No Densetsu";
document.title = gameTitle;
const virtualInputs = document.getElementById("virtual-inputs");
if (navigator.maxTouchPoints > 0) {
	virtualInputs.style.display = "flex";
} else {
	virtualInputs.style.display = "none";
}

const canvas = document.getElementById("game");
const renderer = new Renderer(canvas);
const input = new Input();
const scene = new Scene();

// ⬅️ CARGAR DATOS PRIMERO
console.log("🔄 Cargando datos del juego...");
await AssetLoader.loadAllData();
console.log("✅ Datos cargados");

// ⬅️ LUEGO inicializar la escena
await scene.init();

let game;

function update(dt) {
	scene.update(dt, input);
}

function render() {
	renderer.clear("#1a1a1a");
	scene.render(renderer.ctx);

	if (CONFIG.DEBUG && game) {
		renderer.ctx.fillStyle = "#fff";
		renderer.ctx.font = "10px monospace";
		renderer.ctx.fillText(`FPS: ${game.fps}`, 8, 14);
	}
}

// 🚀 START
game = new Game(update, render);
game.start();
