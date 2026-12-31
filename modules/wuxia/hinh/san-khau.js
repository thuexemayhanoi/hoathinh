// SÂN KHẤU: renderer, trời, đèn, màu theo giờ, nạp bối cảnh, máy quay. Dựng hoàn toàn bằng CPU (SwiftShader) vẫn chạy.
import { THREE, V, cl, lerp, nhieu } from './nen.js';
import { taoHauKy, MAC_DINH } from './hau-ky.js';
import { datBang } from '../canh/bang-mau.js';
import { RIM, TIME } from '../canh/nguon/core/detail.js';
const c3 = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
// Độ sáng theo loại giờ (lấy từ kho linhthu, số giữ nguyên)
export const GIO = {
  ngay: { key: [.5, .8, .6], kI: 3.4, hI: 1.25, gL: .5, fI: .4, rim: [-.5, .5, -1], rI: 1.6, zen: .5, hor: .86, gnd: .5, rimK: .3, post: { fog: .006, fogTop: .4, fogL: .78, fogH: 1.4, shaft: .1, hal: .22 } },
  nguoc: { key: [-.25, .32, -1], kI: 4.6, hI: .75, gL: .25, fI: .5, rim: [.6, .5, -.8], rI: 1.6, zen: .22, hor: .74, gnd: .25, rimK: .7, sun: 1, post: { fog: .03, fogTop: .6, fogL: .62, fogH: .7, shaft: .5, hal: .34 } },
  dem: { key: [-.5, .8, .35], kI: 2.1, hI: .62, gL: .16, fI: .3, rim: [.5, .5, -1], rI: 2.4, zen: .1, hor: .26, gnd: .1, rimK: .6, post: { fog: .017, fogTop: .3, fogL: .24, fogH: .5, shaft: .15, hal: .5 } },
  suong: { key: [.3, .9, .3], kI: 1.8, hI: 1.4, gL: .5, fI: .3, rim: [-.4, .5, -1], rI: 1.3, zen: .66, hor: .8, gnd: .6, rimK: .35, post: { fog: .06, fogTop: 1.2, fogL: .8, fogH: 1.6, shaft: .15, hal: .24 } },
  phong: { key: [.7, .6, .5], kI: 1.9, hI: .62, gL: .2, fI: .35, rim: [-.7, .4, -.6], rI: 1.6, zen: .06, hor: .1, gnd: .08, rimK: .45, post: { fog: .012, fogTop: 1.2, fogL: .34, fogH: 1.5, shaft: .3, hal: .5 } },
};
GIO.mau = GIO.ngay;
// Sắc trời: màu nắng, trời, đất, sương; toi/sang = ngả màu vùng tối và vùng sáng
export const SAC = {
  ngay: { nang: '#ffeccb', tren: '#bcd6ff', dat: '#9a8a58', dinh: '#3f86dc', chan: '#cfe6f2', suong: '#a9cbe4', nangSuong: '#ffd9a0', toi: [.0, .012, .035], sang: [1.03, 1, .95] },
  binhminh: { nang: '#ffd0a0', tren: '#b9bfe8', dat: '#8a7a70', dinh: '#6d8fcf', chan: '#ffd3b0', suong: '#e8c8c0', nangSuong: '#ffb070', toi: [.02, .008, .04], sang: [1.06, .99, .9] },
  hoanghon: { nang: '#ffbf86', tren: '#aab4e0', dat: '#8a7460', dinh: '#4a68b0', chan: '#ffb888', suong: '#c8a8a8', nangSuong: '#ffa868', toi: [.012, .004, .045], sang: [1.05, .99, .92] },
  dem: { nang: '#a8c6ff', tren: '#6f90d8', dat: '#334059', dinh: '#1c3262', chan: '#466ba8', suong: '#4a6da6', nangSuong: '#8fb4ff', toi: [.0, .012, .05], sang: [.97, 1, 1.05] },
  tuyet: { nang: '#fff4e6', tren: '#c8dcff', dat: '#aebfd6', dinh: '#7fa6d6', chan: '#e8f0f8', suong: '#d8e6f4', nangSuong: '#fff0d8', toi: [.0, .015, .05], sang: [1, 1.01, 1.03] },
  thu: { nang: '#ffdca0', tren: '#c0c8e0', dat: '#a07a48', dinh: '#6a92c4', chan: '#f4dfc0', suong: '#e4ccac', nangSuong: '#ffc47a', toi: [.025, .008, .02], sang: [1.06, 1, .9] },
  samac: { nang: '#ffdfa8', tren: '#d8cfc0', dat: '#c49460', dinh: '#6f9cc8', chan: '#f6dcb0', suong: '#ecc898', nangSuong: '#ffcf88', toi: [.03, .008, .0], sang: [1.06, 1, .9] },
  phong: { nang: '#ffd9a6', tren: '#c8b08c', dat: '#6e5338', dinh: '#2a2320', chan: '#4a3a2c', suong: '#7a5f44', nangSuong: '#ffc27a', toi: [.024, .016, .026], sang: [1.20, 1.15, 1.08] },
  phongdem: { nang: '#ffbf7e', tren: '#7d7fa8', dat: '#4a3a34', dinh: '#10131f', chan: '#232a40', suong: '#4a4658', nangSuong: '#ffb066', toi: [.005, .008, .04], sang: [1.16, 1.12, 1.05] },
  maumau: { nang: '#ff8a5c', tren: '#8a5f80', dat: '#5a3034', dinh: '#401a30', chan: '#d85a40', suong: '#a0463e', nangSuong: '#ff7040', toi: [.045, .0, .02], sang: [1.08, .95, .9] },
  suong: { nang: '#f4f2e6', tren: '#d4e0ea', dat: '#8c9688', dinh: '#a4b8c8', chan: '#dbe4e6', suong: '#d2dde0', nangSuong: '#fff2d8', toi: [.0, .012, .03], sang: [1, 1.01, .99] },
};
const TROI = { vertexShader: 'varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * mat4(mat3(modelViewMatrix)) * vec4(position, 1.); gl_Position = p.xyww; }',
  fragmentShader: `varying vec3 vD; uniform vec3 dinh, chan, dat, mat, sun; uniform float t, may, trang, matCo; float h2(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); } float fb(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n2(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
    void main(){ vec3 d = normalize(vD); float y = d.y; vec3 c = mix(chan, dinh, pow(clamp(y, 0., 1.), .55)); float k = max(dot(d, normalize(sun)), 0.); c += mat * (pow(k, 6.) * .22 + pow(k, 40.) * .35) * (1. - trang * .6);
      if (y > .01 && may > 0.) { vec2 q = d.xz / (y + .22); float f = fb(q * 1.1 + vec2(t * .008, 0.)), g = fb(q * 1.1 + normalize(sun.xz + .001) * .12 + vec2(t * .008, 0.)); float a = smoothstep(.5, .78, f) * smoothstep(.01, .22, y) * may; vec3 m = mix(mix(dinh, chan, .6) * .8, chan * .75 + mat * .55, clamp(.5 + (f - g) * 5., 0., 1.)); c = mix(c, m, a * .85); }
      if (matCo > 0.) { float e = smoothstep(cos(matCo * 1.12), cos(matCo), dot(d, normalize(sun))); float v = trang > .5 ? .82 + .18 * n2(d.xy * 60.) : 1.; c = mix(c, mat * (trang > .5 ? 1.5 : 4.) * v, e); } c = mix(c, dat, smoothstep(.02, -.12, y)); gl_FragColor = vec4(c, 1.); }` };
