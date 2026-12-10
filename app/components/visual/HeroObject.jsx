"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { cn } from "@/app/lib/utils";

export default function HeroObject({ className }) {
  const holder = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      requestAnimationFrame(() => setStatus("unavailable"));
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    camera.position.set(5.2, 3.4, 6.5);
    camera.lookAt(0, 1.75, 0);
    scene.add(new THREE.HemisphereLight(0xf9ffff, 0x82919c, 1.4));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(-4, 7, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    key.shadow.camera.left = -5; key.shadow.camera.right = 5;
    key.shadow.camera.top = 6; key.shadow.camera.bottom = -5;
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x82dce5, 1.15);
    fill.position.set(5, 3, -4);
    scene.add(fill);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;

    const turntable = new THREE.Group();
    scene.add(turntable);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.ShadowMaterial({ opacity: 0.21 }));
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);
    let asset;
    let active = true;
    new GLTFLoader().load(
      "/models/gaming-pc.glb",
      ({ scene: model }) => {
        if (!active) return;
        asset = model;
        const bounds = new THREE.Box3().setFromObject(model);
        const size = bounds.getSize(new THREE.Vector3());
        model.scale.setScalar(3.45 / size.y);
        model.updateMatrixWorld(true);
        const scaled = new THREE.Box3().setFromObject(model);
        model.position.set(
          -(scaled.min.x + scaled.max.x) / 2,
          0.08 - scaled.min.y,
          -(scaled.min.z + scaled.max.z) / 2
        );
        model.traverse((part) => {
          if (part.isMesh) {
            part.castShadow = true;
            part.receiveShadow = true;
            const materials = Array.isArray(part.material) ? part.material : [part.material];
            for (const item of materials) {
              if (item.name.includes("rgb_")) item.emissiveIntensity = 3.2;
              if (item.name.includes("fan_hub")) {
                item.color.set("#a16fff");
                item.emissive?.set("#6638d8");
                item.emissiveIntensity = 1.8;
              }
              if (item.name.includes("fan_blades")) item.color.set("#a6fff1");
            }
          }
        });
        const cyan = new THREE.PointLight(0x00ffe0, 18, 4);
        cyan.position.set(-0.8, 1.4, 0.6);
        const purple = new THREE.PointLight(0x9b4dff, 18, 4);
        purple.position.set(0.8, 2.3, 0.5);
        turntable.add(cyan, purple);
        turntable.add(model);
        setStatus("ready");
      },
      undefined,
      () => { if (active) setStatus("unavailable"); }
    );

    const resize = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    resize();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let dragging = false;
    let lastX = 0;
    let userAngle = 0;
    let frame;
    const down = (event) => { dragging = true; lastX = event.clientX; node.setPointerCapture(event.pointerId); };
    const move = (event) => { if (dragging) { userAngle += (event.clientX - lastX) * 0.008; lastX = event.clientX; } };
    const up = () => { dragging = false; };
    node.addEventListener("pointerdown", down);
    node.addEventListener("pointermove", move);
    node.addEventListener("pointerup", up);
    node.addEventListener("pointercancel", up);
    const draw = (time) => {
      turntable.rotation.y = -0.4 + userAngle + (reduceMotion ? 0 : Math.sin(time * 0.00034) * 0.23);
      renderer.render(scene, camera);
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => {
      active = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      node.removeEventListener("pointerdown", down);
      node.removeEventListener("pointermove", move);
      node.removeEventListener("pointerup", up);
      node.removeEventListener("pointercancel", up);
      asset?.traverse((part) => {
        if (!part.isMesh) return;
        part.geometry?.dispose();
        const materials = Array.isArray(part.material) ? part.material : [part.material];
        materials.forEach((material) => {
          for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
          material.dispose();
        });
      });
      ground.geometry.dispose();
      ground.material.dispose();
      room.traverse((part) => {
        part.geometry?.dispose();
        if (Array.isArray(part.material)) part.material.forEach((material) => material.dispose());
        else part.material?.dispose();
      });
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={holder} className={cn("hero-object cursor-grab touch-pan-y active:cursor-grabbing", className)} role="img" aria-label="Rotatable realistic 3D gaming PC tower">
      {status !== "ready" ? <span className="pointer-events-none absolute inset-0 flex items-center justify-center font-mono text-xs uppercase tracking-widest text-[#53726e]">{status === "loading" ? "Loading 3D PC…" : "3D preview unavailable"}</span> : null}
    </div>
  );
}
