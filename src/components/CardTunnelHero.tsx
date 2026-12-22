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

  // Luminous crisp CANIFA white editorial card
  ctx.fillStyle = variantIndex % 2 === 0 ? "#ffffff" : "#f4f6f9";
  ctx.fillRect(0, 0, 640, 420);

  // Iconic CANIFA red badge
  ctx.fillStyle = "#da291c";
  ctx.fillRect(26, 24, 76, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = `700 13px ${FB_FONT}`;
  ctx.fillText("CANIFA", 38, 41);

  // Full-bleed portrait photo on the right
  const photoX = 252;
  const photoY = 16;
  const photoW = 372;
  const photoH = 388;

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
      dy = photoY - (drawH - photoH) * 0.25;
    }
    ctx.drawImage(img, dx, dy, drawW, drawH);
  } else {
    ctx.fillStyle = "#dce3ec";
    ctx.fillRect(photoX, photoY, photoW, photoH);
  }
  ctx.restore();

  // Left editorial typography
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

  ctx.fillText(line1, 26, 178);
  if (line2) {
    ctx.fillText(line2, 26, 218);
  }

  ctx.fillStyle = "#5c6b7a";
  ctx.font = `400 14px ${FB_FONT}`;
  ctx.fillText(look.category, 26, line2 ? 256 : 220);

  ctx.fillStyle = "#da291c";
  ctx.font = `600 14px ${FB_FONT}`;
  ctx.fillText("Khám phá →", 26, 376);

  return canvas;
}

function createFloorGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const grad = ctx.createRadialGradient(256, 256, 10, 256, 256, 250);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.42)");
    grad.addColorStop(0.28, "rgba(218, 228, 240, 0.18)");
    grad.addColorStop(0.62, "rgba(51, 63, 72, 0.06)");
    grad.addColorStop(1, "rgba(18, 25, 31, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Procedural 3D stylized fashion figure wearing a tailored long winter coat & scarf,
 * with articulated limbs for a smooth continuous walking cycle inside the 3D corridor.
 */
function buildWalkingFigure() {
  const root = new THREE.Group();

  const coatMat = new THREE.MeshStandardMaterial({
    color: 0x26313a,
    roughness: 0.62,
    metalness: 0.12,
  });
  const innerMat = new THREE.MeshStandardMaterial({
    color: 0x182026,
    roughness: 0.8,
  });
  const scarfMat = new THREE.MeshStandardMaterial({
    color: 0xda291c, // subtle CANIFA red winter scarf accent
    roughness: 0.75,
  });
  const skinMat = new THREE.MeshStandardMaterial({
    color: 0xd9c2b2,
    roughness: 0.7,
  });
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x16191d,
    roughness: 0.55,
  });

  // Body pivot for subtle walk bob & sway
  const body = new THREE.Group();
  root.add(body);

  // Head + styled hair
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 20), skinMat);
  head.position.set(0, 2.98, 0);
  body.add(head);

  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.225, 20, 20), hairMat);
  hair.position.set(0, 3.01, -0.025);
  hair.scale.set(1.02, 1.08, 1.05);
  body.add(hair);

  // Neck + Winter Scarf
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.065, 12, 24), scarfMat);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 2.71, 0);
  body.add(scarf);

  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.42, 0.045), scarfMat);
  scarfTail.position.set(0.12, 2.48, 0.16);
  scarfTail.rotation.z = -0.14;
  body.add(scarfTail);

  // Upper tailored coat torso (tapered shoulders to waist)
  const upperTorso = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.23, 0.82, 18), coatMat);
  upperTorso.position.set(0, 2.28, 0);
  upperTorso.scale.set(1.08, 1, 0.66);
  body.add(upperTorso);

  // Flared long winter coat skirt (waist down to mid-calf)
  const coatSkirt = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.44, 1.18, 20, 1, false), coatMat);
  coatSkirt.position.set(0, 1.32, 0);
  coatSkirt.scale.set(1.05, 1, 0.72);
  body.add(coatSkirt);

  // Articulated Left & Right Arms
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.36, 2.6, 0);
  const leftSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.064, 0.92, 12), coatMat);
  leftSleeve.position.set(0, -0.44, 0);
  leftArmPivot.add(leftSleeve);
  body.add(leftArmPivot);

  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.36, 2.6, 0);
  const rightSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.064, 0.92, 12), coatMat);
  rightSleeve.position.set(0, -0.44, 0);
  rightArmPivot.add(rightSleeve);
  body.add(rightArmPivot);

  // Articulated Left & Right Legs + Boots
  const leftLegPivot = new THREE.Group();
  leftLegPivot.position.set(-0.13, 1.15, 0);
  const leftLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 1.12, 12), innerMat);
  leftLeg.position.set(0, -0.56, 0);
  const leftBoot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.24), innerMat);
  leftBoot.position.set(0, -1.1, 0.04);
  leftLegPivot.add(leftLeg, leftBoot);
  root.add(leftLegPivot);

  const rightLegPivot = new THREE.Group();
  rightLegPivot.position.set(0.13, 1.15, 0);
  const rightLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.065, 1.12, 12), innerMat);
  rightLeg.position.set(0, -0.56, 0);
  const rightBoot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.11, 0.24), innerMat);
  rightBoot.position.set(0, -1.1, 0.04);
  rightLegPivot.add(rightLeg, rightBoot);
  root.add(rightLegPivot);

  return {
    root,
    body,
    leftArmPivot,
    rightArmPivot,
    leftLegPivot,
    rightLegPivot,
    dispose: () => {
      coatMat.dispose();
      innerMat.dispose();
      scarfMat.dispose();
      skinMat.dispose();
      hairMat.dispose();
    },
  };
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

    // Deep ethereal CANIFA Slate-Obsidian atmosphere so luminous white cards & 3D figure shine
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x11171c);
    scene.fog = new THREE.FogExp2(0x11171c, 0.025);

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 160);
    camera.position.set(-4.2, -0.4, 13.5);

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
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Cinematic lighting for the 3D walking figure
    const ambientLight = new THREE.AmbientLight(0xdce6f2, 0.65);
    scene.add(ambientLight);

    const rimLight = new THREE.DirectionalLight(0xffffff, 1.5);
    rimLight.position.set(-4, 8, -10);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xf4f6f9, 1.8, 28);
    fillLight.position.set(2.5, 2.5, -2);
    scene.add(fillLight);

    // Luminous reflective floor glow pools beneath the curved corridor & walking figure
    const floorTex = createFloorGlowTexture();
    const floorMat = new THREE.MeshBasicMaterial({
      map: floorTex,
      transparent: true,
      depthWrite: false,
    });
    const floorGlowCorridor = new THREE.Mesh(new THREE.PlaneGeometry(46, 36), floorMat);
    floorGlowCorridor.rotation.x = -Math.PI / 2;
    floorGlowCorridor.position.set(2.2, -5.0, -7.5);
    scene.add(floorGlowCorridor);

    const figureSpotPool = new THREE.Mesh(new THREE.PlaneGeometry(9, 9), floorMat);
    figureSpotPool.rotation.x = -Math.PI / 2;
    figureSpotPool.position.set(1.6, -4.98, -7.2);
    scene.add(figureSpotPool);

    // 3D Walking Character standing/walking inside the glowing corridor
    const walker = buildWalkingFigure();
    walker.root.position.set(1.6, -5.0, -7.2);
    walker.root.scale.setScalar(1.18);
    walker.root.rotation.y = Math.PI * 0.88; // seen from behind, facing into the glowing gallery
    scene.add(walker.root);

    // Floating winter light/snow particles for dreamy 3D depth
    const PARTICLE_COUNT = 160;
    const pPositions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 34;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 2] = Math.random() * -32 + 8;
    }
    const particleGeom = new THREE.BufferGeometry();
    particleGeom.setAttribute("position", new THREE.BufferAttribute(pPositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0xe6eef6,
      size: 0.085,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeom, particleMat);
    scene.add(particles);

    // Sweeping Concave 3D Corridor of Luminous Cards (looming big on left -> deep horizon right)
    const tunnelGroup = new THREE.Group();
    tunnelGroup.position.y = 0.85;
    scene.add(tunnelGroup);

    const ROWS = 4;
    const COLS = 24;
    const ROW_GAP = 2.55;
    const CARD_W = 3.65;
    const CARD_H = 2.32;

    // Parametric sweeping corridor curve: u in [0, 1]
    // Starts HUGE on left foreground (x=-10.5, z=+14.5) and curves deep into center-right horizon (x=+19, z=-18)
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
          lookIdx,
        });
      }
    }

    // Scroll + drag + parallax state
    let autoOffset = 0;
    let dragOffset = 0;
    let targetDragOffset = 0;
    let scrollProgress = 0;
    let smoothScrollProgress = 0;
    let pointerX = 0;
    let pointerY = 0;
    let isDragging = false;
    let dragStartX = 0;
    let dragStartY = 0;
    let dragMovedX = 0;
    let dragMovedY = 0;

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();

    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const scrollable = Math.max(1, sec.offsetHeight - window.innerHeight);
      const progressed = Math.max(0, Math.min(1, -rect.top / scrollable));
      scrollProgress = progressed;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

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
          const speed = e.pointerType === "touch" ? 0.0016 : 0.00085;
          targetDragOffset -= dx * speed;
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
    let walkPhase = 0;
    const currentCamPos = new THREE.Vector3(-4.2, -0.4, 13.5);
    const currentLookAt = new THREE.Vector3(3.2, -0.5, -9.5);
    const targetLookAtVec = new THREE.Vector3();

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const isFocused = modeRef.current === "focused";

      smoothScrollProgress += (scrollProgress - smoothScrollProgress) * 0.08;
      dragOffset += (targetDragOffset - dragOffset) * 0.07;

      if (!prefersReducedMotion && !isDragging) {
        autoOffset += isFocused ? 0.00014 : 0.00038;
      }

      // Combine continuous glide + scroll progress + horizontal drag
      const totalUOffset = autoOffset + smoothScrollProgress * 0.55 + dragOffset;

      for (let i = 0; i < cards.length; i++) {
        const item = cards[i];
        let u = (item.baseU + totalUOffset) % 1;
        if (u < 0) u += 1;

        const pos = sampleCorridor(u);
        item.mesh.position.set(pos.x, item.baseY, pos.z);
        // Aim cards inward toward the corridor interior
        item.mesh.lookAt(5.2, item.baseY * 0.45, 5.5);
      }

      // Walking figure animation — smooth natural gait synced to corridor travel
      if (!prefersReducedMotion) {
        walkPhase += isFocused ? 0.028 : 0.055;
        const swing = Math.sin(walkPhase) * (isFocused ? 0.16 : 0.34);
        walker.leftLegPivot.rotation.x = swing;
        walker.rightLegPivot.rotation.x = -swing;
        walker.leftArmPivot.rotation.x = -swing * 0.65;
        walker.rightArmPivot.rotation.x = swing * 0.65;
        walker.body.position.y = Math.abs(Math.cos(walkPhase)) * 0.065;
        walker.body.rotation.y = Math.sin(walkPhase * 0.5) * 0.04;
      }

      // Subtle floating snow/light drift
      if (!prefersReducedMotion) {
        particles.rotation.y += 0.00045;
      }

      // Camera choreography:
      // - Tunnel mode: sweeps closer into the glowing corridor as user scrolls!
      // - Focused mode: flies right behind the 3D walking figure's shoulder
      const scrollZoom = isFocused ? 1 : smoothScrollProgress;
      const desiredCamX = isFocused
        ? 0.2 + pointerX * 0.45
        : -4.2 + scrollZoom * 3.8 + pointerX * 0.9;
      const desiredCamY = isFocused
        ? -1.6 + pointerY * 0.3
        : -0.35 - scrollZoom * 1.1 + pointerY * 0.55;
      const desiredCamZ = isFocused
        ? 0.8
        : 13.5 - scrollZoom * 11.2;

      const desiredLookX = isFocused ? 1.4 : 3.2 - scrollZoom * 1.2;
      const desiredLookY = isFocused ? -1.4 : -0.5 - scrollZoom * 0.7;
      const desiredLookZ = isFocused ? -12.5 : -9.5 - scrollZoom * 3.0;

      currentCamPos.x += (desiredCamX - currentCamPos.x) * 0.06;
      currentCamPos.y += (desiredCamY - currentCamPos.y) * 0.06;
      currentCamPos.z += (desiredCamZ - currentCamPos.z) * 0.06;

      currentLookAt.x += (desiredLookX - currentLookAt.x) * 0.06;
      currentLookAt.y += (desiredLookY - currentLookAt.y) * 0.06;
      currentLookAt.z += (desiredLookZ - currentLookAt.z) * 0.06;

      camera.position.copy(currentCamPos);
      targetLookAtVec.copy(currentLookAt);
      camera.lookAt(targetLookAtVec);

      // Keep spotlight pool anchored right under the 3D figure
      figureSpotPool.position.x = walker.root.position.x;
      figureSpotPool.position.z = walker.root.position.z;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerCancel);
      window.removeEventListener("resize", onResize);
      cardGeom.dispose();
      particleGeom.dispose();
      particleMat.dispose();
      lookTextures.forEach((t) => t.dispose());
      floorTex.dispose();
      floorMat.dispose();
      walker.dispose();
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
      className="relative h-svh md:h-[220svh] w-full bg-[#11171c] text-[#ffffff]"
    >
      {/* Sticky full-viewport 3D stage so scrolling glides the camera deeper into the corridor */}
      <div className="sticky top-0 h-svh min-h-[640px] w-full overflow-hidden">
        {/* WebGL 3D Sweeping Card Corridor + Walking 3D Figure */}
        <div
          ref={mountRef}
          className="absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing"
          aria-hidden="true"
        />

        {/* Subtle slate scrim when Focused Mode is open */}
        {mode === "focused" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#11171c]/65"
          />
        )}

        {/* Top Navigation Bar */}
        <header className="relative z-20 w-full text-[#ffffff]">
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
                className="hidden text-sm font-medium text-[#dce4ec] transition-colors hover:text-[#ffffff] md:inline-block"
              >
                Chất liệu
              </a>
              <a
                href="#phoi-do"
                className="hidden text-sm font-medium text-[#dce4ec] transition-colors hover:text-[#ffffff] md:inline-block"
              >
                Phối đồ
              </a>
              <a
                href="#thu-thach"
                className="hidden text-sm font-medium text-[#dce4ec] transition-colors hover:text-[#ffffff] md:inline-block"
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
                className="cursor-pointer text-sm font-medium text-[#ffffff] transition-colors hover:text-[#ff8b82]"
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
              : "block bg-[#11171c]/90 md:bg-transparent"
          }`}
        >
          <div
            className={`mx-auto flex w-full max-w-[1360px] flex-col items-start justify-between gap-5 px-6 md:px-10 ${
              mode === "focused" ? "lg:flex-row lg:items-end" : "md:flex-row md:items-end"
            }`}
          >
            {/* Bottom-left helper / mode controls */}
            <div className="pointer-events-auto hidden shrink-0 items-center gap-4 text-sm text-[#c9d2dc] md:flex">
              {mode === "tunnel" ? (
                <p>Cuộn xuống để bước vào hành lang 3D · Nhấp vào thẻ để mở Look</p>
              ) : (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => selectLook(activeIndex - 1, true)}
                    className="cursor-pointer whitespace-nowrap bg-[#252f37] px-4 py-2 text-sm text-[#ffffff] transition-colors hover:bg-[#333f48]"
                    aria-label="Look trước"
                  >
                    ← Trước
                  </button>
                  <button
                    type="button"
                    onClick={() => selectLook(activeIndex + 1, true)}
                    className="cursor-pointer whitespace-nowrap bg-[#252f37] px-4 py-2 text-sm text-[#ffffff] transition-colors hover:bg-[#333f48]"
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
                  <h1 className="font-display text-[32px] leading-[1.06] tracking-[-0.025em] text-[#ffffff] md:text-[40px] lg:text-[52px]">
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
                className={`mt-2.5 text-base leading-relaxed text-[#dce4ec] md:max-w-[460px] ${
                  mode === "focused" ? "lg:ml-auto" : "md:ml-auto"
                }`}
              >
                {mode === "tunnel"
                  ? "Mùa đông đến, liệu phong cách của bạn có đang ngủ đông? Cùng CANIFA bước vào hành lang thời trang mùa lạnh."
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
                      className="whitespace-nowrap py-3 text-sm font-medium text-[#ffffff] underline decoration-[#74869b] underline-offset-8 transition-colors hover:text-[#ff8b82]"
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
                      className="cursor-pointer whitespace-nowrap py-3 text-sm text-[#dce4ec] transition-colors hover:text-[#ffffff]"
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