export function taoSanKhau({ W, H, ms = 4, bong = 1536 }) {
  const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' }); renderer.setPixelRatio(1); renderer.setSize(W, H); renderer.outputColorSpace = THREE.LinearSRGBColorSpace; renderer.toneMapping = THREE.NoToneMapping; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap; document.body.appendChild(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(35, W / H, .08, 900), hk = taoHauKy(renderer, scene, camera, W, H, { ms });
  const uT = { dinh: { value: new THREE.Color() }, chan: { value: new THREE.Color() }, dat: { value: new THREE.Color() }, mat: { value: new THREE.Color() }, sun: { value: V(0, 1, 0) }, t: { value: 0 }, may: { value: .8 }, trang: { value: 0 }, matCo: { value: 0 } };
  const troi = new THREE.Mesh(new THREE.SphereGeometry(400, 32, 20), new THREE.ShaderMaterial({ ...TROI, uniforms: uT, side: THREE.BackSide, depthWrite: false, depthTest: true })); troi.frustumCulled = false; troi.renderOrder = -10; scene.add(troi);
  const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(bong, bong); sun.shadow.bias = -.0006; sun.shadow.normalBias = .025; sun.shadow.radius = 2; const hemi = new THREE.HemisphereLight(0xffffff, 0x777777, 1), fill = new THREE.DirectionalLight(0xffffff, .5), rim = new THREE.DirectionalLight(0xffffff, 1); scene.add(sun, sun.target, hemi, fill, rim);
  const S = { THREE, scene, renderer, look: 'mau', W, H, camera, hk, sun, hemi, fill, rim, _m: GIO.ngay, curMood: () => S._m, LT: 1 };
  // ánh sáng dùng chung cho vật liệu nhân vật (không đi qua đèn của three để giữ mảng màu phẳng)
  S.nv = { sunD: { value: V(0, 1, 0) }, sunC: { value: new THREE.Color() }, nenC: { value: new THREE.Color() }, rimC: { value: new THREE.Color() }, rimD: { value: V(0, 0, -1) }, den: { value: [new THREE.Vector4(0, 0, 0, 0), new THREE.Vector4(0, 0, 0, 0)] }, denC: { value: [new THREE.Color(), new THREE.Color()] } };
  S.anhSang = (gio, sac, o = {}) => { const goc = GIO[gio] || GIO.ngay, m = { ...goc, ...o, post: { ...goc.post, ...(o.post || {}) } }, s = { ...(SAC[sac] || SAC.ngay), ...(o.sacO || {}) }; S._m = m; S._s = s;
    const k = o.key || m.key, C = (l, h, i = 1) => { l.color.set(h); l.intensity = i; }; C(sun, s.nang, m.kI * .72); C(hemi, s.tren, m.hI * .95); hemi.groundColor.set(s.dat).multiplyScalar(.75); C(fill, s.tren, m.fI * .8); fill.position.set(-k[0], .25, Math.abs(k[2]) + .4).multiplyScalar(50); C(rim, s.nang, m.rI * .6); rim.position.set(...m.rim).multiplyScalar(50); S.key = V(...k).normalize();
    const kz = v => Math.pow(v, 1.6); uT.dinh.value.set(s.dinh).multiplyScalar(kz(m.zen) * 2.6 + .15); uT.chan.value.set(s.chan).multiplyScalar(kz(m.hor) * 1.05 + .12); uT.dat.value.set(s.dat).multiplyScalar(m.gnd * .8); uT.mat.value.set(s.nang); uT.sun.value.set(...k); uT.may.value = o.may ?? .8; uT.trang.value = sac === 'dem' ? 1 : 0; uT.matCo.value = o.matTroi ?? (m.sun ? .035 : sac === 'dem' ? .03 : 0);
    RIM.value = m.rimK; const p = m.post, fl = Math.pow(p.fogL ?? .5, 1.7) * 1.15, F = c3(s.suong), N = c3(s.nangSuong); Object.assign(hk.st, MAC_DINH, { fog: p.fog, fogTop: p.fogTop, fogH: p.fogH, fogN: p.fogNoise ?? .5, fogS: p.fogS ?? .5, hal: (p.hal ?? .3) * .9, shaft: p.shaft ?? .2, expo: p.expo ?? 1, toi: s.toi, sang: s.sang, fogMau: F.map(x => x * fl), fogNang: N.map(x => x * fl * .8), ...(o.hk || {}) }); hk.st.sun.set(...k);
    S.nv.sunD.value.copy(S.key); S.nv.sunC.value.set(s.nang).multiplyScalar(cl(m.kI * .30, .52, 1.12)); S.nv.nenC.value.set(s.tren).lerp(new THREE.Color(s.nang), .25).multiplyScalar(cl(m.hI * .5 + .16, .34, .74)); S.nv.rimC.value.set(s.nang).multiplyScalar(cl(m.rI * .28, .25, .8)); S.nv.rimD.value.set(...m.rim).normalize(); const nvs = o.nvSang || { phong: 1.34, phongdem: 1.42, dem: 1.16 }[sac]; if (nvs) { S.nv.nenC.value.multiplyScalar(nvs); S.nv.sunC.value.multiplyScalar(1 + (nvs - 1) * .5); } if (0) { S.nv.sunC.value.multiplyScalar(o.nvSang); S.nv.nenC.value.multiplyScalar(o.nvSang); }
    S.vungBong(o.tamBong || [0, 1, 0], o.bong || 12); return S; };
  S.vungBong = (c, r) => { const C = V(...c); sun.position.copy(C).addScaledVector(S.key, 90); sun.target.position.copy(C); const q = sun.shadow.camera; if (S._r !== r) { q.left = q.bottom = -r; q.right = q.top = r; q.near = 1; q.far = 220; q.updateProjectionMatrix(); S._r = r; } };
  S.denGan = (i, p, r, hex, k = 1) => { S.nv.den.value[i].set(p[0], p[1], p[2], r); S.nv.denC.value[i].set(hex).multiplyScalar(k); };
  S.light = () => {}; S.mood = () => {}; S.setLook = () => {}; S.sky = { set() {} };
  const kho = {}; S.kho = kho;
  // nạp bối cảnh: mã kho (vd J07) → { root, height, tick, moodO }
  S.taiCanh = async (khoa, ma, bang, tuyChon = {}) => { if (kho[khoa]) return kho[khoa]; datBang(bang); const mod = await import(`../canh/tai.js`), a = await mod.tai(ma), c = a.build(S); c.asset = a; const g = new THREE.Group(); g.add(c.root); c.nhom = g; g.visible = false; scene.add(g); c.tuyChon = tuyChon; g.traverse(o => { if (o.isMesh && o.receiveShadow === undefined) o.receiveShadow = true; }); return kho[khoa] = c; };
  S.hienCanh = khoa => { for (const k in kho) kho[k].nhom.visible = k === khoa; return kho[khoa]; };
  const mt = V(), tam = V();
  S.cam = ({ pos, target, fov = 35, roll = 0, net, khau }) => { camera.position.set(...pos); mt.set(...target); camera.up.set(Math.sin(roll), Math.cos(roll), 0); camera.lookAt(mt); if (camera.fov !== fov) { camera.fov = fov; } camera.updateProjectionMatrix(); camera.updateMatrixWorld(); hk.st.net = net ?? camera.position.distanceTo(mt); if (khau != null) hk.st.khau = khau; };
  S.ve = (t, dst = null) => { TIME.value = t; uT.t.value = t; hk.st.t = t; hk.render(dst); };
  return S;
}
