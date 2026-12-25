/* The home page's glass cube. Four small worlds take turns inside it: a temple town, a boat at sea, an elephant under an old tree, and a kite over the mountains. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const KITE_POINTS = [
  [
    [
      [4.15, 44.3],
      [-22.1, 28.33],
      [-22.18, 27.69],
      [-21.89, 27.18],
      [-21.31, 26.91],
      [-15.06, 27.19],
      [-10.29, 27.08],
      [-5.51, 26.68],
      [0.33, 25.75],
      [0.96, 25.88],
      [1.43, 26.5],
      [5.58, 43.17],
      [5.5, 43.87],
      [4.92, 44.36],
    ],
  ],
  [
    [
      [6.61, 24.27],
      [16.9, 20.3],
      [21.16, 18.16],
      [26.55, 14.97],
      [27.31, 14.99],
      [27.84, 15.54],
      [27.77, 16.42],
      [12.26, 42.23],
      [11.58, 42.7],
      [10.89, 42.57],
      [10.45, 42.02],
      [6.26, 25.22],
    ],
  ],
  [
    [
      [-1.81, 21.07],
      [-10.51, 22.09],
      [-19.5, 22.02],
      [-24.14, 21.57],
      [-31.17, 20.39],
      [-33.96, 19.75],
      [-34.57, 19.02],
      [-34.46, 18.32],
      [-11.99, -20.22],
      [-11.38, -20.69],
      [-10.62, -20.58],
      [-10.16, -19.96],
      [-0.27, 19.7],
      [-0.59, 20.7],
    ],
  ],
  [
    [
      [34.12, 1.22],
      [34.59, 2.12],
      [34.07, 2.99],
      [28.44, 7.55],
      [22.65, 11.51],
      [18.73, 13.79],
      [12.75, 16.68],
      [6.58, 18.98],
      [5.65, 19.24],
      [5.03, 19.1],
      [4.58, 18.49],
      [-5.31, -21.17],
      [-5.19, -21.93],
      [-4.57, -22.38],
      [-3.81, -22.26],
    ],
  ],
  [
    [
      [-9.04, -29.23],
      [-9.75, -28.66],
      [-10.64, -28.83],
      [-23.25, -37.57],
      [-23.66, -38.31],
      [-23.47, -39.06],
      [-22.83, -39.5],
      [-3.29, -44.37],
      [-2.4, -44.21],
      [-1.97, -43.64],
      [-2.01, -42.87],
    ],
  ],
];
const KITE = KITE_POINTS.map((rs) => new THREE.Shape(rs[0].map((p) => new THREE.Vector2(...p))));
const V = (x, y, z) => new THREE.Vector3(x, y, z),
  cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)),
  mix = (a, b, k) => a + (b - a) * k,
  io = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2),
  back = (x) => 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2);
const rnd = (s) => () => (s = (s * 16807) % 2147483647) / 2147483647;
const M = (c, o = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.6, metalness: 0, ...o });
const mesh = (g, m, p, sh = 1) => {
  const o = new THREE.Mesh(g, m);
  if (p) o.position.set(...p);
  o.castShadow = !!sh;
  o.receiveShadow = true;
  return o;
};
const G = (...c) => {
  const g = new THREE.Group();
  c.forEach((x) => g.add(x));
  return g;
};
const kiteShapes = () => KITE;
function surf(f, nu, nv) {
  const p = [],
    ix = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) p.push(...f(i / nu, j / nv));
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i,
        b = a + 1,
        c = a + nu + 1,
        d = c + 1;
      ix.push(a, b, c, b, d, c);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  g.setIndex(ix);
  g.computeVertexNormals();
  return g;
}
const H = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  },
  N = (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      u = x - i,
      v = y - j,
      a = u * u * (3 - 2 * u),
      b = v * v * (3 - 2 * v);
    return mix(mix(H(i, j), H(i + 1, j), a), mix(H(i, j + 1), H(i + 1, j + 1), a), b);
  },
  F = (x, y) =>
    N(x, y) * 0.5 + N(x * 2.1, y * 2.1) * 0.27 + N(x * 4.3, y * 4.3) * 0.15 + N(x * 8.7, y * 8.7) * 0.08;
function tex(fn, S = 256) {
  const c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d"),
    d = x.createImageData(S, S);
  for (let j = 0; j < S; j++)
    for (let i = 0; i < S; i++) {
      const q = fn(i / S, j / S),
        k = (j * S + i) * 4;
      d.data[k] = q[0];
      d.data[k + 1] = q[1];
      d.data[k + 2] = q[2];
      d.data[k + 3] = 255;
    }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 8;
  return t;
}
const lerpC = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
const woodT = (a, b, s = 1) =>
  tex((u, v) => {
    const w = F(u * 2.2 * s + 3, v * 0.7) * 9 + u * 13 * s,
      r = Math.abs((w % 1) - 0.5) * 2,
      f = N(u * 130, v * 5) * 0.35;
    return lerpC(a, b, cl(r * 0.75 + f * 0.6));
  });
function studio(r, boxes, base = "#777") {
  const s = new THREE.Scene();
  s.background = new THREE.Color(base);
  boxes.forEach(([c, i, w, h, p]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(i), side: 2 }),
    );
    m.position.set(...p);
    m.lookAt(0, 0, 0);
    s.add(m);
  });
  const g = new THREE.PMREMGenerator(r),
    t = g.fromScene(s, 0.02).texture;
  g.dispose();
  return t;
}
const gradT = (st, rad) => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 576;
  const x = c.getContext("2d"),
    g = rad ? x.createRadialGradient(...rad) : x.createLinearGradient(0, 0, 0, 576);
  st.forEach(([o, k]) => g.addColorStop(o, k));
  x.fillStyle = g;
  x.fillRect(0, 0, 1024, 576);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
};
function key(sc, c, i, p, s, R = 5) {
  const l = new THREE.DirectionalLight(c, i);
  l.position.set(...p);
  l.castShadow = true;
  l.shadow.mapSize.set(s, s);
  l.shadow.radius = R;
  l.shadow.bias = -0.0004;
  l.shadow.normalBias = 0.02;
  Object.assign(l.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 0.5, far: 22 });
  sc.add(l);
  return l;
}
const gold = () => M("#FFC247", { metalness: 1, roughness: 0.3, envMapIntensity: 1.35 }),
  kiteCols = ["#F97316", "#EC4899", "#FFC21A", "#2F7BF6", "#22B455"];
function kiteMesh(size, mats) {
  const g = new THREE.Group();
  kiteShapes().forEach((s, i) => {
    const e = new THREE.ExtrudeGeometry(s, {
      depth: 4,
      bevelEnabled: true,
      bevelThickness: 1.2,
      bevelSize: 0.8,
      bevelSegments: 3,
    });
    e.translate(0, 0, -2);
    g.add(mesh(e, mats[i % mats.length]));
  });
  g.scale.setScalar(size / 100);
  return g;
}
function tower(h, r, m, g) {
  const o = new THREE.Group(),
    pr = (v) => Math.pow(1 - v, 0.62) * 0.8 + 0.2 * (1 - v) + 0.13;
  const body = surf(
    (u, v) => {
      const a = u * Math.PI * 2,
        c = Math.cos(a),
        s = Math.sin(a),
        q = Math.pow(Math.pow(Math.abs(c), 5) + Math.pow(Math.abs(s), 5), -1 / 5),
        rib = 1 + 0.055 * Math.cos(a * 12) + (v < 0.96 ? 0.02 * Math.sign(Math.sin(v * Math.PI * 30)) : 0),
        R = r * pr(v) * q * rib * 0.9;
      return [-c * R, v * h, s * R];
    },
    96,
    60,
  );
  o.add(mesh(body, m));
  const am = surf(
    (u, v) => {
      const a = u * Math.PI * 2,
        b = v * Math.PI,
        R = r * 0.27 * (1 + 0.09 * Math.cos(a * 14)) * Math.sin(b);
      return [-Math.cos(a) * R, h + r * 0.05 - Math.cos(b) * r * 0.1, Math.sin(a) * R];
    },
    70,
    14,
  );
  o.add(mesh(am, m));
  const kal = new THREE.LatheGeometry(
    [
      [0, 0],
      [0.1, 0.01],
      [0.14, 0.09],
      [0.09, 0.17],
      [0.045, 0.19],
      [0.07, 0.23],
      [0.03, 0.27],
      [0, 0.38],
    ].map((p) => new THREE.Vector2(p[0] * r * 1.2, p[1] * r * 1.3)),
    20,
  );
  o.add(mesh(kal, g, [0, h + r * 0.14, 0]));
  return o;
}
function flag(c, s) {
  const g = new THREE.PlaneGeometry(0.26 * s, 0.15 * s, 8, 2);
  g.translate(0.13 * s, 0, 0);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) * (1 - p.getX(i) / (0.3 * s)));
  const b = p.array.slice(),
    m = mesh(g, M(c, { side: 2, roughness: 0.7 }));
  m.userData.tick = (t) => {
    for (let i = 0; i < p.count; i++) {
      const x = b[i * 3];
      p.setZ(i, (Math.sin((x * 22) / s - t * 6) * 0.035 * s * x) / (0.26 * s));
    }
    p.needsUpdate = true;
  };
  return m;
}
function worlds() {
  const S = 1.13,
    R = rnd(11),
    slab = (c, h = 0.16, o) =>
      mesh(new RoundedBoxGeometry(S * 2, h, S * 2, 4, 0.05), M(c, { roughness: 0.8, ...o }), [0, h / 2, 0]);
  const W = [];
  const bush = (x, z, r, c) => {
    const g = new THREE.Group();
    for (let i = 0; i < 7; i++)
      g.add(
        mesh(new THREE.IcosahedronGeometry(r * (0.5 + R() * 0.35), 2), M(c, { roughness: 0.85 }), [
          (R() - 0.5) * r * 1.3,
          r * (0.35 + R() * 0.6),
          (R() - 0.5) * r * 1.3,
        ]),
      );
    g.position.set(x, 0.15, z);
    return g;
  };
  {
    /* temple town at dusk */ const g = new THREE.Group(),
      st = M("#F0B27A", { roughness: 0.7 }),
      st2 = M("#E08E55", { roughness: 0.7 }),
      gd = gold();
    g.add(slab("#C96F3B"));
    [
      [1.86, 0.1],
      [1.62, 0.1],
      [1.4, 0.1],
    ].forEach(([w, h], i) =>
      g.add(mesh(new RoundedBoxGeometry(w, h, w * 0.82, 2, 0.02), st2, [0, 0.21 + i * 0.1, -0.06])),
    );
    const T = [
      [1.25, 0.44, 0, -0.3],
      [0.72, 0.26, -0.5, -0.26],
      [0.72, 0.26, 0.5, -0.26],
      [0.5, 0.2, -0.36, 0.12],
      [0.5, 0.2, 0.36, 0.12],
    ];
    T.forEach(([h, r, x, z], i) => {
      const b = new THREE.Group();
      b.add(mesh(new RoundedBoxGeometry(r * 1.95, 0.24, r * 1.95, 2, 0.02), st, [0, 0.12, 0]));
      const t = tower(h, r, i % 2 ? st2 : st, gd);
      t.position.y = 0.23;
      b.add(t);
      b.position.set(x, 0.46, z);
      g.add(b);
      if (i < 3) {
        const f = flag("#F2541B", i ? 0.8 : 1.25);
        const pole = mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.34, 6), gd, [
          0,
          h + 0.62 * (i ? 0.7 : 1) + 0.13,
          0,
        ]);
        f.position.set(0, h + 0.62 * (i ? 0.7 : 1) + 0.23, 0);
        b.add(pole, f);
      }
    });
    const door = mesh(
      new RoundedBoxGeometry(0.24, 0.36, 0.05, 3, 0.02),
      new THREE.MeshBasicMaterial({ color: new THREE.Color("#FFC04D").multiplyScalar(1.4) }),
      [0, 0.64, 0.155],
      0,
    );
    const hall = G(mesh(new RoundedBoxGeometry(0.7, 0.07, 0.46, 2, 0.02), st2, [0, 0.9, 0.36]));
    for (const x of [-0.29, -0.12, 0.12, 0.29])
      hall.add(mesh(new THREE.CylinderGeometry(0.028, 0.036, 0.42, 12), st, [x, 0.67, 0.54]));
    g.add(door, hall);
    for (let i = 0; i < 4; i++)
      g.add(
        mesh(new RoundedBoxGeometry(0.5, 0.08, 0.1, 2, 0.015), st, [0, 0.42 - i * 0.075, 0.6 + i * 0.09]),
      );
    [
      [-0.9, 0.75, 0.17],
      [0.92, 0.7, 0.19],
      [-0.93, -0.86, 0.2],
      [0.92, -0.88, 0.2],
    ].forEach((a) => g.add(bush(a[0], a[1], a[2], "#3E8E4B")));
    for (const x of [-0.62, 0.62]) {
      const d = mesh(
        new THREE.SphereGeometry(0.035, 12, 8),
        new THREE.MeshBasicMaterial({ color: "#FFD45E" }),
        [x, 0.3, 0.86],
        0,
      );
      g.add(mesh(new THREE.CylinderGeometry(0.06, 0.035, 0.1, 16), gd, [x, 0.21, 0.86]), d);
    }
    W.push(g);
  }
  {
    /* sea */ const g = new THREE.Group(),
      w = new THREE.BoxGeometry(S * 2, 0.44, S * 2, 46, 1, 46);
    w.translate(0, 0.22, 0);
    const p = w.attributes.position,
      b = p.array.slice(),
      wave = (x, z, t) =>
        Math.sin(x * 3.1 + t * 1.5) * 0.055 +
        Math.sin(z * 4.0 - t * 1.2 + x) * 0.045 +
        Math.sin((x + z) * 7 + t * 2) * 0.014;
    const sea = mesh(
      w,
      M("#0A86A8", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.1 }),
    );
    sea.userData.tick = (t) => {
      for (let i = 0; i < p.count; i++)
        if (b[i * 3 + 1] > 0.4) p.setY(i, b[i * 3 + 1] + wave(b[i * 3], b[i * 3 + 2], t));
      p.needsUpdate = true;
      w.computeVertexNormals();
    };
    g.add(sea);
    const wd = M("#fff", { map: woodT([120, 62, 28], [196, 120, 62]), roughness: 0.55 }),
      boat = new THREE.Group(),
      hull = surf(
        (u, v) => {
          const x = (u - 0.5) * 2,
            k = Math.pow(1 - Math.pow(Math.abs(x), 2.6), 0.7),
            a = (v - 0.5) * Math.PI,
            rise = Math.pow(Math.abs(x), 2.4) * 0.3;
          return [x * 0.66, -Math.cos(a) * 0.24 * k + rise, Math.sin(a) * 0.25 * k];
        },
        48,
        18,
      );
    wd.side = 2;
    boat.add(mesh(hull, wd));
    for (const x of [-0.28, 0, 0.28])
      boat.add(mesh(new THREE.BoxGeometry(0.07, 0.025, 0.42), wd, [x, -0.02, 0]));
    boat.add(mesh(new THREE.CylinderGeometry(0.018, 0.026, 1.28, 10), wd, [0.02, 0.52, 0]));
    const sail = (c) => (y0, y1, w0, w1) =>
      mesh(
        surf(
          (u, v) => {
            const y = mix(y0, y1, v),
              ww = mix(w0, w1, v);
            return [0.05 + Math.sin(u * Math.PI) * 0.17 * (1 - 0.3 * v), y, (u - 0.5) * ww];
          },
          20,
          8,
        ),
        M(c, { side: 2, roughness: 0.75 }),
      );
    [
      ["#F97316", 0.26, 0.47, 0.86, 0.8],
      ["#FFF1DA", 0.47, 0.68, 0.8, 0.7],
      ["#F97316", 0.68, 0.89, 0.7, 0.57],
      ["#FFF1DA", 0.89, 1.08, 0.57, 0.42],
    ].forEach(([c, ...a]) => boat.add(sail(c)(...a)));
    const bf = flag("#EC4899", 0.9);
    bf.position.set(0.02, 1.14, 0);
    boat.add(bf);
    boat.position.set(-0.05, 0.62, -0.1);
    boat.rotation.y = 0.95;
    boat.scale.setScalar(1.22);
    boat.userData.tick = (t) => {
      boat.position.y = 0.62 + wave(-0.05, -0.1, t) * 1.1;
      boat.rotation.z = Math.sin(t * 1.3) * 0.07;
      boat.rotation.x = Math.cos(t * 1.05) * 0.07;
    };
    g.add(boat);
    const fm = M("#FFB52E", { metalness: 0.85, roughness: 0.25 }),
      fish = G(
        mesh(
          (() => {
            const s = new THREE.SphereGeometry(0.15, 24, 16);
            s.scale(1, 0.55, 0.34);
            return s;
          })(),
          fm,
        ),
      );
    const tl = mesh(new THREE.ConeGeometry(0.09, 0.14, 4), fm, [-0.19, 0, 0]);
    tl.rotation.z = -Math.PI / 2;
    tl.scale.z = 0.3;
    fish.add(tl);
    fish.userData.tick = (t) => {
      const u = (t * 0.42) % 1;
      fish.position.set(-0.55 + u * 1.05, 0.36 + Math.sin(cl(u / 0.8) * Math.PI) * 0.62 - 0.18, 0.78);
      fish.rotation.z = Math.cos(cl(u / 0.8) * Math.PI) * 1.0;
      fish.visible = u < 0.85;
    };
    g.add(fish);
    W.push(g);
  }
  {
    /* the old tree and the elephant */ const g = new THREE.Group();
    g.add(slab("#5FA04E"));
    const gm = M("#74B95C", { roughness: 0.9 }),
      mound = surf(
        (u, v) => {
          const x = (u - 0.5) * 2 * S * 0.98,
            z = (v - 0.5) * -2 * S * 0.98,
            e = Math.min(1, (S - Math.max(Math.abs(x), Math.abs(z))) * 3.2);
          return [x, 0.14 + e * (0.1 + F(x * 1.3 + 5, z * 1.3) * 0.16), z];
        },
        40,
        40,
      );
    g.add(mesh(mound, gm));
    const bk = M("#fff", { map: woodT([82, 50, 32], [140, 92, 60], 2), roughness: 0.9 }),
      tree = new THREE.Group(),
      limb = (a, r0, r1) => {
        const c = new THREE.CatmullRomCurve3(a.map((p) => V(...p))),
          n = 26;
        return mesh(
          surf(
            (u, v) => {
              const p = c.getPoint(v),
                q = c.getTangent(v),
                s = V(0, 0, 1).cross(q).normalize(),
                e = q.clone().cross(s),
                A = u * Math.PI * 2,
                rr = mix(r0, r1, Math.sqrt(v)) * (1 + 0.13 * Math.cos(A * 5 + v * 3));
              return [
                p.x + (s.x * Math.cos(A) + e.x * Math.sin(A)) * rr,
                p.y + (s.y * Math.cos(A) + e.y * Math.sin(A)) * rr,
                p.z + (s.z * Math.cos(A) + e.z * Math.sin(A)) * rr,
              ];
            },
            20,
            n,
          ),
          bk,
        );
      };
    bk.side = 2;
    tree.add(
      limb(
        [
          [0, 0, 0],
          [0.04, 0.35, 0],
          [-0.04, 0.7, 0.02],
          [0.02, 1.05, 0],
        ],
        0.24,
        0.08,
      ),
      limb(
        [
          [0, 0.45, 0],
          [-0.22, 0.72, 0.05],
          [-0.46, 0.95, 0.08],
        ],
        0.1,
        0.04,
      ),
      limb(
        [
          [0, 0.5, 0],
          [0.25, 0.78, -0.05],
          [0.5, 0.98, 0.02],
        ],
        0.1,
        0.04,
      ),
      limb(
        [
          [0, 0.55, 0],
          [0.03, 0.8, 0.24],
          [0.05, 1, 0.42],
        ],
        0.09,
        0.04,
      ),
    );
    const lf = new THREE.InstancedMesh(
        (() => {
          const s = new THREE.SphereGeometry(0.075, 8, 6);
          s.scale(1, 0.42, 0.72);
          return s;
        })(),
        M("#fff", { roughness: 0.6 }),
        1300,
      ),
      d = new THREE.Object3D(),
      co = new THREE.Color(),
      cs = ["#2F8F46", "#3FA653", "#66BE55", "#1F7A3E", "#8FCF5A"],
      bl = [
        [0, 1.32, 0, 0.5],
        [-0.46, 1.12, 0.08, 0.38],
        [0.48, 1.14, 0, 0.4],
        [0.05, 1.12, 0.42, 0.36],
        [0.0, 1.14, -0.4, 0.38],
      ];
    for (let i = 0; i < 1300; i++) {
      const q = bl[i % 5],
        a = R() * 6.283,
        z = R() * 2 - 1,
        s = Math.sqrt(1 - z * z),
        r = q[3] * (0.8 + R() * 0.25);
      d.position.set(q[0] + Math.cos(a) * s * r, q[1] + z * r * 0.72, q[2] + Math.sin(a) * s * r);
      d.rotation.set(R() * 6, R() * 6, R() * 6);
      d.scale.setScalar(0.8 + R() * 0.7);
      d.updateMatrix();
      lf.setMatrixAt(i, d.matrix);
      lf.setColorAt(i, co.set(cs[(R() * 5) | 0]));
    }
    lf.castShadow = lf.receiveShadow = true;
    tree.add(lf);
    bl.forEach((q) => {
      const s = mesh(new THREE.IcosahedronGeometry(q[3] * 0.86, 3), M("#256F3A", { roughness: 0.9 }), [
        q[0],
        q[1],
        q[2],
      ]);
      s.scale.y = 0.72;
      tree.add(s);
    });
    tree.position.set(-0.2, 0.24, -0.3);
    tree.scale.setScalar(1.07);
    g.add(tree);
    const em = M("#8D93A8", { roughness: 0.75 }),
      el = new THREE.Group(),
      E = (x, y, z, a, b, c, m = em) => {
        const s = mesh(new THREE.SphereGeometry(1, 28, 20), m, [x, y, z]);
        s.scale.set(a, b, c);
        el.add(s);
        return s;
      };
    E(0, 0.34, 0, 0.27, 0.21, 0.2);
    E(0.29, 0.43, 0, 0.145, 0.15, 0.135);
    const ears = [1, -1].map((s) => {
      const e = E(0.23, 0.43, s * 0.145, 0.1, 0.125, 0.022);
      e.rotation.y = s * 0.55;
      return e;
    });
    for (const x of [-0.15, 0.15])
      for (const z of [-0.1, 0.1]) {
        el.add(mesh(new THREE.CylinderGeometry(0.062, 0.07, 0.26, 16), em, [x, 0.13, z]));
      }
    const trk = new THREE.Mesh(new THREE.BufferGeometry(), em);
    trk.castShadow = true;
    el.add(trk);
    for (const s of [1, -1]) {
      const tk = mesh(new THREE.ConeGeometry(0.018, 0.15, 10), M("#FFF6E4", { roughness: 0.3 }), [
        0.42,
        0.32,
        s * 0.065,
      ]);
      tk.rotation.z = -2.1;
      el.add(tk);
      E(0.405, 0.47, s * 0.075, 0.014, 0.014, 0.014, M("#20160F", { roughness: 0.2 }));
    }
    E(-0.01, 0.44, 0, 0.17, 0.135, 0.206, M("#D93A2B", { roughness: 0.6 }));
    const hem = mesh(new THREE.TorusGeometry(0.19, 0.012, 8, 40), gold(), [-0.01, 0.4, 0]);
    hem.rotation.x = Math.PI / 2;
    hem.scale.set(0.93, 1.12, 1);
    el.add(hem);
    E(0.34, 0.55, 0, 0.07, 0.045, 0.08, gold());
    el.position.set(0.38, 0.27, 0.55);
    el.rotation.y = -0.1;
    el.scale.setScalar(1.35);
    el.userData.tick = (t) => {
      const k = Math.sin(t * 1.1) * 0.5 + 0.5,
        c = new THREE.CatmullRomCurve3([
          V(0.4, 0.42, 0),
          V(0.49, 0.32, 0),
          V(0.51 + k * 0.05, 0.18 + k * 0.08, 0),
          V(0.56 + k * 0.08, 0.1 + k * 0.2, 0),
        ]);
      trk.geometry.dispose();
      trk.geometry = new THREE.TubeGeometry(c, 18, 0.042, 10);
      ears.forEach((e, i) => (e.rotation.y = (i ? -1 : 1) * (0.55 + Math.sin(t * 2.3) * 0.22)));
    };
    g.add(el);
    [
      [-0.85, 0.78, 0.15],
      [-0.55, 0.95, 0.1],
      [0.95, -0.7, 0.17],
    ].forEach((a) => g.add(bush(...a, "#3F9A4C")));
    W.push(g);
  }
  {
    /* mountains and the kite */ const g = new THREE.Group();
    g.add(slab("#5B7FA6"));
    const mt = surf(
      (u, v) => {
        const x = (u - 0.5) * 2 * S * 0.99,
          z = (v - 0.5) * -2 * S * 0.99,
          pk = (a, b, h, w) => Math.max(0, h - Math.hypot(x - a, z - b) * w),
          e = Math.min(1, (S - Math.max(Math.abs(x), Math.abs(z))) * 5),
          y = Math.max(
            pk(-0.25, -0.35, 1.45, 1.35),
            pk(0.55, -0.55, 1.05, 1.3),
            pk(-0.85, -0.1, 0.72, 1.4),
            pk(0.35, 0.1, 0.52, 1.2),
          ),
          n = F(x * 3.2 + 9, z * 3.2);
        return [x, 0.14 + e * (0.06 + y * (0.72 + n * 0.5) + n * 0.05), z];
      },
      84,
      84,
    ).toNonIndexed();
    mt.computeVertexNormals();
    const p = mt.attributes.position,
      c = [],
      a = new THREE.Color();
    for (let i = 0; i < p.count; i += 3) {
      const y = (p.getY(i) + p.getY(i + 1) + p.getY(i + 2)) / 3,
        n = mt.attributes.normal.getY(i);
      a.set(
        y > 0.8 + N(p.getX(i) * 6, p.getZ(i) * 6) * 0.25
          ? "#FFFFFF"
          : y > 0.34
            ? n > 0.62
              ? "#8FA3C4"
              : "#6C80A8"
            : "#79B566",
      );
      for (let k = 0; k < 3; k++) c.push(a.r, a.g, a.b);
    }
    mt.setAttribute("color", new THREE.Float32BufferAttribute(c, 3));
    g.add(mesh(mt, M("#fff", { vertexColors: true, roughness: 0.8, flatShading: true })));
    const pm = M("#2E7D4F", { roughness: 0.85 });
    for (let i = 0; i < 26; i++) {
      const x = (R() - 0.5) * 2,
        z = 0.35 + R() * 0.65,
        h = 0.16 + R() * 0.14,
        t = G(
          mesh(new THREE.ConeGeometry(h * 0.42, h * 0.8, 9), pm, [0, h * 0.5, 0]),
          mesh(new THREE.ConeGeometry(h * 0.3, h * 0.62, 9), pm, [0, h * 0.88, 0]),
        );
      t.position.set(x, 0.2, z);
      g.add(t);
    }
    const cm = M("#fff", { roughness: 1 });
    [
      [-0.62, 1.02, 0.22, 1],
      [0.62, 0.92, 0.3, 0.8],
    ].forEach(([x, y, z, s], i) => {
      const q = G(
        ...[
          [0, 0, 0.13],
          [0.14, 0.02, 0.1],
          [-0.14, -0.01, 0.1],
          [0.05, 0.08, 0.1],
          [0.25, -0.02, 0.06],
        ].map((a) => mesh(new THREE.IcosahedronGeometry(a[2], 3), cm, [a[0], a[1], 0])),
      );
      q.scale.setScalar(s);
      q.position.set(x, y, z);
      q.userData.tick = (t) => (q.position.x = x + Math.sin(t * 0.5 + i * 2) * 0.14);
      g.add(q);
    });
    const kt = kiteMesh(
        0.62,
        kiteCols.map((c) => M(c, { roughness: 0.35, clearcoat: 0.6 })),
      ),
      ln = new THREE.Mesh(new THREE.BufferGeometry(), M("#FFF7EA", { roughness: 0.6 }));
    kt.userData.tick = (t) => {
      kt.position.set(0.3 + Math.sin(t * 0.9) * 0.13, 1.62 + Math.sin(t * 1.3) * 0.07, 0.5);
      kt.rotation.set(-0.12, 0.35 + Math.sin(t * 0.9) * 0.25, -0.18 + Math.sin(t * 1.1) * 0.13);
      ln.geometry.dispose();
      ln.geometry = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          kt.position.clone().add(V(-0.02, -0.02, 0)),
          V(0.15, 1.0, 0.72),
          V(-0.35, 0.45, 0.88),
          V(-0.5, 0.24, 0.9),
        ]),
        30,
        0.006,
        5,
      );
    };
    g.add(kt, ln);
    W.push(g);
  }
  return W;
}
function glass(sc, root, r, small) {
  sc.environment = studio(
    r,
    [
      ["#fff", 9, 5, 3, [-5, 5, 3]],
      ["#fff", 5, 1.2, 7, [6, 2, 2]],
      ["#FFE0C0", 2.2, 8, 3, [0, 1, 7]],
      ["#CFE4FF", 2.5, 8, 4, [0, 6, -5]],
      ["#fff", 7, 0.8, 6, [-6, 0, -2]],
    ],
    "#8FA6BE",
  );
  sc.background = gradT([
    [0, "#7FB6EA"],
    [0.45, "#B7D8F5"],
    [0.8, "#E8F3FC"],
    [1, "#FFFFFF"],
  ]);
  key(sc, "#FFEBD2", 2.6, [-4, 7, 5], small ? 1024 : 2048);
  const f = new THREE.DirectionalLight("#BFD9FF", 0.7);
  f.position.set(5, 2, 3);
  sc.add(f);
  const cube = new THREE.Group();
  root.add(cube);
  const W = worlds();
  W.forEach((g) => {
    g.position.y = -1.2;
    g.scale.setScalar([0.9, 1.03, 1.03, 1][W.indexOf(g)]);
    g.children.forEach((c) => (c.userData.s = c.scale.clone()));
    cube.add(g);
  });
  const gm = new THREE.MeshPhysicalMaterial({
    color: "#fff",
    roughness: 0.0,
    metalness: 0,
    transmission: 1,
    thickness: 0.35,
    ior: 1.28,
    clearcoat: 1,
    clearcoatRoughness: 0,
    specularIntensity: 1,
    envMapIntensity: 1.25,
    attenuationColor: new THREE.Color("#CFE9FF"),
    attenuationDistance: 6,
  });
  const sh = new THREE.Mesh(new RoundedBoxGeometry(2.62, 2.62, 2.62, 10, 0.17), gm);
  cube.add(sh);
  const inn = new THREE.Mesh(
    new RoundedBoxGeometry(2.6, 2.6, 2.6, 8, 0.17),
    new THREE.MeshPhysicalMaterial({
      color: "#fff",
      roughness: 0,
      metalness: 0,
      transparent: true,
      opacity: 0.13,
      side: THREE.BackSide,
      envMapIntensity: 3.2,
      clearcoat: 1,
      depthWrite: false,
    }),
  );
  cube.add(inn);
  const floor = mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ color: "#1C4A78", opacity: 0.34 }),
    [0, -1.72, 0],
    0,
  );
  floor.rotation.x = -Math.PI / 2;
  sc.add(floor);
  const HOLD = 5,
    X = 1.7,
    T = HOLD + X;
  return (t) => {
    const u = t / T,
      i = Math.floor(u) % W.length,
      f = (u % 1) * T;
    W.forEach((g, n) => {
      const cur = n == i,
        nx = n == (i + 1) % W.length,
        o = cur ? 1 - io(cl((f - HOLD) / 0.75)) : nx ? cl((f - HOLD - 0.65) / 1.05) : 0;
      g.visible = o > 0.002;
      if (!g.visible) return;
      const L = g.children.length;
      g.children.forEach((c, j) => {
        const k = cur ? o : back(cl(o * 1.7 - (j / L) * 0.7)),
          s = c.userData.s;
        c.scale.set(
          s.x * Math.max(0.001, j ? k : Math.min(1, k * 1.2)),
          s.y * Math.max(0.001, k),
          s.z * Math.max(0.001, j ? k : Math.min(1, k * 1.2)),
        );
      });
      g.traverse((c) => c.userData.tick && c.userData.tick(t));
    });
    cube.rotation.y =
      -0.62 +
      Math.sin(t * 0.28) * 0.55 +
      io(cl((f - HOLD) / X)) * Math.PI * 0.5 +
      Math.floor(u) * Math.PI * 0.5;
    W.forEach((g, n) => {
      g.rotation.y = -(Math.floor(u) + (n == (i + 1) % W.length && f > HOLD ? 1 : 0)) * Math.PI * 0.5;
    });
    cube.rotation.x = 0.0;
    cube.position.y = Math.sin(t * 0.9) * 0.05;
  };
}

