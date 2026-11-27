// Label botol 3D yang berputar (three.js) — sama seperti toples referensi
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const L = 630 / 1013;
const C = { CYL_TOP: 0.27, CYL_BOT: 0.87, CYL_WIDTH: 0.885, CYL_CURV: 3, GAP_LABEL: 0.09, LIGHT_INT: 0.58, LIGHT_AMB: 0.89, LIGHT_X: -1 };
const BASE_OFFSET = 182 / 360;

function createProductJar(root, { texture, onReady }) {
  const canvas = root.querySelector("[data-jar-canvas]");
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx || !texture) return null;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-L / 2, L / 2, 0.5, -0.5, 0.01, 10);
  camera.position.z = 5;
  scene.add(new THREE.AmbientLight(0xffffff, C.LIGHT_AMB));
  const spot = new THREE.SpotLight(0xffffff, C.LIGHT_INT * 5);
  spot.distance = 6; spot.angle = Math.PI / 4; spot.penumbra = 0.7; spot.decay = 1.2;
  spot.position.set(C.LIGHT_X, 0.5, 0.6);
  scene.add(spot, spot.target);
  spot.target.position.x = 0; spot.target.updateMatrixWorld();

  const h = C.CYL_BOT - C.CYL_TOP, r = (C.CYL_WIDTH * L) / 2, pts = [];
  for (let i = 0; i <= 16; i++) pts.push(new THREE.Vector2(r, (i / 16 - 0.5) * h));
  const geo = new THREE.LatheGeometry(pts, 128);
  const uOffset = { value: BASE_OFFSET }, uGap = { value: C.GAP_LABEL };
  const tex = new THREE.CanvasTexture(texture);
  tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const mat = new THREE.MeshStandardMaterial({ map: tex, side: THREE.FrontSide, roughness: 0.72, metalness: 0 });
  mat.onBeforeCompile = (s) => {
    s.uniforms.uGap = uGap; s.uniforms.uOffset = uOffset;
    s.fragmentShader = s.fragmentShader
      .replace("#include <common>", "#include <common>\nuniform float uGap;\nuniform float uOffset;")
      .replace("#include <map_fragment>", `
        #ifdef USE_MAP
          float _u = fract(vMapUv.x + uOffset);
          if (_u >= 1.0 - uGap) discard;
          float _r = _u / max(1.0 - uGap, 0.001);
          vec4 sampledDiffuseColor = texture2D(map, vec2(_r, vMapUv.y));
          diffuseColor *= sampledDiffuseColor;
        #endif`);
  };
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.5 - (C.CYL_TOP + C.CYL_BOT) / 2;
  mesh.rotation.x = (C.CYL_CURV * Math.PI) / 180;
  scene.add(mesh);

  let w = 0, hgt = 0, dirty = true, ready = false, alive = true, spin = 0, last = NaN, raf = 0;
  const resize = () => {
    const cw = canvas.clientWidth, ch = canvas.clientHeight;
    if (!cw || !ch) return;
    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.setSize(cw, ch, false);
    w = canvas.width = renderer.domElement.width;
    hgt = canvas.height = renderer.domElement.height;
    dirty = true;
  };
  resize();
  const ro = new ResizeObserver(resize); ro.observe(canvas);
  const loop = () => {
    if (!alive) return;
    const off = BASE_OFFSET - spin;
    if (dirty || off !== last) {
      uOffset.value = off;
      renderer.render(scene, camera);
      ctx.clearRect(0, 0, w, hgt);
      ctx.drawImage(renderer.domElement, 0, 0);
      last = off; dirty = false;
      if (!ready) { ready = true; onReady && onReady(); }
    }
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return {
    setSpin: (v) => { spin = Math.max(0, Math.min(1, v)); },
    destroy: () => { alive = false; cancelAnimationFrame(raf); ro.disconnect(); geo.dispose(); mat.dispose(); tex.dispose(); renderer.dispose(); renderer.forceContextLoss?.(); }
  };
}

window.createProductJar = createProductJar;
window.dispatchEvent(new Event("jar-lib-ready"));
