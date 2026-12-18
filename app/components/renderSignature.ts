import { Mesh, OrthographicCamera, Scene, ShaderMaterial, TorusKnotGeometry, WebGLRenderer } from 'three';

export function renderSignature(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(320, 320, false);
  const camera = new OrthographicCamera(-2, 2, 2, -2, 0.1, 10);
  camera.position.z = 5;
  const scene = new Scene();
  const geometry = new TorusKnotGeometry(1, 0.39, 320, 40, 2, 3);
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 n;
      varying float u;
      void main() {
        u = uv.x;
        n = normalMatrix * normal;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 n;
      varying float u;
      void main() {
        vec3 normal = normalize(n);
        float light = dot(normal, normalize(vec3(-.45, .8, .55)));
        float edge = pow(1. - max(0., normal.z), 3.);
        float rib = .87 + .13 * cos(u * 6.283185 * 120.);
        vec3 ink = mix(vec3(.012,.034,.34), vec3(.11,.3,1.), smoothstep(-.65,.66,light));
        vec3 shine = vec3(.56,.82,1.) * (pow(max(0.,light), 12.) + .48 * edge);
        gl_FragColor = vec4(ink * rib + shine, 1.);
      }`,
  });
  const knot = new Mesh(geometry, material);
  scene.add(knot);
  const hero = canvas.closest<HTMLElement>('.hero')!;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let visible = false;
  function draw() {
    frame = 0;
    if (!visible) return;
    knot.rotation.x += (targetX - knot.rotation.x) * .1;
    knot.rotation.y += (targetY - knot.rotation.y) * .1;
    knot.rotation.z = .24 + knot.rotation.y * .48;
    renderer.render(scene, camera);
    canvas.classList.add('ready');
    if (Math.abs(targetX - knot.rotation.x) + Math.abs(targetY - knot.rotation.y) > .001) requestDraw();
  }
  function requestDraw() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }
  function move(event: PointerEvent) {
    const bounds = hero.getBoundingClientRect();
    targetX = ((event.clientY - bounds.top) / bounds.height - .5) * 1.6;
    targetY = ((event.clientX - bounds.left) / bounds.width - .5) * 2.5;
    requestDraw();
  }
  function scroll() {
    targetY = Math.min(scrollY / innerHeight, 1) * Math.PI;
    targetX = targetY * .45;
    requestDraw();
  }
  function reset() {
    targetX = targetY = 0;
    requestDraw();
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) scroll();
  });
  observer.observe(canvas);
  hero.addEventListener('pointermove', move);
  hero.addEventListener('pointerleave', reset);
  window.addEventListener('scroll', scroll, { passive: true });
  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
    hero.removeEventListener('pointermove', move);
    hero.removeEventListener('pointerleave', reset);
    window.removeEventListener('scroll', scroll);
    geometry.dispose();
    material.dispose();
    renderer.dispose();
    canvas.classList.remove('ready');
  };
}
