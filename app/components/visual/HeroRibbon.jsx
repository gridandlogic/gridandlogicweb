"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const SEGMENTS = 168;
const WIDTH_SEGMENTS = 18;
const TAU = Math.PI * 2;

function createRibbon() {
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array((SEGMENTS + 1) * (WIDTH_SEGMENTS + 1) * 3);
  const colors = new Float32Array(positions.length);
  const indices = [];
  const shadow = new THREE.Color("#102c37");
  const mint = new THREE.Color("#a9fff0");
  const cyan = new THREE.Color("#21c9ca");
  const color = new THREE.Color();

  for (let i = 0; i <= SEGMENTS; i++) {
    const angle = (i / SEGMENTS) * TAU;
    for (let j = 0; j <= WIDTH_SEGMENTS; j++) {
      const across = j / WIDTH_SEGMENTS;
      const brightness = Math.max(0, Math.sin(angle * 1.5 + 0.5)) * 0.42 + 0.34;
      color.copy(shadow).lerp(mint, brightness + (1 - Math.abs(across - 0.5) * 2) * 0.18);
      color.lerp(cyan, Math.max(0, Math.sin(angle * 2 - 1)) * 0.26);
      color.toArray(colors, (i * (WIDTH_SEGMENTS + 1) + j) * 3);
    }
  }

  for (let i = 0; i < SEGMENTS; i++) {
    for (let j = 0; j < WIDTH_SEGMENTS; j++) {
      const a = i * (WIDTH_SEGMENTS + 1) + j;
      const b = a + WIDTH_SEGMENTS + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }

  geometry.setIndex(indices);
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
  return geometry;
}

function deformRibbon(geometry, time) {
  const positions = geometry.attributes.position.array;
  for (let i = 0; i <= SEGMENTS; i++) {
    const angle = (i / SEGMENTS) * TAU;
    const radius = 1.65 + 0.09 * Math.sin(3 * angle);
    const centerX = Math.cos(angle) * radius;
    const centerY = Math.sin(angle) * radius * 0.81;
    const centerZ = 0.22 * Math.sin(2 * angle);
    const radialX = Math.cos(angle);
    const radialY = Math.sin(angle);
    const twist = angle * 2 + 0.28 * Math.sin(3 * angle + time * 0.65) + time * 0.16;
    const cosTwist = Math.cos(twist);
    const sinTwist = Math.sin(twist);
    const sideX = radialX * cosTwist;
    const sideY = radialY * cosTwist;
    const sideZ = sinTwist;

    for (let j = 0; j <= WIDTH_SEGMENTS; j++) {
      const across = j / WIDTH_SEGMENTS - 0.5;
      const width = across * 1.08;
      const offset = (i * (WIDTH_SEGMENTS + 1) + j) * 3;
      positions[offset] = centerX + sideX * width;
      positions[offset + 1] = centerY + sideY * width;
      positions[offset + 2] = centerZ + sideZ * width + 0.06 * Math.sin(angle * 4 + time) * across;
    }
  }
  geometry.attributes.position.needsUpdate = true;
  geometry.computeVertexNormals();
}

export default function HeroRibbon() {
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
    renderer.toneMappingExposure = 1.45;
    node.appendChild(renderer.domElement);
    node.dataset.webgl = "ready";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 50);
    camera.position.set(0, 0, 7.2);
    scene.add(new THREE.HemisphereLight(0xe7fff9, 0x08202b, 2.4));
    const key = new THREE.DirectionalLight(0xffffff, 4.4);
    key.position.set(-3, 4, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x25e3dd, 5);
    rim.position.set(3, -2, -4);
    scene.add(rim);

    const geometry = createRibbon();
    const ribbon = new THREE.Mesh(
      geometry,
      new THREE.MeshPhysicalMaterial({
        vertexColors: true,
        side: THREE.DoubleSide,
        metalness: 0.47,
        roughness: 0.24,
        clearcoat: 0.8,
        clearcoatRoughness: 0.2,
      }),
    );
    const sculpture = new THREE.Group();
    sculpture.add(ribbon);
    scene.add(sculpture);

    const resize = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.position.z = width < 500 ? 7 : 7.2;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(node);
    resize();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: 0, y: 0 };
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
    let frame;
    const draw = (now) => {
      if (visible) {
        const time = reducedMotion ? 0 : now * 0.001;
        deformRibbon(geometry, time);
        sculpture.rotation.set(
          0.2 + (reducedMotion ? 0 : Math.sin(time * 0.34) * 0.12 - pointer.y * 0.12),
          -0.25 + (reducedMotion ? 0 : time * 0.15 + pointer.x * 0.22),
          -0.33 + (reducedMotion ? 0 : Math.sin(time * 0.23) * 0.1),
        );
        sculpture.position.y = reducedMotion ? 0 : Math.sin(time * 0.75) * 0.1;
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
      geometry.dispose();
      ribbon.material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={holder} className="hero-ribbon" role="img" aria-label="A sculptural 3D ribbon twisting and turning in Grid & Logic colors">
      <div className="hero-ribbon__fallback" aria-hidden="true" />
    </div>
  );
}
