import type * as Three from "three";

// A twin-engine airliner built from shapes. Nose along +z, wings along x, top along +y.
export function airliner(THREE: typeof Three) {
  const plane = new THREE.Group();
  const make = (color: string, glow = "#000000") => new THREE.MeshStandardMaterial({ color, emissive: glow, metalness: 0.25, roughness: 0.35, side: THREE.DoubleSide });
  const white = make("#f7f8fa", "#3a3d44");
  const grey = make("#c3c9d2", "#22252b");
  const dark = make("#1c2430");
  const accent = make("#ff6a1f", "#5a2100");
  const add = (geometry: Three.BufferGeometry, material: Three.Material, x = 0, y = 0, z = 0) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    plane.add(mesh);
    return mesh;
  };

  // Fuselage: a smooth profile spun round, from tail cone to nose.
  const profile = [[0.02, -6.4], [0.22, -5.8], [0.5, -4.4], [0.72, -2.4], [0.74, 3], [0.68, 4.4], [0.52, 5.4], [0.28, 6.1], [0.02, 6.4]]
    .map(([r, z]) => new THREE.Vector2(r, z));
  add(new THREE.LatheGeometry(profile, 32), white).rotation.x = Math.PI / 2;
  add(new THREE.SphereGeometry(0.4, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), dark, 0, 0.3, 5.1).scale.set(1, 0.6, 1.1);
  for (const side of [-1, 1]) add(new THREE.BoxGeometry(0.04, 0.12, 7), dark, side * 0.73, 0.18, 0.4);

  // A thin flat surface from an outline of [sideways, forwards] points.
  const slab = (points: number[][], depth: number) => {
    const shape = new THREE.Shape(points.map(([x, z]) => new THREE.Vector2(x, z)));
    return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false }).rotateX(Math.PI / 2);
  };
  for (const side of [-1, 1]) {
    // Swept wing, rising slightly to the tip.
    add(slab([[0, 1.7], [side * 6.6, -1.9], [side * 6.6, -2.7], [side * 2.2, -1], [0, -1.1]], 0.16), grey, 0, -0.12, 0).rotation.z = side * 0.07;
    add(slab([[0, -4.1], [side * 2.7, -5.9], [side * 2.7, -6.4], [0, -5.7]], 0.1), grey, 0, 0.15, 0);
    add(new THREE.CylinderGeometry(0.42, 0.34, 1.9, 20), white, side * 2.3, -0.55, 0.5).rotation.x = Math.PI / 2;
    add(new THREE.TorusGeometry(0.4, 0.07, 8, 24), dark, side * 2.3, -0.55, 1.46);
  }
  // Tail fin in the accent colour.
  const fin = new THREE.Shape([[-3.7, 0], [-5.7, 2.9], [-6.5, 2.9], [-6.1, 0]].map(([z, y]) => new THREE.Vector2(z, y)));
  add(new THREE.ExtrudeGeometry(fin, { depth: 0.14, bevelEnabled: false }).rotateY(-Math.PI / 2), accent, 0.07, 0.5, 0);
  return plane;
}
