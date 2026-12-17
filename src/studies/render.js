import * as T from "three";

const clamp = (v, min = 0, max = 1) => Math.min(max, Math.max(min, v));
const rand = (seed) => () => {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return seed / 4294967296;
};

export async function makeRenderer(id) {
  const create =
    id === "atlas"
      ? (await import("./atlas.js")).default
      : id === "muster"
        ? (await import("./muster.js")).default
        : (await import("./licht.js")).default;

  return function mount(canvas, onPick, onFailure) {
    const context = canvas.getContext("webgl2", { antialias: true, alpha: true });
    if (!context) throw new Error("WebGL 2 unavailable");
    const renderer = new T.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    const scene = new T.Scene();
    const cam = new T.PerspectiveCamera(42, 1, 0.025, 350);
    const fit = (distance, aspect) => {
      cam.position.z = distance * Math.max(1, aspect / cam.aspect);
    };
    let frame = 0,
      last = 0,
      time = 0,
      playing = false,
      visible = false,
      stopped = false,
      pointer = null;
    const events = new AbortController();
    const listen = (target, name, handler) => target.addEventListener(name, handler, { signal: events.signal });
    let controls;
    let selection = 0;
    let first = true;
    function request() {
      if (!stopped && visible && !document.hidden && !frame) frame = requestAnimationFrame(draw);
    }
    function draw(now) {
      frame = 0;
      if (stopped || !visible || document.hidden) return;
      const dt = playing && last ? Math.min((now - last) / 1000, id === "licht" ? 0.125 : 0.05) : 0;
      last = now;
      time += dt;
      try {
        controls.frame(time, dt);
        renderer.render(scene, cam);
        if (playing) request();
      } catch (error) {
        stopped = true;
        onFailure(error);
      }
    }
    const resizer = new ResizeObserver(() => {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.65, Math.sqrt(2300000 / (w * h))));
      renderer.setSize(w, h, false);
      controls.resize?.(w, h);
      request();
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      request();
    });
    function dispose() {
      stopped = true;
      cancelAnimationFrame(frame);
      events.abort();
      visibility.disconnect();
      resizer.disconnect();
      controls?.dispose?.();
      scene.traverse((obj) => {
        obj.geometry?.dispose();
        obj.material?.map?.dispose();
        obj.material?.dispose();
      });
      renderer.dispose();
    }
    try {
      controls = create({
        cam,
        scene,
        renderer,
        rand,
        fit,
        clamp,
        onPick: (index, zoom) => {
          selection = index;
          onPick(index, zoom);
        },
      });
      renderer.debug.onShaderError = () => {
        stopped = true;
        onFailure(new Error("Shader unavailable"));
      };
      resizer.observe(canvas);
      visibility.observe(canvas);
    } catch (error) {
      dispose();
      throw error;
    }
    listen(document, "visibilitychange", () => {
      last = 0;
      request();
    });
    listen(canvas, "webglcontextlost", () => {
      stopped = true;
      onFailure(new Error("WebGL context lost"));
    });
    function point(event) {
      const rect = canvas.getBoundingClientRect();
      return {
        x: ((event.clientX - rect.left) * 2) / rect.width - 1,
        y: 1 - ((event.clientY - rect.top) * 2) / rect.height,
      };
    }
    listen(canvas, "pointerdown", (event) => {
      if (pointer || event.button !== 0) return;
      pointer = { id: event.pointerId, ...point(event) };
      canvas.setPointerCapture(event.pointerId);
      controls.down?.(pointer);
      request();
    });
    listen(canvas, "pointermove", (event) => {
      if (event.pointerId !== pointer?.id) return;
      const p = point(event);
      controls.drag(p, p.x - pointer.x, p.y - pointer.y);
      Object.assign(pointer, p);
      request();
    });
    listen(canvas, "pointerup", (event) => {
      if (event.pointerId !== pointer?.id) return;
      controls.up?.(point(event));
      pointer = null;
      request();
    });
    listen(canvas, "lostpointercapture", () => {
      pointer = null;
    });
    listen(canvas, "keydown", (event) => {
      const x = Number(event.key === "ArrowRight") - Number(event.key === "ArrowLeft");
      const y = Number(event.key === "ArrowUp") - Number(event.key === "ArrowDown");
      if (id === "muster" && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        controls.down({ x: 0, y: 0 });
      } else if (id !== "muster" && (x || y)) {
        event.preventDefault();
        controls.drag({}, x * 0.06, y * 0.06);
      } else return;
      request();
    });
    return {
      dispose,
      update(next) {
        if (id === "licht" && first && !next.playing) time = 6.5;
        first=false;
        if (playing !== next.playing) last = 0;
        playing = next.playing;
        if (next.selection !== selection) {
          selection = next.selection;
          controls.select?.(selection);
        }
        controls.adjust(next.amount);
        request();
      },
    };
  };
}
