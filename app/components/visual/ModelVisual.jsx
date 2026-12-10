"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const SceneModel = dynamic(() => import("./SceneModel"), { ssr: false });
const PcModel = dynamic(() => import("./HeroObject"), { ssr: false });

const labels = {
  bike: "Animated 3D electric motorcycle concept for EV Tech",
  house: "Animated 3D container house concept for Zaka Engineering",
  pc: "Interactive 3D custom PC for Custom Rigs UAE",
};

export function ModelVisual({ kind }) {
  const holder = useRef(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = holder.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setNear(true);
        observer.disconnect();
      }
    }, { rootMargin: "300px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={holder} className="relative h-64 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(circle_at_50%_45%,#1a5255,#091b25_62%,#09121b)] sm:h-72" aria-label={labels[kind]}>
      <div className="pointer-events-none absolute inset-0 bg-gridlines opacity-40" aria-hidden="true" />
      {near ? kind === "pc" ? (
        <PcModel className="absolute inset-0" />
      ) : (
        <SceneModel kind={kind} label={labels[kind]} className="absolute inset-0" />
      ) : null}
      <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#07151bcc] px-3 py-1.5 font-mono text-[0.6rem] uppercase tracking-[0.15em] text-[#a5e9df]">
        {kind === "bike" ? "EV mobility concept" : kind === "house" ? "Prefab living concept" : "Custom PC concept"}
      </div>
    </div>
  );
}
