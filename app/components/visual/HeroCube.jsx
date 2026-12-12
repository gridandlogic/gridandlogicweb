"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const SPACING = 1.02;
const QUARTER_TURN = Math.PI / 2;
const MOVES = [
  { axis: "y", layer: 1, direction: -1 },
  { axis: "x", layer: 1, direction: 1 },
  { axis: "z", layer: 1, direction: -1 },
  { axis: "y", layer: -1, direction: 1 },
  { axis: "x", layer: -1, direction: -1 },
  { axis: "z", layer: -1, direction: 1 },
];

const FACE_COLORS = {
  front: "#13dfe2",
  back: "#ef7778",
  right: "#f2a956",
  left: "#75d78f",
  top: "#f5f7ee",
  bottom: "#efd364",
};

function createCube() {
  const group = new THREE.Group();
  const pieces = [];
  const bodyGeometry = new RoundedBoxGeometry(0.94, 0.94, 0.94, 4, 0.065);
  const stickerGeometry = new RoundedBoxGeometry(0.77, 0.77, 0.028, 3, 0.065);
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: "#0a141b",
    metalness: 0.35,
    roughness: 0.34,
    clearcoat: 0.45,
  });
  const stickerMaterials = Object.fromEntries(
    Object.entries(FACE_COLORS).map(([face, color]) => [
      face,
      new THREE.MeshPhysicalMaterial({ color, metalness: 0.16, roughness: 0.27, clearcoat: 0.72 }),
    ]),
  );

  const addSticker = (piece, face, axis, sign) => {
    const sticker = new THREE.Mesh(stickerGeometry, stickerMaterials[face]);
    sticker.position[axis] = sign * 0.482;
    if (axis === "x") sticker.rotation.y = Math.PI / 2;
    if (axis === "y") sticker.rotation.x = Math.PI / 2;
    piece.add(sticker);
  };

  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && y === 0 && z === 0) continue;
        const piece = new THREE.Group();
        piece.position.set(x * SPACING, y * SPACING, z * SPACING);
        piece.userData.grid = { x, y, z };
        piece.add(new THREE.Mesh(bodyGeometry, bodyMaterial));
        if (z === 1) addSticker(piece, "front", "z", 1);
        if (z === -1) addSticker(piece, "back", "z", -1);
        if (x === 1) addSticker(piece, "right", "x", 1);
        if (x === -1) addSticker(piece, "left", "x", -1);
        if (y === 1) addSticker(piece, "top", "y", 1);
        if (y === -1) addSticker(piece, "bottom", "y", -1);
        group.add(piece);
        pieces.push(piece);
      }
    }
  }

  return {
    group,
    pieces,
    dispose() {
      bodyGeometry.dispose();
      stickerGeometry.dispose();
      bodyMaterial.dispose();
      Object.values(stickerMaterials).forEach((material) => material.dispose());
    },
  };
}

export default function HeroCube() {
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
    renderer.toneMappingExposure = 1.5;
    node.appendChild(renderer.domElement);
    node.dataset.webgl = "ready";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 8.1);
    scene.add(new THREE.HemisphereLight(0xe8fffb, 0x132735, 2.2));
    const key = new THREE.DirectionalLight(0xffffff, 4.1);
    key.position.set(-3, 5, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x39f3e6, 2.8);
    rim.position.set(4, -1, -4);
    scene.add(rim);

    const sculpture = new THREE.Group();
    const cube = createCube();
    sculpture.add(cube.group);
    scene.add(sculpture);

    const resize = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = width < 500 ? 8.3 : 8.1;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(node);
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    const onPointerMove = (event) => {
      const bounds = node.getBoundingClientRect();
      pointer.x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
      pointer.y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    };
    const onPointerLeave = () => { pointer.x = 0; pointer.y = 0; };
    node.addEventListener("pointermove", onPointerMove, { passive: true });
    node.addEventListener("pointerleave", onPointerLeave);

    let visible = true;
    const visibilityObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { rootMargin: "100px" });
    visibilityObserver.observe(node);

    let move;
    let moveIndex = 0;
    let lastMoveAt = 0;
    let frame;
    const finishMove = () => {
      move.group.rotation[move.axis] = move.target;
      move.group.updateMatrixWorld(true);
      for (const piece of move.pieces) {
        cube.group.attach(piece);
        piece.userData.grid = {
          x: Math.round(piece.position.x / SPACING),
          y: Math.round(piece.position.y / SPACING),
          z: Math.round(piece.position.z / SPACING),
        };
      }
      cube.group.remove(move.group);
      move = null;
    };
    const startMove = (now) => {
      const next = MOVES[moveIndex % MOVES.length];
      moveIndex++;
      const pieces = cube.pieces.filter((piece) => piece.userData.grid[next.axis] === next.layer);
      const turnGroup = new THREE.Group();
      cube.group.add(turnGroup);
      pieces.forEach((piece) => turnGroup.attach(piece));
      move = {
        ...next,
        pieces,
        group: turnGroup,
        start: now,
        duration: 760,
        target: next.direction * QUARTER_TURN,
      };
    };
    const draw = (now) => {
      if (visible) {
        const time = now * 0.001;
        if (!reducedMotion) {
          if (!lastMoveAt) lastMoveAt = now;
          if (!move && now - lastMoveAt > 1500) startMove(now);
          if (move) {
            const progress = Math.min(1, (now - move.start) / move.duration);
            const eased = progress * progress * (3 - 2 * progress);
            move.group.rotation[move.axis] = move.target * eased;
            if (progress === 1) {
              finishMove();
              lastMoveAt = now;
            }
          }
          smoothPointer.x += (pointer.x - smoothPointer.x) * 0.06;
          smoothPointer.y += (pointer.y - smoothPointer.y) * 0.06;
        }
        sculpture.rotation.set(
          0.36 + (reducedMotion ? 0 : Math.sin(time * 0.38) * 0.08 - smoothPointer.y * 0.15),
          -0.48 + (reducedMotion ? 0 : time * 0.13 + smoothPointer.x * 0.2),
          reducedMotion ? -0.08 : -0.08 + Math.sin(time * 0.25) * 0.04,
        );
        sculpture.position.y = reducedMotion ? 0 : Math.sin(time * 0.72) * 0.08;
        renderer.render(scene, camera);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      node.removeEventListener("pointermove", onPointerMove);
      node.removeEventListener("pointerleave", onPointerLeave);
      cube.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={holder} className="hero-cube" role="img" aria-label="Animated 3D Rubik's cube with turning faces">
      <div className="hero-cube__fallback" aria-hidden="true">
        {Array.from({ length: 9 }, (_, index) => <span key={index} />)}
      </div>
    </div>
  );
}
