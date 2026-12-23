"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { TUNNEL_LOOKS, type TunnelLook } from "@/data/campaign";

interface CardTunnelHeroProps {
  selectedLookId?: string | null;
  onSelectLookForPage?: (lookId: string) => void;
}

const FB_FONT =
  'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

function drawEditorialCardCanvas(
  look: TunnelLook,
  img: HTMLImageElement | null,
  variantIndex: number
): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 420;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;

  // Warm CANIFA ivory & studio white card surface (no black)
  ctx.fillStyle = variantIndex % 2 === 0 ? "#ffffff" : "#fcf8f2";
  ctx.fillRect(0, 0, 640, 420);

  // Subtle warm border frame
  ctx.strokeStyle = "#e6d8ca";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 636, 416);

  // Top thin CANIFA red editorial bar
  ctx.fillStyle = "#da291c";
  ctx.fillRect(0, 0, 640, 6);

  // Iconic CANIFA red badge
  ctx.fillStyle = "#da291c";
  ctx.fillRect(26, 26, 78, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 13px ${FB_FONT}`;
  ctx.fillText("CANIFA", 38, 43);

  // Full uncropped portrait/square photo area on the right (CONTAIN mode - never crops!)
  const photoX = 248;
  const photoY = 20;
  const photoW = 374;
  const photoH = 382;

  ctx.fillStyle = "#f5eee6";
  ctx.fillRect(photoX, photoY, photoW, photoH);

  if (img && img.complete && img.naturalWidth > 0) {
    const scale = Math.min(photoW / img.naturalWidth, photoH / img.naturalHeight);
    const drawW = img.naturalWidth * scale;
    const drawH = img.naturalHeight * scale;
    const dx = photoX + (photoW - drawW) / 2;
    const dy = photoY + (photoH - drawH) / 2;
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    ctx.fillStyle = "#efe5d9";
    ctx.fillRect(photoX, photoY, photoW, photoH);
  }

  // Left editorial typography in warm CANIFA mahogany ink
  ctx.fillStyle = "#3b2322";
  ctx.font = `700 31px ${FB_FONT}`;

  const words = look.title.split(" ");
  let line1 = look.title;
  let line2 = "";
  if (words.length >= 2 && look.title.length > 10) {
    const mid = Math.ceil(words.length / 2);
    line1 = words.slice(0, mid).join(" ");
    line2 = words.slice(mid).join(" ");
  }

  ctx.fillText(line1, 26, 178);
  if (line2) {
    ctx.fillText(line2, 26, 218);
  }

  ctx.fillStyle = "#6e5350";
  ctx.font = `400 14px ${FB_FONT}`;
  ctx.fillText(look.category, 26, line2 ? 256 : 220);

  ctx.fillStyle = "#da291c";
  ctx.font = `600 14px ${FB_FONT}`;
  ctx.fillText("Khám phá →", 26, 376);

  return canvas;
}

function createWarmFloorGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 250);
    grad.addColorStop(0, "rgba(218, 41, 28, 0.14)");
    grad.addColorStop(0.35, "rgba(200, 157, 116, 0.14)");
    grad.addColorStop(0.7, "rgba(243, 236, 227, 0.08)");
    grad.addColorStop(1, "rgba(250, 246, 240, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function CardTunnelHero({
  selectedLookId,
  onSelectLookForPage,
}: CardTunnelHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<"tunnel" | "focused">("tunnel");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [slatKey, setSlatKey] = useState<number>(0);
  const [showIndexRail, setShowIndexRail] = useState<boolean>(false);

  const modeRef = useRef(mode);
  const activeIndexRef = useRef(activeIndex);
  modeRef.current = mode;
  activeIndexRef.current = activeIndex;

  const activeLook = TUNNEL_LOOKS[activeIndex] ?? TUNNEL_LOOKS[0];

  const selectLook = useCallback((idx: number, openFocus = true) => {
    const normalized =
      ((idx % TUNNEL_LOOKS.length) + TUNNEL_LOOKS.length) % TUNNEL_LOOKS.length;
    setActiveIndex(normalized);
    setSlatKey((k) => k + 1);
    if (openFocus) {
      setMode("focused");
      setShowIndexRail(true);
    }
  }, []);

  useEffect(() => {
    if (!selectedLookId) return;
    const idx = TUNNEL_LOOKS.findIndex((l) => l.id === selectedLookId);
    if (idx >= 0) {
      selectLook(idx, true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [selectedLookId, selectLook]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modeRef.current !== "focused") return;
      if (e.key === "ArrowDown" || e.key === "ArrowRight") {
        e.preventDefault();
        selectLook(activeIndexRef.current + 1, true);
      } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
        e.preventDefault();
        selectLook(activeIndexRef.current - 1, true);
      } else if (e.key === "Escape") {
        setMode("tunnel");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectLook]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Bright, warm CANIFA Cashmere Ivory gallery atmosphere (NO black!)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xfaf6f0);
    scene.fog = new THREE.FogExp2(0xfaf6f0, 0.02);

    const camera = new THREE.PerspectiveCamera(58, width / height, 0.1, 160);
    camera.position.set(-4.2, -0.25, 13.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;
    container.appendChild(renderer.domElement);

    // Subtle warm rose-champagne floor glow beneath the sweeping card gallery
    const floorTex = createWarmFloorGlowTexture();
    const floorMat = new THREE.MeshBasicMaterial({
      map: floorTex,
      transparent: true,
      depthWrite: false,
    });
    const floorGlowCorridor = new THREE.Mesh(
      new THREE.PlaneGeometry(52, 40),
      floorMat
    );
    floorGlowCorridor.rotation.x = -Math.PI / 2;
    floorGlowCorridor.position.set(2.2, -5.2, -7.0);
    scene.add(floorGlowCorridor);

    // Dual-layer floating particles: CANIFA Red + Warm Camel-Gold sparks
    const RED_PARTICLES = 90;
    const redPositions = new Float32Array(RED_PARTICLES * 3);
    for (let i = 0; i < RED_PARTICLES; i++) {
      redPositions[i * 3] = (Math.random() - 0.5) * 36;
      redPositions[i * 3 + 1] = (Math.random() - 0.5) * 15;
      redPositions[i * 3 + 2] = Math.random() * -32 + 10;
    }
    const redGeom = new THREE.BufferGeometry();
    redGeom.setAttribute("position", new THREE.BufferAttribute(redPositions, 3));
    const redMat = new THREE.PointsMaterial({
      color: 0xda291c,
      size: 0.095,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const redParticles = new THREE.Points(redGeom, redMat);
    scene.add(redParticles);

    const GOLD_PARTICLES = 110;
    const goldPositions = new Float32Array(GOLD_PARTICLES * 3);
    for (let i = 0; i < GOLD_PARTICLES; i++) {
      goldPositions[i * 3] = (Math.random() - 0.5) * 38;
      goldPositions[i * 3 + 1] = (Math.random() - 0.5) * 16;
      goldPositions[i * 3 + 2] = Math.random() * -34 + 10;
    }
    const goldGeom = new THREE.BufferGeometry();
    goldGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(goldPositions, 3)
    );
    const goldMat = new THREE.PointsMaterial({
      color: 0xc89d74,
      size: 0.11,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
    });
    const goldParticles = new THREE.Points(goldGeom, goldMat);
    scene.add(goldParticles);

    // Sweeping Concave 3D Corridor of Luminous CANIFA Editorial Cards
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.y = 0.85;
    scene.add(tunnelGroup);

    const ROWS = 4;
    const COLS = 24;
    const ROW_GAP = 2.58;
    const CARD_W = 3.68;
    const CARD_H = 2.38;

    const sampleCorridor = (u: number) => {
      const angle = -Math.PI * 0.72 + u * Math.PI * 1.18;
      const rx = 18.5;
      const rz = 23.0;
      const x = Math.sin(angle) * rx + 6.2;
      const z = -Math.cos(angle) * rz + 2.8;
      return { x, z };
    };

    const cardGeom = new THREE.PlaneGeometry(CARD_W, CARD_H);

    const lookTextures: THREE.CanvasTexture[] = TUNNEL_LOOKS.map((look, i) => {
      const c = drawEditorialCardCanvas(look, null, i);
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      return tex;
    });

    let disposed = false;
    TUNNEL_LOOKS.forEach((look, i) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (disposed) return;
        const updatedCanvas = drawEditorialCardCanvas(look, img, i);
        lookTextures[i].image = updatedCanvas;
        lookTextures[i].needsUpdate = true;
      };
      img.src = look.image;
    });

    interface CardEntry {
      mesh: THREE.Mesh;
      baseU: number;
      baseY: number;
      rowIdx: number;
      lookIdx: number;
    }

    const cards: CardEntry[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    for (let r = 0; r < ROWS; r++) {
      const y = (r - (ROWS - 1) / 2) * ROW_GAP;
      for (let c = 0; c < COLS; c++) {
        const lookIdx = (c + r * 3) % TUNNEL_LOOKS.length;
        const mat = new THREE.MeshBasicMaterial({
          map: lookTextures[lookIdx],
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(cardGeom, mat);
        mesh.userData = { lookIdx };
        tunnelGroup.add(mesh);
        clickableMeshes.push(mesh);

        cards.push({
          mesh,
          baseU: c / COLS,
          baseY: y,
          rowIdx: r,
          lookIdx,
        });
      }
    }

    // Click-and-hold drag state (no scroll hijacking, rotates ONLY while holding & dragging)
    let dragOffset = 0;
    let targetDragOffset = 0;
    let holdTiltX = 0;
    let holdTiltY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMovedX = 0;
    let dragMovedY = 0;
    let time = 0;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMovedX = 0;
      dragMovedY = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;

      const rect = renderer.domElement.getBoundingClientRect();
      holdTiltX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      holdTiltY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMovedX += Math.abs(dx);
      dragMovedY += Math.abs(dy);

      const speed = e.pointerType === "touch" ? 0.0018 : 0.0011;
      targetDragOffset -= dx * speed;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
      holdTiltX = 0;
      holdTiltY = 0;
      if (dragMovedX < 8 && dragMovedY < 8) {
        const rect = renderer.domElement.getBoundingClientRect();
        ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        ndc.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
        raycaster.setFromCamera(ndc, camera);
        const hits = raycaster.intersectObjects(clickableMeshes, false);
        if (hits.length > 0) {
          const hitLookIdx = hits[0].object.userData?.lookIdx;
          if (typeof hitLookIdx === "number") {
            selectLook(hitLookIdx, true);
          }
        }
      }
    };

    const onPointerCancel = () => {
      isDragging = false;
      holdTiltX = 0;
      holdTiltY = 0;
    };

    const domEl = renderer.domElement;
    domEl.style.touchAction = "pan-y";
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerCancel);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    const currentCamPos = new THREE.Vector3(-4.2, -0.25, 13.8);
    const currentLookAt = new THREE.Vector3(3.2, -0.35, -9.5);
    const targetLookAtVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const isFocused = modeRef.current === "focused";
      if (!prefersReducedMotion) {
        time += 0.012;
      }

      dragOffset += (targetDragOffset - dragOffset) * 0.1;

      const totalUOffset = dragOffset;

      for (let i = 0; i < cards.length; i++) {
        const item = cards[i];
        let u = (item.baseU + totalUOffset) % 1;
        if (u < 0) u += 1;

        const pos = sampleCorridor(u);
        // Subtle silk-ribbon vertical breathing
        const waveY = prefersReducedMotion
          ? 0
          : Math.sin(u * Math.PI * 4 + time + item.rowIdx * 0.65) * 0.14;

        item.mesh.position.set(pos.x, item.baseY + waveY, pos.z);
        item.mesh.lookAt(5.2, item.baseY * 0.45, 5.5);
      }

      // Dreamy counter-drifting red & gold particles
      if (!prefersReducedMotion) {
        redParticles.rotation.y += 0.00055;
        redParticles.position.y = Math.sin(time * 0.7) * 0.35;
        goldParticles.rotation.y -= 0.00038;
        goldParticles.position.y = Math.cos(time * 0.55) * 0.3;
      }

      // Steady camera unless user is holding & dragging (or focused on a card)
      const desiredCamX = isFocused
        ? 0.4 + holdTiltX * 0.4
        : -4.2 + holdTiltX * 0.85;
      const desiredCamY = isFocused
        ? -0.8 + holdTiltY * 0.25
        : -0.25 + holdTiltY * 0.5;
      const desiredCamZ = isFocused ? 1.2 : 13.8;

      const desiredLookX = isFocused ? 1.8 : 3.2;
      const desiredLookY = isFocused ? -0.6 : -0.35;
      const desiredLookZ = isFocused ? -12.5 : -9.5;

      currentCamPos.x += (desiredCamX - currentCamPos.x) * 0.06;
      currentCamPos.y += (desiredCamY - currentCamPos.y) * 0.06;
      currentCamPos.z += (desiredCamZ - currentCamPos.z) * 0.06;

      currentLookAt.x += (desiredLookX - currentLookAt.x) * 0.06;
      currentLookAt.y += (desiredLookY - currentLookAt.y) * 0.06;
      currentLookAt.z += (desiredLookZ - currentLookAt.z) * 0.06;

      camera.position.copy(currentCamPos);
      targetLookAtVec.copy(currentLookAt);
      camera.lookAt(targetLookAtVec);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("resize", onResize);
      cardGeom.dispose();
      redGeom.dispose();
      redMat.dispose();
      goldGeom.dispose();
      goldMat.dispose();
      lookTextures.forEach((t) => t.dispose());
      floorTex.dispose();
      floorMat.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [selectLook]);

  return (
    <section
      ref={sectionRef}
      aria-label="Hành lang thẻ 3D CANIFA Mùa Đông"
      className="relative h-svh min-h-[640px] w-full overflow-hidden bg-[#faf6f0] text-[#3b2322]"
    >
      {/* Full-viewport 3D stage — wheel scrolls straight down; click & hold to rotate */}
      <div className="relative h-full w-full overflow-hidden">
        {/* WebGL 3D Sweeping Card Corridor (Warm CANIFA Ivory & Red Atmosphere) */}
        <div
          ref={mountRef}
          className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
          aria-hidden="true"
        />

        {/* Subtle warm ivory scrim when Focused Mode is open */}
        {mode === "focused" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#faf6f0]/75 backdrop-blur-[3px]"
          />
        )}

        {/* Top Navigation Bar */}
        <header className="relative z-20 w-full text-[#3b2322]">
          <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
            <a
              href="#top"
              className="inline-block bg-[#da291c] px-4 py-1.5 text-base font-bold tracking-[0.08em] text-[#ffffff] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
            >
              CANIFA
            </a>

            <nav
              aria-label="Điều hướng chính"
              className="flex items-center gap-5 rounded-full border border-[#e6d8ca]/80 bg-[#ffffff]/80 px-5 py-2 backdrop-blur-md md:gap-8 md:px-7"
            >
              <a
                href="#chat-lieu"
                className="hidden text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c] md:inline-block"
              >
                Chất liệu
              </a>
              <a
                href="#phoi-do"
                className="hidden text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c] md:inline-block"
              >
                Phối đồ
              </a>
              <a
                href="#quiz"
                className="hidden text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c] md:inline-block"
              >
                Quiz gu đông
              </a>
              <a
                href="#thu-thach"
                className="hidden text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c] md:inline-block"
              >
                Thử thách
              </a>
              <button
                type="button"
                onClick={() => {
                  if (mode === "tunnel") {
                    setMode("focused");
                    setShowIndexRail(true);
                  } else {
                    setMode("tunnel");
                    setShowIndexRail(false);
                  }
                }}
                className="cursor-pointer text-sm font-semibold text-[#da291c] transition-colors hover:text-[#9e1b14]"
              >
                {mode === "focused" ? "Toàn cảnh hành lang" : "Mục lục Look"}
              </button>
            </nav>
          </div>
        </header>

        {/* FOCUSED LOOK CARD OVERLAY (Vertical Slat Wipe, Full Uncropped Photo) */}
        {mode === "focused" && (
          <div className="pointer-events-none absolute inset-x-0 top-[72px] bottom-0 z-20 mx-auto flex max-w-[1360px] flex-col justify-between px-5 pb-4 md:inset-0 md:z-10 md:flex-row md:items-start md:justify-start md:px-10 md:pt-22 xl:items-center xl:pt-0">
            <div className="pointer-events-auto relative flex min-h-0 flex-1 flex-col overflow-y-auto border border-[#e6d8ca] bg-[#ffffff] text-[#3b2322] shadow-[0_24px_60px_rgba(158,27,20,0.12)] md:flex-none md:w-full md:max-w-[680px] md:overflow-hidden xl:max-w-[760px]">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="relative order-1 flex h-[34svh] min-h-[200px] w-full items-center justify-center overflow-hidden bg-[#faf6f0] p-3 sm:h-[38svh] md:order-2 md:col-span-7 md:h-[420px] xl:h-[480px]">
                  <img
                    key={`card-img-${slatKey}`}
                    src={activeLook.image}
                    alt={`${activeLook.title}, ${activeLook.category} CANIFA`}
                    className="h-full w-full object-contain"
                  />
                </div>

                <div className="order-2 flex flex-col justify-between p-5 sm:p-6 md:order-1 md:col-span-5 md:p-7">
                  <div>
                    <span className="inline-block bg-[#fdf2f0] px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.08em] text-[#da291c]">
                      {activeLook.category}
                    </span>
                    <div className="mt-2.5 overflow-hidden">
                      <h2
                        key={`card-title-${slatKey}`}
                        className="title-clip-enter font-display text-[24px] leading-[1.08] tracking-[-0.02em] text-[#3b2322] sm:text-[28px] md:text-[32px]"
                      >
                        {activeLook.title}
                      </h2>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6e5350] md:mt-4 md:text-base">
                      {activeLook.description}
                    </p>
                  </div>

                  <div className="mt-4 space-y-2.5 md:mt-6">
                    <p className="text-sm text-[#6e5350]">
                      {activeLook.paletteNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        onSelectLookForPage?.(activeLook.id);
                        const target = document.getElementById("phoi-do");
                        target?.scrollIntoView({ behavior: "smooth" });
                      }}
                      className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-[#da291c] px-5 py-2.5 text-sm font-medium text-[#ffffff] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
                    >
                      Xem công thức phối →
                    </button>
                  </div>
                </div>
              </div>

              <div
                key={`slats-${slatKey}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-7"
              >
                {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
                  <div
                    key={idx}
                    className="slat-bar h-full w-full bg-[#faf6f0]"
                    style={{ animationDelay: `${idx * 42}ms` }}
                  />
                ))}
              </div>
            </div>

            {/* Mobile-only clean bottom bar inside focused mode */}
            <div className="pointer-events-auto mt-3 flex w-full shrink-0 items-center justify-between border border-[#e6d8ca] bg-[#ffffff] px-3 py-2.5 shadow-sm md:hidden">
              <button
                type="button"
                onClick={() => selectLook(activeIndex - 1, true)}
                className="cursor-pointer whitespace-nowrap bg-[#f3ece3] px-4 py-2 text-sm font-medium text-[#3b2322]"
                aria-label="Look trước"
              >
                ← Trước
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode("tunnel");
                  setShowIndexRail(false);
                }}
                className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm font-medium text-[#da291c]"
              >
                Đóng thẻ
              </button>
              <button
                type="button"
                onClick={() => selectLook(activeIndex + 1, true)}
                className="cursor-pointer whitespace-nowrap bg-[#f3ece3] px-4 py-2 text-sm font-medium text-[#3b2322]"
                aria-label="Look tiếp theo"
              >
                Tiếp →
              </button>
            </div>
          </div>
        )}

        {/* RIGHT-SIDE VERTICAL INDEX RAIL */}
        {(mode === "focused" || showIndexRail) && (
          <aside
            aria-label="Danh sách các Look mùa đông"
            className="absolute right-6 top-1/2 z-20 hidden -translate-y-1/2 flex-col items-end gap-2.5 lg:right-10 lg:flex"
          >
            {TUNNEL_LOOKS.map((look, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => selectLook(idx, true)}
                  className={`group flex cursor-pointer items-center gap-3 text-right text-sm transition-colors ${
                    isActive
                      ? "font-semibold text-[#da291c]"
                      : "text-[#6e5350] hover:text-[#3b2322]"
                  }`}
                >
                  <span>{look.shortTitle}</span>
                  <span
                    className={`block h-[2px] transition-[width,background-color] duration-300 ${
                      isActive
                        ? "w-7 bg-[#da291c]"
                        : "w-3 bg-[#d4bfb0] group-hover:w-5 group-hover:bg-[#da291c]"
                    }`}
                  />
                </button>
              );
            })}
          </aside>
        )}

        {/* BOTTOM EDITORIAL HUD */}
        <div
          className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 py-5 pb-7 md:py-6 md:pb-8 ${
            mode === "focused"
              ? "hidden md:block md:bg-gradient-to-t md:from-[#faf6f0]/95 md:via-[#faf6f0]/60 md:to-transparent"
              : "block bg-gradient-to-t from-[#faf6f0] via-[#faf6f0]/92 to-transparent"
          }`}
        >
          <div
            className={`mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-5 px-6 md:px-10 ${
              mode === "focused"
                ? "lg:flex-row lg:items-end"
                : "md:flex-row md:items-end"
            }`}
          >
            {/* Bottom-left mode controls (only shown in focused mode) */}
            <div className="pointer-events-auto hidden shrink-0 items-center gap-4 text-sm text-[#6e5350] md:flex">
              {mode === "focused" && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => selectLook(activeIndex - 1, true)}
                    className="cursor-pointer whitespace-nowrap border border-[#e6d8ca] bg-[#ffffff] px-4 py-2 text-sm font-medium text-[#3b2322] transition-colors hover:border-[#da291c] hover:text-[#da291c]"
                    aria-label="Look trước"
                  >
                    ← Trước
                  </button>
                  <button
                    type="button"
                    onClick={() => selectLook(activeIndex + 1, true)}
                    className="cursor-pointer whitespace-nowrap border border-[#e6d8ca] bg-[#ffffff] px-4 py-2 text-sm font-medium text-[#3b2322] transition-colors hover:border-[#da291c] hover:text-[#da291c]"
                    aria-label="Look tiếp theo"
                  >
                    Tiếp →
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("tunnel");
                      setShowIndexRail(false);
                    }}
                    className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c]"
                  >
                    Đóng thẻ
                  </button>
                </div>
              )}
            </div>

            {/* Bottom-right headline & CANIFA Red primary CTA */}
            <div
              className={`pointer-events-auto max-w-[600px] text-left ${
                mode === "focused" ? "lg:text-right" : "md:text-right"
              }`}
            >
              {mode === "tunnel" && (
                <p className="mb-2 text-xs font-bold tracking-[0.16em] text-[#da291c] uppercase">
                  Ấm trọn mùa đông – Đẹp trọn chất riêng · CANIFA - PATTERNS OF LIFE
                </p>
              )}
              <div className="overflow-hidden">
                {mode === "tunnel" ? (
                  <h1 className="font-display text-[30px] leading-[1.08] tracking-[-0.025em] text-[#3b2322] md:text-[40px] lg:text-[48px]">
                    Thời trang thu đông,{" "}
                    <span className="text-[#da291c]">không chỉ là mặc ấm.</span>
                  </h1>
                ) : (
                  <h1
                    key={`hud-title-${slatKey}`}
                    className="title-clip-enter font-display text-[32px] leading-[1.06] tracking-[-0.025em] text-[#3b2322] lg:text-[42px] xl:text-[52px]"
                  >
                    {activeLook.title}
                  </h1>
                )}
              </div>

              <p
                className={`mt-2.5 text-base leading-relaxed text-[#6e5350] md:max-w-[500px] ${
                  mode === "focused" ? "lg:ml-auto" : "md:ml-auto"
                }`}
              >
                {mode === "tunnel"
                  ? "Cùng CANIFA khám phá những lựa chọn thời trang mùa đông vừa ấm áp, thoải mái, vừa giúp bạn tự tin làm mới phong cách mỗi ngày."
                  : `“${activeLook.quote}”`}
              </p>

              <div
                className={`mt-4 flex flex-wrap items-center gap-5 ${
                  mode === "focused" ? "lg:justify-end" : "md:justify-end"
                }`}
              >
                {mode === "tunnel" ? (
                  <>
                    <button
                      type="button"
                      onClick={() => selectLook(0, true)}
                      className="sheen-card cursor-pointer whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] shadow-[0_10px_24px_rgba(218,41,28,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
                    >
                      Mở từng Look →
                    </button>
                    <a
                      href="#mo-dau"
                      className="whitespace-nowrap py-3 text-sm font-semibold text-[#3b2322] underline decoration-[#da291c] underline-offset-8 transition-colors hover:text-[#da291c]"
                    >
                      Đọc câu chuyện mùa đông ↓
                    </a>
                  </>
                ) : (
                  <>
                    <a
                      href="#phoi-do"
                      onClick={() => onSelectLookForPage?.(activeLook.id)}
                      className="sheen-card whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] shadow-[0_10px_24px_rgba(218,41,28,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#b82015]"
                    >
                      Bước vào bộ sưu tập →
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("tunnel");
                        setShowIndexRail(false);
                      }}
                      className="cursor-pointer whitespace-nowrap py-3 text-sm font-medium text-[#6e5350] transition-colors hover:text-[#da291c]"
                    >
                      Quay lại hành lang ↗
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
