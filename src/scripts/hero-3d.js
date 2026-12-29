/**
 * Tahap 2: objek WebGL dekoratif untuk hero beranda.
 *
 * Modul ini diimpor dinamis oleh effects.js hanya di desktop dengan pointer
 * halus, lebar >= 1024px, tanpa preferensi kurangi gerak, dan bukan mode hemat
 * data. Objek SVG isometrik di index.html tetap menjadi tampilan bawaan
 * sekaligus fallback bila WebGL gagal atau context hilang.
 */
import {
  BoxGeometry,
  Group,
  Mesh,
  MeshBasicMaterial,
  OrthographicCamera,
  PlaneGeometry,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";

const FRUSTUM = 3.8;
const STEP = { x: -0.25, y: -0.72, z: 0.82 };
const OUTER = 0.92;
const FACE = 0.82;
const COLORS = {
  ink: "#0b0b0b",
  aqua: "#38bdf8",
  sea: "#0e6ba8",
  seaDeep: "#083b66",
};

/**
 * Memasang kanvas WebGL di dalam [data-hero-3d] dan mengembalikan handle
 * `{ dispose }`, atau `null` bila WebGL tidak bisa dibuat.
 */
export function mountHero3D({ hero, media, mount, onFallback }) {
  let renderer;
  try {
    renderer = new WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return null;
  }

  const canvas = renderer.domElement;
  canvas.className = "hero__canvas";
  canvas.setAttribute("aria-hidden", "true");
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  const camera = new OrthographicCamera(
    -FRUSTUM / 2,
    FRUSTUM / 2,
    FRUSTUM / 2,
    -FRUSTUM / 2,
    0.1,
    50,
  );
  camera.position.set(6, 6, 6);
  camera.lookAt(0, 0, 0);

  const group = new Group();
  scene.add(group);

  const boxGeometry = new BoxGeometry(OUTER, OUTER, OUTER);
  const faceGeometry = new PlaneGeometry(FACE, FACE);
  const inkMaterial = new MeshBasicMaterial({ color: COLORS.ink });
  const topMaterial = new MeshBasicMaterial({ color: COLORS.aqua });
  const frontMaterial = new MeshBasicMaterial({ color: COLORS.sea });
  const sideMaterial = new MeshBasicMaterial({ color: COLORS.seaDeep });
  const faceOffset = OUTER / 2 + 0.004;
  const cubes = [];

  [-1, 0, 1].forEach((step, index) => {
    const cube = new Group();
    cube.position.set(STEP.x * step, STEP.y * step, STEP.z * step);

    const body = new Mesh(boxGeometry, inkMaterial);
    const top = new Mesh(faceGeometry, topMaterial);
    top.position.y = faceOffset;
    top.rotation.x = -Math.PI / 2;
    const front = new Mesh(faceGeometry, frontMaterial);
    front.position.z = faceOffset;
    const side = new Mesh(faceGeometry, sideMaterial);
    side.position.x = faceOffset;
    side.rotation.y = Math.PI / 2;

    cube.add(body, top, front, side);
    cube.userData.baseY = cube.position.y;
    cube.userData.phase = index * 1.35;
    group.add(cube);
    cubes.push(cube);
  });

  mount.append(canvas);

  let disposed = false;
  let rafId = 0;
  let lastTime = 0;
  let elapsed = 0;
  let inView = true;

  const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
  const scroll = { target: 0, current: 0 };

  function resize() {
    if (disposed) return;
    const width = Math.max(1, mount.clientWidth);
    const height = Math.max(1, mount.clientHeight);
    const aspect = width / height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.left = (-FRUSTUM * aspect) / 2;
    camera.right = (FRUSTUM * aspect) / 2;
    camera.top = FRUSTUM / 2;
    camera.bottom = -FRUSTUM / 2;
    camera.updateProjectionMatrix();
  }

  function startLoop() {
    if (disposed || rafId || !inView || document.hidden) return;
    lastTime = 0;
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function stopLoop() {
    if (!rafId) return;
    window.cancelAnimationFrame(rafId);
    rafId = 0;
  }

  function renderFrame(now) {
    rafId = 0;
    if (disposed) return;
    if (!inView || document.hidden) return;

    if (!lastTime) lastTime = now;
    const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    elapsed += dt;

    const ease = 1 - Math.exp(-dt * 6.5);
    pointer.x += (pointer.targetX - pointer.x) * ease;
    pointer.y += (pointer.targetY - pointer.y) * ease;
    scroll.current += (scroll.target - scroll.current) * ease;

    group.rotation.y =
      Math.sin(elapsed * 0.38) * 0.045 + pointer.x * 0.24 - scroll.current * 0.2;
    group.rotation.x =
      Math.cos(elapsed * 0.31) * 0.02 + pointer.y * 0.13 + scroll.current * 0.08;
    group.position.y = Math.sin(elapsed * 0.55) * 0.035;

    for (const cube of cubes) {
      cube.position.y =
        cube.userData.baseY + Math.sin(elapsed * 0.95 + cube.userData.phase) * 0.028;
    }

    renderer.render(scene, camera);
    rafId = window.requestAnimationFrame(renderFrame);
  }

  function onPointerMove(event) {
    if (event.pointerType !== "mouse") return;
    const rect = hero.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointer.targetX = Math.max(-1, Math.min(1, nx));
    pointer.targetY = Math.max(-1, Math.min(1, ny));
  }

  function onPointerLeave() {
    pointer.targetX = 0;
    pointer.targetY = 0;
  }

  function onScroll() {
    const rect = hero.getBoundingClientRect();
    const height = Math.max(1, rect.height);
    scroll.target = Math.max(0, Math.min(1, -rect.top / height));
  }

  function onVisibilityChange() {
    if (document.hidden) {
      stopLoop();
    } else {
      startLoop();
    }
  }

  function onResize() {
    resize();
  }

  let resizeObserver = null;
  if ("ResizeObserver" in window) {
    resizeObserver = new ResizeObserver(onResize);
    resizeObserver.observe(mount);
  }

  const intersectionObserver =
    "IntersectionObserver" in window
      ? new IntersectionObserver(
          (entries) => {
            const entry = entries[entries.length - 1];
            inView = entry ? entry.isIntersecting : true;
            if (inView) {
              startLoop();
            } else {
              stopLoop();
            }
          },
          { threshold: 0.02 },
        )
      : null;

  function onContextLost(event) {
    event.preventDefault();
    teardown();
    if (typeof onFallback === "function") onFallback();
  }

  function teardown() {
    if (disposed) return;
    disposed = true;
    stopLoop();
    hero.removeEventListener("pointermove", onPointerMove);
    hero.removeEventListener("pointerleave", onPointerLeave);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    document.removeEventListener("visibilitychange", onVisibilityChange);
    canvas.removeEventListener("webglcontextlost", onContextLost);
    if (resizeObserver) resizeObserver.disconnect();
    if (intersectionObserver) intersectionObserver.disconnect();
    media.classList.remove("has-webgl");
    canvas.remove();
    boxGeometry.dispose();
    faceGeometry.dispose();
    inkMaterial.dispose();
    topMaterial.dispose();
    frontMaterial.dispose();
    sideMaterial.dispose();
    renderer.dispose();
    try {
      renderer.forceContextLoss();
    } catch {
      /* context sudah tidak tersedia */
    }
  }

  try {
    resize();
    renderer.render(scene, camera);
    media.classList.add("has-webgl");
  } catch {
    teardown();
    return null;
  }

  hero.addEventListener("pointermove", onPointerMove);
  hero.addEventListener("pointerleave", onPointerLeave);
  window.addEventListener("scroll", onScroll, { passive: true });
  if (!resizeObserver) window.addEventListener("resize", onResize);
  document.addEventListener("visibilitychange", onVisibilityChange);
  canvas.addEventListener("webglcontextlost", onContextLost, false);
  if (intersectionObserver) intersectionObserver.observe(hero);
  onScroll();
  scroll.current = scroll.target;
  startLoop();

  return { dispose: teardown };
}
