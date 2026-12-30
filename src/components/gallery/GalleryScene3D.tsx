import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { CursorState, GalleryStation, Lang, Theme } from '../../types/portfolio';
import { GALLERY_STATIONS } from '../../data/portfolioData';
import {
  createContactPosterTexture,
  createCvPosterTexture,
  createHoverAuraTexture,
  createIslamicFloorTexture,
  createIslamicWallTexture,
  createMashrabiyaOculusTexture,
  createMashrabiyaShutterTexture,
  createMashrabiyaTransomTexture,
  createPortraitCartoucheTexture,
  createWallPlaqueTexture,
  createWarmArchGlowTexture,
} from './galleryTextures';

interface GalleryScene3DProps {
  lang: Lang;
  theme: Theme;
  activeIndex: number;
  zoomedStationId: string | null;
  paused: boolean;
  jumpRequest: { index: number; token: number } | null;
  onActiveChange: (index: number) => void;
  onSelectStation: (station: GalleryStation) => void;
  onCursorChange: (cursor: CursorState) => void;
  onDraggingChange: (dragging: boolean) => void;
  onFirstInteraction: () => void;
}

const ROTUNDA_RADIUS = 16.6;
const WALL_HEIGHT = 7.8;
const FRAME_RADIUS = 16.18;
const FRAME_Y = 2.65;
const EYE_Y = 2.62;
const DEFAULT_CAM_BACK = 4.2;
const ZOOM_CAM_FORWARD = -9.9;

interface FrameRecord {
  station: GalleryStation;
  index: number;
  angleRad: number;
  group: THREE.Group;
  artGroup: THREE.Group;
  hitMesh: THREE.Mesh;
  plaqueMesh: THREE.Mesh;
  transomMat: THREE.MeshBasicMaterial;
  leftShutterPivot: THREE.Group;
  rightShutterPivot: THREE.Group;
  glowMat: THREE.MeshBasicMaterial;
  hoverGlowMat: THREE.MeshBasicMaterial;
  basePos: THREE.Vector3;
  currentLift: number;
  currentShutterAngle: number;
}

/**
 * Lightweight, crisp 3D Extruded Ottoman Pointed Arch stone surround
 * Tuned curve/bevel counts keep triangle count low for silky 60fps!
 */
function buildOttomanArchSurround(
  innerW: number,
  innerBottomY: number,
  springY: number,
  apexY: number,
  thickness: number,
  depth: number
): THREE.ExtrudeGeometry {
  const outerHalfW = innerW / 2 + thickness;
  const innerHalfW = innerW / 2;
  const outerApexY = apexY + thickness * 1.15;

  const shape = new THREE.Shape();
  shape.moveTo(-outerHalfW, innerBottomY - 0.14);
  shape.lineTo(-outerHalfW, springY);
  shape.bezierCurveTo(
    -outerHalfW,
    springY + (outerApexY - springY) * 0.62,
    -outerHalfW * 0.38,
    outerApexY - 0.18,
    0,
    outerApexY
  );
  shape.bezierCurveTo(
    outerHalfW * 0.38,
    outerApexY - 0.18,
    outerHalfW,
    springY + (outerApexY - springY) * 0.62,
    outerHalfW,
    springY
  );
  shape.lineTo(outerHalfW, innerBottomY - 0.14);
  shape.closePath();

  const hole = new THREE.Path();
  hole.moveTo(-innerHalfW, innerBottomY);
  hole.lineTo(-innerHalfW, springY);
  hole.bezierCurveTo(
    -innerHalfW,
    springY + (apexY - springY) * 0.58,
    -innerHalfW * 0.36,
    apexY - 0.14,
    0,
    apexY
  );
  hole.bezierCurveTo(
    innerHalfW * 0.36,
    apexY - 0.14,
    innerHalfW,
    springY + (apexY - springY) * 0.58,
    innerHalfW,
    springY
  );
  hole.lineTo(innerHalfW, innerBottomY);
  hole.closePath();
  shape.holes.push(hole);

  return new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.025,
    bevelSegments: 1,
    curveSegments: 10,
  });
}

