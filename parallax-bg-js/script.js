import Layer from "./src/Layer.js";
import gameConfig from "./src/GameConfig.js";

const canvas = document.getElementById("canvas");
const context = canvas.getContext("2d");
const CANVAS_WIDTH = (canvas.width = 800);
const CANVAS_HEIGHT = (canvas.height = 700);

const backgroundLayer1 = new Image();
backgroundLayer1.src = "./assets/layer-1.png";

const backgroundLayer2 = new Image();
backgroundLayer2.src = "./assets/layer-2.png";

const backgroundLayer3 = new Image();
backgroundLayer3.src = "./assets/layer-3.png";

const backgroundLayer4 = new Image();
backgroundLayer4.src = "./assets/layer-4.png";

const backgroundLayer5 = new Image();
backgroundLayer5.src = "./assets/layer-5.png";

window.addEventListener("load", () => {
  const slider = document.getElementById("slider");
  slider.value = gameConfig.gameSpeed;
  const gameSpeedElement = document.getElementById("game-speed");
  gameSpeedElement.innerHTML = gameConfig.gameSpeed;

  slider.addEventListener("change", (event) => {
    gameConfig.gameSpeed = event.target.value;
    gameSpeedElement.innerHTML = gameConfig.gameSpeed;
  });

  const layer1 = new Layer(backgroundLayer1, 0.2, context);
  const layer2 = new Layer(backgroundLayer2, 0.4, context);
  const layer3 = new Layer(backgroundLayer3, 0.6, context);
  const layer4 = new Layer(backgroundLayer4, 0.8, context);
  const layer5 = new Layer(backgroundLayer5, 1, context);

  const layers = [layer1, layer2, layer3, layer4, layer5];

  function animate() {
    context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
    layers.forEach((layer) => {
      layer.update();
      layer.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
});
