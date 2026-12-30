import * as THREE from 'three';
import { WebGPURenderer } from 'three/webgpu';

export class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new WebGPURenderer({
      canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
  }

  async init() {
    await this.renderer.init();
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(window.innerWidth, window.innerHeight, false);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;

    window.addEventListener('resize', this.onResize);
    return this.renderer;
  }

  onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.renderer.setSize(w, h, false);
    if (this.onResizeCallback) this.onResizeCallback(w / h);
  };

  setResizeCallback(cb) {
    this.onResizeCallback = cb;
  }

  render(scene, camera) {
    this.renderer.render(scene, camera);
  }
}