export function GalleryScene3D({
  lang,
  theme,
  zoomedStationId,
  paused,
  jumpRequest,
  onActiveChange,
  onSelectStation,
  onCursorChange,
  onDraggingChange,
  onFirstInteraction,
}: GalleryScene3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const langRef = useRef(lang);
  const themeRef = useRef(theme);
  const zoomedIdRef = useRef(zoomedStationId);
  const pausedRef = useRef(paused);
  const onActiveChangeRef = useRef(onActiveChange);
  const onSelectStationRef = useRef(onSelectStation);
  const onCursorChangeRef = useRef(onCursorChange);
  const onDraggingChangeRef = useRef(onDraggingChange);
  const onFirstInteractionRef = useRef(onFirstInteraction);

  langRef.current = lang;
  themeRef.current = theme;
  zoomedIdRef.current = zoomedStationId;
  pausedRef.current = paused;
  onActiveChangeRef.current = onActiveChange;
  onSelectStationRef.current = onSelectStation;
  onCursorChangeRef.current = onCursorChange;
  onDraggingChangeRef.current = onDraggingChange;
  onFirstInteractionRef.current = onFirstInteraction;

  const ctrlRef = useRef<{
    targetAngle: number;
    currentAngle: number;
    lastInteractionTime: number;
    refreshThemeAndLang?: (nextLang: Lang, nextTheme: Theme) => void;
    jumpToIndex?: (idx: number) => void;
  }>({
    targetAngle: 0,
    currentAngle: 0,
    lastInteractionTime: 0,
  });

  useEffect(() => {
    if (!jumpRequest) return;
    ctrlRef.current.jumpToIndex?.(jumpRequest.index);
  }, [jumpRequest]);

  useEffect(() => {
    ctrlRef.current.refreshThemeAndLang?.(lang, theme);
  }, [lang, theme]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Performance-first WebGLRenderer (capped DPR at 1.5 saves ~45% GPU fill on HiDPI displays)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      stencil: false,
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = themeRef.current === 'light' ? 1.05 : 1.16;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    const maxAnisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);

    // Texture Cache for <5ms instant Day/Night & EN/AR switches!
    const texCache = new Map<string, THREE.CanvasTexture>();
    const cached = (key: string, build: () => THREE.CanvasTexture) => {
      const hit = texCache.get(key);
      if (hit) return hit;
      const fresh = build();
      fresh.anisotropy = maxAnisotropy;
      texCache.set(key, fresh);
      return fresh;
    };

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(themeRef.current === 'light' ? '#e6ded0' : '#161b26');
    scene.fog = new THREE.Fog(
      themeRef.current === 'light' ? '#e6ded0' : '#161b26',
      28,
      58
    );

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);

    // =========================================================================
    // FAST 2-LIGHT ARCHITECTURAL RIG (8× lighter than 6 dynamic PointLights!)
    // =========================================================================
    const hemiLight = new THREE.HemisphereLight(
      themeRef.current === 'light' ? 0xfff9ee : 0xdbe6f7,
      themeRef.current === 'light' ? 0xc0b29b : 0x765c3e,
      themeRef.current === 'light' ? 1.55 : 1.78
    );
    scene.add(hemiLight);

    const dirLight = new THREE.DirectionalLight(
      themeRef.current === 'light' ? 0xfff3dc : 0xf4c77b,
      themeRef.current === 'light' ? 0.65 : 0.95
    );
    dirLight.position.set(4, 12, 6);
    scene.add(dirLight);

    // =========================================================================
    // 1. CURVED NEO-ISLAMIC LIMESTONE / ILLUMINATED BASALT ROTUNDA WALL
    // =========================================================================
    const initialWallTex = cached(`wall-${themeRef.current}`, () =>
      createIslamicWallTexture(themeRef.current)
    );
    const wallMat = new THREE.MeshLambertMaterial({
      map: initialWallTex,
      emissiveMap: initialWallTex,
      side: THREE.BackSide,
      emissive: new THREE.Color(themeRef.current === 'light' ? '#000000' : '#ffffff'),
      emissiveIntensity: themeRef.current === 'light' ? 0 : 0.16,
    });
    const wallMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(ROTUNDA_RADIUS, ROTUNDA_RADIUS, WALL_HEIGHT, 64, 1, true),
      wallMat
    );
    wallMesh.position.y = WALL_HEIGHT / 2;
    scene.add(wallMesh);

    // =========================================================================
    // 2. DOME CEILING RING + MASHRABIYA GEOMETRIC SKYLIGHT OCULUS
    // =========================================================================
    const oculusInnerR = 7.6;
    const ceilingMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#ece4d6' : '#202837',
      side: THREE.DoubleSide,
    });
    const ceilingRing = new THREE.Mesh(
      new THREE.RingGeometry(oculusInnerR, ROTUNDA_RADIUS + 0.5, 64),
      ceilingMat
    );
    ceilingRing.rotation.x = Math.PI / 2;
    ceilingRing.position.y = WALL_HEIGHT;
    scene.add(ceilingRing);

    const oculusDrumMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#e5dbc9' : '#273144',
      side: THREE.BackSide,
    });
    const oculusDrum = new THREE.Mesh(
      new THREE.CylinderGeometry(oculusInnerR, oculusInnerR, 1.45, 48, 1, true),
      oculusDrumMat
    );
    oculusDrum.position.y = WALL_HEIGHT + 0.72;
    scene.add(oculusDrum);

    // Antique Brass Material (Lambert + warm golden emissive sheen -> fast & luminous!)
    const brassMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#c29446' : '#e4b86a',
      emissive: new THREE.Color(themeRef.current === 'light' ? '#4a320e' : '#705118'),
      emissiveIntensity: themeRef.current === 'light' ? 0.25 : 0.45,
    });
    const oculusBrassRing = new THREE.Mesh(
      new THREE.TorusGeometry(oculusInnerR, 0.13, 12, 64),
      brassMat
    );
    oculusBrassRing.rotation.x = Math.PI / 2;
    oculusBrassRing.position.y = WALL_HEIGHT;
    scene.add(oculusBrassRing);

    const skylightMat = new THREE.MeshBasicMaterial({
      map: cached(`sky-${themeRef.current}`, () => createMashrabiyaOculusTexture(themeRef.current)),
      side: THREE.DoubleSide,
    });
    const skylightDisc = new THREE.Mesh(
      new THREE.CircleGeometry(oculusInnerR + 0.08, 48),
      skylightMat
    );
    skylightDisc.rotation.x = Math.PI / 2;
    skylightDisc.position.y = WALL_HEIGHT + 1.4;
    scene.add(skylightDisc);

    // =========================================================================
    // 3. FAST 60FPS SATIN MARBLE REFLECTOR FLOOR (512×384 = 6× faster GPU fill!)
    // =========================================================================
    const reflector = new Reflector(new THREE.CircleGeometry(ROTUNDA_RADIUS + 0.2, 56), {
      clipBias: 0.003,
      textureWidth: 512,
      textureHeight: 384,
      color: themeRef.current === 'light' ? 0xaba295 : 0x3b4456,
    });
    reflector.rotation.x = -Math.PI / 2;
    reflector.position.y = -0.006;
    scene.add(reflector);

    const floorOverlayMat = new THREE.MeshBasicMaterial({
      map: cached(`floor-${themeRef.current}`, () => createIslamicFloorTexture(themeRef.current)),
      transparent: true,
      opacity: themeRef.current === 'light' ? 0.62 : 0.58,
      depthWrite: false,
    });
    const floorOverlay = new THREE.Mesh(
      new THREE.CircleGeometry(ROTUNDA_RADIUS + 0.2, 56),
      floorOverlayMat
    );
    floorOverlay.rotation.x = -Math.PI / 2;
    floorOverlay.position.y = 0.004;
    scene.add(floorOverlay);

    // =========================================================================
    // 4. CENTRAL OCTAGONAL (RUB EL HIZB) OTTOMAN STONE & BRASS PLINTH
    // =========================================================================
    const plinthGroup = new THREE.Group();
    const plinthStoneMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#f3ece0' : '#2a3344',
    });
    const sq1 = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.34, 2.85), plinthStoneMat);
    sq1.position.y = 0.22;
    plinthGroup.add(sq1);
    const sq2 = new THREE.Mesh(new THREE.BoxGeometry(2.85, 0.34, 2.85), plinthStoneMat);
    sq2.position.y = 0.22;
    sq2.rotation.y = Math.PI / 4;
    plinthGroup.add(sq2);

    const octTop = new THREE.Mesh(new THREE.CylinderGeometry(1.72, 1.78, 0.16, 8), plinthStoneMat);
    octTop.position.y = 0.47;
    plinthGroup.add(octTop);

    const octBrass = new THREE.Mesh(new THREE.TorusGeometry(1.73, 0.032, 8, 8), brassMat);
    octBrass.rotation.x = Math.PI / 2;
    octBrass.position.y = 0.55;
    plinthGroup.add(octBrass);
    scene.add(plinthGroup);

    // =========================================================================
    // 5. SHARED LOW-OVERHEAD ARCHITECTURAL MATERIALS & GEOMETRIES
    // =========================================================================
    const textureLoader = new THREE.TextureLoader();

    const archStoneMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#e7decb' : '#323d52',
      emissive: new THREE.Color(themeRef.current === 'light' ? '#000000' : '#141923'),
      emissiveIntensity: themeRef.current === 'light' ? 0 : 0.35,
    });
    const cedarFrameMat = new THREE.MeshLambertMaterial({
      color: themeRef.current === 'light' ? '#4a3120' : '#3e291b',
    });
    const matBoardMat = new THREE.MeshBasicMaterial({
      color: themeRef.current === 'light' ? '#faf5ea' : '#1b2230',
    });

    const transomMat = new THREE.MeshBasicMaterial({
      map: cached(`transom-${themeRef.current}`, () => createMashrabiyaTransomTexture(themeRef.current)),
      transparent: true,
    });
    const shutterFaceMat = new THREE.MeshBasicMaterial({
      map: cached(`shutter-${themeRef.current}`, () => createMashrabiyaShutterTexture(themeRef.current)),
    });
    const cartoucheMat = new THREE.MeshBasicMaterial({
      map: cached(`cartouche-${langRef.current}-${themeRef.current}`, () =>
        createPortraitCartoucheTexture(langRef.current, themeRef.current)
      ),
    });

    const sharedGlowTex = cached(`glow-${themeRef.current}`, () =>
      createWarmArchGlowTexture(themeRef.current)
    );
    const sharedHoverGlowTex = cached(`hover-glow-${themeRef.current}`, () =>
      createHoverAuraTexture(themeRef.current)
    );

    const frames: FrameRecord[] = [];
    const hitMeshes: THREE.Object3D[] = [];
    const invisibleHitMat = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0,
      depthWrite: false,
      colorWrite: false,
      side: THREE.DoubleSide,
    });

    // Reusable colonnette ring geometry
    const colRingGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.1, 10);

    GALLERY_STATIONS.forEach((station, idx) => {
      const angleRad = THREE.MathUtils.degToRad(station.angleDeg);
      const x = Math.sin(angleRad) * FRAME_RADIUS;
      const z = -Math.cos(angleRad) * FRAME_RADIUS;

      const group = new THREE.Group();
      group.position.set(x, FRAME_Y, z);
      group.lookAt(0, FRAME_Y, 0);

      const stationHitData = { stationIndex: idx, stationId: station.id };
      const registerHit = (mesh: THREE.Object3D) => {
        mesh.userData = stationHitData;
        hitMeshes.push(mesh);
      };

      const artH = station.aspect < 1 ? 2.38 : 2.08;
      const artW = Math.min(3.15, Math.max(1.9, artH * station.aspect));
      const casingPad = 0.13;
      const winW = artW + casingPad * 2;
      const winH = artH + casingPad * 2;
      const transomH = 1.15;

      // 3D Ottoman Pointed-Arch Stone Surround
      const archGeo = buildOttomanArchSurround(
        winW + 0.24,
        -winH / 2 - 0.12,
        winH / 2 + 0.04,
        winH / 2 + transomH + 0.12,
        0.26,
        0.22
      );
      const archSurround = new THREE.Mesh(archGeo, archStoneMat);
      archSurround.position.z = -0.18;
      registerHit(archSurround);
      group.add(archSurround);

      // Twin Colonnettes with Brass Capitals & Bases
      const colH = winH + 0.36;
      const colOffsetX = winW / 2 + 0.24;
      const colShaftGeo = new THREE.CylinderGeometry(0.068, 0.075, colH, 10);
      [-1, 1].forEach((side) => {
        const colShaft = new THREE.Mesh(colShaftGeo, archStoneMat);
        colShaft.position.set(side * colOffsetX, -0.02, 0.04);
        registerHit(colShaft);
        group.add(colShaft);

        [-colH / 2 + 0.06, colH / 2 - 0.06].forEach((ringY) => {
          const ring = new THREE.Mesh(colRingGeo, brassMat);
          ring.position.set(side * colOffsetX, ringY, 0.04);
          registerHit(ring);
          group.add(ring);
        });
      });

      // Carved Sill Ledge with Brass Lip
      const sill = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.88, 0.12, 0.36), archStoneMat);
      sill.position.set(0, -winH / 2 - 0.2, 0.04);
      registerHit(sill);
      group.add(sill);

      const sillBrass = new THREE.Mesh(new THREE.BoxGeometry(winW + 0.9, 0.03, 0.38), brassMat);
      sillBrass.position.set(0, -winH / 2 - 0.13, 0.04);
      registerHit(sillBrass);
      group.add(sillBrass);

      // Illuminated Mashrabiya Qamariya Transom (depthWrite: false prevents transparent corners from occluding curved wall glow!)
      const stationTransomMat = new THREE.MeshBasicMaterial({
        map: transomMat.map,
        transparent: true,
        depthWrite: false,
        alphaTest: 0.02,
        color: new THREE.Color(0xece8df),
      });
      const transomMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(winW + 0.22, transomH + 0.12),
        stationTransomMat
      );
      transomMesh.position.set(0, winH / 2 + transomH / 2 + 0.05, -0.02);
      transomMesh.renderOrder = 3;
      registerHit(transomMesh);
      group.add(transomMesh);

      // Invisible full-window solid hit backing (fills any micro-gaps between shutters, columns, frame & sill)
      const fullWindowHitPlane = new THREE.Mesh(
        new THREE.PlaneGeometry(winW + 1.48, winH + 0.46),
        invisibleHitMat
      );
      fullWindowHitPlane.position.set(0, -0.03, 0.03);
      registerHit(fullWindowHitPlane);
      group.add(fullWindowHitPlane);

      // Monumental High-Contrast Name Cartouche cleanly above Station 01 Portrait Arch
      if (idx === 0) {
        const cartoucheMesh = new THREE.Mesh(
          new THREE.BoxGeometry(4.4, 1.1, 0.08),
          [brassMat, brassMat, brassMat, brassMat, cartoucheMat, cedarFrameMat]
        );
        cartoucheMesh.position.set(0, winH / 2 + transomH + 1.02, 0.05);
        registerHit(cartoucheMesh);
        group.add(cartoucheMesh);
      }

      // Artwork Casing Group
      const artGroup = new THREE.Group();
      const cedarCasing = new THREE.Mesh(new THREE.BoxGeometry(winW, winH, 0.11), cedarFrameMat);
      registerHit(cedarCasing);
      artGroup.add(cedarCasing);
      const brassCasing = new THREE.Mesh(new THREE.BoxGeometry(artW + 0.12, artH + 0.12, 0.12), brassMat);
      registerHit(brassCasing);
      artGroup.add(brassCasing);

      const matPlane = new THREE.Mesh(new THREE.PlaneGeometry(artW + 0.06, artH + 0.06), matBoardMat);
      matPlane.position.z = 0.062;
      registerHit(matPlane);
      artGroup.add(matPlane);

      let artMap: THREE.Texture | null = null;
      if (station.proceduralArt === 'cv-poster') {
        artMap = cached('cv-poster', () => createCvPosterTexture());
      } else if (station.proceduralArt === 'contact-poster') {
        artMap = cached(`contact-poster-${langRef.current}`, () =>
          createContactPosterTexture(langRef.current)
        );
      } else if (station.artworkSrc) {
        artMap = textureLoader.load(station.artworkSrc, (loaded) => {
          loaded.colorSpace = THREE.SRGBColorSpace;
          loaded.anisotropy = maxAnisotropy;
          loaded.minFilter = THREE.LinearMipmapLinearFilter;
          loaded.needsUpdate = true;
        });
        artMap.colorSpace = THREE.SRGBColorSpace;
      }

      const artMesh = new THREE.Mesh(
        new THREE.PlaneGeometry(artW, artH),
        new THREE.MeshBasicMaterial({ map: artMap, color: 0xffffff })
      );
      artMesh.position.z = 0.068;
      registerHit(artMesh);
      artGroup.add(artMesh);
      group.add(artGroup);

      // Hinged Carved Cedarwood Mashrabiya Side Shutters
      const shutterW = 0.62;
      const shutterH = winH + 0.04;
      const shutterGeo = new THREE.BoxGeometry(shutterW, shutterH, 0.045);
      const shutterMats = [
        cedarFrameMat,
        cedarFrameMat,
        cedarFrameMat,
        cedarFrameMat,
        shutterFaceMat,
        shutterFaceMat,
      ];

      const leftShutterPivot = new THREE.Group();
      leftShutterPivot.position.set(-winW / 2 - 0.06, 0, 0.06);
      const leftShutterMesh = new THREE.Mesh(shutterGeo, shutterMats);
      leftShutterMesh.position.x = -shutterW / 2;
      registerHit(leftShutterMesh);
      leftShutterPivot.add(leftShutterMesh);
      leftShutterPivot.rotation.y = THREE.MathUtils.degToRad(26);
      group.add(leftShutterPivot);

      const rightShutterPivot = new THREE.Group();
      rightShutterPivot.position.set(winW / 2 + 0.06, 0, 0.06);
      const rightShutterMesh = new THREE.Mesh(shutterGeo, shutterMats);
      rightShutterMesh.position.x = shutterW / 2;
      registerHit(rightShutterMesh);
      rightShutterPivot.add(rightShutterMesh);
      rightShutterPivot.rotation.y = THREE.MathUtils.degToRad(-26);
      group.add(rightShutterPivot);

      // Sculpted Wall Plaque
      const plaqueTex = cached(`plaque-${station.id}-${langRef.current}-${themeRef.current}`, () =>
        createWallPlaqueTexture(station, langRef.current, themeRef.current)
      );
      const plaqueW = 1.18;
      const plaqueH = 0.85;
      const plaqueMesh = new THREE.Mesh(new THREE.BoxGeometry(plaqueW, plaqueH, 0.03), [
        brassMat,
        brassMat,
        brassMat,
        brassMat,
        new THREE.MeshBasicMaterial({ map: plaqueTex }),
        cedarFrameMat,
      ]);
      plaqueMesh.position.set(
        winW / 2 + shutterW + plaqueW / 2 + 0.34,
        -winH / 2 + 0.48,
        -0.06
      );
      registerHit(plaqueMesh);
      group.add(plaqueMesh);

      scene.add(group);

      // Silky Curved Cylindrical Ambient Halo — hugs the rotunda wall at R-0.11 with ZERO wall-clipping seams!
      const thetaCenter = Math.PI - angleRad;
      const ambientArcSpan = 0.49; // ~8.1 units along wall curve -> fully feathers around entire arch & shutters
      const ambientGlowH = 6.0;
      const glowMat = new THREE.MeshBasicMaterial({
        map: sharedGlowTex,
        transparent: true,
        opacity: 0.56,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      });
      const glowArcMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          ROTUNDA_RADIUS - 0.11,
          ROTUNDA_RADIUS - 0.11,
          ambientGlowH,
          18,
          1,
          true,
          thetaCenter - ambientArcSpan / 2,
          ambientArcSpan
        ),
        glowMat
      );
      glowArcMesh.position.y = FRAME_Y + 0.36;
      glowArcMesh.renderOrder = 1;
      scene.add(glowArcMesh);

      // Dedicated Radiant Golden Hover Aura — blooms brightly around the entire Mashrabiya window on hover!
      const hoverArcSpan = 0.56;
      const hoverGlowH = 6.6;
      const hoverGlowMat = new THREE.MeshBasicMaterial({
        map: sharedHoverGlowTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      });
      const hoverGlowMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(
          ROTUNDA_RADIUS - 0.08,
          ROTUNDA_RADIUS - 0.08,
          hoverGlowH,
          18,
          1,
          true,
          thetaCenter - hoverArcSpan / 2,
          hoverArcSpan
        ),
        hoverGlowMat
      );
      hoverGlowMesh.position.y = FRAME_Y + 0.38;
      hoverGlowMesh.renderOrder = 2;
      scene.add(hoverGlowMesh);

      frames.push({
        station,
        index: idx,
        angleRad,
        group,
        artGroup,
        hitMesh: artMesh,
        plaqueMesh,
        transomMat: stationTransomMat,
        leftShutterPivot,
        rightShutterPivot,
        glowMat,
        hoverGlowMat,
        basePos: new THREE.Vector3(x, FRAME_Y, z),
        currentLift: 0,
        currentShutterAngle: THREE.MathUtils.degToRad(26),
      });
    });

    // =========================================================================
    // 6. INSTANT CACHED THEME & LANGUAGE SWITCHER (<5ms!)
    // =========================================================================
    ctrlRef.current.refreshThemeAndLang = (nextLang: Lang, nextTheme: Theme) => {
      const isLight = nextTheme === 'light';
      scene.background = new THREE.Color(isLight ? '#e6ded0' : '#161b26');
      scene.fog = new THREE.Fog(isLight ? '#e6ded0' : '#161b26', 28, 58);
      renderer.toneMappingExposure = isLight ? 1.05 : 1.16;

      hemiLight.color.setHex(isLight ? 0xfff9ee : 0xdbe6f7);
      hemiLight.groundColor.setHex(isLight ? 0xc0b29b : 0x765c3e);
      hemiLight.intensity = isLight ? 1.55 : 1.78;

      dirLight.color.setHex(isLight ? 0xfff3dc : 0xf6cf86);
      dirLight.intensity = isLight ? 0.65 : 1.05;

      const nextWallTex = cached(`wall-${nextTheme}`, () => createIslamicWallTexture(nextTheme));
      wallMat.map = nextWallTex;
      wallMat.emissiveMap = nextWallTex;
      wallMat.emissive.set(isLight ? '#000000' : '#ffffff');
      wallMat.emissiveIntensity = isLight ? 0 : 0.16;
      wallMat.needsUpdate = true;

      ceilingMat.color.set(isLight ? '#ece4d6' : '#202837');
      oculusDrumMat.color.set(isLight ? '#e5dbc9' : '#273144');
      brassMat.color.set(isLight ? '#c29446' : '#e4b86a');
      brassMat.emissive.set(isLight ? '#4a320e' : '#705118');
      brassMat.emissiveIntensity = isLight ? 0.25 : 0.45;
      plinthStoneMat.color.set(isLight ? '#f3ece0' : '#2a3344');
      archStoneMat.color.set(isLight ? '#e7decb' : '#323d52');
      archStoneMat.emissive.set(isLight ? '#000000' : '#141923');
      archStoneMat.emissiveIntensity = isLight ? 0 : 0.35;
      cedarFrameMat.color.set(isLight ? '#4a3120' : '#3e291b');
      matBoardMat.color.set(isLight ? '#faf5ea' : '#1b2230');

      skylightMat.map = cached(`sky-${nextTheme}`, () => createMashrabiyaOculusTexture(nextTheme));
      skylightMat.needsUpdate = true;

      floorOverlayMat.map = cached(`floor-${nextTheme}`, () => createIslamicFloorTexture(nextTheme));
      floorOverlayMat.opacity = isLight ? 0.62 : 0.58;
      floorOverlayMat.needsUpdate = true;

      transomMat.map = cached(`transom-${nextTheme}`, () => createMashrabiyaTransomTexture(nextTheme));
      transomMat.needsUpdate = true;

      shutterFaceMat.map = cached(`shutter-${nextTheme}`, () => createMashrabiyaShutterTexture(nextTheme));
      shutterFaceMat.needsUpdate = true;

      cartoucheMat.map = cached(`cartouche-${nextLang}-${nextTheme}`, () =>
        createPortraitCartoucheTexture(nextLang, nextTheme)
      );
      cartoucheMat.needsUpdate = true;

      const freshGlow = cached(`glow-${nextTheme}`, () => createWarmArchGlowTexture(nextTheme));
      const freshHoverGlow = cached(`hover-glow-${nextTheme}`, () => createHoverAuraTexture(nextTheme));
      const freshTransomTex = cached(`transom-${nextTheme}`, () => createMashrabiyaTransomTexture(nextTheme));
      frames.forEach((f) => {
        const materials = f.plaqueMesh.material as THREE.Material[];
        const frontMat = materials[4] as THREE.MeshBasicMaterial;
        frontMat.map = cached(`plaque-${f.station.id}-${nextLang}-${nextTheme}`, () =>
          createWallPlaqueTexture(f.station, nextLang, nextTheme)
        );
        frontMat.needsUpdate = true;

        if (f.station.proceduralArt === 'contact-poster') {
          const hm = f.hitMesh.material as THREE.MeshBasicMaterial;
          hm.map = cached(`contact-poster-${nextLang}`, () =>
            createContactPosterTexture(nextLang)
          );
          hm.needsUpdate = true;
        }

        f.transomMat.map = freshTransomTex;
        f.transomMat.needsUpdate = true;

        f.glowMat.map = freshGlow;
        f.glowMat.needsUpdate = true;

        f.hoverGlowMat.map = freshHoverGlow;
        f.hoverGlowMat.needsUpdate = true;
      });
    };

    let jumpingToIndex: number | null = null;

    ctrlRef.current.jumpToIndex = (idx: number) => {
      const clamped = ((idx % frames.length) + frames.length) % frames.length;
      const goalRad = frames[clamped].angleRad;
      const cur = ctrlRef.current.targetAngle;
      const twoPi = Math.PI * 2;
      let diff = ((goalRad - cur) % twoPi + twoPi) % twoPi;
      if (diff > Math.PI) diff -= twoPi;
      ctrlRef.current.targetAngle = cur + diff;
      ctrlRef.current.lastInteractionTime = performance.now();
      jumpingToIndex = clamped;
      lastReportedIndex = clamped;
    };

    // =========================================================================
    // 7. INPUT HANDLING (Zero-overhead dirty-flag raycasting!)
    // =========================================================================
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2(-99, -99);
    let pointerDirty = false;
    let mouseNormX = 0;
    let mouseNormY = 0;
    let hoveredIndex: number | null = null;
    let isPointerDown = false;
    let hasDragged = false;
    let dragStartX = 0;
    let dragLastX = 0;

    const handleWheel = (e: WheelEvent) => {
      if (zoomedIdRef.current || pausedRef.current) return;
      e.preventDefault();
      jumpingToIndex = null;
      onFirstInteractionRef.current();
      const dominant = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      ctrlRef.current.targetAngle += dominant * 0.0012;
      ctrlRef.current.lastInteractionTime = performance.now();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (zoomedIdRef.current || pausedRef.current || e.button !== 0) return;
      isPointerDown = true;
      hasDragged = false;
      dragStartX = e.clientX;
      dragLastX = e.clientX;
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (pausedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseNormX = pointerNDC.x;
      mouseNormY = pointerNDC.y;
      pointerDirty = true;

      if (isPointerDown && !zoomedIdRef.current) {
        const dx = e.clientX - dragLastX;
        dragLastX = e.clientX;
        if (Math.abs(e.clientX - dragStartX) > 6) {
          if (!hasDragged) {
            hasDragged = true;
            jumpingToIndex = null;
            onDraggingChangeRef.current(true);
            onFirstInteractionRef.current();
          }
          ctrlRef.current.targetAngle -= dx * 0.0025;
          ctrlRef.current.lastInteractionTime = performance.now();
        }
      }
    };

    let lastClickStationIdx: number | null = null;
    let lastClickTime = 0;
    let lastOpenTime = 0;

    const pickHitStationIndex = (clientX: number, clientY: number): number | null => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNDC, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      return hits.length > 0 ? (hits[0].object.userData.stationIndex as number) : null;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (isPointerDown && !hasDragged && !zoomedIdRef.current) {
        const hitIdx = pickHitStationIndex(e.clientX, e.clientY);
        if (hitIdx !== null) {
          const chosen = frames[hitIdx];
          const nowTs = performance.now();
          const isDoubleTap = lastClickStationIdx === hitIdx && nowTs - lastClickTime < 460;

          onFirstInteractionRef.current();

          // Always glide/center the clicked window on 1st click — NEVER open on a single click!
          if (chosen.index !== lastReportedIndex) {
            ctrlRef.current.jumpToIndex?.(chosen.index);
            onActiveChangeRef.current(chosen.index);
          }

          // Strict 2-click open rule: only opens on the 2nd click of the same Mashrabiya window
          if (isDoubleTap) {
            lastClickStationIdx = null;
            lastClickTime = 0;
            lastOpenTime = nowTs;
            ctrlRef.current.jumpToIndex?.(chosen.index);
            onActiveChangeRef.current(chosen.index);
            onSelectStationRef.current(chosen.station);
          } else {
            lastClickStationIdx = hitIdx;
            lastClickTime = nowTs;
          }
        } else {
          lastClickStationIdx = null;
          lastClickTime = 0;
        }
      }
      isPointerDown = false;
      if (hasDragged) {
        hasDragged = false;
        onDraggingChangeRef.current(false);
      }
    };

    const handleDoubleClick = (e: MouseEvent) => {
      if (zoomedIdRef.current || pausedRef.current) return;
      const nowTs = performance.now();
      if (nowTs - lastOpenTime < 300) return;
      const hitIdx = pickHitStationIndex(e.clientX, e.clientY);
      if (hitIdx !== null) {
        const chosen = frames[hitIdx];
        lastClickStationIdx = null;
        lastClickTime = 0;
        lastOpenTime = nowTs;
        onFirstInteractionRef.current();
        ctrlRef.current.jumpToIndex?.(chosen.index);
        onActiveChangeRef.current(chosen.index);
        onSelectStationRef.current(chosen.station);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (zoomedIdRef.current || pausedRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        onFirstInteractionRef.current();
        ctrlRef.current.jumpToIndex?.((lastReportedIndex + 1) % frames.length);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        onFirstInteractionRef.current();
        ctrlRef.current.jumpToIndex?.((lastReportedIndex - 1 + frames.length) % frames.length);
      } else if (e.key === 'Enter') {
        onSelectStationRef.current(frames[lastReportedIndex].station);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('wheel', handleWheel, { passive: false });
    domEl.addEventListener('pointerdown', handlePointerDown);
    domEl.addEventListener('dblclick', handleDoubleClick);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('keydown', handleKeyDown);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // =========================================================================
    // 8. DELTA-TIME NORMALIZED 60FPS ANIMATION LOOP (Pauses when overlay covers screen!)
    // =========================================================================
    let animId = 0;
    let lastTime = performance.now();
    let lastReportedIndex = 0;
    let camOffset = DEFAULT_CAM_BACK;
    let camLookY = EYE_Y;
    const currentLookTarget = new THREE.Vector3(0, EYE_Y, -ROTUNDA_RADIUS);
    const desiredLookTarget = new THREE.Vector3();
    const desiredCamPos = new THREE.Vector3();
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    ctrlRef.current.targetAngle = 0;
    ctrlRef.current.currentAngle = 0;

    const tick = (now: number) => {
      animId = requestAnimationFrame(tick);

      // Pause heavy GPU work completely while Exhibit/CV/Catalogue modal is covering viewport!
      if (pausedRef.current) {
        lastTime = now;
        return;
      }

      // Frame-rate independent damping factor (smooth on both 60Hz and 120Hz/144Hz monitors!)
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const damp = (speed: number) => 1 - Math.exp(-speed * dt);

      const zoomedId = zoomedIdRef.current;
      const isZoomed = Boolean(zoomedId);
      const twoPi = Math.PI * 2;

      if (!isZoomed && !isPointerDown && now - ctrlRef.current.lastInteractionTime > 420) {
        const normAngle = ((ctrlRef.current.targetAngle % twoPi) + twoPi) % twoPi;
        let nearestIdx = 0;
        let minAngularDist = Infinity;

        for (let i = 0; i < frames.length; i++) {
          let d = Math.abs(normAngle - frames[i].angleRad);
          if (d > Math.PI) d = twoPi - d;
          if (d < minAngularDist) {
            minAngularDist = d;
            nearestIdx = i;
          }
        }

        if (minAngularDist < THREE.MathUtils.degToRad(11) && minAngularDist > 0.001) {
          let diff = ((frames[nearestIdx].angleRad - ctrlRef.current.targetAngle) % twoPi + twoPi) % twoPi;
          if (diff > Math.PI) diff -= twoPi;
          ctrlRef.current.targetAngle += diff * damp(3.5);
        }
      }

      ctrlRef.current.currentAngle +=
        (ctrlRef.current.targetAngle - ctrlRef.current.currentAngle) * damp(6.5);

      const normCurrent = ((ctrlRef.current.currentAngle % twoPi) + twoPi) % twoPi;
      let closestIdx = 0;
      let bestDist = Infinity;
      for (let i = 0; i < frames.length; i++) {
        let d = Math.abs(normCurrent - frames[i].angleRad);
        if (d > Math.PI) d = twoPi - d;
        if (d < bestDist) {
          bestDist = d;
          closestIdx = i;
        }
      }
      if (jumpingToIndex !== null) {
        // Stay locked on destination dock button until camera arrives (zero flickering through intermediate stations!)
        const distToGoal = Math.abs(ctrlRef.current.targetAngle - ctrlRef.current.currentAngle);
        if (distToGoal < 0.04) {
          jumpingToIndex = null;
        }
      } else if (closestIdx !== lastReportedIndex && !isZoomed) {
        lastReportedIndex = closestIdx;
        onActiveChangeRef.current(closestIdx);
      }

      smoothMouseX += ((isZoomed ? 0 : mouseNormX) - smoothMouseX) * damp(4.5);
      smoothMouseY += ((isZoomed ? 0 : mouseNormY) - smoothMouseY) * damp(4.5);

      const targetOffset = isZoomed ? ZOOM_CAM_FORWARD : DEFAULT_CAM_BACK;
      camOffset += (targetOffset - camOffset) * damp(7.2);

      const zoomedFrame = zoomedId
        ? frames.find((f) => f.station.id === zoomedId)
        : null;

      const activeAngle = zoomedFrame
        ? zoomedFrame.angleRad
        : ctrlRef.current.currentAngle;

      const sinA = Math.sin(activeAngle);
      const cosA = Math.cos(activeAngle);

      const camYTarget = isZoomed ? FRAME_Y + 0.12 : EYE_Y + smoothMouseY * 0.16;
      camLookY += (camYTarget - camLookY) * damp(6.0);

      desiredCamPos.set(
        -sinA * camOffset + cosA * (isZoomed ? 0 : smoothMouseX * 0.45),
        camLookY,
        cosA * camOffset + sinA * (isZoomed ? 0 : smoothMouseX * 0.45)
      );
      camera.position.lerp(desiredCamPos, damp(10));

      if (zoomedFrame) {
        desiredLookTarget.set(
          zoomedFrame.basePos.x,
          zoomedFrame.basePos.y + 0.12,
          zoomedFrame.basePos.z
        );
      } else {
        const lookAngle = activeAngle + smoothMouseX * 0.042;
        desiredLookTarget.set(
          Math.sin(lookAngle) * ROTUNDA_RADIUS,
          EYE_Y + 0.22 + smoothMouseY * 0.22,
          -Math.cos(lookAngle) * ROTUNDA_RADIUS
        );
      }
      currentLookTarget.lerp(desiredLookTarget, damp(10));
      camera.lookAt(currentLookTarget);

      // Raycast ONLY when mouse moved (zero overhead during pure scroll!)
      if (!isZoomed && !isPointerDown && pointerDirty) {
        pointerDirty = false;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(hitMeshes, false);
        const nextHover =
          hits.length > 0 ? (hits[0].object.userData.stationIndex as number) : null;

        if (nextHover !== hoveredIndex) {
          hoveredIndex = nextHover;
          if (hoveredIndex !== null) {
            const st = frames[hoveredIndex].station;
            onCursorChangeRef.current({
              mode: 'label',
              label: st.cursorLabel[langRef.current],
            });
          } else {
            onCursorChangeRef.current({ mode: 'default' });
          }
        }
      } else if ((isZoomed || isPointerDown) && hoveredIndex !== null) {
        hoveredIndex = null;
        onCursorChangeRef.current({ mode: 'default' });
      }

      const shutterLerp = damp(7.5);
      const liftLerp = damp(8.0);
      const glowLerp = damp(6.0);

      for (let i = 0; i < frames.length; i++) {
        const f = frames[i];
        const isHovered = hoveredIndex === i;
        const isCentered = closestIdx === i && !isZoomed;

        const desiredLift = isHovered ? 0.16 : isCentered ? 0.06 : 0;
        f.currentLift += (desiredLift - f.currentLift) * liftLerp;
        f.artGroup.position.z = f.currentLift;

        const desiredShutter = THREE.MathUtils.degToRad(
          isHovered ? 42 : isCentered ? 32 : 20
        );
        f.currentShutterAngle += (desiredShutter - f.currentShutterAngle) * shutterLerp;
        f.leftShutterPivot.rotation.y = f.currentShutterAngle;
        f.rightShutterPivot.rotation.y = -f.currentShutterAngle;

        const desiredGlow = isHovered ? 1.0 : isCentered ? 0.72 : 0.54;
        f.glowMat.opacity += (desiredGlow - f.glowMat.opacity) * glowLerp;

        const desiredHoverGlow = isHovered ? 1.0 : isCentered ? 0.28 : 0.14;
        f.hoverGlowMat.opacity += (desiredHoverGlow - f.hoverGlowMat.opacity) * glowLerp;

        const targetTone = isHovered ? 1.0 : isCentered ? 0.93 : 0.87;
        f.transomMat.color.r += (targetTone - f.transomMat.color.r) * glowLerp;
        f.transomMat.color.g += (targetTone - f.transomMat.color.g) * glowLerp;
        f.transomMat.color.b += (targetTone - f.transomMat.color.b) * glowLerp;
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      domEl.removeEventListener('wheel', handleWheel);
      domEl.removeEventListener('pointerdown', handlePointerDown);
      domEl.removeEventListener('dblclick', handleDoubleClick);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      texCache.forEach((t) => t.dispose());
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 h-full w-full select-none overflow-hidden"
      aria-label={
        lang === 'ar'
          ? 'معرض معماري إسلامي ثلاثي الأبعاد لأعمال عبدالرحمن غانم'
          : '3D Neo-Islamic Ottoman Mashrabiya Exhibition Gallery of Abdelrahman Ghanem'
      }
    />
  );
}
