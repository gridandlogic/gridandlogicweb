"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const palette = {
  ink: 0x10242c,
  teal: 0x27d9c9,
  mint: 0x9cf5dc,
  pale: 0xe7f5ec,
  steel: 0x6d8990,
  glass: 0x86dce2,
};

function material(color, extras = {}) {
  return new THREE.MeshStandardMaterial({ color, metalness: 0.25, roughness: 0.48, ...extras });
}

function box(group, size, position, color, extras) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material(color, extras));
  mesh.position.set(...position);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  group.add(mesh);
  return mesh;
}

function tube(group, start, end, radius, color) {
  const a = new THREE.Vector3(...start);
  const b = new THREE.Vector3(...end);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, a.distanceTo(b), 12), material(color));
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.sub(a).normalize());
  mesh.castShadow = true;
  group.add(mesh);
  return mesh;
}

function disc(group, radius, depth, position, color) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 32), material(color));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(...position);
  mesh.castShadow = true;
  group.add(mesh);
  return mesh;
}

function makeBike(group) {
  const wheelX = [-1.45, 1.45];
  for (const x of wheelX) {
    const tyre = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.105, 12, 40), material(0x132329, { roughness: 0.8 }));
    tyre.position.set(x, 0.82, 0);
    group.add(tyre);
    disc(group, 0.52, 0.055, [x, 0.82, 0.02], 0xa9c0be);
    disc(group, 0.16, 0.13, [x, 0.82, 0.12], palette.ink);
    for (let i = 0; i < 8; i++) {
      const angle = i * Math.PI / 4;
      tube(group, [x, 0.82, 0.13], [x + Math.cos(angle) * 0.48, 0.82 + Math.sin(angle) * 0.48, 0.13], 0.018, palette.steel);
    }
  }
  // A purposeful electric motorcycle silhouette: battery, frame, fork, saddle and lamp.
  box(group, [1.45, 0.56, 0.48], [0, 1.25, 0], palette.ink);
  box(group, [0.95, 0.34, 0.51], [-0.05, 1.31, 0.04], palette.teal, { metalness: 0.6 });
  box(group, [0.52, 0.16, 0.62], [-0.45, 1.75, 0], 0x17292c);
  box(group, [0.58, 0.18, 0.58], [-0.98, 1.58, 0], palette.ink);
  tube(group, [-1.45, 0.82, 0], [-0.86, 1.64, 0], 0.065, palette.steel);
  tube(group, [-0.86, 1.64, 0], [0.46, 1.56, 0], 0.072, palette.ink);
  tube(group, [0.46, 1.56, 0], [1.45, 0.82, 0], 0.07, palette.steel);
  tube(group, [-0.42, 1.7, 0], [0.48, 1.15, 0], 0.055, palette.steel);
  tube(group, [0.48, 1.15, 0], [-1.45, 0.82, 0], 0.052, palette.ink);
  tube(group, [1.45, 0.82, 0], [1.12, 2.12, 0], 0.09, palette.ink);
  tube(group, [1.12, 2.12, 0], [0.74, 2.19, 0], 0.052, palette.steel);
  tube(group, [0.73, 2.2, -0.38], [0.73, 2.2, 0.38], 0.048, palette.ink);
  disc(group, 0.21, 0.13, [1.34, 1.97, 0.11], palette.pale);
  box(group, [0.3, 0.1, 0.36], [-1.48, 1.57, 0], 0xd05c52);
  box(group, [1.2, 0.08, 0.6], [0, 0.23, 0], 0x183940);
  group.rotation.y = -0.36;
}

function makeHouse(group) {
  box(group, [4.2, 0.16, 2.85], [0, 0.28, 0.2], 0x56736e);
  box(group, [3.72, 1.95, 2.18], [0, 1.34, -0.16], 0xd5ded4, { metalness: 0.36 });
  box(group, [3.95, 0.13, 2.36], [0, 2.39, -0.16], palette.ink);
  box(group, [3.55, 0.08, 0.73], [0, 0.46, 1.28], 0x9d8975);
  // Thin corrugations give the building the recognizable container structure.
  for (let x = -1.75; x < 1.8; x += 0.22) {
    box(group, [0.024, 1.82, 0.035], [x, 1.34, -1.265], 0xb9c9bf);
  }
  for (let z = -1.14; z < 0.87; z += 0.22) {
    box(group, [0.035, 1.82, 0.022], [-1.88, 1.34, z], 0xb9c9bf);
  }
  box(group, [1.48, 1.3, 0.055], [-0.85, 1.44, 0.95], palette.ink);
  box(group, [1.35, 1.18, 0.067], [-0.85, 1.44, 0.995], palette.glass, { metalness: 0.55, roughness: 0.18 });
  box(group, [0.055, 1.22, 0.08], [-0.85, 1.44, 1.04], palette.ink);
  box(group, [0.78, 1.7, 0.07], [1.12, 1.14, 0.96], palette.ink);
  box(group, [0.66, 1.56, 0.08], [1.12, 1.1, 1.01], 0x476c67);
  box(group, [0.05, 0.16, 0.05], [1.37, 1.2, 1.08], palette.mint);
  for (const x of [-1.8, 1.8]) {
    box(group, [0.065, 0.95, 0.065], [x, 0.86, 1.55], 0x476762);
  }
  tube(group, [-1.85, 1.36, 1.55], [1.85, 1.36, 1.55], 0.038, 0x476762);
  group.rotation.y = -0.42;
}

function screenTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 700;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f1f5ec";
  ctx.fillRect(0, 0, 1024, 700);
  ctx.fillStyle = "#092b32";
  ctx.fillRect(0, 0, 1024, 72);
  ctx.fillStyle = "#8ef1dc";
  ctx.font = "bold 38px Arial";
  ctx.fillText("G  &  L", 48, 51);
  ctx.fillStyle = "#adc7c5";
  ctx.fillRect(750, 32, 62, 9);
  ctx.fillRect(842, 32, 62, 9);
  ctx.fillStyle = "#0b343a";
  ctx.font = "bold 78px Georgia";
  ctx.fillText("Ideas, designed", 55, 205);
  ctx.fillText("to move.", 55, 300);
  ctx.fillStyle = "#16776f";
  ctx.fillRect(56, 355, 220, 52);
  ctx.fillStyle = "#eafff5";
  ctx.font = "bold 23px Arial";
  ctx.fillText("Explore our work  ↗", 77, 389);
  ctx.fillStyle = "#c8ded5";
  ctx.fillRect(56, 500, 912, 145);
  for (let i = 0; i < 5; i++) {
    ctx.fillStyle = ["#1d8479", "#58baaa", "#a0d9bd", "#173f48", "#8dd8db"][i];
    ctx.fillRect(570 + i * 77, 545 - i * 23, 48, 100 + i * 23);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeStudio(group) {
  const texture = screenTexture();
  const screen = box(group, [4.1, 2.78, 0.13], [0, 1.48, 0], 0x122b32);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(3.93, 2.6), new THREE.MeshBasicMaterial({ map: texture }));
  face.position.set(0, 1.48, 0.075);
  group.add(face);
  box(group, [1.46, 0.82, 0.1], [-1.55, 0.47, 0.46], palette.pale);
  box(group, [1.26, 0.12, 0.11], [-1.55, 0.69, 0.53], palette.teal);
  box(group, [0.32, 0.32, 0.12], [-1.97, 0.31, 0.53], palette.ink);
  box(group, [0.45, 0.45, 0.15], [1.96, 2.83, 0.33], palette.teal, { metalness: 0.65 });
  box(group, [0.33, 0.33, 0.18], [2.18, 2.64, 0.47], palette.mint);
  screen.rotation.y = 0;
  group.rotation.y = -0.22;
  return texture;
}

export default function SceneModel({ kind = "studio", label, className = "" }) {
  const holder = useRef(null);

  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
    } catch {
      node.dataset.webgl = "unavailable";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = kind === "bike" ? 1.65 : 1.2;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(...(kind === "studio" ? [5.1, 3.7, 7.8] : [2.6, 2.2, 4.3]));
    camera.lookAt(0, kind === "studio" ? 1.5 : 1.25, 0);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x5d8280, kind === "bike" ? 2.8 : 2.2));
    const key = new THREE.DirectionalLight(0xffffff, kind === "bike" ? 4 : 3);
    key.position.set(-3, 7, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -5;
    key.shadow.camera.right = 5;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x6cf5eb, 2);
    rim.position.set(4, 4, -4);
    scene.add(rim);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    const model = new THREE.Group();
    scene.add(model);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(100, 100), new THREE.ShadowMaterial({ opacity: 0.28 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    let active = true;
    let texture;
    if (kind === "studio") {
      texture = makeStudio(model);
    } else {
      const path = kind === "bike" ? "/models/electric-enduro-motorcycle.glb" : "/models/shipping-container-home.glb";
      new GLTFLoader().load(path, ({ scene: asset }) => {
        if (!active) return;
        const bounds = new THREE.Box3().setFromObject(asset);
        const size = bounds.getSize(new THREE.Vector3());
        asset.scale.setScalar(3.65 / Math.max(size.x, size.z));
        asset.updateMatrixWorld(true);
        const scaled = new THREE.Box3().setFromObject(asset);
        asset.position.set(
          -(scaled.min.x + scaled.max.x) / 2,
          0.12 - scaled.min.y,
          -(scaled.min.z + scaled.max.z) / 2
        );
        asset.rotation.y = kind === "bike" ? 0.35 : 0;
        asset.traverse((part) => {
          if (part.isMesh) {
            part.castShadow = true;
            part.receiveShadow = true;
          }
        });
        model.add(asset);
        resize();
      }, undefined, () => {
        if (!active) return;
        if (kind === "bike") makeBike(model);
        else makeHouse(model);
        resize();
      });
    }

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = node;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      renderer.render(scene, camera);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: "100px" });
    visibilityObserver.observe(node);
    let frame;
    const draw = (time) => {
      if (visible) {
        model.rotation.y = (kind === "studio" ? -0.12 : -0.08) + (reduceMotion ? 0 : Math.sin(time * 0.0003) * 0.12);
        model.position.y = reduceMotion ? 0 : Math.sin(time * 0.0008) * 0.05;
        renderer.render(scene, camera);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      observer.disconnect();
      texture?.dispose();
      model.traverse((part) => {
        part.geometry?.dispose();
        const materials = Array.isArray(part.material) ? part.material : [part.material];
        for (const item of materials) {
          if (!item) continue;
          for (const value of Object.values(item)) if (value?.isTexture) value.dispose();
          item.dispose();
        }
      });
      ground.geometry.dispose();
      ground.material.dispose();
      room.traverse((part) => {
        part.geometry?.dispose();
        if (Array.isArray(part.material)) part.material.forEach((item) => item.dispose());
        else part.material?.dispose();
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [kind]);

  return (
    <div ref={holder} className={`scene-model ${className}`} role="img" aria-label={label} />
  );
}
