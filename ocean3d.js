/* ==========================================================================
   PHOTOREALISTIC THREE.JS NORTH SEA SHADER & INDUSTRIAL WAVE CONVERTER
   Depends on global WAVE_MODES, CAMERA_PRESETS, currentMode, cameraTransition
   ========================================================================== */
(function initWebGLOcean() {
  const mount = document.getElementById('webglMount');
  if (!window.THREE || !mount) return;

  const THREE = window.THREE;
  const width = mount.clientWidth || 740;
  const height = mount.clientHeight || 540;

  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 350);
  camera.position.set(...CAMERA_PRESETS.overview.pos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  mount.appendChild(renderer.domElement);

  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.055;
  controls.enableZoom = false;
  controls.enablePan = false;
  controls.maxPolarAngle = Math.PI * 0.475;
  controls.minPolarAngle = 0.2;
  controls.target.set(...CAMERA_PRESETS.overview.target);
  controls.addEventListener('start', () => {
    window.__clearCameraTransition && window.__clearCameraTransition();
  });

  // -------------------------------------------------------------------------
  // 1. PROCEDURAL MARINE OVERCAST ENVIRONMENT MAP (REALISTIC SKY/SEA METAL)
  // -------------------------------------------------------------------------
  function buildMarineEnvironment() {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, c.height);
    grad.addColorStop(0.0, '#1f2b36');
    grad.addColorStop(0.28, '#4e6170');
    grad.addColorStop(0.47, '#99abb8');
    grad.addColorStop(0.5, '#6d8191');
    grad.addColorStop(0.53, '#0b1e2d');
    grad.addColorStop(1.0, '#040d15');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, c.width, c.height);

    // Soft overcast highlight patches for metallic specular break-up
    for (let i = 0; i < 24; i++) {
      const x = (i * 53) % c.width;
      const y = 24 + ((i * 29) % 92);
      const r = 30 + (i % 4) * 18;
      const g = ctx.createRadialGradient(x, y, 2, x, y, r);
      g.addColorStop(0, 'rgba(235, 244, 252, 0.28)');
      g.addColorStop(1, 'rgba(235, 244, 252, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromEquirectangular(tex);
    tex.dispose();
    pmrem.dispose();
    return envRT.texture;
  }

  scene.environment = buildMarineEnvironment();

  // -------------------------------------------------------------------------
  // 2. PROCEDURAL PBR MICRO-GRAIN, PANEL SEAM & GRATING TEXTURES
  // -------------------------------------------------------------------------
  function createMetalPBRMaps(baseHex, brushed) {
    const size = 256;
    const cColor = document.createElement('canvas');
    const cBump = document.createElement('canvas');
    cColor.width = cBump.width = size;
    cColor.height = cBump.height = size;
    const ctxC = cColor.getContext('2d');
    const ctxB = cBump.getContext('2d');

    ctxC.fillStyle = baseHex;
    ctxC.fillRect(0, 0, size, size);
    ctxB.fillStyle = '#808080';
    ctxB.fillRect(0, 0, size, size);

    for (let i = 0; i < 2200; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const len = brushed ? 18 + Math.random() * 44 : 2 + Math.random() * 4;
      const v = Math.random() > 0.5 ? 255 : 0;
      ctxC.fillStyle = `rgba(${v},${v},${v},${brushed ? 0.035 : 0.045})`;
      ctxC.fillRect(x, y, len, 1);

      const bv = Math.floor(110 + Math.random() * 36);
      ctxB.fillStyle = `rgb(${bv},${bv},${bv})`;
      ctxB.fillRect(x, y, len, 1);
    }

    // Panel seam lines
    ctxC.strokeStyle = 'rgba(0,0,0,0.22)';
    ctxB.strokeStyle = '#383838';
    ctxC.lineWidth = 1.2;
    ctxB.lineWidth = 1.5;
    for (let s = 64; s < size; s += 64) {
      ctxC.beginPath();
      ctxC.moveTo(0, s);
      ctxC.lineTo(size, s);
      ctxC.stroke();
      ctxB.beginPath();
      ctxB.moveTo(0, s);
      ctxB.lineTo(size, s);
      ctxB.stroke();
    }

    const map = new THREE.CanvasTexture(cColor);
    const bumpMap = new THREE.CanvasTexture(cBump);
    map.wrapS = map.wrapT = bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
    map.repeat.set(2, 2);
    bumpMap.repeat.set(2, 2);
    return { map, bumpMap };
  }

  function createSpraySprite() {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(236, 244, 250, 0.88)');
    g.addColorStop(0.45, 'rgba(210, 226, 238, 0.36)');
    g.addColorStop(1, 'rgba(210, 226, 238, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    return new THREE.CanvasTexture(c);
  }

  const hullMaps = createMetalPBRMaps('#212830', false);
  const titaniumMaps = createMetalPBRMaps('#77838f', true);
  const steelMaps = createMetalPBRMaps('#cfd7e0', true);

  // -------------------------------------------------------------------------
  // 3. LIGHTING & OVERCAST NORDIC SKY DOME
  // -------------------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0xc2d3e0, 0x071521, 0.72));

  const keyLight = new THREE.DirectionalLight(0xfff5ea, 2.35);
  keyLight.position.set(16, 22, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 55;
  keyLight.shadow.camera.left = -8;
  keyLight.shadow.camera.right = 8;
  keyLight.shadow.camera.top = 8;
  keyLight.shadow.camera.bottom = -8;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x6e95b8, 1.05);
  rimLight.position.set(-16, 10, -14);
  scene.add(rimLight);

  // Subtle internal cool work-light inside PTO cage
  const ptoLight = new THREE.PointLight(0x9bd2f0, 1.3, 4.5);
  ptoLight.position.set(0.4, 2.35, 0.8);
  scene.add(ptoLight);

  const skyGeo = new THREE.SphereGeometry(155, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: { uTime: { value: 0 } },
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      varying vec3 vWorldPos;
      uniform float uTime;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 horizon = vec3(0.50, 0.57, 0.63);
        vec3 zenith = vec3(0.14, 0.19, 0.25);
        vec3 col = mix(horizon, zenith, pow(h, 0.52));
        vec2 uv = dir.xz / (dir.y + 0.24) * 1.2 + vec2(uTime * 0.008, 0.0);
        float c = noise(uv * 2.1) * 0.55 + noise(uv * 4.7) * 0.30 + noise(uv * 9.0) * 0.15;
        col = mix(col, vec3(0.74, 0.79, 0.84), smoothstep(0.44, 0.84, c) * (1.0 - h * 0.35) * 0.5);
        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(skyGeo, skyMat));

  // -------------------------------------------------------------------------
  // 4. REALISTIC COLD NORTH SEA OCEAN SHADER (MATCHING HERO PALETTE)
  // -------------------------------------------------------------------------
  const oceanGeo = new THREE.PlaneGeometry(175, 175, 200, 200);
  oceanGeo.rotateX(-Math.PI / 2);

  const oceanUniforms = {
    uTime: { value: 0 },
    uAmp: { value: WAVE_MODES.medium.amp },
    uFreq: { value: WAVE_MODES.medium.freq },
    uFoam: { value: WAVE_MODES.medium.foamIntensity },
    uSunDir: { value: new THREE.Vector3(16, 22, 14).normalize() },
    uBuoyPos: { value: new THREE.Vector3(0, 0, 0) }
  };

  const oceanMat = new THREE.ShaderMaterial({
    uniforms: oceanUniforms,
    vertexShader: `
      uniform float uTime;
      uniform float uAmp;
      uniform float uFreq;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vCrest;

      float waveHeight(vec2 p, float t) {
        float h = 0.0;
        h += sin(dot(p, vec2(1.0, 0.25)) * uFreq + t) * uAmp;
        h += sin(dot(p, vec2(-0.45, 0.88)) * (uFreq * 1.45) + t * 1.25) * (uAmp * 0.45);
        h += cos(dot(p, vec2(0.72, -0.68)) * (uFreq * 2.3) - t * 1.55) * (uAmp * 0.22);
        h += sin(dot(p, vec2(-0.85, -0.52)) * (uFreq * 3.7) + t * 2.1) * (uAmp * 0.11);
        return h;
      }

      void main() {
        vec3 pos = position;
        float h = waveHeight(pos.xz, uTime);
        float eps = 0.22;
        float hx = waveHeight(pos.xz + vec2(eps, 0.0), uTime);
        float hz = waveHeight(pos.xz + vec2(0.0, eps), uTime);

        pos.y = h;
        vNormal = normalize(vec3(h - hx, eps, h - hz));
        vCrest = smoothstep(uAmp * 0.3, uAmp * 1.3, h);

        vec4 wp = modelMatrix * vec4(pos, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uFoam;
      uniform vec3 uSunDir;
      uniform vec3 uBuoyPos;
      varying vec3 vWorldPos;
      varying vec3 vNormal;
      varying float vCrest;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                   mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0, a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.12;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        // Crisp multi-scale North Sea chop ripples
        vec2 uv1 = vWorldPos.xz * 0.85 + vec2(uTime * 0.16, uTime * 0.09);
        vec2 uv2 = vWorldPos.xz * 2.15 - vec2(uTime * 0.21, -uTime * 0.14);
        float r1 = fbm(uv1);
        float r2 = fbm(uv2);
        float e = 0.07;
        float rx = fbm(uv1 + vec2(e, 0.0)) + fbm(uv2 + vec2(e, 0.0)) - (r1 + r2);
        float rz = fbm(uv1 + vec2(0.0, e)) + fbm(uv2 + vec2(0.0, e)) - (r1 + r2);

        vec3 microN = normalize(vNormal + vec3(-rx * 1.65, 0.0, -rz * 1.65));

        float ndotv = clamp(dot(microN, viewDir), 0.0, 1.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - ndotv, 4.4);

        // Cold slate-navy North Sea palette matching hero photography
        vec3 deepWater = vec3(0.02, 0.055, 0.09);
        vec3 sssWater = vec3(0.04, 0.125, 0.175);
        vec3 skyReflect = vec3(0.43, 0.51, 0.58);

        vec3 waterBody = mix(deepWater, sssWater, vCrest * 0.6);
        vec3 col = mix(waterBody, skyReflect, fresnel * 0.84);

        vec3 halfVec = normalize(uSunDir + viewDir);
        float specSharp = pow(max(dot(microN, halfVec), 0.0), 220.0);
        float specBroad = pow(max(dot(microN, halfVec), 0.0), 32.0);
        col += vec3(0.92, 0.95, 0.98) * specSharp * 1.1;
        col += vec3(0.42, 0.50, 0.58) * specBroad * 0.2;

        // Crest whitecaps + dense frothy spray ring around flared hull
        float foamNoise = fbm(vWorldPos.xz * 1.6 + vec2(uTime * 0.28, -uTime * 0.22));
        float crestFoam = smoothstep(0.62, 0.95, vCrest * uFoam + foamNoise * 0.34 * uFoam);

        float distToBuoy = length(vWorldPos.xz - uBuoyPos.xz);
        float wakeBand = smoothstep(3.85, 2.15, distToBuoy) * smoothstep(1.1, 2.05, distToBuoy);
        float hullSpray = wakeBand * smoothstep(0.3, 0.72, foamNoise + uFoam * 0.25);

        float totalFoam = clamp(crestFoam * 0.82 + hullSpray * 0.98, 0.0, 0.94);
        col = mix(col, vec3(0.84, 0.89, 0.93), totalFoam);

        float dist = length(cameraPosition - vWorldPos);
        float fog = smoothstep(26.0, 82.0, dist);
        col = mix(col, vec3(0.50, 0.57, 0.63), fog);

        gl_FragColor = vec4(col, 1.0);
      }
    `
  });
  scene.add(new THREE.Mesh(oceanGeo, oceanMat));

  // -------------------------------------------------------------------------
  // 5. PRECISION INDUSTRIAL WAVE CONVERTER ASSEMBLY (LATHE + EXTRUDE + PIPES)
  // -------------------------------------------------------------------------
  const buoyGroup = new THREE.Group();
  scene.add(buoyGroup);

  const gunmetalMat = new THREE.MeshStandardMaterial({
    map: hullMaps.map,
    bumpMap: hullMaps.bumpMap,
    bumpScale: 0.018,
    metalness: 0.72,
    roughness: 0.42
  });
  const darkArmorMat = new THREE.MeshStandardMaterial({
    color: 0x12161c,
    bumpMap: hullMaps.bumpMap,
    bumpScale: 0.015,
    metalness: 0.55,
    roughness: 0.56
  });
  const titaniumMat = new THREE.MeshStandardMaterial({
    map: titaniumMaps.map,
    bumpMap: titaniumMaps.bumpMap,
    bumpScale: 0.012,
    metalness: 0.86,
    roughness: 0.28
  });
  const chromeSteelMat = new THREE.MeshStandardMaterial({
    map: steelMaps.map,
    bumpMap: steelMaps.bumpMap,
    bumpScale: 0.008,
    metalness: 0.95,
    roughness: 0.16
  });
  const anodizedSlateMat = new THREE.MeshStandardMaterial({
    color: 0x1c3a4c,
    bumpMap: titaniumMaps.bumpMap,
    bumpScale: 0.01,
    metalness: 0.78,
    roughness: 0.3
  });
  const rubberFenderMat = new THREE.MeshStandardMaterial({
    color: 0x101317,
    metalness: 0.08,
    roughness: 0.82
  });
  const radomeMat = new THREE.MeshStandardMaterial({
    color: 0xe2e7ec,
    metalness: 0.1,
    roughness: 0.34
  });
  const beaconMat = new THREE.MeshStandardMaterial({
    color: 0xffb347,
    emissive: 0xff8c1a,
    emissiveIntensity: 1.35,
    roughness: 0.2
  });

  // A. Hydrodynamic Lathe Hull Profile
  const hullProfile = [
    new THREE.Vector2(0.0, -1.65),
    new THREE.Vector2(1.35, -1.65),
    new THREE.Vector2(1.75, -1.1),
    new THREE.Vector2(2.18, -0.2),
    new THREE.Vector2(2.28, 0.35),
    new THREE.Vector2(2.22, 0.65),
    new THREE.Vector2(1.68, 1.05),
    new THREE.Vector2(1.42, 1.12),
    new THREE.Vector2(0.0, 1.12)
  ];
  const mainHull = new THREE.Mesh(new THREE.LatheGeometry(hullProfile, 48), gunmetalMat);
  mainHull.castShadow = true;
  mainHull.receiveShadow = true;
  buoyGroup.add(mainHull);

  // Heavy Marine Elastomeric Fender Ring
  const fenderRing = new THREE.Mesh(new THREE.TorusGeometry(2.27, 0.09, 14, 48), rubberFenderMat);
  fenderRing.rotation.x = Math.PI / 2;
  fenderRing.position.y = 0.28;
  buoyGroup.add(fenderRing);

  // Titanium Deck Collar & 32 Instanced Perimeter Hex Bolts
  const deckCollar = new THREE.Mesh(new THREE.CylinderGeometry(1.58, 1.66, 0.14, 48), titaniumMat);
  deckCollar.position.y = 1.08;
  deckCollar.castShadow = true;
  buoyGroup.add(deckCollar);

  const boltGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.08, 6);
  const boltInst = new THREE.InstancedMesh(boltGeo, chromeSteelMat, 32);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < 32; i++) {
    const a = (i / 32) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 1.5, 1.15, Math.sin(a) * 1.5);
    dummy.updateMatrix();
    boltInst.setMatrixAt(i, dummy.matrix);
  }
  buoyGroup.add(boltInst);

  // B. 4 Chamfered Radial Stabilizer Pods + Hydraulic Piping + Cooling Louvers
  const podShape = new THREE.Shape();
  podShape.moveTo(-0.55, -0.58);
  podShape.lineTo(0.55, -0.58);
  podShape.lineTo(0.75, -0.25);
  podShape.lineTo(0.75, 0.25);
  podShape.lineTo(0.55, 0.58);
  podShape.lineTo(-0.55, 0.58);
  podShape.closePath();

  const podGeo = new THREE.ExtrudeGeometry(podShape, {
    depth: 0.68,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.08,
    bevelSegments: 3
  });
  podGeo.rotateX(Math.PI / 2);

  for (let i = 0; i < 4; i++) {
    const podPivot = new THREE.Group();
    podPivot.rotation.y = (i * Math.PI) / 2 + Math.PI / 4;

    const sponson = new THREE.Mesh(podGeo, gunmetalMat);
    sponson.position.set(1.92, 0.72, 0);
    sponson.castShadow = true;
    sponson.receiveShadow = true;
    podPivot.add(sponson);

    // Cylindrical Hydraulic Accumulator Pod + Chamfered Cap
    const accum = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.54, 0.52, 28), gunmetalMat);
    accum.position.set(1.88, 1.0, 0);
    accum.castShadow = true;
    podPivot.add(accum);

    const accumCap = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.48, 0.14, 28), titaniumMat);
    accumCap.position.set(1.88, 1.33, 0);
    podPivot.add(accumCap);

    // Curved Steel Hydraulic Feed Pipe linking Pod into Central PTO Manifold
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.52, 1.06, 0.14),
      new THREE.Vector3(1.18, 1.24, 0.14),
      new THREE.Vector3(0.78, 1.24, 0.08),
      new THREE.Vector3(0.62, 1.36, 0.04)
    ]);
    const pipeMesh = new THREE.Mesh(new THREE.TubeGeometry(pipeCurve, 20, 0.038, 10, false), chromeSteelMat);
    podPivot.add(pipeMesh);

    // Recessed Ventilation Louver Grille (6 horizontal slats)
    const grilleBox = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.44, 0.66), darkArmorMat);
    grilleBox.position.set(2.74, 0.36, 0);
    podPivot.add(grilleBox);

    for (let s = -2; s <= 2; s++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.032, 0.56), titaniumMat);
      slat.position.set(2.75, 0.36 + s * 0.072, 0);
      podPivot.add(slat);
    }

    // Front/Rear Machined Intake Cylinder Ports (matching hero-wave.jpg)
    if (i % 2 === 0) {
      const portOuter = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.46, 28), gunmetalMat);
      portOuter.rotation.z = Math.PI / 2;
      portOuter.position.set(2.62, 0.88, 0);
      portOuter.castShadow = true;
      podPivot.add(portOuter);

      const portRim = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.04, 12, 28), titaniumMat);
      portRim.rotation.y = Math.PI / 2;
      portRim.position.set(2.85, 0.88, 0);
      podPivot.add(portRim);

      const portBore = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.48, 20), darkArmorMat);
      portBore.rotation.z = Math.PI / 2;
      portBore.position.set(2.63, 0.88, 0);
      podPivot.add(portBore);
    }

    // Heavy Mooring Fairlead Padeye
    const fairlead = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.032, 10, 20), chromeSteelMat);
    fairlead.position.set(2.38, 0.08, 0.45);
    podPivot.add(fairlead);

    buoyGroup.add(podPivot);
  }

  // C. Twin Structural H-Beam Gantry Frame & Access Ladder
  const gantryBase = new THREE.Mesh(new THREE.CylinderGeometry(1.16, 1.24, 0.22, 36), darkArmorMat);
  gantryBase.position.y = 1.22;
  buoyGroup.add(gantryBase);

  [-0.88, 0.88].forEach((xPos) => {
    // True H-beam assembly: central web + two outer flanges
    const web = new THREE.Mesh(new THREE.BoxGeometry(0.12, 3.05, 0.24), darkArmorMat);
    web.position.set(xPos, 2.75, 0);
    web.castShadow = true;
    buoyGroup.add(web);

    [-0.14, 0.14].forEach((zOff) => {
      const flange = new THREE.Mesh(new THREE.BoxGeometry(0.22, 3.05, 0.055), gunmetalMat);
      flange.position.set(xPos, 2.75, zOff);
      flange.castShadow = true;
      buoyGroup.add(flange);
    });

    // Base bolted gusset shoe
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.36, 0.42), titaniumMat);
    shoe.position.set(xPos, 1.44, 0);
    buoyGroup.add(shoe);
  });

  // Vertical Marine Access Ladder on right gantry leg
  const ladderGroup = new THREE.Group();
  ladderGroup.position.set(1.06, 1.35, 0);
  [-0.12, 0.12].forEach((rz) => {
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 2.95, 8), chromeSteelMat);
    rail.position.set(0, 1.48, rz);
    ladderGroup.add(rail);
  });
  for (let r = 0; r < 9; r++) {
    const rung = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.24, 8), chromeSteelMat);
    rung.rotation.x = Math.PI / 2;
    rung.position.set(0, 0.2 + r * 0.32, 0);
    ladderGroup.add(rung);
  }
  buoyGroup.add(ladderGroup);

  // D. Exposed Telescoping PTO Hydraulic Core + Hydrofoil Impeller Turbine
  const statorHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.72, 32), gunmetalMat);
  statorHousing.position.y = 1.62;
  buoyGroup.add(statorHousing);

  for (let f = 0; f < 6; f++) {
    const fin = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.68, 0.032, 32), titaniumMat);
    fin.position.y = 1.35 + f * 0.1;
    buoyGroup.add(fin);
  }

  // Rotating 10-Blade Impeller Rotor inside open protective cage
  const rotorGroup = new THREE.Group();
  rotorGroup.position.y = 2.22;
  buoyGroup.add(rotorGroup);

  const rotorHub = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.28, 0.46, 24), chromeSteelMat);
  rotorGroup.add(rotorHub);

  for (let b = 0; b < 10; b++) {
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.36, 0.028), chromeSteelMat);
    const angle = (b / 10) * Math.PI * 2;
    blade.position.set(Math.cos(angle) * 0.34, 0, Math.sin(angle) * 0.34);
    blade.rotation.y = -angle;
    blade.rotation.x = 0.45;
    rotorGroup.add(blade);
  }

  for (let c = 0; c < 6; c++) {
    const a = (c / 6) * Math.PI * 2;
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.62, 10), titaniumMat);
    bar.position.set(Math.cos(a) * 0.56, 2.22, Math.sin(a) * 0.56);
    buoyGroup.add(bar);
  }

  // Telescoping Chrome Hydraulic Piston Core (strokes inversely with wave)
  const pistonAssembly = new THREE.Group();
  buoyGroup.add(pistonAssembly);

  const mainShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 2.2, 28), chromeSteelMat);
  mainShaft.position.y = 2.95;
  pistonAssembly.add(mainShaft);

  const ptoCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.28, 28), anodizedSlateMat);
  ptoCollar.position.y = 3.0;
  pistonAssembly.add(ptoCollar);

  [2.86, 3.14].forEach((cy) => {
    const clampRing = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.37, 0.04, 28), chromeSteelMat);
    clampRing.position.y = cy;
    pistonAssembly.add(clampRing);
  });

  // Twin side hydraulic damper cylinders + braided hose loops
  [-0.45, 0.45].forEach((px) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.088, 1.15, 16), darkArmorMat);
    sleeve.position.set(px, 2.05, 0);
    buoyGroup.add(sleeve);

    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.55, 16), chromeSteelMat);
    rod.position.set(px, 2.95, 0);
    pistonAssembly.add(rod);

    const hose = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(px, 1.7, 0.08),
          new THREE.Vector3(px * 1.35, 2.1, 0.26),
          new THREE.Vector3(px * 0.8, 2.45, 0.18)
        ]),
        16,
        0.022,
        8,
        false
      ),
      rubberFenderMat
    );
    buoyGroup.add(hose);
  });

  // E. Upper Service Platform, Double Guardrails, Radar & Weather Mast
  const upperHead = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.56, 0.68, 32), gunmetalMat);
  upperHead.position.y = 3.88;
  upperHead.castShadow = true;
  buoyGroup.add(upperHead);

  const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.22, 0.12, 40), titaniumMat);
  upperDeck.position.y = 4.24;
  upperDeck.castShadow = true;
  buoyGroup.add(upperDeck);

  [4.5, 4.74].forEach((ry, idx) => {
    const rail = new THREE.Mesh(
      new THREE.TorusGeometry(1.22, idx === 1 ? 0.026 : 0.018, 10, 44),
      idx === 1 ? chromeSteelMat : titaniumMat
    );
    rail.rotation.x = Math.PI / 2;
    rail.position.y = ry;
    buoyGroup.add(rail);
  });

  for (let p = 0; p < 12; p++) {
    const a = (p / 12) * Math.PI * 2;
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 8), chromeSteelMat);
    post.position.set(Math.cos(a) * 1.22, 4.49, Math.sin(a) * 1.22);
    buoyGroup.add(post);
  }

  // Marine X-Band Radar Scanner
  const radarPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.34, 18), darkArmorMat);
  radarPedestal.position.set(0.08, 4.46, 0.18);
  buoyGroup.add(radarPedestal);

  const radarBar = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.08, 0.13), radomeMat);
  radarBar.position.set(0.08, 4.68, 0.18);
  radarBar.castShadow = true;
  buoyGroup.add(radarBar);

  // Offset Comms & Meteorological Mast
  const mastTube = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.1, 2.15, 16), gunmetalMat);
  mastTube.position.set(-0.42, 5.32, -0.34);
  buoyGroup.add(mastTube);

  const mastYard = new THREE.Mesh(new THREE.BoxGeometry(0.78, 0.045, 0.045), titaniumMat);
  mastYard.position.set(-0.42, 5.82, -0.34);
  buoyGroup.add(mastYard);

  const satcomDome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 14), radomeMat);
  satcomDome.position.set(0.48, 4.44, -0.38);
  buoyGroup.add(satcomDome);

  const whipAntenna = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.02, 0.9, 8), chromeSteelMat);
  whipAntenna.position.set(-0.78, 6.25, -0.34);
  buoyGroup.add(whipAntenna);

  const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 12), beaconMat);
  beacon.position.set(-0.42, 6.44, -0.34);
  buoyGroup.add(beacon);

  const anemometer = new THREE.Group();
  anemometer.position.set(-0.06, 5.9, -0.34);
  for (let a = 0; a < 3; a++) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.014, 0.014), chromeSteelMat);
    const angle = (a / 3) * Math.PI * 2;
    arm.position.set(Math.cos(angle) * 0.08, 0, Math.sin(angle) * 0.08);
    arm.rotation.y = -angle;
    anemometer.add(arm);
  }
  buoyGroup.add(anemometer);

  // Subsea tension-leg column
  const mooringTether = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 14, 16), darkArmorMat);
  mooringTether.position.y = -7.3;
  scene.add(mooringTether);

  // -------------------------------------------------------------------------
  // 6. VOLUMETRIC SEA-SPRAY PARTICLES AROUND HULL WATERLINE
  // -------------------------------------------------------------------------
  const sprayCount = 140;
  const sprayPos = new Float32Array(sprayCount * 3);
  const sprayData = Array.from({ length: sprayCount }, () => ({
    angle: Math.random() * Math.PI * 2,
    radius: 2.0 + Math.random() * 1.1,
    life: Math.random(),
    speed: 0.45 + Math.random() * 0.85,
    lift: 0.25 + Math.random() * 0.85
  }));

  const sprayGeo = new THREE.BufferGeometry();
  sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
  const sprayMat = new THREE.PointsMaterial({
    map: createSpraySprite(),
    size: 0.42,
    transparent: true,
    opacity: 0.45,
    depthWrite: false
  });
  const sprayPoints = new THREE.Points(sprayGeo, sprayMat);
  scene.add(sprayPoints);

  // -------------------------------------------------------------------------
  // 7. ANIMATION LOOP (LOCKED TO WAVE VERTEX MATH)
  // -------------------------------------------------------------------------
  let phase = 0;
  let smoothAmp = WAVE_MODES.medium.amp;
  let smoothFreq = WAVE_MODES.medium.freq;
  let smoothSpeed = WAVE_MODES.medium.speed;
  let smoothFoam = WAVE_MODES.medium.foamIntensity;

  function evalWaveJS(x, z, t) {
    let h = 0;
    h += Math.sin((x * 1.0 + z * 0.25) * smoothFreq + t) * smoothAmp;
    h += Math.sin((x * -0.45 + z * 0.88) * (smoothFreq * 1.45) + t * 1.25) * (smoothAmp * 0.45);
    h += Math.cos((x * 0.72 - z * 0.68) * (smoothFreq * 2.3) - t * 1.55) * (smoothAmp * 0.22);
    h += Math.sin((x * -0.85 - z * 0.52) * (smoothFreq * 3.7) + t * 2.1) * (smoothAmp * 0.11);
    return h;
  }

  function onResize() {
    const w = mount.clientWidth || 740;
    const h = mount.clientHeight || 540;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  window.addEventListener('resize', onResize);

  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const target = WAVE_MODES[window.currentMode || 'medium'];

    smoothAmp += (target.amp - smoothAmp) * 0.045;
    smoothFreq += (target.freq - smoothFreq) * 0.045;
    smoothSpeed += (target.speed - smoothSpeed) * 0.045;
    smoothFoam += (target.foamIntensity - smoothFoam) * 0.045;
    phase += dt * smoothSpeed * 1.25;

    oceanUniforms.uTime.value = phase;
    oceanUniforms.uAmp.value = smoothAmp;
    oceanUniforms.uFreq.value = smoothFreq;
    oceanUniforms.uFoam.value = smoothFoam;
    skyMat.uniforms.uTime.value = phase;

    const centerY = evalWaveJS(0, 0, phase);
    const eps = 1.6;
    const slopeX = (evalWaveJS(eps, 0, phase) - evalWaveJS(-eps, 0, phase)) / (eps * 2);
    const slopeZ = (evalWaveJS(0, eps, phase) - evalWaveJS(0, -eps, phase)) / (eps * 2);

    buoyGroup.position.y = centerY - 0.16;
    buoyGroup.rotation.z = -Math.atan(slopeX) * 0.52;
    buoyGroup.rotation.x = Math.atan(slopeZ) * 0.52;
    oceanUniforms.uBuoyPos.value.set(buoyGroup.position.x, buoyGroup.position.y, buoyGroup.position.z);

    // Telescoping piston stroke reacts inversely to hull heave, clamped clear of turbine & upper deck
    pistonAssembly.position.y = Math.max(-0.22, Math.min(0.26, -centerY * 0.25));

    // Spin turbine impeller, radar bar, anemometer, and pulse marine beacon
    rotorGroup.rotation.y += dt * (1.8 + smoothSpeed * 2.5);
    radarBar.rotation.y += dt * 1.9;
    anemometer.rotation.y += dt * (2.5 + smoothSpeed * 2.1);
    beaconMat.emissiveIntensity = 0.65 + Math.max(0, Math.sin(phase * 2.8)) * 1.35;

    // Update waterline spray droplets
    sprayMat.opacity = 0.14 + smoothFoam * 0.42;
    const posAttr = sprayGeo.attributes.position;
    for (let i = 0; i < sprayCount; i++) {
      const sd = sprayData[i];
      sd.life = (sd.life + dt * sd.speed * (0.4 + smoothFoam * 0.85)) % 1;
      const arc = Math.sin(sd.life * Math.PI);
      const r = sd.radius + sd.life * (0.55 + smoothFoam * 0.9);
      const px = Math.cos(sd.angle) * r;
      const pz = Math.sin(sd.angle) * r;
      const py = evalWaveJS(px, pz, phase) + arc * sd.lift * (0.25 + smoothFoam * 0.9);
      posAttr.array[i * 3] = px;
      posAttr.array[i * 3 + 1] = py;
      posAttr.array[i * 3 + 2] = pz;
    }
    posAttr.needsUpdate = true;

    const ct = window.__cameraTransition;
    if (ct) {
      camera.position.lerp(new THREE.Vector3(...ct.pos), 0.08);
      controls.target.lerp(new THREE.Vector3(...ct.target), 0.08);
      if (camera.position.distanceTo(new THREE.Vector3(...ct.pos)) < 0.06) {
        window.__clearCameraTransition && window.__clearCameraTransition();
      }
    }

    controls.update();
    renderer.render(scene, camera);
  }

  animate();
})();
