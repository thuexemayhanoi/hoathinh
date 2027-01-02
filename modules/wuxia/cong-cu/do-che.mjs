// ĐO CHE: máy quay có nhìn thấy người mình đang quay không. Không vẽ hình nên cả phim chỉ mất vài phút.
//   node cong-cu/do-che.mjs <MÃ> [id...]     cần tam/<MÃ>/phim.json (chạy lam <MÃ> --den daodien trước)
// Mỗi phân cảnh lấy 4 thời điểm, từ ống kính bắn tia tới đầu, ngực, hai vai của người được quay (trận đánh: cả hai người).
// Vật của bối cảnh, lều, cột, đá, thuyền, đồ đạc chắn hết các tia thì ghi lại. Người đứng trước người thì không tính.
import { mo } from '../../../phim/may/trinh-duyet.mjs'; import fs from 'node:fs'; import path from 'node:path';
const G = path.resolve(import.meta.dirname, '..'), [ma, ...ids] = process.argv.slice(2), { pg, loi, dong } = await mo('modules/wuxia/xem/trang.html', [640, 360]);
const kq = await pg.evaluate(async ([f, ids]) => {
  const { THREE } = await nap('/modules/wuxia/hinh/nen.js'), M = await nap('/modules/wuxia/hinh/phim.js'), film = await (await fetch(f)).json(), P = await M.taoPhim(film, { W: 64, H: 36, ms: 0, bong: 64 }); P.S.ve = () => {};
  const ray = new THREE.Raycaster(), ra = [], V = (x, y, z) => new THREE.Vector3(x, y, z); ray.params.Points.threshold = 0; ray.params.Line.threshold = 0;
  for (const [i, p] of film.phanCanh.entries()) { if (p.the || !p.nv || (ids.length && !ids.includes(p.id))) continue; const moc = [.08, .36, .64, .92], che = []; let vat = '', ten0 = '';
    for (const u of moc) { await P.khungPC(i, p.dai * u); const S = P.S, K = P.M, cam = S.camera; S.scene.updateMatrixWorld(true); const ten = p.tran ? Object.keys(K.vai).filter(k => [p.may?.A, p.may?.B].includes(k)) : [K.tenA].filter(k => K.vai[k]); if (!ten.length) continue; ten0 = ten.join('+');
      const nguoi = new Set(Object.values(K.vai).map(a => a.gocCanh)), vatThe = []; S.scene.traverseVisible(o => { if (!o.isMesh || o.isInstancedMesh || o.material?.transparent || o.material?.depthWrite === false) return; for (let q = o; q; q = q.parent) if (nguoi.has(q)) return; vatThe.push(o); });
      const phai = V(1, 0, 0).applyQuaternion(cam.quaternion); let thay = 0, trong = 0; for (const k of ten) { const J = K.vai[k].J, d = J.dau.clone().add(V(0, .08, 0)); for (const q of [d, J.nguc, d.clone().addScaledVector(phai, .16).add(V(0, -.3, 0)), d.clone().addScaledVector(phai, -.16).add(V(0, -.3, 0))]) { const s = q.clone().project(cam); if (Math.abs(s.x) > 1 || Math.abs(s.y) > 1 || s.z > 1) continue; trong++; const h = q.clone().sub(cam.position), L = h.length(); ray.set(cam.position, h.normalize()); ray.near = cam.near; ray.far = L - .35; const c = ray.intersectObjects(vatThe, false)[0]; if (c) { let o = c.object, n = o.name; while (!n && o.parent) { o = o.parent; n = o.name; } vat ||= (n || o.type) + '@' + c.distance.toFixed(1); } else thay++; } }
      che.push(!trong ? 'n' : thay === 0 ? 'X' : thay <= trong / 3 ? 'x' : '.'); }
    if (che.some(c => c === 'X') || che.filter(c => c !== '.').length > 1) ra.push([p.id, p.may?.ma, ten0, che.join(''), vat]); }
  return ra; }, [`/modules/wuxia/tam/${ma}/phim.json`, ids]);
await dong(); for (const r of kq) console.log(r.join('  ')); console.log(`${ma}: ${kq.length} phân cảnh có lúc bị che (X: không thấy người, x: thấy rất ít, n: người ở ngoài khung)`); if (loi.length) console.log('LỖI', loi[0]);
