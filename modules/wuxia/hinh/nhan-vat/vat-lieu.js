// Vật liệu hoạt hình của nhân vật: hai mảng sáng tối có mép mềm, nhận bóng đổ, viền ngược sáng, đèn lồng gần, viền mực bằng vỏ lật mặt.
import { THREE } from '../nen.js';
const V0 = `#include <common>
#include <shadowmap_pars_vertex>
varying vec3 vN, vW; varying vec2 vU; void main(){ vU = uv;
#include <beginnormal_vertex>
#include <defaultnormal_vertex>
#include <begin_vertex>
#include <project_vertex>
#include <worldpos_vertex>
#include <shadowmap_vertex>
vN = normalize(mat3(modelMatrix) * normal); vW = (modelMatrix * vec4(position, 1.)).xyz; }`;
const F0 = `#include <common>
#include <packing>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
varying vec3 vN, vW; varying vec2 vU; uniform vec3 mau, toi, sunD, sunC, nenC, rimC, rimD, huong; uniform vec4 den[2]; uniform vec3 denC[2]; uniform sampler2D map; uniform float coMap, phang, bong, kim, phat, doBong, doMo;
void main(){ vec3 N = normalize(vN) * (gl_FrontFacing ? 1. : -1.), E = normalize(cameraPosition - vW); vec4 tx = coMap > .5 ? texture2D(map, vU) : vec4(1.); if (tx.a < .4) discard; vec3 b = mau * tx.rgb; if (phang > 0.) N = normalize(mix(N, huong, phang));
  float nl = dot(N, sunD) * .5 + .5, s = smoothstep(.46, .56, nl), sh = mix(1., getShadowMask(), doBong); s *= smoothstep(.15, .75, sh); vec3 c = b * mix(toi * nenC * 1.12, sunC + nenC * .5, s);
  for (int i = 0; i < 2; i++) if (den[i].w > 0.) { vec3 l = den[i].xyz - vW; float d = length(l), a = 1. - clamp(d / den[i].w, 0., 1.); c += b * denC[i] * a * a * smoothstep(.3, .62, dot(N, l / d) * .5 + .5); }
  float f = 1. - max(dot(N, E), 0.); c += rimC * (b * .7 + .12) * smoothstep(.62, .86, f) * smoothstep(-.15, .5, dot(N, rimD)) * (1. - phang * .6);
  if (bong > 0.) { vec3 H = normalize(sunD + E + vec3(0., .5, 0.)); float k = 1. - abs(dot(normalize(cross(N, vec3(0., 1., 0.) + E * .2)), H)); float g = smoothstep(.55, .8, dot(N, normalize(E + vec3(0., .75, 0.)))) - smoothstep(.8, .97, dot(N, normalize(E + vec3(0., .75, 0.)))); c += (sunC * .5 + nenC * .5) * (b + .1) * g * bong * mix(.45, 1., s); }
  if (kim > 0.) { vec3 R = reflect(-E, N); float m = smoothstep(.1, .25, R.y) * (1. - smoothstep(.5, .75, R.y)) + smoothstep(.86, .93, R.y); c = mix(c, b * (nenC * .5 + (sunC + .25) * (.25 + 1.25 * m)), kim); float p = pow(max(dot(R, sunD), 0.), 40.); c += (sunC + .3) * p * 1.6 * kim; }
  c += b * phat; gl_FragColor = vec4(c, doMo); }`;
let trang; export const TRANG = () => trang ||= (() => { const t = new THREE.DataTexture(new Uint8Array([255, 255, 255, 255]), 1, 1); t.needsUpdate = true; return t; })();
// o: mau hex, toi (màu vùng tối, hệ số), map, phang 0..1, bong (vệt sáng tóc), kim (kim loại), phat (tự sáng), haiMat, mo
export function vatLieu(S, o = {}) {
  const T = o.toi || [.62, .60, .78], u = { ...THREE.UniformsUtils.clone(THREE.UniformsLib.lights), mau: { value: new THREE.Color(o.mau || '#ffffff') }, toi: { value: new THREE.Vector3(...T) }, map: { value: o.map || TRANG() }, coMap: { value: o.map ? 1 : 0 }, phang: { value: o.phang || 0 }, huong: { value: new THREE.Vector3(0, 0, 1) }, bong: { value: o.bong || 0 }, kim: { value: o.kim || 0 }, phat: { value: o.phat || 0 }, doBong: { value: o.doBong ?? .9 }, doMo: { value: o.mo ?? 1 } };
  const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: V0, fragmentShader: F0, lights: true, side: o.haiMat ? THREE.DoubleSide : THREE.FrontSide, transparent: o.mo != null && o.mo < 1 }); Object.assign(m.uniforms, S.nv); return m; }
const VM = { vertexShader: `uniform float day, cao; void main(){ vec4 p = modelViewMatrix * vec4(position, 1.); vec3 n = normalize(normalMatrix * normal); float d = -p.z; p.xyz += n * day * clamp(d * cao, .35, 2.6); p.z -= .0015; gl_Position = projectionMatrix * p; }`, fragmentShader: 'uniform vec3 mau; uniform float doMo; void main(){ gl_FragColor = vec4(mau, doMo); }' };
const kho = new Map();
export function vienMuc(S, day = .0034, mau = '#1a1216') { const k = day + mau; if (!kho.has(k)) kho.set(k, new THREE.ShaderMaterial({ ...VM, uniforms: { day: { value: day }, mau: { value: new THREE.Color(mau).multiplyScalar(.55) }, cao: S.vienK ||= { value: .32 }, doMo: { value: 1 } }, side: THREE.BackSide })); return kho.get(k); }
// gắn lưới + vỏ mực
export function khoi(S, cha, geo, mat, { p, r, s, vien = .0034, vienMau, bong = true, ten } = {}) { const m = new THREE.Mesh(geo, mat); if (p) m.position.set(...p); if (r) m.rotation.set(...r); if (s != null) typeof s === 'number' ? m.scale.setScalar(s) : m.scale.set(...s); m.castShadow = bong; m.receiveShadow = true; if (ten) m.name = ten; if (vien) { const v = new THREE.Mesh(geo, vienMuc(S, vien, vienMau)); v.userData.vien = 1; v.castShadow = v.receiveShadow = false; v.frustumCulled = m.frustumCulled; m.add(v); m.userData.vo = v; } cha?.add(m); return m; }
