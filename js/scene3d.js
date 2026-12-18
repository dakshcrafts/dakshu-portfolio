/**
 * Lightweight Three.js 3D Spatial Lattice Scene
 * Precomputed geometry (zero O(N^2) frame loops), pauses when offscreen or actively scrolling.
 */

export async function initScene3D() {
  const canvas = document.getElementById('hero-3d-canvas');
  const hero = document.getElementById('hero');
  if (!canvas || !hero) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  try {
    const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js');

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: false,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 0.1, 100);
    camera.position.set(0, 1.1, 11.5);

    const isSmall = window.innerWidth < 768;
    const nodeCount = isSmall ? 22 : 42;

    const grid = new THREE.GridHelper(26, 20, 0xf16a3b, 0x20252c);
    grid.position.set(0, -3.3, -2);
    grid.material.transparent = true;
    grid.material.opacity = 0.2;
    scene.add(grid);

    const positions = new Float32Array(nodeCount * 3);
    const bounds = { x: 8.0, y: 4.2, z: 4.6 };

    for (let i = 0; i < nodeCount; i += 1) {
      const ix = i * 3;
      positions[ix] = (Math.random() - 0.5) * bounds.x * 2;
      positions[ix + 1] = (Math.random() - 0.5) * bounds.y * 2;
      positions[ix + 2] = (Math.random() - 0.5) * bounds.z * 2 - 1;
    }

    const group = new THREE.Group();

    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    group.add(
      new THREE.Points(
        nodeGeometry,
        new THREE.PointsMaterial({ color: 0xf16a3b, size: isSmall ? 0.11 : 0.13, transparent: true, opacity: 0.82 })
      )
    );

    const edgeList = [];
    const thresholdSq = 3.5 * 3.5;
    for (let i = 0; i < nodeCount; i += 1) {
      for (let j = i + 1; j < nodeCount; j += 1) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        if (dx * dx + dy * dy + dz * dz < thresholdSq) {
          edgeList.push(
            positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2],
            positions[j * 3], positions[j * 3 + 1], positions[j * 3 + 2]
          );
        }
      }
    }

    if (edgeList.length) {
      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(edgeList, 3));
      group.add(
        new THREE.LineSegments(
          lineGeometry,
          new THREE.LineBasicMaterial({ color: 0x3b4454, transparent: true, opacity: 0.44 })
        )
      );
    }

    const coreMesh = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.1, 1)),
      new THREE.LineBasicMaterial({ color: 0xf16a3b, transparent: true, opacity: 0.16 })
    );
    coreMesh.position.set(2.4, 0.2, -2.5);
    group.add(coreMesh);
    scene.add(group);

    function resize() {
      const w = hero.clientWidth || window.innerWidth;
      const h = hero.clientHeight || window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(h, 1);
      camera.updateProjectionMatrix();
    }
    resize();
    window.addEventListener('resize', resize, { passive: true });

    let targetMouseX = 0;
    let targetMouseY = 0;
    if (!prefersReduced && !isSmall) {
      window.addEventListener(
        'mousemove',
        (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 1.1;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 0.7;
        },
        { passive: true }
      );
    }

    if (prefersReduced || isSmall) {
      // Static crisp 3D render on mobile & reduced-motion for maximum scroll fluidity
      renderer.render(scene, camera);
      return;
    }

    let rafId = null;
    let isVisible = true;
    let isScrolling = false;
    let scrollResumeTimer = null;

    function maybeStart() {
      if (isVisible && !isScrolling && !document.hidden && !rafId) {
        rafId = requestAnimationFrame(animate);
      }
    }

    function stopLoop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    window.addEventListener(
      'scroll',
      () => {
        isScrolling = true;
        stopLoop();
        clearTimeout(scrollResumeTimer);
        scrollResumeTimer = setTimeout(() => {
          isScrolling = false;
          maybeStart();
        }, 140);
      },
      { passive: true }
    );

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) maybeStart();
        else stopLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(hero);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopLoop();
      else maybeStart();
    });

    function animate() {
      if (!isVisible || isScrolling || document.hidden) {
        rafId = null;
        return;
      }

      coreMesh.rotation.y += 0.002;
      coreMesh.rotation.x += 0.0008;
      group.rotation.y += (targetMouseX * 0.12 - group.rotation.y) * 0.035;
      group.rotation.x += (-targetMouseY * 0.08 - group.rotation.x) * 0.035;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    }

    maybeStart();
  } catch {
    canvas.style.display = 'none';
  }
}
