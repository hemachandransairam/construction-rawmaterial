import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as CANNON from 'cannon-es';
import { Link } from 'react-router-dom';
import { ArrowRight, Box, RotateCcw, Sparkles, Hand, Layers, Shovel, Orbit } from 'lucide-react';
import { useStore } from '../context/StoreContext';

type TextureKind = 'm-sand' | 'b-sand' | 'granite' | 'concrete' | 'aac' | 'steel' | 'cement';

function hash2(ix: number, iy: number, seed: number): number {
  const n = Math.sin(ix * 127.1 + iy * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothNoise(x: number, y: number, seed: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash2(ix, iy, seed);
  const b = hash2(ix + 1, iy, seed);
  const c = hash2(ix, iy + 1, seed);
  const d = hash2(ix + 1, iy + 1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function fbm(x: number, y: number, seed: number, octaves = 4): number {
  let val = 0;
  let amp = 0.5;
  let freq = 1;
  for (let i = 0; i < octaves; i++) {
    val += amp * smoothNoise(x * freq, y * freq, seed + i * 19);
    freq *= 2.02;
    amp *= 0.5;
  }
  return val;
}

function createSoftGrainSprite(): THREE.CanvasTexture {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext('2d')!;
  const grad = ctx.createRadialGradient(16, 16, 1, 16, 16, 15);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.65, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 32);
  const tex = new THREE.CanvasTexture(c);
  return tex;
}

function createRealisticPBR(kind: TextureKind): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 512;
  const cCanvas = document.createElement('canvas');
  cCanvas.width = size;
  cCanvas.height = size;
  const cCtx = cCanvas.getContext('2d')!;

  const bCanvas = document.createElement('canvas');
  bCanvas.width = size;
  bCanvas.height = size;
  const bCtx = bCanvas.getContext('2d')!;

  const rCanvas = document.createElement('canvas');
  rCanvas.width = size;
  rCanvas.height = size;
  const rCtx = rCanvas.getContext('2d')!;

  const cData = cCtx.createImageData(size, size);
  const bData = bCtx.createImageData(size, size);
  const rData = rCtx.createImageData(size, size);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const macro = fbm(x * 0.015, y * 0.015, 3, 4);
      const med = fbm(x * 0.07, y * 0.07, 17, 3);
      const grain = hash2(x, y, 41);
      const micro = hash2(x * 2, y * 2, 73);

      let r = 150,
        g = 150,
        b = 150,
        bump = 128,
        rough = 215;

      if (kind === 'granite') {
        // Authentic blue-metal crushed granite: quartz crystals, dark biotite mica, mineral veins
        const vein = Math.abs(Math.sin(x * 0.04 + y * 0.03 + macro * 6.0)) < 0.08 ? 42 : 0;
        const crystal =
          micro > 0.93
            ? 218
            : grain < 0.16
            ? 44
            : 82 + macro * 54 + med * 38 + vein;
        const blueShift = crystal < 140 ? 1.07 : 1.02;
        r = crystal * 0.93;
        g = crystal * 0.97;
        b = crystal * blueShift;
        bump = 35 + med * 140 + grain * 80;
        rough = micro > 0.93 ? 110 : 215 + grain * 35;
      } else if (kind === 'concrete') {
        const pit = med < 0.24 && grain < 0.35 ? 1 : 0;
        const base = pit ? 94 : 138 + macro * 32 + med * 18 + grain * 12;
        r = base * 0.97;
        g = base * 0.99;
        b = base * 1.01;
        bump = pit ? 38 : 130 + med * 65 + grain * 45;
        rough = pit ? 245 : 210 + grain * 30;
      } else if (kind === 'aac') {
        const cell = smoothNoise(x * 0.28, y * 0.28, 9) * grain;
        const isPore = cell < 0.16;
        const base = isPore ? 178 : 226 + macro * 14 + grain * 10;
        r = base;
        g = base * 0.995;
        b = base * 0.975;
        bump = isPore ? 32 : 160 + grain * 45;
        rough = isPore ? 248 : 218;
      } else if (kind === 'm-sand') {
        // Multi-mineral angular M-sand: quartz specks + dark granite dust + grey grit
        const sparkle = micro > 0.96 ? 45 : micro < 0.08 ? -35 : 0;
        const grit = 102 + macro * 34 + med * 38 + grain * 44 + sparkle;
        r = grit * 0.96;
        g = grit * 0.98;
        b = grit * 1.03;
        bump = 40 + med * 120 + grain * 95;
        rough = micro > 0.96 ? 140 : 230 + grain * 24;
      } else if (kind === 'b-sand') {
        // Natural fine river plastering sand: warm golden-ochre + fine quartz + shadowed tan
        const sparkle = micro > 0.95 ? 28 : micro < 0.08 ? -28 : 0;
        const fine = 136 + macro * 26 + med * 30 + grain * 32 + sparkle;
        r = Math.min(255, fine * 1.22);
        g = Math.min(255, fine * 0.9);
        b = Math.min(255, fine * 0.45);
        bump = 75 + med * 85 + grain * 85;
        rough = 225 + grain * 25;
      } else if (kind === 'steel') {
        const diag = Math.sin(x * 0.35 + y * 0.22) > 0.58;
        const lug = Math.abs((x % 64) - 32) < 4;
        const isRib = diag || lug;
        const metallic = isRib ? 165 + grain * 24 : 96 + macro * 28 + grain * 16;
        r = metallic * 0.95;
        g = metallic * 0.98;
        b = metallic * 1.06;
        bump = isRib ? 242 : 70 + grain * 25;
        rough = isRib ? 75 : 110 + grain * 25;
      } else if (kind === 'cement') {
        const weave = (Math.sin(x * 0.8) * 0.5 + 0.5) * 14;
        const blueBand = y > 170 && y < 270;
        const yellowStripe = (y >= 158 && y <= 170) || (y >= 270 && y <= 282);
        if (blueBand) {
          r = 12 + grain * 10;
          g = 46 + grain * 12;
          b = 136 + grain * 14;
        } else if (yellowStripe) {
          r = 248;
          g = 188;
          b = 10;
        } else {
          const kraft = 184 + macro * 22 + weave + grain * 14;
          r = Math.min(255, kraft * 1.04);
          g = Math.min(255, kraft * 0.91);
          b = Math.min(255, kraft * 0.72);
        }
        bump = 115 + weave * 2.5 + grain * 45;
        rough = 215;
      }

      cData.data[idx] = Math.min(255, Math.max(0, r));
      cData.data[idx + 1] = Math.min(255, Math.max(0, g));
      cData.data[idx + 2] = Math.min(255, Math.max(0, b));
      cData.data[idx + 3] = 255;

      bData.data[idx] = bump;
      bData.data[idx + 1] = bump;
      bData.data[idx + 2] = bump;
      bData.data[idx + 3] = 255;

      rData.data[idx] = rough;
      rData.data[idx + 1] = rough;
      rData.data[idx + 2] = rough;
      rData.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cData, 0, 0);
  bCtx.putImageData(bData, 0, 0);
  rCtx.putImageData(rData, 0, 0);

  const map = new THREE.CanvasTexture(cCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;

  const bumpMap = new THREE.CanvasTexture(bCanvas);
  bumpMap.wrapS = THREE.RepeatWrapping;
  bumpMap.wrapT = THREE.RepeatWrapping;

  const roughnessMap = new THREE.CanvasTexture(rCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return { map, bumpMap, roughnessMap };
}

function create3DShovelMesh(): THREE.Group {
  const shovel = new THREE.Group();

  // Steel curved scoop blade
  const bladeMat = new THREE.MeshStandardMaterial({
    color: 0xd0dae5,
    metalness: 0.78,
    roughness: 0.3,
  });
  const bladeGeo = new THREE.BoxGeometry(0.46, 0.04, 0.56);
  const blade = new THREE.Mesh(bladeGeo, bladeMat);
  blade.position.set(0, 0, 0.15);
  blade.rotation.x = 0.22;
  blade.castShadow = true;
  shovel.add(blade);

  // Side lips on scoop
  const lipGeo = new THREE.BoxGeometry(0.04, 0.09, 0.52);
  const lipL = new THREE.Mesh(lipGeo, bladeMat);
  lipL.position.set(-0.22, 0.03, 0.15);
  lipL.rotation.x = 0.22;
  const lipR = lipL.clone();
  lipR.position.x = 0.22;
  shovel.add(lipL, lipR);

  // Metal collar + wooden handle
  const collar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.045, 0.055, 0.22, 12),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.4 })
  );
  collar.rotation.x = -Math.PI / 3;
  collar.position.set(0, 0.18, -0.18);
  shovel.add(collar);

  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.038, 0.042, 1.35, 14),
    new THREE.MeshStandardMaterial({ color: 0xe6a145, roughness: 0.65 })
  );
  handle.rotation.x = -Math.PI / 3;
  handle.position.set(0, 0.56, -0.78);
  handle.castShadow = true;
  shovel.add(handle);

  // D-Grip handle top
  const grip = new THREE.Mesh(
    new THREE.TorusGeometry(0.09, 0.025, 10, 20),
    new THREE.MeshStandardMaterial({ color: 0x0b2d86, roughness: 0.5 })
  );
  grip.position.set(0, 0.96, -1.4);
  shovel.add(grip);

  return shovel;
}

