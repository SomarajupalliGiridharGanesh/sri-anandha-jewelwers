import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { Maximize2, RotateCcw, X, ZoomIn, ZoomOut } from 'lucide-react';
import { useDialog } from '../hooks/useDialog';

function createStudy() {
  const group = new THREE.Group();
  const gold = new THREE.MeshStandardMaterial({ color: 0xd6a34f, metalness: 0.92, roughness: 0.22 });
  const ruby = new THREE.MeshPhysicalMaterial({ color: 0x9e173d, metalness: 0.18, roughness: 0.16, clearcoat: 1, flatShading: true });
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.115, 24, 128), gold);
  group.add(band);
  // Twisted gold rails follow the shank in three dimensions.
  for (const side of [-1, 1]) {
    const points = Array.from({ length: 257 }, (_, i) => {
      const a = i / 256 * Math.PI * 2;
      const r = 0.84 + 0.081 * Math.cos(a * 32);
      return new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), side * 0.078 + 0.022 * Math.sin(a * 32));
    });
    const rail = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, true), 384, 0.019, 6, true), gold);
    group.add(rail);
  }
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.026, 8, 6), gold, 64);
  const transform = new THREE.Object3D();
  for (let i = 0; i < 64; i++) {
    const a = i / 64 * Math.PI * 2;
    transform.position.set(0.944 * Math.cos(a), 0.944 * Math.sin(a), 0);
    transform.updateMatrix();
    beads.setMatrixAt(i, transform.matrix);
  }
  group.add(beads);
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 12, 40), gold);
  bezel.rotation.x = Math.PI / 2;
  bezel.position.y = 0.96;
  group.add(bezel);
  const stone = new THREE.Group();
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.255, 0.12, 8), ruby);
  crown.position.y = 1.09;
  const pavilion = new THREE.Mesh(new THREE.CylinderGeometry(0.255, 0.035, 0.20, 8), ruby);
  pavilion.position.y = 0.93;
  stone.add(crown, pavilion);
  stone.scale.set(0.92, 1, 1.18);
  group.add(stone);
  for (let i = 0; i < 4; i++) {
    const angle = i * Math.PI / 2;
    const prong = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 8), gold);
    prong.position.set(Math.cos(angle) * 0.23, 1.04, Math.sin(angle) * 0.23);
    group.add(prong);
  }
  return group;
}

export default function StudioViewer({ onClose, modelUrl, inline = false }: { onClose: () => void; modelUrl?: string; inline?: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraFrame = useRef(0);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const dialog = useDialog<HTMLDivElement>(!inline, onClose);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch { setError(true); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(2, 1.1, 2.9);
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.minDistance = 1.8;
    controls.maxDistance = 9;
    controlsRef.current = controls;
    const interrupt = () => cancelAnimationFrame(cameraFrame.current);
    controls.addEventListener('start', interrupt);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    const environment = pmrem.fromScene(room, 0.04);
    scene.environment = environment.texture;
    room.dispose();
    scene.add(new THREE.AmbientLight(0xffe9ca, 1.1));
    const light = new THREE.DirectionalLight(0xffe6bd, 3);
    light.position.set(3, 5, 4);
    scene.add(light);
    let alive = true;
    let frame = 0;
    const render = () => {
      if (frame || !alive) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        controls.update();
        renderer.render(scene, camera);
      });
    };
    controls.addEventListener('change', render);
    if (modelUrl) {
      new GLTFLoader().load(modelUrl, gltf => {
        if (!alive) { disposeObject(gltf.scene); return; }
        const bounds = new THREE.Box3().setFromObject(gltf.scene);
        const size = bounds.getSize(new THREE.Vector3());
        const center = bounds.getCenter(new THREE.Vector3());
        gltf.scene.position.sub(center);
        const wrapper = new THREE.Group();
        wrapper.add(gltf.scene);
        wrapper.scale.setScalar(2 / Math.max(size.x, size.y, size.z, 0.001));
        scene.add(wrapper);
        render();
      }, undefined, () => { if (alive) setError(true); });
    } else scene.add(createStudy());
    const resize = () => {
      const width = Math.max(1, el.clientWidth), height = Math.max(1, el.clientHeight);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      render();
    };
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    resize();
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(cameraFrame.current);
      observer.disconnect();
      controls.removeEventListener('change', render);
      controls.removeEventListener('start', interrupt);
      controls.dispose();
      controlsRef.current = null;
      disposeObject(scene);
      environment.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [modelUrl]);
  const moveCamera = (destination: THREE.Vector3) => {
    const c = controlsRef.current;
    if (!c) return;
    cancelAnimationFrame(cameraFrame.current);
    const start = c.object.position.clone();
    const began = performance.now();
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 340;
    const step = (now: number) => {
      const t = duration ? Math.min(1, (now - began) / duration) : 1;
      const ease = 1 - Math.pow(1 - t, 3);
      c.object.position.lerpVectors(start, destination, ease);
      c.update();
      if (t < 1) cameraFrame.current = requestAnimationFrame(step);
    };
    cameraFrame.current = requestAnimationFrame(step);
  };
  const zoom = (factor: number) => {
    const c = controlsRef.current;
    if (!c) return;
    const direction = c.object.position.clone().sub(c.target);
    const distance = THREE.MathUtils.clamp(direction.length() * factor, c.minDistance, c.maxDistance);
    moveCamera(direction.setLength(distance).add(c.target));
  };
  const expand = () => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (panel.current?.requestFullscreen) void panel.current.requestFullscreen().catch(() => setExpanded(v => !v));
    else setExpanded(v => !v);
  };
  return <div ref={dialog} className={inline ? 'studio-inline' : 'studio-overlay'} role={inline ? 'region' : 'dialog'} aria-modal={inline ? undefined : true} aria-label="3D jewellery studio">
    <div ref={panel} className={`studio-panel ${expanded ? 'studio-expanded' : ''}`}>
      <div className="studio-header"><div><div className="eyebrow">Interactive studio</div><h2>{modelUrl ? 'Product model' : 'Gold & ruby ring study'}</h2></div>
        {!inline && <button className="icon-button" aria-label="Close 3D studio" onClick={onClose}><X size={22}/></button>}</div>
      <div className="studio-canvas" ref={host}>{error && <p className="studio-error">3D rendering is unavailable on this device. Close the studio to return to the gallery.</p>}</div>
      <div className="studio-controls"><p>{modelUrl ? 'Drag to rotate · Scroll or pinch to zoom' : 'Illustrative 3D concept · Drag to rotate · Scroll or pinch to zoom'}</p>
        <div><button aria-label="Zoom out" onClick={() => zoom(1.2)}><ZoomOut size={18}/></button>
          <button aria-label="Zoom in" onClick={() => zoom(0.8)}><ZoomIn size={18}/></button>
          <button aria-label="Reset camera" onClick={() => moveCamera(new THREE.Vector3(2, 1.1, 2.9))}><RotateCcw size={18}/></button>
          <button aria-label="Fullscreen" onClick={expand}><Maximize2 size={18}/></button></div></div>
    </div>
  </div>;
}

function disposeObject(object: THREE.Object3D) {
  object.traverse(child => {
    if (child instanceof THREE.Mesh) {
      child.geometry.dispose();
      const materials = Array.isArray(child.material) ? child.material : [child.material];
      materials.forEach((material: THREE.Material) => material.dispose());
    }
  });
}
