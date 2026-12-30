import * as THREE from 'three';
import { GameRenderer } from './engine/Renderer.js';
import { CanyonTerrain } from './world/CanyonTerrain.js';

const canvas = document.getElementById('c');
const gameRenderer = new GameRenderer(canvas);
const renderer = await gameRenderer.init();

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x3a1628);
scene.fog = new THREE.FogExp2(0x6b2824, 0.011);

const camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.1, 300);
camera.position.set(0, 4.2, 10);
camera.lookAt(0, 1.5, -20);

gameRenderer.setResizeCallback((aspect) => {
  camera.aspect = aspect;
  camera.updateProjectionMatrix();
});

const sun = new THREE.DirectionalLight(0xffbe7b, 2.8);
sun.position.set(12, 18, -40);
sun.castShadow = true;
scene.add(sun);
scene.add(new THREE.HemisphereLight(0xffd6b0, 0x260d12, 0.7));

new CanyonTerrain(scene);

// Fixed timestep (60 Hz logique) + rendu plein débit GPU
const FIXED_DT = 1 / 60;
let accumulator = 0;
let last = performance.now();

function fixedUpdate(dt) {
  // Déplacement latéral, saut, fouet, collisions, spawn
}

function frame(now) {
  const frameDt = Math.min(0.05, (now - last) / 1000);
  last = now;
  accumulator += frameDt;

  while (accumulator >= FIXED_DT) {
    fixedUpdate(FIXED_DT);
    accumulator -= FIXED_DT;
  }

  gameRenderer.render(scene, camera);
  requestAnimationFrame(frame);
}

requestAnimationFrame(frame);
