import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function ThreeBackground({ mode = 'constellation' }) {
  const containerRef = useRef(null);
  const modeRef = useRef(mode);
  modeRef.current = mode;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070a0e, 0.0018);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      1,
      2000
    );
    camera.position.z = 500;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x070a0e, 1);
    container.appendChild(renderer.domElement);

    // Mouse tracking with smooth lerp
    const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onMouseMove = (e) => {
      mouse.targetX = (e.clientX - window.innerWidth / 2) * 0.45;
      mouse.targetY = (e.clientY - window.innerHeight / 2) * 0.45;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    // Touch support for mobile interaction
    const onTouchMove = (e) => {
      if (e.touches.length > 0) {
        mouse.targetX = (e.touches[0].clientX - window.innerWidth / 2) * 0.45;
        mouse.targetY = (e.touches[0].clientY - window.innerHeight / 2) * 0.45;
      }
    };
    window.addEventListener('touchmove', onTouchMove, { passive: true });

    // ----------------------------------------------------
    // 1. Constellation Mode Objects
    // ----------------------------------------------------
    const constellationGroup = new THREE.Group();
    const particleCount = window.innerWidth < 768 ? 90 : 160;
    const maxDistance = 140;
    const positions = new Float32Array(particleCount * 3);
    const velocities = [];
    const colors = new Float32Array(particleCount * 3);

    const colorCyan = new THREE.Color(0x57e8c9);
    const colorCopper = new THREE.Color(0xe58e4e);
    const colorPurple = new THREE.Color(0x9d7bff);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 1100;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 800;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 600;

      velocities.push({
        x: (Math.random() - 0.5) * 0.4,
        y: (Math.random() - 0.5) * 0.4,
        z: (Math.random() - 0.5) * 0.4,
      });

      const chosenColor = i % 3 === 0 ? colorCyan : i % 3 === 1 ? colorCopper : colorPurple;
      colors[i * 3] = chosenColor.r;
      colors[i * 3 + 1] = chosenColor.g;
      colors[i * 3 + 2] = chosenColor.b;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    // Particle sprite texture generator
    const createCircleTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 64;
      canvas.height = 64;
      const ctx = canvas.getContext('2d');
      const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      gradient.addColorStop(0, 'rgba(255,255,255,1)');
      gradient.addColorStop(0.3, 'rgba(87,232,201,0.8)');
      gradient.addColorStop(0.7, 'rgba(87,232,201,0.2)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 64, 64);
      const texture = new THREE.CanvasTexture(canvas);
      return texture;
    };

    const particleMat = new THREE.PointsMaterial({
      size: 7,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const pointCloud = new THREE.Points(particlesGeo, particleMat);
    constellationGroup.add(pointCloud);

    // Line segments connecting close particles
    const linePositions = new Float32Array(particleCount * particleCount * 6);
    const lineColors = new Float32Array(particleCount * particleCount * 6);
    const linesGeo = new THREE.BufferGeometry();
    linesGeo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    linesGeo.setAttribute('color', new THREE.BufferAttribute(lineColors, 3));

    const linesMat = new THREE.LineSegments(
      linesGeo,
      new THREE.LineBasicMaterial({
        vertexColors: true,
        transparent: true,
        opacity: 0.35,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    constellationGroup.add(linesMat);
    scene.add(constellationGroup);

    // ----------------------------------------------------
    // 2. Wave Grid Mode Objects
    // ----------------------------------------------------
    const waveGroup = new THREE.Group();
    const waveCols = window.innerWidth < 768 ? 40 : 60;
    const waveRows = window.innerWidth < 768 ? 40 : 60;
    const waveCount = waveCols * waveRows;
    const wavePos = new Float32Array(waveCount * 3);
    const waveColors = new Float32Array(waveCount * 3);

    let pIdx = 0;
    const spacing = 28;
    for (let ix = 0; ix < waveCols; ix++) {
      for (let iz = 0; iz < waveRows; iz++) {
        wavePos[pIdx * 3] = (ix - waveCols / 2) * spacing;
        wavePos[pIdx * 3 + 1] = -120;
        wavePos[pIdx * 3 + 2] = (iz - waveRows / 2) * spacing - 100;

        const color = (ix + iz) % 2 === 0 ? colorCyan : colorCopper;
        waveColors[pIdx * 3] = color.r;
        waveColors[pIdx * 3 + 1] = color.g;
        waveColors[pIdx * 3 + 2] = color.b;
        pIdx++;
      }
    }

    const waveGeo = new THREE.BufferGeometry();
    waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePos, 3));
    waveGeo.setAttribute('color', new THREE.BufferAttribute(waveColors, 3));

    const waveMat = new THREE.PointsMaterial({
      size: 5,
      map: createCircleTexture(),
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const wavePoints = new THREE.Points(waveGeo, waveMat);
    waveGroup.add(wavePoints);
    waveGroup.rotation.x = 0.35;
    scene.add(waveGroup);

    // ----------------------------------------------------
    // 3. Starfield Mode Objects
    // ----------------------------------------------------
    const starGroup = new THREE.Group();
    const starCount = 1200;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 1600;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 1200;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 1500;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));

    const starMat = new THREE.PointsMaterial({
      size: 3.5,
      color: 0x57e8c9,
      transparent: true,
      opacity: 0.7,
      blending: THREE.AdditiveBlending,
    });
    const starPoints = new THREE.Points(starGeo, starMat);
    starGroup.add(starPoints);
    scene.add(starGroup);

    // ----------------------------------------------------
    // Animation Loop
    // ----------------------------------------------------
    let animationFrameId;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();
      const currentMode = modeRef.current;

      // Smooth camera and mouse damping
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      camera.position.x = mouse.x * 0.3;
      camera.position.y = -mouse.y * 0.3 + 10;
      camera.lookAt(0, 0, 0);

      // Mode visibility toggles
      constellationGroup.visible = currentMode === 'constellation';
      waveGroup.visible = currentMode === 'waves';
      starGroup.visible = currentMode === 'starfield';

      if (!prefersReducedMotion) {
        // Mode 1: Constellation dynamics
        if (currentMode === 'constellation') {
          const posArray = particlesGeo.attributes.position.array;
          let lineIndex = 0;

          for (let i = 0; i < particleCount; i++) {
            // Update particle physics
            posArray[i * 3] += velocities[i].x;
            posArray[i * 3 + 1] += velocities[i].y;
            posArray[i * 3 + 2] += velocities[i].z;

            // Boundary bounce
            if (posArray[i * 3] < -550 || posArray[i * 3] > 550) velocities[i].x *= -1;
            if (posArray[i * 3 + 1] < -400 || posArray[i * 3 + 1] > 400) velocities[i].y *= -1;
            if (posArray[i * 3 + 2] < -300 || posArray[i * 3 + 2] > 300) velocities[i].z *= -1;

            // Connect nearby nodes
            for (let j = i + 1; j < particleCount; j++) {
              const dx = posArray[i * 3] - posArray[j * 3];
              const dy = posArray[i * 3 + 1] - posArray[j * 3 + 1];
              const dz = posArray[i * 3 + 2] - posArray[j * 3 + 2];
              const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

              if (dist < maxDistance) {
                const alpha = 1 - dist / maxDistance;

                linePositions[lineIndex * 3] = posArray[i * 3];
                linePositions[lineIndex * 3 + 1] = posArray[i * 3 + 1];
                linePositions[lineIndex * 3 + 2] = posArray[i * 3 + 2];

                linePositions[(lineIndex + 1) * 3] = posArray[j * 3];
                linePositions[(lineIndex + 1) * 3 + 1] = posArray[j * 3 + 1];
                linePositions[(lineIndex + 1) * 3 + 2] = posArray[j * 3 + 2];

                const color = i % 2 === 0 ? colorCyan : colorCopper;
                lineColors[lineIndex * 3] = color.r * alpha;
                lineColors[lineIndex * 3 + 1] = color.g * alpha;
                lineColors[lineIndex * 3 + 2] = color.b * alpha;

                lineColors[(lineIndex + 1) * 3] = color.r * alpha;
                lineColors[(lineIndex + 1) * 3 + 1] = color.g * alpha;
                lineColors[(lineIndex + 1) * 3 + 2] = color.b * alpha;

                lineIndex += 2;
              }
            }
          }

          linesGeo.setDrawRange(0, lineIndex);
          linesGeo.attributes.position.needsUpdate = true;
          linesGeo.attributes.color.needsUpdate = true;
          particlesGeo.attributes.position.needsUpdate = true;

          constellationGroup.rotation.y = elapsedTime * 0.03;
          constellationGroup.rotation.x = Math.sin(elapsedTime * 0.02) * 0.05;
        }

        // Mode 2: Wave Lattice dynamics
        else if (currentMode === 'waves') {
          const wPos = waveGeo.attributes.position.array;
          let idx = 0;
          for (let ix = 0; ix < waveCols; ix++) {
            for (let iz = 0; iz < waveRows; iz++) {
              const u = ix / waveCols;
              const v = iz / waveRows;
              wPos[idx * 3 + 1] =
                Math.sin(u * 8 + elapsedTime * 2) * 32 +
                Math.cos(v * 8 + elapsedTime * 1.5) * 32 -
                110;
              idx++;
            }
          }
          waveGeo.attributes.position.needsUpdate = true;
          waveGroup.rotation.y = Math.sin(elapsedTime * 0.04) * 0.1;
        }

        // Mode 3: Warp Starfield dynamics
        else if (currentMode === 'starfield') {
          const sPos = starGeo.attributes.position.array;
          for (let i = 0; i < starCount; i++) {
            sPos[i * 3 + 2] += 2.8;
            if (sPos[i * 3 + 2] > 600) {
              sPos[i * 3 + 2] = -800;
              sPos[i * 3] = (Math.random() - 0.5) * 1600;
              sPos[i * 3 + 1] = (Math.random() - 0.5) * 1200;
            }
          }
          starGeo.attributes.position.needsUpdate = true;
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    };
    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('resize', handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden"
      aria-hidden="true"
    />
  );
}
