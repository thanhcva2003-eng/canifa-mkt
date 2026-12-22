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

  // Crisp CANIFA white / cool light slate paper base
  ctx.fillStyle = variantIndex % 3 === 0 ? "#ffffff" : variantIndex % 3 === 1 ? "#f8fafc" : "#ffffff";
  ctx.fillRect(0, 0, 640, 420);

  // Subtle architectural edge frame so white cards pop against the light gallery
  ctx.strokeStyle = "#d9e0e8";
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 636, 416);

  // Signature CANIFA red brand mark
  ctx.fillStyle = "#da291c";
  ctx.fillRect(28, 24, 78, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 13px ${FB_FONT}`;
  ctx.fillText("CANIFA", 40, 41);

  const photoX = 258;
  const photoY = 18;
  const photoW = 364;
  const photoH = 384;

  ctx.save();
  ctx.beginPath();
  ctx.rect(photoX, photoY, photoW, photoH);
  ctx.clip();

  if (img && img.complete && img.naturalWidth > 0) {
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const boxRatio = photoW / photoH;
    let drawW = photoW;
    let drawH = photoH;
    let dx = photoX;
    let dy = photoY;

    if (imgRatio > boxRatio) {
      drawH = photoH;
      drawW = photoH * imgRatio;
      dx = photoX - (drawW - photoW) / 2;
    } else {
      drawW = photoW;
      drawH = photoW / imgRatio;
      dy = photoY - (drawH - photoH) * 0.35;
    }
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    ctx.fillStyle = "#e8edf3";
    ctx.fillRect(photoX, photoY, photoW, photoH);
  }
  ctx.restore();

  // Left typography column (Facebook-style clean bold sans-serif)
  ctx.fillStyle = "#333f48";
  ctx.font = `700 32px ${FB_FONT}`;

  const words = look.title.split(" ");
  let line1 = look.title;
  let line2 = "";
  if (words.length >= 2 && look.title.length > 10) {
    const mid = Math.ceil(words.length / 2);
    line1 = words.slice(0, mid).join(" ");
    line2 = words.slice(mid).join(" ");
  }

  ctx.fillText(line1, 28, 178);
  if (line2) {
    ctx.fillText(line2, 28, 218);
  }

  ctx.fillStyle = "#5c6b7a";
  ctx.font = `400 14px ${FB_FONT}`;
  ctx.fillText(look.category, 28, line2 ? 256 : 220);

  ctx.fillStyle = "#da291c";
  ctx.font = `600 14px ${FB_FONT}`;
  ctx.fillText("Khám phá →", 28, 376);

  return canvas;
}

function createFloorShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 12, 256, 256, 250);
    grad.addColorStop(0, "rgba(51, 63, 72, 0.14)");
    grad.addColorStop(0.45, "rgba(51, 63, 72, 0.06)");
    grad.addColorStop(1, "rgba(244, 246, 249, 0)");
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
    const normalized = ((idx % TUNNEL_LOOKS.length) + TUNNEL_LOOKS.length) % TUNNEL_LOOKS.length;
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

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4f6f9);
    scene.fog = new THREE.FogExp2(0xf4f6f9, 0.02);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 140);
    camera.position.set(-10.5, -0.35, 13.8);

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
    renderer.toneMappingExposure = 1.02;
    container.appendChild(renderer.domElement);

    const floorTex = createFloorShadowTexture();
    const floorMat = new THREE.MeshBasicMaterial({
      map: floorTex,
      transparent: true,
      depthWrite: false,
    });
    const floorMesh = new THREE.Mesh(new THREE.PlaneGeometry(58, 38), floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    floorMesh.position.set(1.5, -5.2, -2.0);
    scene.add(floorMesh);

    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.y = 1.6;
    scene.add(tunnelGroup);

    const ROWS = 4;
    const COLS = 20;
    const RADIUS = 21.5;
    const ROW_GAP = 2.65;
    const CARD_W = 3.55;
    const CARD_H = 2.32;
    const ARC_TOTAL = Math.PI * 1.18;
    const START_ANGLE = -Math.PI * 0.62;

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
      row: number;
      col: number;
      lookIdx: number;
      baseAngle: number;
      baseY: number;
    }

    const cards: CardEntry[] = [];
    const clickableMeshes: THREE.Mesh[] = [];

    for (let r = 0; r < ROWS; r++) {
      const y = (r - (ROWS - 1) / 2) * ROW_GAP + 0.35;
      for (let c = 0; c < COLS; c++) {
        const lookIdx = (c + r * 3) % TUNNEL_LOOKS.length;
        const mat = new THREE.MeshBasicMaterial({
          map: lookTextures[lookIdx],
          side: THREE.DoubleSide,
        });
        const mesh = new THREE.Mesh(cardGeom, mat);
        const t = c / COLS;
        const angle = START_ANGLE + t * ARC_TOTAL;

        mesh.userData = { lookIdx };
        tunnelGroup.add(mesh);
        clickableMeshes.push(mesh);

        cards.push({
          mesh,
          row: r,
          col: c,
          lookIdx,
          baseAngle: angle,
          baseY: y,
        });
      }
    }

    let scrollOffset = 0;
    let targetScrollOffset = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMovedX = 0;
    let dragMovedY = 0;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      dragMovedX = 0;
      dragMovedY = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerY = -(((e.clientY - rect.top) / rect.height) * 2 - 1);

      if (isDragging) {
        const dx = e.clientX - dragStartX;
        const dy = e.clientY - dragStartY;
        dragStartX = e.clientX;
        dragStartY = e.clientY;
        dragMovedX += Math.abs(dx);
        dragMovedY += Math.abs(dy);

        if (dragMovedX >= dragMovedY) {
          const speed = e.pointerType === "touch" ? 0.0048 : 0.0024;
          targetScrollOffset -= dx * speed;
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;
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
    const lookTarget = new THREE.Vector3(6.5, -0.1, -6.5);
    const currentCamPos = new THREE.Vector3(-10.5, -0.35, 13.8);
    const currentLookAt = new THREE.Vector3(6.5, -0.1, -6.5);

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const isFocused = modeRef.current === "focused";

      if (!prefersReducedMotion && !isDragging) {
        targetScrollOffset += isFocused ? 0.00028 : 0.00072;
      }
      scrollOffset += (targetScrollOffset - scrollOffset) * 0.06;

      for (let i = 0; i < cards.length; i++) {
        const item = cards[i];
        let raw = (item.baseAngle - START_ANGLE + scrollOffset) % ARC_TOTAL;
        if (raw < 0) raw += ARC_TOTAL;
        const angle = START_ANGLE + raw;

        const x = Math.sin(angle) * RADIUS;
        const z = -Math.cos(angle) * RADIUS + 5.5;

        item.mesh.position.set(x, item.baseY, z);
        item.mesh.lookAt(0, item.baseY * 0.55, 5.5);
      }

      const desiredCamX = isFocused ? -5.8 + pointerX * 0.6 : -10.5 + pointerX * 1.1;
      const desiredCamY = isFocused ? -0.15 + pointerY * 0.45 : -0.45 + pointerY * 0.7;
      const desiredCamZ = isFocused ? 9.8 : 13.8;

      const desiredLookX = isFocused ? 2.5 : 7.8;
      const desiredLookY = isFocused ? -0.1 : -0.3;
      const desiredLookZ = isFocused ? -12.0 : -8.5;

      currentCamPos.x += (desiredCamX - currentCamPos.x) * 0.05;
      currentCamPos.y += (desiredCamY - currentCamPos.y) * 0.05;
      currentCamPos.z += (desiredCamZ - currentCamPos.z) * 0.05;

      currentLookAt.x += (desiredLookX - currentLookAt.x) * 0.05;
      currentLookAt.y += (desiredLookY - currentLookAt.y) * 0.05;
      currentLookAt.z += (desiredLookZ - currentLookAt.z) * 0.05;

      camera.position.copy(currentCamPos);
      lookTarget.copy(currentLookAt);
      camera.lookAt(lookTarget);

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
      aria-label="Hành lang thẻ 3D CANIFA Mùa Đông"
      className="relative h-svh min-h-[680px] w-full overflow-hidden bg-[#f4f6f9] text-[#333f48]"
    >
      {/* WebGL 3D Curved Card Tunnel Canvas */}
      <div
        ref={mountRef}
        className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
        aria-hidden="true"
      />

      {/* Deep CANIFA Slate scrim when Focused Mode is active */}
      {mode === "focused" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#333f48]/80"
        />
      )}

      {/* Top Navigation Bar — crisp CANIFA white header strip */}
      <header
        className={`relative z-20 w-full transition-colors ${
          mode === "focused" ? "bg-transparent text-[#ffffff]" : "bg-[#ffffff] text-[#333f48]"
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
          <a
            href="#top"
            className="inline-block bg-[#da291c] px-3.5 py-1.5 text-base font-bold tracking-[0.06em] text-[#ffffff] transition-colors hover:bg-[#b82015]"
          >
            CANIFA
          </a>

          <nav aria-label="Điều hướng chính" className="flex items-center gap-6 md:gap-9">
            <a
              href="#chat-lieu"
              className={`hidden text-sm font-medium transition-colors md:inline-block ${
                mode === "focused"
                  ? "text-[#e1e7ee] hover:text-[#ffffff]"
                  : "text-[#333f48] hover:text-[#da291c]"
              }`}
            >
              Chất liệu
            </a>
            <a
              href="#phoi-do"
              className={`hidden text-sm font-medium transition-colors md:inline-block ${
                mode === "focused"
                  ? "text-[#e1e7ee] hover:text-[#ffffff]"
                  : "text-[#333f48] hover:text-[#da291c]"
              }`}
            >
              Phối đồ
            </a>
            <a
              href="#thu-thach"
              className={`hidden text-sm font-medium transition-colors md:inline-block ${
                mode === "focused"
                  ? "text-[#e1e7ee] hover:text-[#ffffff]"
                  : "text-[#333f48] hover:text-[#da291c]"
              }`}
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
              className={`cursor-pointer text-sm font-medium transition-colors ${
                mode === "focused"
                  ? "text-[#ffffff] hover:text-[#c9d2dc]"
                  : "text-[#da291c] hover:text-[#b82015]"
              }`}
            >
              {mode === "focused" ? "Toàn cảnh hành lang" : "Mục lục Look"}
            </button>
          </nav>
        </div>
      </header>

      {/* FOCUSED LOOK CARD OVERLAY (Vertical Slat Wipe) */}
      {mode === "focused" && (
        <div className="pointer-events-none absolute inset-x-0 top-[68px] bottom-0 z-20 mx-auto flex max-w-[1360px] flex-col justify-between px-5 pb-4 md:inset-0 md:z-10 md:flex-row md:items-start md:justify-start md:px-10 md:pt-22 xl:items-center xl:pt-0">
          <div className="pointer-events-auto relative flex min-h-0 flex-1 flex-col overflow-y-auto bg-[#ffffff] text-[#333f48] md:flex-none md:w-full md:max-w-[640px] md:overflow-hidden xl:max-w-[720px]">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="relative order-1 h-[30svh] min-h-[180px] w-full overflow-hidden bg-[#f4f6f9] sm:h-[36svh] md:order-2 md:col-span-7 md:h-[380px] xl:h-[450px]">
                <img
                  key={`card-img-${slatKey}`}
                  src={activeLook.image}
                  alt={`${activeLook.title}, ${activeLook.category} CANIFA`}
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <div className="order-2 flex flex-col justify-between p-4 sm:p-5 md:order-1 md:col-span-5 md:p-7">
                <div>
                  <div className="overflow-hidden">
                    <h2
                      key={`card-title-${slatKey}`}
                      className="title-clip-enter font-display text-[24px] leading-[1.08] tracking-[-0.02em] text-[#333f48] sm:text-[28px] md:text-[32px]"
                    >
                      {activeLook.title}
                    </h2>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5c6b7a] md:mt-4 md:text-base">
                    {activeLook.description}
                  </p>
                </div>

                <div className="mt-4 space-y-2.5 md:mt-6">
                  <p className="text-sm text-[#5c6b7a]">{activeLook.paletteNote}</p>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectLookForPage?.(activeLook.id);
                      const target = document.getElementById("phoi-do");
                      target?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap bg-[#da291c] px-5 py-2.5 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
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
                  className="slat-bar h-full w-full bg-[#ffffff]"
                  style={{ animationDelay: `${idx * 42}ms` }}
                />
              ))}
            </div>
          </div>

          {/* Mobile-only clean bottom bar inside focused mode */}
          <div className="pointer-events-auto mt-3 flex w-full shrink-0 items-center justify-between bg-[#252f37] px-3 py-2.5 md:hidden">
            <button
              type="button"
              onClick={() => selectLook(activeIndex - 1, true)}
              className="cursor-pointer whitespace-nowrap bg-[#333f48] px-4 py-2 text-sm text-[#ffffff]"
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
              className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm text-[#c9d2dc]"
            >
              Đóng thẻ
            </button>
            <button
              type="button"
              onClick={() => selectLook(activeIndex + 1, true)}
              className="cursor-pointer whitespace-nowrap bg-[#333f48] px-4 py-2 text-sm text-[#ffffff]"
              aria-label="Look tiếp theo"
            >
              Tiếp →
            </button>
          </div>
        </div>
      )}

      {/* RIGHT-SIDE VERTICAL INDEX RAIL — shown from lg (>=1024px) so it never collides on 768px tablets */}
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
                  isActive ? "font-semibold text-[#ffffff]" : "text-[#c9d2dc] hover:text-[#ffffff]"
                }`}
              >
                <span>{look.shortTitle}</span>
                <span
                  className={`block h-[2px] transition-[width,background-color] duration-300 ${
                    isActive
                      ? "w-7 bg-[#da291c]"
                      : "w-3 bg-[#74869b] group-hover:w-5 group-hover:bg-[#ffffff]"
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
            ? "hidden md:block md:bg-transparent"
            : "block bg-[#ffffff]/94 md:bg-transparent"
        }`}
      >
        <div
          className={`mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-5 px-6 md:px-10 ${
            mode === "focused" ? "lg:flex-row lg:items-end" : "md:flex-row md:items-end"
          }`}
        >
          {/* Bottom-left helper / mode controls */}
          <div
            className={`pointer-events-auto hidden shrink-0 items-center gap-4 text-sm md:flex ${
              mode === "focused" ? "text-[#c9d2dc]" : "text-[#5c6b7a]"
            }`}
          >
            {mode === "tunnel" ? (
              <p>Kéo ngang để dạo hành lang · Nhấp vào thẻ bất kỳ để mở Look</p>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => selectLook(activeIndex - 1, true)}
                  className="cursor-pointer whitespace-nowrap bg-[#252f37] px-4 py-2 text-sm text-[#ffffff] transition-colors hover:bg-[#1b2329]"
                  aria-label="Look trước"
                >
                  ← Trước
                </button>
                <button
                  type="button"
                  onClick={() => selectLook(activeIndex + 1, true)}
                  className="cursor-pointer whitespace-nowrap bg-[#252f37] px-4 py-2 text-sm text-[#ffffff] transition-colors hover:bg-[#1b2329]"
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
                  className="cursor-pointer whitespace-nowrap px-3 py-2 text-sm text-[#c9d2dc] transition-colors hover:text-[#ffffff]"
                >
                  Đóng thẻ
                </button>
              </div>
            )}
          </div>

          {/* Bottom-right headline & CANIFA Red primary CTA */}
          <div
            className={`pointer-events-auto max-w-[540px] text-left ${
              mode === "focused" ? "lg:text-right" : "md:text-right"
            }`}
          >
            <div className="overflow-hidden">
              {mode === "tunnel" ? (
                <h1 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] text-[#333f48] md:text-[52px]">
                  Mỗi tấm thẻ, một chất riêng.
                </h1>
              ) : (
                <h1
                  key={`hud-title-${slatKey}`}
                  className="title-clip-enter font-display text-[32px] leading-[1.06] tracking-[-0.025em] text-[#ffffff] lg:text-[42px] xl:text-[52px]"
                >
                  {activeLook.title}
                </h1>
              )}
            </div>

            <p
              className={`mt-2.5 text-base leading-relaxed md:max-w-[460px] ${
                mode === "focused" ? "text-[#e1e7ee] lg:ml-auto" : "text-[#5c6b7a] md:ml-auto"
              }`}
            >
              {mode === "tunnel"
                ? "Mùa đông đến, liệu phong cách của bạn có đang ngủ đông? Cùng CANIFA đánh thức chất riêng qua hành lang thời trang mùa lạnh."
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
                    className="cursor-pointer whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
                  >
                    Mở từng Look →
                  </button>
                  <a
                    href="#mo-dau"
                    className="whitespace-nowrap py-3 text-sm font-medium text-[#333f48] underline decoration-[#74869b] underline-offset-8 transition-colors hover:text-[#da291c]"
                  >
                    Đọc câu chuyện mùa đông ↓
                  </a>
                </>
              ) : (
                <>
                  <a
                    href="#phoi-do"
                    onClick={() => onSelectLookForPage?.(activeLook.id)}
                    className="whitespace-nowrap bg-[#da291c] px-6 py-3 text-sm font-medium text-[#ffffff] transition-colors hover:bg-[#b82015]"
                  >
                    Bước vào bộ sưu tập →
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setMode("tunnel");
                      setShowIndexRail(false);
                    }}
                    className="cursor-pointer whitespace-nowrap py-3 text-sm text-[#e1e7ee] transition-colors hover:text-[#ffffff]"
                  >
                    Quay lại hành lang ↗
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
