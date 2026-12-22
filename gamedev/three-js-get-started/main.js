import "./style.css";

import * as THREE from "three";
import ElementHandler from "./src/utils/ElementHandler";

const planeGeometry = new THREE.PlaneGeometry(3, 3, 32);
const boxGeometry = new THREE.BoxGeometry(3, 1, 3);
const cylinderGeometry = new THREE.CylinderGeometry(1.5, 1.5, 1, 32);
const icosahedronGeometry = new THREE.IcosahedronGeometry(1.5, 0);
const coneGeometry = new THREE.ConeGeometry(1, 2, 32);
const baseMaterial = new THREE.MeshBasicMaterial({ color: "#d49011" });

const planeGeometryHandler = new ElementHandler(planeGeometry, baseMaterial);
const boxGeometryHandler = new ElementHandler(boxGeometry, baseMaterial);
const cylinderGeometryHandler = new ElementHandler(
  cylinderGeometry,
  baseMaterial
);
const icosahedronGeometryHandler = new ElementHandler(
  icosahedronGeometry,
  baseMaterial
);
const coneGeometryHandler = new ElementHandler(coneGeometry, baseMaterial);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);
const renderer = new THREE.WebGLRenderer();

scene.add(planeGeometryHandler.getMesh());
scene.add(boxGeometryHandler.getMesh());
scene.add(cylinderGeometryHandler.getMesh());
scene.add(icosahedronGeometryHandler.getMesh());
scene.add(coneGeometryHandler.getMesh());

camera.position.z = 8;

renderer.setSize(window.innerWidth, window.innerHeight);

planeGeometryHandler.setPosition(-12, 3);
boxGeometryHandler.setPosition(-6, 3);
cylinderGeometryHandler.setPosition(0, 3);
icosahedronGeometryHandler.setPosition(-11, -1);
coneGeometryHandler.setPosition(-6, -1);

function animate() {
  requestAnimationFrame(animate);
  planeGeometryHandler.incrementRotation(0.01, 0.01);
  boxGeometryHandler.incrementRotation(0.01, 0.01);
  cylinderGeometryHandler.incrementRotation(0.01, 0.01);
  icosahedronGeometryHandler.incrementRotation(0.01, 0.01);
  coneGeometryHandler.incrementRotation(0.01, 0.01);
  renderer.render(scene, camera);
}
animate();

document.querySelector("#app").appendChild(renderer.domElement);
