import * as T from "three";
export default function createScene({ cam, scene, rand, fit, clamp }) {
  // Periodic Gray-Scott system, explicit time steps and a nine-point Laplacian.
  const N = 152,
    size = N * N,
    seed = rand(758);
  let a = new Float32Array(size),
    b = new Float32Array(size),
    na = new Float32Array(size),
    nb = new Float32Array(size);
  let feed = 0.035,
    kill = 0.062;
  function paint(u, v, r = 4) {
    let x = Math.round(u * N),
      y = Math.round(v * N);
    for (let j = -r; j <= r; j++)
      for (let i = -r; i <= r; i++) {
        if (i * i + j * j > r * r) continue;
        let k = ((y + j + N) % N) * N + ((x + i + N) % N);
        a[k] = 0.22;
        b[k] = 0.82;
      }
  }
  function advance(count) {
    for (let f = 0; f < count; f++) {
      for (let y = 0; y < N; y++) {
        const row = y * N,
          above = y === 0 ? N * (N - 1) : row - N,
          below = y === N - 1 ? 0 : row + N;
        for (let x = 0; x < N; x++) {
          let k = row + x,
            l = x === 0 ? N - 1 : x - 1,
            r = x === N - 1 ? 0 : x + 1;
          let A = a[k],
            B = b[k],
            R = A * B * B;
          let la =
            0.2 * (a[row + l] + a[row + r] + a[above + x] + a[below + x]) +
            0.05 * (a[above + l] + a[above + r] + a[below + l] + a[below + r]) -
            A;
          let lb =
            0.2 * (b[row + l] + b[row + r] + b[above + x] + b[below + x]) +
            0.05 * (b[above + l] + b[above + r] + b[below + l] + b[below + r]) -
            B;
          na[k] = A + 0.95 * (la - R + feed * (1 - A));
          nb[k] = B + 0.95 * (0.5 * lb + R - (kill + feed) * B);
        }
      }
      let tmp = a;
      a = na;
      na = tmp;
      tmp = b;
      b = nb;
      nb = tmp;
    }
  }
  function seedField() {
    a.fill(1);
    b.fill(0);
    for (let i = 0; i < 62; i++) paint(seed(), seed(), 2 + Math.floor(seed() * 4));
    advance(680);
  }
  seedField();
  const field = new T.DataTexture(new Uint8Array(size), N, N, T.RedFormat);
  field.minFilter = field.magFilter = T.LinearFilter;
  const material = new T.ShaderMaterial({
    uniforms: { field: { value: field }, relief: { value: 0.56 } },
    side: T.DoubleSide,
    vertexShader: `
 varying vec2 p;varying vec3 view;uniform sampler2D field;uniform float relief;
 void main(){p=uv;vec3 pos=position;float val=texture2D(field,p).r;pos.z+=val*relief+.11*cos(pos.x*1.8)*sin(pos.y*1.7);vec4 mv=modelViewMatrix*vec4(pos,1.);view=mv.xyz;gl_Position=projectionMatrix*mv;}
 `,
    fragmentShader: `
 varying vec2 p;varying vec3 view;uniform sampler2D field;
 void main(){
 float r=length(p-.5);if(r>.485)discard;
 vec3 n=normalize(cross(dFdx(view),dFdy(view)));
 float c=texture2D(field,p).r;
 vec3 key=normalize(vec3(-.48,.63,.54)),v=normalize(-view);
 float k=max(0.,dot(n,key)),rim=pow(1.-abs(dot(n,v)),2.);
 float spec=pow(max(0.,dot(n,normalize(key+v))),24.);
 vec3 col=mix(vec3(.028,.095,.15),vec3(.11,.68,.67),smoothstep(.0,.44,c));
 col=mix(col,vec3(1.,.51,.21),smoothstep(.34,.72,c));
 col=mix(col,vec3(1.,.86,.52),smoothstep(.65,.97,c));
 gl_FragColor=vec4(col*(.47+.66*k)+spec*.44+rim*vec3(.16,.29,.46),1.);
 }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(4.6, 4.6, 246, 246), material);
  scene.add(mesh);
  mesh.rotation.x = -0.44;
  mesh.rotation.z = -0.24;
  const pointer = new T.Raycaster(),
    base = new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial());
  base.position.z = 0.19;
  mesh.add(base);
  base.visible = false;
  function dab(p) {
    pointer.setFromCamera(p, cam);
    const uv = pointer.intersectObject(base)[0]?.uv;
    if (uv) paint(uv.x, uv.y, 5);
  }
  function select(i) {
    [feed, kill] = [
      [0.035, 0.062],
      [0.0367, 0.0649],
      [0.029, 0.057],
    ][i];
    seedField();
  }
  let remain = 0;
  return {
    select,
    adjust(value) {
      material.uniforms.relief.value = value / 100;
    },
    resize() {
      fit(7.62, 1.12);
    },
    down: dab,
    drag: dab,
    frame(t, dt) {
      remain += dt * 180;
      let count = Math.floor(remain);
      remain -= count;
      if (count) advance(count);
      for (let i = 0; i < size; i++) field.image.data[i] = clamp(b[i] * 1.86) * 255;
      field.needsUpdate = true;
      mesh.rotation.z = -0.24 + 0.12 * Math.sin(t * 0.3);
    },
    dispose() {
      field.dispose();
    },
  };
}