interface RigidPair {
  mesh: THREE.Mesh;
  body: CANNON.Body;
  homePos: CANNON.Vec3;
  homeQuat: CANNON.Quaternion;
}

export const Interactive3DBlock: React.FC = () => {
  const { products } = useStore();
  const mountRef = useRef<HTMLDivElement>(null);

  const [selectedSlug, setSelectedSlug] = useState<string>('b-sand');
  const [selectedVariantIdx, setSelectedVariantIdx] = useState<number>(0);
  const [toolMode, setToolMode] = useState<'shovel' | 'orbit'>('shovel');
  const [scatterTrigger, setScatterTrigger] = useState(0);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [grabbedHint, setGrabbedHint] = useState<boolean>(false);

  const isDiggable =
    selectedSlug === 'm-sand' ||
    selectedSlug === 'b-sand' ||
    selectedSlug === 'jelly-grey-aggregate';

  const product = products.find((p) => p.slug === selectedSlug) || products[0];
  const variants = product.variants || [];
  const activeVariant = variants[selectedVariantIdx] || variants[0];
  const displayDim = activeVariant?.dimensions || product.dimensions;

  const handleProductSelect = (slug: string) => {
    setSelectedSlug(slug);
    setSelectedVariantIdx(0);
    if (slug === 'm-sand' || slug === 'b-sand' || slug === 'jelly-grey-aggregate') {
      setToolMode('shovel');
    } else {
      setToolMode('orbit');
    }
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 540;
    const height = container.clientHeight || 410;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(3.1, 2.6, 4.1);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.52;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.0;
    controls.maxDistance = 8.0;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;

    scene.add(new THREE.AmbientLight(0xffffff, 0.45));
    const keyLight = new THREE.DirectionalLight(0xfff8eb, 1.75);
    keyLight.position.set(5, 8, 5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    scene.add(keyLight);

    const floorY = -0.85;
    const groundMesh = new THREE.Mesh(
      new THREE.CircleGeometry(3.4, 64),
      new THREE.ShadowMaterial({ opacity: 0.42 })
    );
    groundMesh.rotation.x = -Math.PI / 2;
    groundMesh.position.y = floorY;
    groundMesh.receiveShadow = true;
    scene.add(groundMesh);

    const ringMesh = new THREE.Mesh(
      new THREE.RingGeometry(2.35, 2.41, 64),
      new THREE.MeshBasicMaterial({
        color: 0xfebf03,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.5,
      })
    );
    ringMesh.rotation.x = -Math.PI / 2;
    ringMesh.position.y = floorY + 0.005;
    scene.add(ringMesh);

    const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -14, 0) });
    world.broadphase = new CANNON.SAPBroadphase(world);
    (world.solver as CANNON.GSSolver).iterations = 12;

    const defaultPhysMat = new CANNON.Material('material');
    const contactMat = new CANNON.ContactMaterial(defaultPhysMat, defaultPhysMat, {
      friction: 0.72,
      restitution: 0.18,
    });
    world.addContactMaterial(contactMat);
    world.defaultContactMaterial = contactMat;

    const floorBody = new CANNON.Body({
      type: CANNON.Body.STATIC,
      material: defaultPhysMat,
      shape: new CANNON.Plane(),
    });
    floorBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
    floorBody.position.set(0, floorY, 0);
    world.addBody(floorBody);

    const wallDist = 2.6;
    [
      { x: wallDist, z: 0, ry: -Math.PI / 2 },
      { x: -wallDist, z: 0, ry: Math.PI / 2 },
      { x: 0, z: wallDist, ry: Math.PI },
      { x: 0, z: -wallDist, ry: 0 },
    ].forEach((w) => {
      const wall = new CANNON.Body({ type: CANNON.Body.STATIC, shape: new CANNON.Plane() });
      wall.position.set(w.x, 0, w.z);
      wall.quaternion.setFromEuler(0, w.ry, 0);
      world.addBody(wall);
    });

    const pairs: RigidPair[] = [];
    const pickableMeshes: THREE.Mesh[] = [];

    const spawnPiece = (
      mesh: THREE.Mesh,
      shape: CANNON.Shape,
      mass: number,
      pos: [number, number, number],
      euler: [number, number, number] = [0, 0, 0]
    ) => {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      pickableMeshes.push(mesh);

      const body = new CANNON.Body({
        mass,
        material: defaultPhysMat,
        shape,
        linearDamping: 0.18,
        angularDamping: 0.25,
      });
      body.position.set(pos[0], pos[1], pos[2]);
      body.quaternion.setFromEuler(euler[0], euler[1], euler[2]);
      world.addBody(body);

      pairs.push({
        mesh,
        body,
        homePos: body.position.clone(),
        homeQuat: body.quaternion.clone(),
      });
    };

    const dimLower = displayDim.toLowerCase();

    // Sand Deformable Heightmap + Realistic Grain Particles
    let sandGeo: THREE.PlaneGeometry | null = null;
    let sandHomeHeights: Float32Array | null = null;
    let sandMesh: THREE.Mesh | null = null;
    let sprayPoints: THREE.Points | null = null;
    const MAX_SPRAY = 650;
    const sprayPos = new Float32Array(MAX_SPRAY * 3);
    const sprayVel = new Float32Array(MAX_SPRAY * 3);
    const sprayLife = new Float32Array(MAX_SPRAY);
    let sprayCursor = 0;

    const emitSpray = (wx: number, wy: number, wz: number, count: number) => {
      if (!sprayPoints) return;
      for (let i = 0; i < count; i++) {
        const idx = sprayCursor % MAX_SPRAY;
        sprayCursor++;
        sprayPos[idx * 3] = wx + (Math.random() - 0.5) * 0.22;
        sprayPos[idx * 3 + 1] = wy + 0.08;
        sprayPos[idx * 3 + 2] = wz + (Math.random() - 0.5) * 0.22;
        sprayVel[idx * 3] = (Math.random() - 0.5) * 2.4;
        sprayVel[idx * 3 + 1] = 1.6 + Math.random() * 2.2;
        sprayVel[idx * 3 + 2] = (Math.random() - 0.5) * 2.4;
        sprayLife[idx] = 1.0;
      }
    };

    // Kinematic 3D Shovel for Digging Sand & Scooping Jelly (with real Carry & Dump payload!)
    let shovelGroup: THREE.Group | null = null;
    let shovelBody: CANNON.Body | null = null;
    let shovelSandPayload: THREE.Mesh | null = null;
    let scoopLoad = 0; // 0..1 sand carried in shovel
    const scoopedJelly: RigidPair[] = [];
    const shovelTarget = new THREE.Vector3(0, floorY + 0.9, 1.4);
    let isDigging = false;
    let dumpTiltTimer = 0;

    if (isDiggable) {
      shovelGroup = create3DShovelMesh();
      shovelGroup.position.copy(shovelTarget);
      shovelGroup.visible = toolMode === 'shovel';
      scene.add(shovelGroup);

      // Visual Sand Heap inside the Shovel Blade
      const payloadKind: TextureKind = selectedSlug === 'b-sand' ? 'b-sand' : 'granite';
      const payloadPBR = createRealisticPBR(
        selectedSlug === 'm-sand' ? 'm-sand' : payloadKind
      );
      const heapGeo = new THREE.SphereGeometry(0.22, 16, 12);
      heapGeo.scale(1.0, 0.55, 1.15);
      shovelSandPayload = new THREE.Mesh(
        heapGeo,
        new THREE.MeshStandardMaterial({
          map: payloadPBR.map,
          bumpMap: payloadPBR.bumpMap,
          bumpScale: 0.05,
          roughness: 0.95,
        })
      );
      shovelSandPayload.position.set(0, 0.08, 0.16);
      shovelSandPayload.visible = false;
      shovelSandPayload.castShadow = true;
      shovelGroup.add(shovelSandPayload);

      shovelBody = new CANNON.Body({
        type: CANNON.Body.KINEMATIC,
        material: defaultPhysMat,
        shape: new CANNON.Box(new CANNON.Vec3(0.28, 0.12, 0.34)),
      });
      shovelBody.position.set(shovelTarget.x, shovelTarget.y, shovelTarget.z);
      world.addBody(shovelBody);
    }

    if (selectedSlug === 'm-sand' || selectedSlug === 'b-sand') {
      const isBSand = selectedSlug === 'b-sand';
      const { map, bumpMap, roughnessMap } = createRealisticPBR(isBSand ? 'b-sand' : 'm-sand');
      map.repeat.set(5, 5);
      bumpMap.repeat.set(5, 5);
      roughnessMap.repeat.set(5, 5);

      // Sculpted 64x64 Deformable Sand Dune Mound (Real Angle of Repose + Ripples)
      const seg = 64;
      sandGeo = new THREE.PlaneGeometry(4.2, 4.2, seg, seg);
      sandGeo.rotateX(-Math.PI / 2);

      const pos = sandGeo.attributes.position;
      sandHomeHeights = new Float32Array(pos.count);
      const colors = new Float32Array(pos.count * 3);

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        const dist = Math.hypot(vx, vz);
        // Natural bell-cone sand mound peaking at ~1.25 above floor
        const baseProfile = Math.max(0, 1.28 * Math.exp(-(dist * dist) / 1.45) - 0.04);
        const ripple =
          dist < 1.8 ? (fbm(vx * 2.5, vz * 2.5, 11, 3) - 0.5) * 0.075 : 0;
        const h = Math.max(0, baseProfile + ripple);
        const finalY = floorY + h;
        pos.setY(i, finalY);
        sandHomeHeights[i] = finalY;

        // Subtle sunlit crest / shaded base color variation
        const shade = 0.78 + (h / 1.28) * 0.25 + (hash2(vx * 10, vz * 10, 5) - 0.5) * 0.06;
        if (isBSand) {
          colors[i * 3] = Math.min(1, 0.92 * shade);
          colors[i * 3 + 1] = Math.min(1, 0.68 * shade);
          colors[i * 3 + 2] = Math.min(1, 0.31 * shade);
        } else {
          colors[i * 3] = Math.min(1, 0.62 * shade);
          colors[i * 3 + 1] = Math.min(1, 0.64 * shade);
          colors[i * 3 + 2] = Math.min(1, 0.68 * shade);
        }
      }
      sandGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      sandGeo.computeVertexNormals();

      const sandMat = new THREE.MeshStandardMaterial({
        map,
        bumpMap,
        bumpScale: 0.09,
        roughnessMap,
        roughness: 0.98,
        metalness: 0.0,
        vertexColors: true,
      });

      sandMesh = new THREE.Mesh(sandGeo, sandMat);
      sandMesh.castShadow = true;
      sandMesh.receiveShadow = true;
      scene.add(sandMesh);
      pickableMeshes.push(sandMesh);

      // Soft circular sand spray particles (never harsh squares)
      const pGeo = new THREE.BufferGeometry();
      for (let i = 0; i < MAX_SPRAY; i++) {
        sprayPos[i * 3 + 1] = -99;
      }
      pGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
      sprayPoints = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: createSoftGrainSprite(),
          color: isBSand ? 0xeaa942 : 0x9ca3af,
          size: 0.065,
          transparent: true,
          alphaTest: 0.1,
          depthWrite: false,
        })
      );
      scene.add(sprayPoints);
    } else if (selectedSlug === 'jelly-grey-aggregate') {
      const { map, bumpMap, roughnessMap } = createRealisticPBR('granite');
      const r = dimLower.includes('6mm')
        ? 0.12
        : dimLower.includes('12mm')
        ? 0.18
        : dimLower.includes('40mm')
        ? 0.33
        : 0.24;
      const count = dimLower.includes('6mm') ? 62 : dimLower.includes('40mm') ? 24 : 38;

      // 5 realistic natural granite shade variations across stones in the pile
      const graniteTints = [0xdbe2ea, 0xcbd5e1, 0xb8c2cc, 0x9aa5b1, 0xd4d0c8];
      const graniteMats = graniteTints.map(
        (tint) =>
          new THREE.MeshStandardMaterial({
            color: tint,
            map,
            bumpMap,
            bumpScale: 0.065,
            roughnessMap,
            roughness: 0.92,
            metalness: 0.07,
            flatShading: true,
          })
      );

      // Subtle crushed-stone dust & fine gravel bed underneath the aggregate pile
      const dustBed = new THREE.Mesh(
        new THREE.ConeGeometry(1.38, 0.24, 36),
        new THREE.MeshStandardMaterial({
          color: 0x7c8591,
          map,
          bumpMap,
          bumpScale: 0.05,
          roughness: 0.98,
        })
      );
      dustBed.position.set(0, floorY + 0.1, 0);
      dustBed.receiveShadow = true;
      scene.add(dustBed);

      for (let i = 0; i < count; i++) {
        const stoneR = r * (0.78 + Math.random() * 0.42);
        // Angular crushed-rock geometry with welded vertices (zero seam tears)
        const geo = new THREE.IcosahedronGeometry(stoneR, 1);
        const pAttr = geo.attributes.position;
        const offsetMap = new Map<string, [number, number, number]>();
        const sx = 0.72 + hash2(i, 1, 3) * 0.58;
        const sy = 0.58 + hash2(i, 2, 5) * 0.46;
        const sz = 0.75 + hash2(i, 3, 9) * 0.55;

        for (let k = 0; k < pAttr.count; k++) {
          const vx = pAttr.getX(k);
          const vy = pAttr.getY(k);
          const vz = pAttr.getZ(k);
          const key = `${vx.toFixed(3)},${vy.toFixed(3)},${vz.toFixed(3)}`;
          let d = offsetMap.get(key);
          if (!d) {
            const j = 0.74 + hash2(k, i, 13) * 0.46;
            // Flatten bottom/top cleavage planes slightly like jaw-crusher stone
            d = [vx * sx * j, vy * sy * j, vz * sz * j];
            offsetMap.set(key, d);
          }
          pAttr.setXYZ(k, d[0], d[1], d[2]);
        }
        geo.computeVertexNormals();

        const mesh = new THREE.Mesh(geo, graniteMats[i % graniteMats.length]);
        const layer = Math.floor(i / 11);
        const rad = Math.max(0.08, (1.05 - layer * 0.22) * Math.sqrt(Math.random()));
        const ang = Math.random() * Math.PI * 2;
        spawnPiece(
          mesh,
          new CANNON.Sphere(stoneR * 0.78),
          1.35,
          [Math.cos(ang) * rad, floorY + stoneR * 0.8 + layer * stoneR * 1.45, Math.sin(ang) * rad],
          [Math.random() * 3, Math.random() * 3, Math.random() * 3]
        );
      }
    } else if (selectedSlug === 'solid-concrete-blocks' || selectedSlug === 'aac-blocks') {
      const { map, bumpMap, roughnessMap } = createRealisticPBR(
        selectedSlug === 'aac-blocks' ? 'aac' : 'concrete'
      );
      const depth = dimLower.includes('100 mm')
        ? 0.48
        : dimLower.includes('200 mm')
        ? 0.88
        : dimLower.includes('225 mm')
        ? 1.0
        : 0.68;
      const bw = selectedSlug === 'aac-blocks' ? 1.5 : 1.28;
      const bh = 0.62;

      const makeMat = () =>
        new THREE.MeshStandardMaterial({
          map,
          bumpMap,
          bumpScale: 0.045,
          roughnessMap,
          roughness: 0.92,
        });

      const gap = 0.04;
      const yBottom = floorY + bh / 2;
      const yTop = floorY + bh + bh / 2 + 0.01;
      [
        [-(bw / 2 + gap), yBottom, 0],
        [bw / 2 + gap, yBottom, 0],
        [0, yTop, 0],
      ].forEach((pos) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, depth), makeMat());
        spawnPiece(
          mesh,
          new CANNON.Box(new CANNON.Vec3(bw / 2, bh / 2, depth / 2)),
          4.0,
          pos as [number, number, number]
        );
      });
    } else if (selectedSlug === 'steel') {
      const { map, bumpMap, roughnessMap } = createRealisticPBR('steel');
      map.repeat.set(3, 1);
      bumpMap.repeat.set(3, 1);
      const barR = dimLower.includes('6mm')
        ? 0.045
        : dimLower.includes('8mm')
        ? 0.06
        : dimLower.includes('16mm')
        ? 0.095
        : dimLower.includes('20mm')
        ? 0.115
        : 0.075;
      const len = 2.6;
      const makeMat = () =>
        new THREE.MeshStandardMaterial({
          map,
          bumpMap,
          bumpScale: 0.05,
          roughnessMap,
          metalness: 0.85,
          roughness: 0.28,
        });

      for (let r = 0; r < 2; r++) {
        for (let c = 0; c < 4 - r; c++) {
          const mesh = new THREE.Mesh(new THREE.CylinderGeometry(barR, barR, len, 20), makeMat());
          const z = (c - (3 - r) / 2) * (barR * 2.2);
          const y = floorY + barR + r * barR * 1.95;
          spawnPiece(
            mesh,
            new CANNON.Cylinder(barR, barR, len, 12),
            2.5,
            [0, y, z],
            [0, 0, Math.PI / 2]
          );
        }
      }
    } else if (selectedSlug === 'cement') {
      const { map, bumpMap, roughnessMap } = createRealisticPBR('cement');
      const makeMat = () =>
        new THREE.MeshStandardMaterial({ map, bumpMap, roughnessMap, bumpScale: 0.03, roughness: 0.86 });
      const bw = 1.45,
        bh = 0.34,
        bd = 0.95;
      for (let i = 0; i < 4; i++) {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(bw, bh, bd), makeMat());
        spawnPiece(
          mesh,
          new CANNON.Box(new CANNON.Vec3(bw / 2, bh / 2, bd / 2)),
          3.5,
          [i % 2 === 0 ? -0.04 : 0.04, floorY + bh / 2 + i * (bh + 0.01), 0],
          [0, (i % 2 === 0 ? -1 : 1) * 0.05, 0]
        );
      }
    } else if (selectedSlug === 'compound-wall-slabs') {
      const { map, bumpMap, roughnessMap } = createRealisticPBR('concrete');
      const makeMat = () =>
        new THREE.MeshStandardMaterial({ map, bumpMap, roughnessMap, bumpScale: 0.04, roughness: 0.9 });
      if (dimLower.includes('8 ft') || dimLower.includes('post')) {
        for (let i = 0; i < 3; i++) {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(0.36, 2.0, 0.36), makeMat());
          spawnPiece(mesh, new CANNON.Box(new CANNON.Vec3(0.18, 1.0, 0.18)), 4.5, [
            (i - 1) * 0.55,
            floorY + 1.0,
            0,
          ]);
        }
      } else {
        for (let i = 0; i < 4; i++) {
          const mesh = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.38, 0.18), makeMat());
          spawnPiece(mesh, new CANNON.Box(new CANNON.Vec3(1.1, 0.19, 0.09)), 4.0, [
            0,
            floorY + 0.19 + i * 0.4,
            0,
          ]);
        }
      }
    } else {
      const { map, bumpMap, roughnessMap } = createRealisticPBR('concrete');
      const outerR = dimLower.includes('4 ft')
        ? 1.1
        : dimLower.includes('2 ft')
        ? 0.65
        : dimLower.includes('2.5 ft')
        ? 0.78
        : 0.92;
      const innerR = outerR * 0.74;
      const ringH = 0.56;
      const pts = [
        new THREE.Vector2(innerR, -ringH / 2),
        new THREE.Vector2(outerR, -ringH / 2),
        new THREE.Vector2(outerR, ringH / 2),
        new THREE.Vector2(innerR, ringH / 2),
        new THREE.Vector2(innerR, -ringH / 2),
      ];
      const latheGeo = new THREE.LatheGeometry(pts, 40);
      const makeMat = () =>
        new THREE.MeshStandardMaterial({ map, bumpMap, roughnessMap, bumpScale: 0.04, roughness: 0.9 });

      const count = selectedSlug === 'exhaust-fan' ? 2 : 3;
      for (let i = 0; i < count; i++) {
        const mesh = new THREE.Mesh(latheGeo, makeMat());
        spawnPiece(
          mesh,
          new CANNON.Cylinder(outerR, outerR, ringH, 20),
          5.0,
          [0, floorY + ringH / 2 + i * (ringH + 0.015), 0]
        );
      }
    }

    // Carve crater into Sand Heightmap & fill the shovel blade!
    const carveSandAt = (wx: number, wz: number) => {
      if (!sandGeo) return;
      const pos = sandGeo.attributes.position;
      const scoopRadius = 0.44;
      let carved = false;
      let centerH = floorY;

      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        const d = Math.hypot(vx - wx, vz - wz);
        if (d < scoopRadius) {
          const curY = pos.getY(i);
          if (curY > floorY + 0.02) {
            const depth = (1 - d / scoopRadius) * 0.095;
            const nextY = Math.max(floorY, curY - depth);
            pos.setY(i, nextY);
            carved = true;
            if (d < 0.15) centerH = nextY;
          }
        } else if (d < scoopRadius * 1.45) {
          const curY = pos.getY(i);
          const rimBoost = (1 - Math.abs(d - scoopRadius * 1.2) / (scoopRadius * 0.25)) * 0.015;
          if (rimBoost > 0) pos.setY(i, curY + rimBoost);
        }
      }

      if (carved) {
        pos.needsUpdate = true;
        sandGeo.computeVertexNormals();
        scoopLoad = Math.min(1, scoopLoad + 0.22);
        if (shovelSandPayload) {
          shovelSandPayload.visible = scoopLoad > 0.05;
          const s = 0.45 + scoopLoad * 0.75;
          shovelSandPayload.scale.set(s, s, s);
        }
        emitSpray(wx, centerH, wz, 14);
      }
    };

    // Deposit / Dump carried sand back onto the heightmap!
    const depositSandAt = (wx: number, wz: number, amount: number) => {
      if (!sandGeo || amount <= 0.05) return;
      const pos = sandGeo.attributes.position;
      const pileRadius = 0.52;
      for (let i = 0; i < pos.count; i++) {
        const vx = pos.getX(i);
        const vz = pos.getZ(i);
        const d = Math.hypot(vx - wx, vz - wz);
        if (d < pileRadius) {
          const addH = (1 - d / pileRadius) * 0.34 * amount;
          pos.setY(i, pos.getY(i) + addH);
        }
      }
      pos.needsUpdate = true;
      sandGeo.computeVertexNormals();
      emitSpray(wx, floorY + 0.35, wz, 35);
    };

    // Scoop nearby Jelly stones onto the shovel blade!
    const scoopJellyAt = (wx: number, wy: number, wz: number) => {
      if (scoopedJelly.length >= 4) return;
      for (const p of pairs) {
        if (scoopedJelly.includes(p)) continue;
        const d = Math.hypot(p.body.position.x - wx, p.body.position.y - wy, p.body.position.z - wz);
        if (d < 0.65 && scoopedJelly.length < 4) {
          scoopedJelly.push(p);
          p.body.type = CANNON.Body.KINEMATIC;
          p.body.collisionResponse = false;
          p.body.velocity.set(0, 0, 0);
          p.body.angularVelocity.set(0, 0, 0);
        }
      }
    };

    const dumpShovelPayload = () => {
      if (!shovelGroup) return;
      const wx = shovelGroup.position.x;
      const wz = shovelGroup.position.z;
      if (scoopLoad > 0.05) {
        depositSandAt(wx, wz, scoopLoad);
        scoopLoad = 0;
        if (shovelSandPayload) shovelSandPayload.visible = false;
        dumpTiltTimer = 0.35;
      }
      if (scoopedJelly.length > 0) {
        scoopedJelly.forEach((p, idx) => {
          p.body.type = CANNON.Body.DYNAMIC;
          p.body.collisionResponse = true;
          p.body.mass = 1.2;
          p.body.updateMassProperties();
          p.body.velocity.set((Math.random() - 0.5) * 1.4, -0.5, 0.9 + idx * 0.2);
        });
        scoopedJelly.length = 0;
        dumpTiltTimer = 0.35;
      }
    };

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const dragPlane = new THREE.Plane();
    const floorPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -floorY);
    const intersectPoint = new THREE.Vector3();

    const jointBody = new CANNON.Body({ mass: 0 });
    jointBody.collisionFilterGroup = 0;
    jointBody.collisionFilterMask = 0;
    world.addBody(jointBody);

    let activeConstraint: CANNON.PointToPointConstraint | null = null;
    let grabbedPair: RigidPair | null = null;

    const getPointerNDC = (e: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (e: PointerEvent) => {
      getPointerNDC(e);
      raycaster.setFromCamera(pointer, camera);

      // Shovel Dig & Scoop Mode for Sand & Jelly
      if (isDiggable && toolMode === 'shovel') {
        // If shovel already holds sand or jelly and user clicks to dump, dump it!
        if (scoopLoad > 0.25 || scoopedJelly.length > 0) {
          const hits = raycaster.intersectObjects(pickableMeshes, false);
          const targetPt =
            hits.length > 0
              ? hits[0].point
              : raycaster.ray.intersectPlane(floorPlane, intersectPoint)
              ? intersectPoint
              : shovelTarget;
          shovelTarget.set(
            Math.max(-2.0, Math.min(2.0, targetPt.x)),
            Math.max(floorY + 0.35, targetPt.y + 0.25),
            Math.max(-2.0, Math.min(2.0, targetPt.z))
          );
          if (shovelGroup) shovelGroup.position.copy(shovelTarget);
          dumpShovelPayload();
          return;
        }

        const hits = raycaster.intersectObjects(pickableMeshes, false);
        if (hits.length > 0 || raycaster.ray.intersectPlane(floorPlane, intersectPoint)) {
          controls.enabled = false;
          isDigging = true;
          const pt = hits.length > 0 ? hits[0].point : intersectPoint;
          shovelTarget.set(
            Math.max(-2.0, Math.min(2.0, pt.x)),
            Math.max(floorY + 0.08, pt.y),
            Math.max(-2.0, Math.min(2.0, pt.z))
          );
          if (sandGeo) carveSandAt(shovelTarget.x, shovelTarget.z);
          else scoopJellyAt(shovelTarget.x, shovelTarget.y, shovelTarget.z);
        }
        return;
      }

      // Grab & Move Mode for Solid Pieces
      const hits = raycaster.intersectObjects(pickableMeshes, false);
      if (hits.length === 0) return;

      const hit = hits[0];
      const pair = pairs.find((p) => p.mesh === hit.object);
      if (!pair) return;

      controls.enabled = false;
      grabbedPair = pair;
      setGrabbedHint(true);
      (pair.mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x1e40af);
      (pair.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.35;

      const camDir = new THREE.Vector3();
      camera.getWorldDirection(camDir);
      dragPlane.setFromNormalAndCoplanarPoint(camDir.negate(), hit.point);

      jointBody.position.set(hit.point.x, hit.point.y, hit.point.z);
      const localPivot = pair.body.pointToLocalFrame(
        new CANNON.Vec3(hit.point.x, hit.point.y, hit.point.z)
      );
      activeConstraint = new CANNON.PointToPointConstraint(
        pair.body,
        localPivot,
        jointBody,
        new CANNON.Vec3(0, 0, 0),
        35
      );
      world.addConstraint(activeConstraint);
    };

    const onPointerMove = (e: PointerEvent) => {
      getPointerNDC(e);
      raycaster.setFromCamera(pointer, camera);

      // Move 3D Shovel smoothly over the pile
      if (isDiggable && toolMode === 'shovel' && shovelGroup) {
        const carryBoost = scoopLoad > 0.05 || scoopedJelly.length > 0 ? 0.55 : 0.22;
        const hits = raycaster.intersectObjects(pickableMeshes, false);
        if (hits.length > 0) {
          const pt = hits[0].point;
          shovelTarget.set(
            Math.max(-2.0, Math.min(2.0, pt.x)),
            isDigging ? Math.max(floorY + 0.05, pt.y - 0.04) : pt.y + carryBoost,
            Math.max(-2.0, Math.min(2.0, pt.z))
          );
          if (isDigging) {
            if (sandGeo) carveSandAt(shovelTarget.x, shovelTarget.z);
            else scoopJellyAt(shovelTarget.x, shovelTarget.y, shovelTarget.z);
          }
        } else if (raycaster.ray.intersectPlane(floorPlane, intersectPoint)) {
          shovelTarget.set(
            Math.max(-2.0, Math.min(2.0, intersectPoint.x)),
            isDigging ? floorY + 0.08 : floorY + carryBoost + 0.18,
            Math.max(-2.0, Math.min(2.0, intersectPoint.z))
          );
        }
        return;
      }

      if (!activeConstraint || !grabbedPair) return;
      if (raycaster.ray.intersectPlane(dragPlane, intersectPoint)) {
        jointBody.position.set(
          Math.max(-2.2, Math.min(2.2, intersectPoint.x)),
          Math.max(floorY + 0.15, Math.min(2.6, intersectPoint.y)),
          Math.max(-2.2, Math.min(2.2, intersectPoint.z))
        );
      }
    };

    const releasePointer = () => {
      isDigging = false;
      if (activeConstraint) {
        world.removeConstraint(activeConstraint);
        activeConstraint = null;
      }
      if (grabbedPair) {
        (grabbedPair.mesh.material as THREE.MeshStandardMaterial).emissive.setHex(0x000000);
        (grabbedPair.mesh.material as THREE.MeshStandardMaterial).emissiveIntensity = 0;
        grabbedPair = null;
      }
      setGrabbedHint(false);
      controls.enabled = !(isDiggable && toolMode === 'shovel') || !isDigging;
      controls.enabled = true;
    };

    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', releasePointer);

    (container as unknown as { __scatter?: () => void }).__scatter = () => {
      if (sandGeo) {
        // Carve center & spray sand burst
        carveSandAt(0, 0);
        carveSandAt(0.35, -0.25);
        carveSandAt(-0.35, 0.25);
        emitSpray(0, floorY + 0.9, 0, 120);
      }
      pairs.forEach((p) => {
        p.body.applyImpulse(
          new CANNON.Vec3(
            (Math.random() - 0.5) * 14,
            10 + Math.random() * 10,
            (Math.random() - 0.5) * 14
          )
        );
      });
    };

    (container as unknown as { __reset?: () => void }).__reset = () => {
      releasePointer();
      scoopLoad = 0;
      if (shovelSandPayload) shovelSandPayload.visible = false;
      scoopedJelly.forEach((p) => {
        p.body.type = CANNON.Body.DYNAMIC;
        p.body.collisionResponse = true;
      });
      scoopedJelly.length = 0;
      if (sandGeo && sandHomeHeights) {
        const pos = sandGeo.attributes.position;
        for (let i = 0; i < pos.count; i++) {
          pos.setY(i, sandHomeHeights[i]);
        }
        pos.needsUpdate = true;
        sandGeo.computeVertexNormals();
      }
      pairs.forEach((p) => {
        p.body.velocity.set(0, 0, 0);
        p.body.angularVelocity.set(0, 0, 0);
        p.body.position.copy(p.homePos);
        p.body.quaternion.copy(p.homeQuat);
      });
    };

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.033);

      // Update Kinematic 3D Shovel Position, Carry Jelly & Dump Tilt
      if (shovelGroup && shovelBody && shovelGroup.visible) {
        const prevPos = shovelGroup.position.clone();
        shovelGroup.position.lerp(shovelTarget, 0.35);
        if (dumpTiltTimer > 0) {
          dumpTiltTimer = Math.max(0, dumpTiltTimer - dt);
          shovelGroup.rotation.x = 0.65;
        } else {
          shovelGroup.rotation.x = isDigging ? -0.35 : 0.06;
        }
        const vx = (shovelGroup.position.x - prevPos.x) / Math.max(dt, 0.008);
        const vy = (shovelGroup.position.y - prevPos.y) / Math.max(dt, 0.008);
        const vz = (shovelGroup.position.z - prevPos.z) / Math.max(dt, 0.008);
        shovelBody.position.set(
          shovelGroup.position.x,
          shovelGroup.position.y,
          shovelGroup.position.z
        );
        shovelBody.velocity.set(vx, vy, vz);

        // Keep scooped Jelly stones riding cleanly inside the shovel blade!
        scoopedJelly.forEach((p, idx) => {
          const offsetX = (idx % 2 === 0 ? -0.09 : 0.09);
          const offsetZ = 0.08 + Math.floor(idx / 2) * 0.14;
          p.body.position.set(
            shovelGroup!.position.x + offsetX,
            shovelGroup!.position.y + 0.14,
            shovelGroup!.position.z + offsetZ
          );
          p.body.velocity.set(0, 0, 0);
        });
      }

      world.step(1 / 60, dt, 4);

      pairs.forEach((p) => {
        p.mesh.position.set(p.body.position.x, p.body.position.y, p.body.position.z);
        p.mesh.quaternion.set(
          p.body.quaternion.x,
          p.body.quaternion.y,
          p.body.quaternion.z,
          p.body.quaternion.w
        );
      });

      if (sprayPoints) {
        const pAttr = sprayPoints.geometry.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < MAX_SPRAY; i++) {
          if (sprayLife[i] <= 0) continue;
          sprayVel[i * 3 + 1] -= 9.8 * dt;
          sprayPos[i * 3] += sprayVel[i * 3] * dt;
          sprayPos[i * 3 + 1] += sprayVel[i * 3 + 1] * dt;
          sprayPos[i * 3 + 2] += sprayVel[i * 3 + 2] * dt;
          if (sprayPos[i * 3 + 1] <= floorY + 0.02) {
            sprayPos[i * 3 + 1] = floorY + 0.02;
            sprayVel[i * 3] *= 0.6;
            sprayVel[i * 3 + 1] *= -0.2;
            sprayVel[i * 3 + 2] *= 0.6;
            sprayLife[i] -= 0.025;
          }
          if (sprayLife[i] <= 0) {
            sprayPos[i * 3 + 1] = -99;
          }
        }
        pAttr.needsUpdate = true;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', releasePointer);
      controls.dispose();
      pmrem.dispose();
      renderer.dispose();
    };
  }, [selectedSlug, displayDim, toolMode, isDiggable]);

  useEffect(() => {
    if (scatterTrigger === 0) return;
    const el = mountRef.current as unknown as { __scatter?: () => void } | null;
    el?.__scatter?.();
  }, [scatterTrigger]);

  useEffect(() => {
    if (resetTrigger === 0) return;
    const el = mountRef.current as unknown as { __reset?: () => void } | null;
    el?.__reset?.();
  }, [resetTrigger]);

  return (
    <div className="bg-gradient-to-br from-brand-navy via-brand-blue-dark to-brand-blue rounded-3xl p-6 sm:p-8 text-white shadow-2xl border border-white/10 overflow-hidden relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-25 pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-brand-yellow text-xs font-bold uppercase tracking-wider">
              <Box className="w-3.5 h-3.5" /> True-Physics 3D Playground
            </span>

            {isDiggable && (
              <div className="inline-flex rounded-xl bg-white/10 p-1 border border-white/10">
                <button
                  onClick={() => setToolMode('shovel')}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                    toolMode === 'shovel'
                      ? 'bg-brand-yellow text-brand-navy'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Shovel className="w-3 h-3" /> Shovel Dig
                </button>
                <button
                  onClick={() => setToolMode('orbit')}
                  className={`px-3 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1 transition ${
                    toolMode === 'orbit'
                      ? 'bg-brand-yellow text-brand-navy'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  <Orbit className="w-3 h-3" /> 360&deg; Orbit
                </button>
              </div>
            )}

            {grabbedHint && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-yellow text-brand-navy text-xs font-extrabold uppercase">
                <Hand className="w-3.5 h-3.5" /> Holding Piece!
              </span>
            )}
          </div>

          <div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl leading-tight">
              {isDiggable ? (
                <>
                  Dig &amp; Scoop With the <span className="text-brand-yellow">3D Shovel</span>
                </>
              ) : (
                <>
                  Pick, Stack &amp; Play in <span className="text-brand-yellow">True 3D Physics</span>
                </>
              )}
            </h2>
            <p className="text-xs sm:text-sm text-slate-200 mt-1.5">
              {isDiggable && toolMode === 'shovel'
                ? 'Click & drag through the sand or jelly to scoop a load onto your 3D shovel, move anywhere, and click again to dump it!'
                : 'Click & drag any block, stone, bag, or rod to move and stack it with solid collisions — or drag empty space to orbit 360°.'}
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {products.map((p) => (
              <button
                key={p.id}
                onClick={() => handleProductSelect(p.slug)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition ${
                  product.slug === p.slug
                    ? 'bg-brand-yellow text-brand-navy shadow-yellow'
                    : 'bg-white/10 text-white hover:bg-white/20 border border-white/10'
                }`}
              >
                {p.name
                  .replace(' (Precast Concrete)', '')
                  .replace(' (Autoclaved Aerated Concrete)', '')
                  .replace(' (Manufactured Sand)', '')
                  .replace(' (Plastering Sand)', '')
                  .replace(' (Reinforced Concrete Rings)', '')}
              </button>
            ))}
          </div>

          {variants.length > 0 && (
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-300">
                Select Size / Grade
              </div>
              <div className="flex flex-wrap gap-1.5">
                {variants.map((v, idx) => (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVariantIdx(idx)}
                    className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition ${
                      selectedVariantIdx === idx
                        ? 'bg-brand-sky text-brand-navy font-bold'
                        : 'bg-white/5 text-slate-200 border border-white/15 hover:bg-white/15'
                    }`}
                  >
                    {v.dimensions}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              onClick={() => setScatterTrigger((n) => n + 1)}
              className="px-4 py-2.5 rounded-xl bg-brand-sky text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 hover:brightness-110 transition"
            >
              <Sparkles className="w-3.5 h-3.5" /> {selectedSlug.includes('sand') ? 'Dig & Splash' : 'Shake / Toss'}
            </button>
            <button
              onClick={() => setResetTrigger((n) => n + 1)}
              className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-1.5 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Pile
            </button>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to={`/shop/${product.slug}`}
              className="px-5 py-3 rounded-xl bg-brand-yellow hover:bg-brand-yellow-hover text-brand-navy font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 shadow-yellow transition"
            >
              Order {product.name.split(' ')[0]} <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to={`/products/${product.slug}`}
              className="px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider inline-flex items-center gap-2 transition"
            >
              <Layers className="w-4 h-4 text-brand-yellow" /> Full Specs
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative">
          <div
            ref={mountRef}
            className={`w-full h-80 sm:h-[410px] rounded-2xl bg-gradient-to-b from-slate-900/45 to-brand-navy/85 border border-white/15 overflow-hidden ${
              grabbedHint ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          />
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none text-[11px] text-slate-300 px-2">
            <span className="bg-brand-navy/85 px-2.5 py-1 rounded-md border border-white/10">
              {isDiggable && toolMode === 'shovel'
                ? 'Drag on Pile: Dig With 3D Shovel'
                : 'Grab Piece: Move & Stack • Drag Empty: 360° Orbit'}
            </span>
            <span className="bg-brand-navy/85 px-2.5 py-1 rounded-md border border-white/10 text-brand-yellow font-bold">
              {displayDim}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
