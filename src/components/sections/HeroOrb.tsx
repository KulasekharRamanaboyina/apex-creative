'use client';

import React, { useEffect, useRef } from 'react';
import type { Material, Mesh } from 'three';
import { ATLAS_COLS, TILES, TILE_H, TILE_W, drawTileAtlas } from './orbTiles';

/**
 * Orb gallery: a slowly turning sphere of work tiles.
 * - tiles sit in latitude rows sized so they never overlap
 * - hover lifts a tile off the sphere and dims the rest
 * - drag to spin, with inertia; idles with a slow auto-rotation
 */

type Props = {
  play: boolean;
  onHoverLabel?: (label: string | null) => void;
  className?: string;
};

const RADIUS = 2.4;
const TILE_WORLD_W = 0.52;
const TILE_WORLD_H = TILE_WORLD_W * (TILE_H / TILE_W);
const GAP = 0.07;

export const HeroOrb: React.FC<Props> = ({ play, onHoverLabel, className }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const playRef = useRef(play);
  const startIntroRef = useRef<(() => void) | null>(null);
  const hoverCb = useRef(onHoverLabel);
  hoverCb.current = onHoverLabel;

  useEffect(() => {
    playRef.current = play;
    if (play) startIntroRef.current?.();
  }, [play]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const [THREE, { default: gsap }] = await Promise.all([import('three'), import('gsap')]);
      await document.fonts?.ready;
      if (disposed) return;

      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // ---------- renderer ----------
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      Object.assign(renderer.domElement.style, { width: '100%', height: '100%', display: 'block', touchAction: 'pan-y' });
      mount.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
      camera.position.set(0, 0, 11);

      // ---------- tile atlas ----------
      const css = getComputedStyle(document.documentElement); // next/font variables live on <html>
      const fonts = {
        display: css.getPropertyValue('--font-montserrat').trim() || 'Montserrat, sans-serif',
        sans: css.getPropertyValue('--font-inter').trim() || 'Inter, sans-serif',
      };
      const atlasCanvas = drawTileAtlas(fonts);
      const atlas = new THREE.CanvasTexture(atlasCanvas);
      atlas.colorSpace = THREE.SRGBColorSpace;
      atlas.anisotropy = renderer.capabilities.getMaxAnisotropy();
      const atlasRows = Math.ceil(TILES.length / ATLAS_COLS);

      // one plane geometry per tile design, with UVs pointing into the atlas
      const tileGeos = TILES.map((_, i) => {
        const geo = new THREE.PlaneGeometry(TILE_WORLD_W, TILE_WORLD_H);
        const col = i % ATLAS_COLS;
        const row = Math.floor(i / ATLAS_COLS);
        const uv = geo.attributes.uv;
        for (let v = 0; v < uv.count; v++) {
          const u0 = uv.getX(v);
          const v0 = uv.getY(v);
          uv.setXY(v, (col + u0) / ATLAS_COLS, 1 - (row + 1 - v0) / atlasRows);
        }
        return geo;
      });
      const backGeo = new THREE.PlaneGeometry(TILE_WORLD_W, TILE_WORLD_H);
      // Card backs follow the site theme: warm off-white in light, near-black in dark.
      const backMat = new THREE.MeshBasicMaterial({ side: THREE.BackSide });
      const applyBackColor = () => {
        backMat.color.set(document.documentElement.dataset.theme === 'dark' ? 0x1b1c1f : 0xe8e4dc);
      };
      applyBackColor();
      const themeObserver = new MutationObserver(applyBackColor);
      themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

      // ---------- build sphere ----------
      const orb = new THREE.Group();
      scene.add(orb);

      type TileObj = { mesh: Mesh; mat: InstanceType<typeof THREE.MeshBasicMaterial>; base: InstanceType<typeof THREE.Vector3>; normal: InstanceType<typeof THREE.Vector3>; label: string; lift: number; dim: number };
      const tiles: TileObj[] = [];
      const rowStep = (TILE_WORLD_H + GAP) / RADIUS;
      const maxLat = Math.PI / 2 - rowStep * 0.9;
      let design = 0;

      for (let lat = -Math.floor(maxLat / rowStep) * rowStep; lat <= maxLat + 1e-6; lat += rowStep) {
        // use the edge nearest the pole so neighbours never overlap
        const edgeLat = Math.min(Math.abs(lat) + rowStep / 2, Math.PI / 2);
        const ring = 2 * Math.PI * RADIUS * Math.cos(edgeLat);
        const count = Math.floor(ring / (TILE_WORLD_W + GAP));
        if (count < 3) continue;
        const offset = Math.random() * Math.PI * 2;
        for (let j = 0; j < count; j++) {
          const lon = offset + (j / count) * Math.PI * 2;
          const normal = new THREE.Vector3(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon));
          const base = normal.clone().multiplyScalar(RADIUS);
          const idx = (design = (design + 7) % TILES.length); // scatter designs
          const mat = new THREE.MeshBasicMaterial({ map: atlas, transparent: true, color: 0xffffff });
          const mesh = new THREE.Mesh(tileGeos[idx], mat);
          mesh.position.copy(base);
          mesh.lookAt(normal.clone().multiplyScalar(RADIUS * 2));
          mesh.add(new THREE.Mesh(backGeo, backMat));
          orb.add(mesh);
          tiles.push({ mesh, mat, base, normal, label: TILES[idx].label, lift: 0, dim: 1 });
        }
      }

      // ---------- hover pin ----------
      // Gold pill with the service name, pinned just above the hovered (lifted)
      // card by a thin line. Plain DOM, positioned each frame from the card's
      // projected top edge so it rides along as the globe turns.
      const pin = document.createElement('div');
      pin.className = 'apex-orb-pin';
      pin.setAttribute('aria-hidden', 'true');
      pin.innerHTML =
        '<span class="apex-orb-pin-pill"><span class="apex-orb-pin-name"></span><span class="apex-orb-pin-arrow">→</span></span><span class="apex-orb-pin-line"></span>';
      const pinName = pin.querySelector('.apex-orb-pin-name') as HTMLSpanElement;
      mount.appendChild(pin);
      let pinTile: TileObj | null = null;
      const pinAnchor = new THREE.Vector3();

      // ---------- sizing ----------
      const resize = () => {
        const w = mount.clientWidth || 1;
        const h = mount.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // fit the sphere (plus hover lift) inside the shorter side
        const fit = RADIUS * 1.1;
        const vFov = (camera.fov * Math.PI) / 180;
        const distV = fit / Math.tan(vFov / 2);
        const distH = fit / (Math.tan(vFov / 2) * camera.aspect);
        // Phones (< 768px): keep the whole sphere inside the screen width, with room
        // for a tapped tile's hover lift (LIFT 0.45 ≈ 0.19 R) at the left/right edges.
        // Larger portrait boxes (tablets): let it use the height and run slightly past the sides.
        const phone = window.innerWidth < 768;
        const sideFit = phone ? 1.1 : camera.aspect < 1 ? 0.85 : 1;
        camera.position.z = Math.max(distV, distH * sideFit);
        camera.updateProjectionMatrix();
      };
      resize();
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(mount);

      // ---------- interaction ----------
      const raycaster = new THREE.Raycaster();
      const ndc = new THREE.Vector2(10, 10);
      let hovered: TileObj | null = null;
      let dragging = false;
      let lastX = 0;
      let lastY = 0;
      let velX = 0; // spin around Y
      let velY = 0; // tilt around X
      const el = renderer.domElement;
      el.style.cursor = 'grab';

      const setNdc = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      };
      const onDown = (e: PointerEvent) => {
        dragging = true;
        lastX = e.clientX;
        lastY = e.clientY;
        el.setPointerCapture(e.pointerId);
        el.style.cursor = 'grabbing';
      };
      const onMove = (e: PointerEvent) => {
        setNdc(e);
        if (!dragging) return;
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        lastX = e.clientX;
        lastY = e.clientY;
        velX = dx * 0.0045;
        velY = dy * 0.0035;
        orb.rotation.y += velX;
        orb.rotation.x = THREE.MathUtils.clamp(orb.rotation.x + velY, -0.6, 0.6);
      };
      const onUp = (e: PointerEvent) => {
        dragging = false;
        if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId);
        el.style.cursor = hovered ? 'pointer' : 'grab';
      };
      const onLeave = () => ndc.set(10, 10);
      el.addEventListener('pointerdown', onDown);
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerup', onUp);
      el.addEventListener('pointercancel', onUp);
      el.addEventListener('pointerleave', onLeave);

      // ---------- intro ----------
      orb.scale.setScalar(reduceMotion ? 1 : 0.6);
      orb.rotation.y = reduceMotion ? 0 : -1.4;
      tiles.forEach((t) => (t.mat.opacity = reduceMotion ? 1 : 0));
      let introStarted = false;
      const startIntro = () => {
        if (introStarted) return;
        introStarted = true;
        if (reduceMotion) return;
        gsap.to(orb.scale, { x: 1, y: 1, z: 1, duration: 1.8, ease: 'expo.out' });
        gsap.to(orb.rotation, { y: '+=1.4', duration: 2.2, ease: 'expo.out' });
        // tiles fade in from top to bottom
        const sorted = [...tiles].sort((a, b) => b.base.y - a.base.y);
        gsap.to(sorted.map((t) => t.mat), { opacity: 1, duration: 0.6, ease: 'power2.out', stagger: { amount: 1.1 } });
      };
      startIntroRef.current = startIntro;
      if (playRef.current) startIntro();

      // ---------- loop ----------
      const timer = new THREE.Timer();
      const tmp = new THREE.Vector3();
      let rafId = 0;
      let visible = true;

      const frame = () => {
        timer.update();
        const dt = Math.min(timer.getDelta(), 0.05);

        if (!dragging) {
          velX *= 0.95;
          velY *= 0.92;
          const idleSpin = reduceMotion ? 0 : 0.12 * dt;
          orb.rotation.y += velX + (hovered ? idleSpin * 0.2 : idleSpin);
          orb.rotation.x = THREE.MathUtils.clamp(orb.rotation.x + velY, -0.6, 0.6);
          orb.rotation.x *= 0.985; // ease back to level
        }

        // hover pick (front-most tile only)
        raycaster.setFromCamera(ndc, camera);
        const hit = dragging ? null : raycaster.intersectObjects(tiles.map((t) => t.mesh), false)[0];
        const next = hit ? tiles.find((t) => t.mesh === hit.object) ?? null : null;
        if (next !== hovered) {
          hovered = next;
          hoverCb.current?.(hovered ? hovered.label : null);
          if (hovered) {
            pinTile = hovered;
            pinName.textContent = hovered.label;
            pin.classList.add('is-on');
          } else {
            pin.classList.remove('is-on');
          }
          if (!dragging) el.style.cursor = hovered ? 'pointer' : 'grab';
        }

        for (const t of tiles) {
          const isHover = t === hovered;
          t.lift += ((isHover ? 0.45 : 0) - t.lift) * 0.15;
          t.dim += ((hovered && !isHover ? 0.35 : 1) - t.dim) * 0.12;
          tmp.copy(t.normal).multiplyScalar(RADIUS + t.lift);
          t.mesh.position.copy(tmp);
          t.mesh.scale.setScalar(1 + t.lift * 0.5);
          t.mat.color.setScalar(t.dim);
          t.mesh.renderOrder = isHover ? 10 : 0;
        }

        if (pinTile) {
          // top-centre of the card, in screen pixels
          pinTile.mesh.updateMatrixWorld();
          pinAnchor.set(0, TILE_WORLD_H / 2, 0).applyMatrix4(pinTile.mesh.matrixWorld).project(camera);
          const px = ((pinAnchor.x + 1) / 2) * mount.clientWidth;
          const py = ((1 - pinAnchor.y) / 2) * mount.clientHeight;
          pin.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
        }

        renderer.render(scene, camera);
      };

      const loop = () => {
        rafId = requestAnimationFrame(loop);
        if (visible) frame();
      };
      loop();

      const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
      io.observe(mount);

      cleanup = () => {
        cancelAnimationFrame(rafId);
        timer.dispose();
        io.disconnect();
        resizeObserver.disconnect();
        themeObserver.disconnect();
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.removeEventListener('pointerleave', onLeave);
        gsap.killTweensOf(orb.scale);
        gsap.killTweensOf(orb.rotation);
        gsap.killTweensOf(tiles.map((t) => t.mat));
        tileGeos.forEach((g) => g.dispose());
        backGeo.dispose();
        backMat.dispose();
        pin.remove();
        tiles.forEach((t) => (t.mat as Material).dispose());
        atlas.dispose();
        renderer.dispose();
        el.remove();
        startIntroRef.current = null;
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <div ref={mountRef} className={className} />;
};
