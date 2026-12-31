// Bản gọn thay cho props/_lam.js của kho gốc (bản gốc kéo theo cả bộ nhân vật folk.js): kiếm, đao, giáo treo trên giá.
import * as THREE from 'three'; import { mat } from '../core/detail.js'; import { grp } from '../core/rig.js';
const m = (g, geo, mt, p = [0, 0, 0], s) => { const e = new THREE.Mesh(geo, mt); e.position.set(...p); if (s) e.scale.set(...s); e.castShadow = true; g.add(e); return e; };
const thep = S => mat(S, .85, { ten: 'thep', rough: .25, metal: .6 }), go = S => mat(S, .25, { ten: 'go', rough: .6 }), vang = S => mat(S, .6, { ten: 'vang', rough: .3, metal: .7 });
export function giao(S, o = {}) { const g = grp(), l = o.l || 2.1; m(g, new THREE.CylinderGeometry(.0145, .0165, l, 8), go(S)); m(g, new THREE.ConeGeometry(.028, .26, 4), thep(S), [0, l / 2 + .14, 0], [1, 1, .35]); m(g, new THREE.CylinderGeometry(.03, .012, .1, 10), mat(S, .4, { ten: 'vai', rough: 1 }), [0, l / 2 - .04, 0]); return g; }
export function kiem(S, o = {}) { const g = grp(), l = o.l || .82; m(g, new THREE.CylinderGeometry(.02, .024, l, 4), thep(S), [0, .1 + l / 2, 0], [1, 1, .22]); m(g, new THREE.CylinderGeometry(.0135, .015, .17, 8), go(S)); m(g, new THREE.BoxGeometry(.13, .02, .03), vang(S), [0, .09, 0]); return g; }
export function dao(S) { const g = grp(); m(g, new THREE.BoxGeometry(.07, .7, .008), thep(S), [.01, .46, 0]); m(g, new THREE.CylinderGeometry(.015, .016, .18, 8), go(S)); m(g, new THREE.CylinderGeometry(.045, .045, .012, 14), vang(S), [0, .1, 0]); return g; }
export { tufts } from '../core/chain.js';
