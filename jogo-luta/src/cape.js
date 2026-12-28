// Capa simulada como tecido: pontos ligados entre si, presos nos ombros e barrados pelo corpo.
import * as THREE from 'three';
const NX = 8, NY = 11, W = 0.4, H = 1.02;

export function createCape(material, shoulderY, backZ) {
  const geo = new THREE.PlaneGeometry(W, H, NX, NY);
  const mesh = new THREE.Mesh(geo, material);
  mesh.frustumCulled = false; mesh.castShadow = true;
  const cols = NX + 1, n = cols * (NY + 1);
  const p = Array.from({ length: n }, () => new THREE.Vector3()), old = p.map((v) => v.clone());
  const anchor = Array.from({ length: cols }, (_, i) => {
    const x = (i / NX - 0.5) * W * 0.92;
    return new THREE.Vector3(x, shoulderY - x * x * 0.6, backZ + x * x * 1.6);
  });
  const links = [];
  const link = (a, b, l) => links.push([a, b, l]);
  const dx = (y) => (W * (1 + 0.5 * (y / NY))) / NX, dy = H / NY;
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) {
    const i = y * cols + x;
    if (x < NX) link(i, i + 1, dx(y));
    if (y < NY) link(i, i + cols, dy);
    if (x < NX - 1) link(i, i + 2, dx(y) * 1.85);
    if (y < NY - 1) link(i, i + cols * 2, dy * 1.95);
  }
  const top = new THREE.Vector3(), d = new THREE.Vector3(), c = new THREE.Vector3();
  let ready = false, carry = 0;
  const SPHERES = [['chest', 0, 0.12, 0, 0.165], ['chest', 0, -0.03, 0, 0.155], ['hips', 0, 0.02, 0, 0.18], ['hipL', 0, -0.14, 0, 0.125], ['hipR', 0, -0.14, 0, 0.125], ['knL', 0, 0, 0, 0.09], ['knR', 0, 0, 0, 0.09]];

  return {
    mesh,
    update(joints, dt, time, back) {
      const m = joints.chest.matrixWorld;
      top.copy(anchor[NX / 2]).applyMatrix4(m);
      const jump = ready ? d.copy(top).sub(p[NX / 2]).length() : 9;
      if (jump > 0.9) { // começo da luta ou teleporte: leva o tecido junto
        for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) {
          const i = y * cols + x;
          if (ready) { p[i].add(d); old[i].add(d); } else { p[i].copy(anchor[x]).applyMatrix4(m); p[i].y -= y * dy; p[i].addScaledVector(back, y * 0.012); old[i].copy(p[i]); }
        }
        ready = true;
      }
      const centers = SPHERES.map(([b, x, y, z, r]) => [new THREE.Vector3(x, y, z).applyMatrix4(joints[b].matrixWorld), r]);
      // o tecido fica sempre atrás do peito
      const mid = new THREE.Vector3().setFromMatrixPosition(m), rear = new THREE.Vector3(0, 0, -1).transformDirection(m).setY(0).normalize();
      carry = Math.min(carry + dt, 0.05);
      const h = 1 / 60;
      while (carry >= h) {
        carry -= h;
        for (let i = cols; i < n; i++) {
          const q = p[i], o = old[i];
          d.copy(q).sub(o).multiplyScalar(0.94).clampLength(0, 0.09); o.copy(q); q.add(d);
          q.y -= 9.8 * h * h;
          q.addScaledVector(back, (0.25 + 0.25 * Math.sin(time * 1.7 + i)) * h * h);
        }
        for (let k = 0; k < 6; k++) {
          for (let x = 0; x < cols; x++) p[x].copy(anchor[x]).applyMatrix4(m);
          for (const [a, b, l] of links) {
            d.copy(p[b]).sub(p[a]); const s = d.length() || 1e-6;
            d.multiplyScalar(((s - l) / s) * 0.5);
            if (a < cols) { if (b >= cols) p[b].addScaledVector(d, -2); } else { p[a].add(d); p[b].sub(d); }
          }
          for (let i = cols; i < n; i++) {
            for (const [o, r] of centers) { c.copy(p[i]).sub(o); const s = c.lengthSq(); if (s < r * r) p[i].copy(o).addScaledVector(c, r / Math.sqrt(s || 1e-9)); }
            const s = c.copy(p[i]).sub(mid).dot(rear); if (s < 0.05) p[i].addScaledVector(rear, 0.05 - s);
            if (p[i].y < 0.02) p[i].y = 0.02;
          }
        }
      }
      for (let x = 0; x < cols; x++) p[x].copy(anchor[x]).applyMatrix4(m);
      const a = geo.attributes.position;
      for (let i = 0; i < n; i++) a.setXYZ(i, p[i].x, p[i].y, p[i].z);
      a.needsUpdate = true; geo.computeVertexNormals();
    },
  };
}
