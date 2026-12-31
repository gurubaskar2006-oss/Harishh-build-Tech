"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Pause, Play, RotateCcw, Box, Images } from "lucide-react";
import {
  platinum3DBuildings,
  type Platinum3DBuilding,
} from "@/config/platinum3d";
import { buildPlatinumArchitecturalModel } from "./buildPlatinumMesh";

type CameraPreset = "iso" | "front" | "side" | "rear";

interface Platinum3DViewerProps {
  buildingId?: string;
  hideSelector?: boolean;
}

export function Platinum3DViewer({
  buildingId,
  hideSelector = false,
}: Platinum3DViewerProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);

  const [selectedId, setSelectedId] = useState<string>(
    buildingId ?? platinum3DBuildings[0].id
  );
  const [viewMode, setViewMode] = useState<"3d" | "gallery">("3d");
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number>(0);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<string | null>(null);
  const viewerSectionRef = useRef<HTMLDivElement>(null);

  const activeBuildingId = buildingId ?? selectedId;
  const building: Platinum3DBuilding =
    platinum3DBuildings.find((b) => b.id === activeBuildingId) ??
    platinum3DBuildings[0];

  // Lazy-initialize heavy WebGL only when viewer nears the viewport
  useEffect(() => {
    const node = viewerSectionRef.current;
    if (!node || isVisible) return;
    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "400px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (mq.matches) setAutoRotate(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.autoRotate = autoRotate;
    }
  }, [autoRotate]);

  useEffect(() => {
    if (viewMode !== "3d" || !isVisible) return;
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    setIsLoading(true);
    setWebglError(null);

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 520;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError("Interactive 3D view is unavailable on this device. Showing elevation renders instead.");
      setIsLoading(false);
      setViewMode("gallery");
      return;
    }

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#161a1f");
    scene.fog = new THREE.Fog("#161a1f", 16, 40);

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(7.6, 4.4, 8.2);
    cameraRef.current = camera;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    // Studio PBR environment reflections for glass, bronze, mullions & stone
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.55;
    roomEnv.dispose();

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 5.2;
    controls.maxDistance = 15;
    controls.minPolarAngle = 0.25;
    controls.maxPolarAngle = Math.PI / 2 - 0.05;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    controls.autoRotate = autoRotate && !prefersReduced;
    controls.autoRotateSpeed = 0.75;
    controls.target.set(0, building.floors === 2 ? 1.4 : 0.85, 0);
    controls.update();
    controlsRef.current = controls;

    // Architectural studio lighting (golden-hour key + cool sky fill + crisp rim)
    const hemiLight = new THREE.HemisphereLight("#f7f4ee", "#1a232d", 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight("#ffefd4", 2.05);
    keyLight.position.set(8.5, 11.5, 7.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 30;
    keyLight.shadow.camera.left = -8;
    keyLight.shadow.camera.right = 8;
    keyLight.shadow.camera.top = 8;
    keyLight.shadow.camera.bottom = -8;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight("#9ec1de", 0.72);
    fillLight.position.set(-8.5, 5.5, -6.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight("#e6c79c", 0.52);
    rimLight.position.set(-5, 6.5, 8);
    scene.add(rimLight);

    // Subtle studio ground & shadow receiver
    const groundGeo = new THREE.PlaneGeometry(40, 40);
    const groundMat = new THREE.MeshStandardMaterial({
      color: "#14181d",
      roughness: 0.92,
      metalness: 0.04,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    scene.add(ground);

    const sitePlinthGeo = new THREE.BoxGeometry(6.6, 0.12, 6.6);
    const sitePlinthMat = new THREE.MeshStandardMaterial({
      color: "#222932",
      roughness: 0.78,
      metalness: 0.1,
    });
    const sitePlinth = new THREE.Mesh(sitePlinthGeo, sitePlinthMat);
    sitePlinth.position.y = 0.06;
    sitePlinth.receiveShadow = true;
    scene.add(sitePlinth);

    const plinthTrimGeo = new THREE.BoxGeometry(6.64, 0.022, 6.64);
    const plinthTrimMat = new THREE.MeshStandardMaterial({
      color: "#C49A62",
      metalness: 0.75,
      roughness: 0.34,
    });
    const plinthTrim = new THREE.Mesh(plinthTrimGeo, plinthTrimMat);
    plinthTrim.position.y = 0.115;
    scene.add(plinthTrim);

    let modelRoot: THREE.Object3D | null = null;

    if (building.glbPath) {
      const gltfLoader = new GLTFLoader();
      gltfLoader.load(
        building.glbPath,
        (gltf) => {
          if (disposed) return;
          const loaded = gltf.scene;
          const box = new THREE.Box3().setFromObject(loaded);
          const size = new THREE.Vector3();
          const center = new THREE.Vector3();
          box.getSize(size);
          box.getCenter(center);
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = 5.4 / maxDim;
          loaded.scale.setScalar(scale);
          loaded.position.set(
            -center.x * scale,
            0.12 - box.min.y * scale,
            -center.z * scale
          );
          loaded.traverse((child) => {
            if ((child as THREE.Mesh).isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
            }
          });
          modelRoot = loaded;
          scene.add(loaded);
          setIsLoading(false);
        },
        undefined,
        () => {
          if (disposed) return;
          const fallback = buildPlatinumArchitecturalModel(building.id);
          fallback.position.y = 0.12;
          modelRoot = fallback;
          scene.add(fallback);
          setIsLoading(false);
        }
      );
    } else {
      const archModel = buildPlatinumArchitecturalModel(building.id);
      archModel.position.y = 0.12;
      modelRoot = archModel;
      scene.add(archModel);
      setIsLoading(false);
    }

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 960;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      controls.dispose();
      groundGeo.dispose();
      groundMat.dispose();
      sitePlinthGeo.dispose();
      sitePlinthMat.dispose();
      plinthTrimGeo.dispose();
      plinthTrimMat.dispose();
      envTarget.dispose();
      pmrem.dispose();
      if (modelRoot) {
        if (typeof modelRoot.userData.disposeTextures === "function") {
          modelRoot.userData.disposeTextures();
        }
        modelRoot.traverse((obj) => {
          const mesh = obj as THREE.Mesh;
          if (mesh.geometry) mesh.geometry.dispose();
          if (mesh.material) {
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            mats.forEach((m) => m.dispose());
          }
        });
      }
      renderer.dispose();
      container.innerHTML = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBuildingId, viewMode, isVisible]);

  const setPreset = (preset: CameraPreset) => {
    const cam = cameraRef.current;
    const ctrls = controlsRef.current;
    if (!cam || !ctrls) return;

    const targetY = building.floors === 2 ? 1.4 : 0.85;
    ctrls.target.set(0, targetY, 0);

    if (preset === "iso") cam.position.set(7.6, 4.4, 8.2);
    else if (preset === "front") cam.position.set(0, 2.2, 9.5);
    else if (preset === "side") cam.position.set(9.5, 2.3, 0);
    else if (preset === "rear") cam.position.set(0, 2.4, -9.5);

    ctrls.update();
  };

  return (
    <div
      ref={viewerSectionRef}
      className="overflow-hidden rounded-3xl border border-navy/15 bg-navy text-soft-white shadow-[0_24px_70px_rgba(16,24,32,0.16)]"
    >
      {/* Header Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/12 px-6 py-4 sm:flex-row sm:items-center lg:px-8">
        <div>
          <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-bronze">
            Interactive 360&deg; 3D Architectural Model
          </div>
          <div className="mt-1 font-display text-xl text-soft-white sm:text-2xl">
            {building.title}
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setViewMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors ${
              viewMode === "3d"
                ? "bg-bronze text-navy"
                : "border border-white/15 bg-white/6 text-ivory hover:bg-white/12"
            }`}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>3D Model</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("gallery")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors ${
              viewMode === "gallery"
                ? "bg-bronze text-navy"
                : "border border-white/15 bg-white/6 text-ivory hover:bg-white/12"
            }`}
          >
            <Images className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Elevation Renders ({building.views.length})</span>
          </button>
        </div>
      </div>

      {/* Interactive Viewport */}
      {viewMode === "3d" ? (
        <div key="3d-viewport" className="relative">
          <div
            ref={mountRef}
            className="h-[420px] w-full cursor-grab active:cursor-grabbing sm:h-[540px]"
            aria-label={`Interactive 360-degree 3D architectural model of ${building.title}`}
          />

          {isLoading ? (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-navy/80 backdrop-blur-sm">
              <div className="h-9 w-9 animate-spin rounded-full border-2 border-bronze/30 border-t-bronze" />
              <span className="mt-3 font-sans text-xs font-medium tracking-[0.1em] uppercase text-ivory/80">
                Loading 3D Model...
              </span>
            </div>
          ) : null}

          {webglError ? (
            <div className="absolute inset-x-4 top-14 z-20 rounded-xl border border-bronze/40 bg-navy/90 px-4 py-2.5 text-xs text-ivory">
              {webglError}
            </div>
          ) : null}

          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3">
            <div className="glass-dark pointer-events-auto inline-flex flex-wrap items-center gap-1.5 rounded-xl p-1.5">
              {(
                [
                  { id: "iso", label: "3/4 View" },
                  { id: "front", label: "Front" },
                  { id: "side", label: "Side" },
                  { id: "rear", label: "Rear" },
                ] as const
              ).map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setPreset(preset.id)}
                  className="rounded-lg px-2.5 py-1 font-sans text-[11px] font-medium text-ivory/90 transition-colors hover:bg-white/12 hover:text-bronze"
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <div className="glass-dark pointer-events-auto flex items-center gap-2 rounded-xl px-3 py-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((prev) => !prev)}
                className="inline-flex items-center gap-1.5 font-sans text-[11px] font-medium text-ivory/90 hover:text-bronze"
              >
                {autoRotate ? (
                  <>
                    <Pause className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    <span>Pause Orbit</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 text-bronze" aria-hidden="true" />
                    <span>Auto Orbit</span>
                  </>
                )}
              </button>
              <span className="h-3.5 w-px bg-white/15" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setPreset("iso")}
                className="inline-flex items-center gap-1 font-sans text-[11px] font-medium text-ivory/80 hover:text-soft-white"
                aria-label="Reset camera view"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="pointer-events-none absolute left-4 top-4 rounded-lg bg-navy/75 px-3 py-1 font-sans text-[11px] text-ivory/80 backdrop-blur-sm">
            Drag to rotate 360&deg; &bull; Scroll to zoom
          </div>
        </div>
      ) : (
        <div key="gallery-viewport" className="p-6 lg:p-8">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#0e151c]">
            {/* Soft blurred fill of the active render so portrait/square elevations have no harsh empty bars */}
            <Image
              src={building.views[activePhotoIndex]?.image ?? building.views[0].image}
              alt=""
              fill
              aria-hidden="true"
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="scale-110 object-cover opacity-35 blur-2xl"
            />
            <Image
              src={building.views[activePhotoIndex]?.image ?? building.views[0].image}
              alt={`${building.title} — ${building.views[activePhotoIndex]?.label}`}
              fill
              sizes="(max-width: 1024px) 100vw, 80vw"
              className="relative z-10 object-contain"
            />
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {building.views.map((view, idx) => (
              <button
                key={view.image}
                type="button"
                onClick={() => setActivePhotoIndex(idx)}
                className={`rounded-xl px-3.5 py-2 font-sans text-xs font-medium transition-colors ${
                  activePhotoIndex === idx
                    ? "bg-bronze text-navy"
                    : "border border-white/15 bg-white/6 text-ivory hover:bg-white/12"
                }`}
              >
                {view.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {!hideSelector ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-white/12 bg-black/20 px-6 py-4 lg:px-8">
          <span className="mr-2 font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-ivory/65">
            Select Residence:
          </span>
          {platinum3DBuildings.map((item, idx) => {
            const active = item.id === building.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedId(item.id);
                  setActivePhotoIndex(0);
                }}
                className={`rounded-xl px-3.5 py-1.5 font-sans text-xs font-medium transition-colors ${
                  active
                    ? "bg-soft-white text-navy"
                    : "border border-white/15 bg-white/5 text-ivory/85 hover:bg-white/12"
                }`}
              >
                Residence 0{idx + 1}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
