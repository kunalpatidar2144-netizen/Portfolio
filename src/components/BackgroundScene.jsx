import { useEffect, useRef } from 'react';

export default function BackgroundScene({ hasEntered = false }) {
  const canvasRef = useRef(null);
  const enteredRef = useRef(hasEntered);

  useEffect(() => {
    enteredRef.current = hasEntered;
  }, [hasEntered]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let animId = null;
    let cleanup = null;

    const initScene = () => {
      const THREE = window.THREE;
      if (!THREE) return false;

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let renderer;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
      } catch {
        return false;
      }
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 14);
      const world = new THREE.Group();
      scene.add(world);

      const VS = `
        uniform float uTime;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vN = normalize(normalMatrix * normal);
          vec3 p = position + normal * sin(position.y * 3.0 + uTime * 1.4) * 0.025;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          vV = -mv.xyz;
          gl_Position = projectionMatrix * mv;
        }
      `;

      const FS = `
        uniform float uTime;
        uniform vec3 uA;
        uniform vec3 uB;
        uniform vec3 uC;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vec3 n = normalize(vN);
          vec3 v = normalize(vV);
          float fres = pow(1.0 - max(dot(n, v), 0.0), 2.4);
          float t = 0.5 + 0.5 * sin(n.y * 2.6 + n.x * 2.0 + uTime * 0.6);
          vec3 col = mix(uA, uB, t);
          col = mix(col, uC, smoothstep(0.25, 1.0, 0.5 + 0.5 * sin(n.x * 3.2 - uTime * 0.5)) * 0.7);
          float light = 0.5 + 0.5 * dot(n, normalize(vec3(0.4, 0.8, 0.6)));
          col = col * light * 0.85 + fres * vec3(1.0, 0.92, 1.0) * 0.45;
          gl_FragColor = vec4(col, 1.0);
        }
      `;

      const uniforms = {
        uTime: { value: 0 },
        uA: { value: new THREE.Color('#ff3d9a') },
        uB: { value: new THREE.Color('#7b5cff') },
        uC: { value: new THREE.Color('#29d3ff') }
      };

      const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: FS });

      const knotGeo = new THREE.TorusKnotGeometry(1.2, 0.38, 240, 36);
      const knot = new THREE.Mesh(knotGeo, mat);
      world.add(knot);

      const geos = [
        new THREE.OctahedronGeometry(0.26),
        new THREE.IcosahedronGeometry(0.24, 0),
        new THREE.TorusGeometry(0.2, 0.07, 14, 36)
      ];

      const orbs = [];
      for (let i = 0; i < 10; i++) {
        const m = new THREE.Mesh(geos[i % 3], mat);
        const o = {
          mesh: m,
          r: 2.5 + Math.random() * 1.6,
          a: Math.random() * 6.283,
          s: 0.15 + Math.random() * 0.3,
          y: (Math.random() - 0.5) * 3,
          ph: Math.random() * 6.283
        };
        orbs.push(o);
        world.add(m);
      }

      const ringGeo = new THREE.TorusGeometry(2.5, 0.01, 8, 180);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x7b5cff, transparent: true, opacity: 0.55 });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = 1.25;
      world.add(ring);

      const N = 1100;
      const pos = new Float32Array(N * 3);
      for (let k = 0; k < N; k++) {
        const r = 4 + Math.random() * 12;
        const th = Math.random() * 6.283;
        const ph2 = Math.acos(2 * Math.random() - 1);
        pos[k * 3] = r * Math.sin(ph2) * Math.cos(th);
        pos[k * 3 + 1] = r * Math.sin(ph2) * Math.sin(th);
        pos[k * 3 + 2] = r * Math.cos(ph2) - 4;
      }

      const pg = new THREE.BufferGeometry();
      pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      const starsMat = new THREE.PointsMaterial({
        size: 0.04,
        color: 0xbfb0ff,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      });
      const stars = new THREE.Points(pg, starsMat);
      scene.add(stars);

      let mobile = false;
      let baseX = 2.3;
      let baseY = 0;
      let baseS = 1;

      const resize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        mobile = w < 760;
        baseX = mobile ? 0 : 2.3;
        baseY = mobile ? 1.5 : 0;
        baseS = mobile ? 0.6 : 1;
        canvas.style.opacity = mobile ? '0.45' : '0.78';
        if (reduce) {
          renderer.render(scene, camera);
        }
      };

      window.addEventListener('resize', resize);
      resize();

      let mx = 0;
      let my = 0;
      let tx = 0;
      let ty = 0;
      let sp = 0;
      let introZ = 14;
      let introWarp = 0;
      let lastClientX = null;
      let cursorVelocity = 0;
      let scrubPos = 0;
      let simTime = 0;
      let lastNow = performance.now();

      const onPointerMove = (e) => {
        tx = e.clientX / window.innerWidth - 0.5;
        ty = e.clientY / window.innerHeight - 0.5;

        if (lastClientX !== null) {
          const dx = e.clientX - lastClientX;
          cursorVelocity += (dx / Math.max(1, window.innerWidth)) * 24;
          cursorVelocity = Math.max(-10, Math.min(10, cursorVelocity));
        }
        lastClientX = e.clientX;
      };

      const onPointerLeave = () => {
        lastClientX = null;
      };

      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);

      const frame = () => {
        const now = performance.now();
        const dt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
        lastNow = now;

        simTime += dt + cursorVelocity * dt * 2.2;
        cursorVelocity *= 0.92;
        if (Math.abs(cursorVelocity) < 0.001) cursorVelocity = 0;

        scrubPos += (tx * 3.5 - scrubPos) * 0.08;
        const animTime = simTime + scrubPos;

        const h = document.documentElement.scrollHeight - window.innerHeight;
        const target = h > 0 ? window.scrollY / h : 0;
        sp += (target - sp) * 0.06;
        mx += (tx - mx) * 0.06;
        my += (ty - my) * 0.06;

        // Smooth 3D entrance transition when recruiter enters
        const isEntered = enteredRef.current;
        const targetZ = isEntered ? 8 - sp * 1.2 : 12;
        introZ += (targetZ - introZ) * 0.075;

        const targetWarp = isEntered ? 1 : 0;
        introWarp += (targetWarp - introWarp) * 0.065;

        uniforms.uTime.value = animTime;

        const targetX = mobile ? 0 : (isEntered ? baseX * Math.cos(sp * Math.PI * 3) : 0);
        world.position.x += (targetX - world.position.x) * 0.05;
        world.position.y = baseY + Math.sin(sp * Math.PI * 2) * 0.5;
        world.rotation.y = mx * 0.9 + sp * Math.PI * 2 + (1 - introWarp) * 0.3 * Math.sin(animTime * 0.5);
        world.rotation.x = -my * 0.55;

        const sc = baseS * (1 + 0.28 * Math.sin(sp * Math.PI));
        world.scale.set(sc, sc, sc);
        camera.position.z = introZ - my * 0.9;

        knot.rotation.x = animTime * (isEntered ? 0.18 : 0.25);
        knot.rotation.y = animTime * (isEntered ? 0.24 : 0.35);
        ring.rotation.z = animTime * 0.2;

        orbs.forEach((o) => {
          const a = o.a + animTime * o.s;
          o.mesh.position.set(
            Math.cos(a) * o.r,
            o.y + Math.sin(animTime * 0.8 + o.ph) * 0.25,
            Math.sin(a) * o.r
          );
          o.mesh.rotation.x = animTime * o.s * 2;
          o.mesh.rotation.y = animTime * o.s * 1.5;
        });

        stars.rotation.y = animTime * 0.012 + sp * 0.8 + (1 - introWarp) * animTime * 0.02;
        stars.rotation.x = -my * 0.12;

        renderer.render(scene, camera);

        if (!reduce) {
          animId = requestAnimationFrame(frame);
        }
      };

      frame();

      cleanup = () => {
        if (animId) cancelAnimationFrame(animId);
        window.removeEventListener('resize', resize);
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', onPointerLeave);
        knotGeo.dispose();
        mat.dispose();
        geos.forEach((g) => g.dispose());
        ringGeo.dispose();
        ringMat.dispose();
        pg.dispose();
        starsMat.dispose();
        renderer.dispose();
      };

      return true;
    };

    if (!initScene()) {
      const interval = setInterval(() => {
        if (initScene()) clearInterval(interval);
      }, 100);
      return () => {
        clearInterval(interval);
        if (cleanup) cleanup();
      };
    }

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  return (
    <>
      <div className="mesh" aria-hidden="true" />
      <canvas id="gl" ref={canvasRef} aria-hidden="true" />
      <div className={`gl-scrim ${hasEntered ? 'active' : ''}`} aria-hidden="true" />
    </>
  );
}