/**
 * Draws the glass cube of worlds on a canvas that fills its parent.
 * On wide screens the cube sits right of the words, on phones below them.
 * @param {HTMLCanvasElement} canvas
 * @param {{ onReady?: () => void, still?: boolean }} [options]
 * @returns {{ stop(): void, draw?: (t: number) => void } | null}
 */
export function mount(canvas, { onReady, still = false } = {}) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      powerPreference: "high-performance",
      preserveDrawingBuffer: still,
    });
  } catch {
    return null;
  }
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const small = canvas.clientWidth < 761;
  const scene = new THREE.Scene(),
    root = new THREE.Group();
  scene.add(root);
  const step = glass(scene, root, renderer, small);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  let width = 0,
    height = 0,
    ratio = still ? 1 : Math.min(window.devicePixelRatio || 1, 1.5),
    mx = 0,
    my = 0,
    tx = 0,
    ty = 0;
  const fit = (force) => {
    const w = canvas.clientWidth || 1,
      h = canvas.clientHeight || 1;
    if (!force && w === width && h === height) return;
    width = w;
    height = h;
    renderer.setPixelRatio(ratio);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    const wide = w > 760;
    // The cube is about 0.76 of the view's height at zoom 1.
    camera.zoom = wide ? Math.min(1, (w * 0.46) / (h * 0.76)) : Math.min((w * 0.94) / (h * 0.76), 0.6);
    if (wide) camera.setViewOffset(w, h, -w * 0.235, 0, w, h);
    else camera.setViewOffset(w, h, 0, -(h * 0.5 - w * 0.5 - 6), w, h);
    camera.updateProjectionMatrix();
  };
  const draw = (t) => {
    fit();
    step(t);
    camera.position.set(mx * 0.55, 1.55 - my * 0.35, 8.4);
    camera.lookAt(0, -0.05, 0);
    renderer.render(scene, camera);
  };
  if (still)
    return {
      draw,
      stop() {
        renderer.dispose();
      },
    };

  const move = (e) => {
    tx = (e.clientX / window.innerWidth) * 2 - 1;
    ty = (e.clientY / window.innerHeight) * 2 - 1;
  };
  const lost = (e) => {
    e.preventDefault();
    canvas.style.opacity = "0";
    stop();
  };
  const START = 2.5;
  let visible = true,
    id = 0,
    last = 0,
    time = START,
    frames = 0,
    spent = 0;
  const watch = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    last = 0;
  });
  const loop = (now) => {
    id = requestAnimationFrame(loop);
    if (!visible) return;
    const gap = last ? now - last : 16;
    last = now;
    time += Math.min(gap, 60) / 1000;
    // If a device cannot keep up, draw fewer pixels rather than fewer frames.
    if (gap < 200) {
      frames++;
      spent += gap;
    }
    if (frames === 50) {
      if (spent / frames > 26 && ratio > 0.75) {
        ratio = Math.max(0.75, ratio * 0.8);
        fit(true);
      }
      frames = spent = 0;
    }
    mx += (tx - mx) * 0.05;
    my += (ty - my) * 0.05;
    draw(time);
  };
  function stop() {
    cancelAnimationFrame(id);
    window.removeEventListener("pointermove", move);
    canvas.removeEventListener("webglcontextlost", lost);
    watch.disconnect();
    scene.traverse((o) => {
      o.geometry?.dispose();
      [o.material].flat().forEach((m) => {
        m?.map?.dispose();
        m?.dispose();
      });
    });
    scene.background?.dispose?.();
    scene.environment?.dispose();
    renderer.dispose();
  }
  // Prepare every world now so nothing stutters when it first appears.
  const hidden = [];
  scene.traverse((o) => {
    if (!o.visible) {
      hidden.push(o);
      o.visible = true;
    }
  });
  fit();
  let gone = false;
  renderer.compileAsync(scene, camera).then(() => {
    if (gone) return;
    hidden.forEach((o) => (o.visible = false));
    draw(time);
    onReady?.();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.addEventListener("pointermove", move);
    watch.observe(canvas);
    id = requestAnimationFrame(loop);
  });
  canvas.addEventListener("webglcontextlost", lost);
  return {
    stop() {
      gone = true;
      stop();
    },
  };
}
