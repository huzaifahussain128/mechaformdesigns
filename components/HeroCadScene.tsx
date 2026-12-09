"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

type ViewMode = "hybrid" | "wireframe" | "exploded";

function readCssHex(varName: string, fallback: number): number {
  if (typeof window === "undefined") return fallback;
  const val = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  if (!val || !val.startsWith("#")) return fallback;
  const parsed = Number.parseInt(val.slice(1), 16);
  return Number.isNaN(parsed) ? fallback : parsed;
}

export default function HeroCadScene() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>("hybrid");
  const modeRef = useRef<ViewMode>("hybrid");
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    modeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 380;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(3.8, 2.8, 4.6);
    camera.lookAt(0, 0, 0);

    const accentHex = readCssHex("--accent-blue", 0x007bff);
    const cyanHex = readCssHex("--accent-cyan", 0x00c6ff);
    const midHex = readCssHex("--navy-mid", 0x0f294a);

    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(cyanHex, 2.1);
    keyLight.position.set(5, 7, 5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(accentHex, 1.4);
    fillLight.position.set(-5, 2, -4);
    scene.add(fillLight);

    const gridHelper = new THREE.GridHelper(9, 14, cyanHex, midHex);
    gridHelper.position.y = -1.65;
    (gridHelper.material as THREE.Material).transparent = true;
    (gridHelper.material as THREE.Material).opacity = 0.4;
    scene.add(gridHelper);

    const assembly = new THREE.Group();
    scene.add(assembly);

    const solidMat = new THREE.MeshStandardMaterial({
      color: midHex,
      metalness: 0.72,
      roughness: 0.28,
      transparent: true,
      opacity: 0.92,
    });

    const accentMat = new THREE.MeshStandardMaterial({
      color: accentHex,
      metalness: 0.58,
      roughness: 0.25,
      emissive: midHex,
      emissiveIntensity: 0.35,
    });

    const wireMat = new THREE.LineBasicMaterial({
      color: cyanHex,
      transparent: true,
      opacity: 0.85,
    });

    const parts: {
      group: THREE.Group;
      mesh: THREE.Mesh;
      wire: THREE.LineSegments;
      basePos: THREE.Vector3;
      explodeOffset: THREE.Vector3;
    }[] = [];

    function addCadPart(
      geometry: THREE.BufferGeometry,
      material: THREE.Material,
      basePos: THREE.Vector3,
      explodeOffset: THREE.Vector3,
      rotation?: THREE.Euler
    ) {
      const group = new THREE.Group();
      group.position.copy(basePos);
      if (rotation) group.rotation.copy(rotation);

      const mesh = new THREE.Mesh(geometry, material);
      const edges = new THREE.EdgesGeometry(geometry, 20);
      const wire = new THREE.LineSegments(edges, wireMat);
      group.add(mesh);
      group.add(wire);
      assembly.add(group);

      parts.push({ group, mesh, wire, basePos: basePos.clone(), explodeOffset });
      return group;
    }

    addCadPart(
      new THREE.CylinderGeometry(0.95, 0.95, 0.48, 20),
      solidMat,
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 0)
    );
    addCadPart(
      new THREE.CylinderGeometry(0.32, 0.32, 2.3, 16),
      accentMat,
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.75, 0)
    );
    addCadPart(
      new THREE.CylinderGeometry(0.68, 0.74, 0.24, 6),
      solidMat,
      new THREE.Vector3(0, 0.56, 0),
      new THREE.Vector3(0, 1.25, 0)
    );
    addCadPart(
      new THREE.CylinderGeometry(0.74, 0.68, 0.24, 6),
      solidMat,
      new THREE.Vector3(0, -0.56, 0),
      new THREE.Vector3(0, -1.05, 0)
    );
    addCadPart(
      new THREE.TorusGeometry(1.48, 0.14, 12, 36),
      accentMat,
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0, 0),
      new THREE.Euler(Math.PI / 2, 0, 0)
    );

    const toothCount = 8;
    for (let i = 0; i < toothCount; i++) {
      const angle = (i / toothCount) * Math.PI * 2;
      const radius = 1.22;
      addCadPart(
        new THREE.BoxGeometry(0.42, 0.34, 0.24),
        solidMat,
        new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius),
        new THREE.Vector3(Math.cos(angle) * 0.75, 0, Math.sin(angle) * 0.75),
        new THREE.Euler(0, -angle, 0)
      );
    }

    const orbitRingGeo = new THREE.TorusGeometry(2.05, 0.015, 8, 56);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: cyanHex,
      transparent: true,
      opacity: 0.35,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.rotation.x = Math.PI / 2.4;
    orbitRing.rotation.y = 0.25;
    scene.add(orbitRing);

    // Sync 3D colors live when Admin theme changes
    const syncThemeColors = () => {
      const nextAccent = readCssHex("--accent-blue", 0x007bff);
      const nextCyan = readCssHex("--accent-cyan", 0x00c6ff);
      const nextMid = readCssHex("--navy-mid", 0x0f294a);
      keyLight.color.setHex(nextCyan);
      fillLight.color.setHex(nextAccent);
      solidMat.color.setHex(nextMid);
      accentMat.color.setHex(nextAccent);
      accentMat.emissive.setHex(nextMid);
      wireMat.color.setHex(nextCyan);
      orbitRingMat.color.setHex(nextCyan);
    };

    const themeObserver = new MutationObserver(syncThemeColors);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "data-theme"],
    });

    let targetRotX = 0.15;
    let targetRotY = 0;
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragOffsetY = 0;
    let dragOffsetX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      dragOffsetY += (e.clientX - prevX) * 0.008;
      dragOffsetX += (e.clientY - prevY) * 0.006;
      dragOffsetX = Math.max(-0.7, Math.min(0.7, dragOffsetX));
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const visObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(container);

    let animId = 0;
    let elapsed = 0;
    let lastTime = performance.now();
    let explodeFactor = 0;

    const animate = (now: number) => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) {
        lastTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      elapsed += dt;

      const mode = modeRef.current;
      const desiredExplode = mode === "exploded" ? 1 : 0;
      explodeFactor += (desiredExplode - explodeFactor) * 0.08;

      parts.forEach((p) => {
        const isWireOnly = mode === "wireframe";
        p.mesh.visible = !isWireOnly;
        p.wire.visible = true;
        p.group.position.lerpVectors(
          p.basePos,
          p.basePos.clone().add(p.explodeOffset),
          explodeFactor
        );
      });

      assembly.rotation.y += dt * 0.32;
      assembly.rotation.y += (targetRotY + dragOffsetY - (assembly.rotation.y % (Math.PI * 2))) * 0.012;
      assembly.rotation.x += (targetRotX + dragOffsetX - assembly.rotation.x) * 0.06;
      assembly.position.y = Math.sin(elapsed * 1.4) * 0.07;

      orbitRing.rotation.z += dt * 0.22;
      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      visObserver.disconnect();
      container.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      parts.forEach((p) => {
        p.mesh.geometry.dispose();
        p.wire.geometry.dispose();
      });
      orbitRingGeo.dispose();
      orbitRingMat.dispose();
      solidMat.dispose();
      accentMat.dispose();
      wireMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="cad-viewport-shell">
      <div className="cad-viewport-header">
        <div className="cad-viewport-title">
          <span className="cad-live-dot" />
          <span className="mono">VIEWPORT // MF-ROTOR-ASM.SLDASM</span>
        </div>
        <div className="cad-mode-switch" role="group" aria-label="3D Viewport Mode">
          {(["hybrid", "wireframe", "exploded"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              className={`cad-mode-btn ${viewMode === mode ? "active" : ""}`}
              onClick={() => setViewMode(mode)}
            >
              {mode === "hybrid" ? "Solid + Edge" : mode === "wireframe" ? "Wireframe" : "Exploded"}
            </button>
          ))}
        </div>
      </div>

      <div className="cad-canvas-wrap" ref={containerRef}>
        {webglError && (
          <div className="cad-fallback">
            <p className="mono">3D CAD PREVIEW // SOLIDWORKS ASSEMBLY</p>
          </div>
        )}
      </div>

      <div className="cad-viewport-footer">
        <span className="mono">DRAG TO ORBIT · LIVE THREE.JS CAD MESH</span>
        <span className="mono cad-coords">TOL ±0.02MM · ISO 2768-mK</span>
      </div>
    </div>
  );
}
