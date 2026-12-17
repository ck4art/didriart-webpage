import * as T from "three";
import land from "./land.json";
export default function createScene({ cam, scene, rand, clamp, onPick }) {
  const sites = [
    [36.07, 120.38],
    [29.12, 110.48],
    [29.56, 106.55],
  ];
  const R = 2,
    rad = Math.PI / 180,
    seed = rand(184);
  const sphere = (lat, lon, r = R) =>
    new T.Vector3(
      r * Math.cos(lat * rad) * Math.sin(lon * rad),
      r * Math.sin(lat * rad),
      r * Math.cos(lat * rad) * Math.cos(lon * rad),
    );
  const world = new T.Group();
  scene.add(world);
  const cn = document.createElement("canvas");
  cn.width = 2048;
  cn.height = 1024;
  const g = cn.getContext("2d");
  g.fillStyle = "#0b2338";
  g.fillRect(0, 0, 2048, 1024);
  for (let polygon of land) {
    g.beginPath();
    for (let loop of polygon) {
      for (let i = 0; i < loop.length; i++) {
        const [lon, lat] = loop[i];
        g[i ? "lineTo" : "moveTo"](((lon + 180) / 360) * 2048, ((90 - lat) / 180) * 1024);
      }
      g.closePath();
    }
    g.fillStyle = "#387480";
    g.fill("evenodd");
    g.strokeStyle = "#8cd5d2";
    g.lineWidth = 1.6;
    g.stroke();
  }
  for (let y = 0; y < 1024; y += 4)
    for (let x = 0; x < 2048; x += 4) {
      g.fillStyle = "rgba(186,250,251," + (0.055 + seed() * 0.25) + ")";
      g.fillRect(x, y, 2, 2);
    }
  g.strokeStyle = "#b8dad83d";
  g.lineWidth = 0.85;
  g.beginPath();
  for (let x = 0; x < 2048; x += 2048 / 36) {
    g.moveTo(x, 0);
    g.lineTo(x, 1024);
    g.moveTo(0, x);
    g.lineTo(2048, x);
  }
  g.stroke();
  const tex = new T.CanvasTexture(cn);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  const earth = new T.Mesh(
    new T.SphereGeometry(R, 128, 96),
    new T.MeshStandardMaterial({ map: tex, roughness: 0.88 }),
  );
  earth.rotation.y = -Math.PI * 0.5;
  world.add(earth);
  const sun = new T.DirectionalLight(0xffedcd, 3.8);
  sun.position.set(-5, 6, 4);
  scene.add(sun, new T.AmbientLight(0xaccaff, 0.48));
  const aura = new T.Mesh(
    new T.SphereGeometry(2.004, 128, 96),
    new T.ShaderMaterial({
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      vertexShader: `
 varying float glow;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);glow=pow(1.-clamp(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)),0.,1.),3.8);gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying float glow;void main(){gl_FragColor=vec4(.34,.82,1.,glow*.91);}`,
    }),
  );
  world.add(aura);
  const points = sites.map(([lat, lon]) => sphere(lat, lon, 2.025));
  const dots = points.map((p) => {
    const dot = new T.Mesh(new T.SphereGeometry(0.024, 20, 16), new T.MeshBasicMaterial({ color: 0xffae6b }));
    dot.position.copy(p);
    world.add(dot);
    return dot;
  });
  const halo = new T.Mesh(
    new T.RingGeometry(0.045, 0.054, 48),
    new T.MeshBasicMaterial({ color: 0xffc28a, side: T.DoubleSide }),
  );
  world.add(halo);
  let routes = [];
  for (let i = 0; i < 2; i++) {
    let a = points[i],
      b = points[i + 1],
      arc = new T.QuadraticBezierCurve3(a, a.clone().lerp(b, 0.5).setLength(2.14), b);
    routes.push(arc);
    const track = new T.Mesh(
      new T.TubeGeometry(arc, 40, 0.005, 6, false),
      new T.MeshBasicMaterial({ color: 0xffb662 }),
    );
    world.add(track);
  }
  const ship = new T.Mesh(new T.SphereGeometry(0.015, 16, 16), new T.MeshBasicMaterial({ color: 0xffffff }));
  world.add(ship);
  const geo = new T.BufferGeometry(),
    pts = [];
  for (let i = 0; i < 2100; i++) pts.push((seed() - 0.5) * 25, (seed() - 0.5) * 18, -seed() * 11);
  geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
  scene.add(new T.Points(geo, new T.PointsMaterial({ color: 0x75bce3, size: 0.013 })));
  let lat = 32,
    lon = 114,
    zoom = 8;
  function show(i, center = true) {
    if (center) {
      [lat, lon] = sites[i];
      zoom = 62;
      onPick(i, zoom);
    }
    halo.position.copy(points[i]);
    halo.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), points[i].clone().normalize());
    dots.forEach((dot, j) => dot.material.color.setHex(i === j ? 0xffffe0 : 0xff8a4c));
  }
  show(0, false);
  const pointer = new T.Raycaster();
  let moved = 0;
  return {
    select: show,
    adjust(value) {
      zoom = value;
    },
    down() {
      moved = 0;
    },
    drag(p, x, y) {
      lon -= x * (90 - zoom * 0.7);
      lat = clamp(lat - y * (65 - zoom * 0.45), -85, 85);
      moved += Math.abs(x) + Math.abs(y);
    },
    up(p) {
      if (moved > 0.03) return;
      pointer.setFromCamera(p, cam);
      let h = pointer.intersectObjects(dots)[0];
      if (h && h.distance < (pointer.intersectObject(earth)[0]?.distance || 100)) show(dots.indexOf(h.object));
    },
    frame(t) {
      world.rotation.set(lat * rad, -lon * rad, 0, "XYZ");
      let a = (t * 0.33) % 2;
      ship.position.copy(routes[Math.floor(a)].getPoint(a % 1));
      halo.scale.setScalar(1 + 0.26 * Math.sin(t * 3));
      cam.position.z = 2.65 + 4.55 * (1 - zoom * 0.01) * Math.max(1, 1.1 / cam.aspect);
    },
  };
}
