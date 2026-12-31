// RULE ENGINE: luật giang hồ viết trong du-lieu/luat.json. Suy diễn tiến: sự kiện + trạng thái → hệ quả; kèm lý do để soát được.
export const TINH = ['cương', 'nhu', 'âm', 'dương', 'xảo', 'tĩnh'];
const lay = (o, d) => d.split('.').reduce((a, k) => a?.[k], o);
const PHEP = { '=': (a, b) => a === b, '!=': (a, b) => a !== b, '>': (a, b) => a > b, '>=': (a, b) => a >= b, '<': (a, b) => a < b, '<=': (a, b) => a <= b, co: (a, b) => Array.isArray(a) ? a.includes(b) : !!a?.[b], thieu: (a, b) => !(Array.isArray(a) ? a.includes(b) : a?.[b]) };
const gia = (x, C) => typeof x === 'string' && x.startsWith('$') ? lay(C, x.slice(1)) : x;
export class Luat {
  constructor(d) { this.d = d; this.bac = Object.fromEntries(d.canhGioi.map((c, i) => [c.ma, i])); }
  dung(dk, C) { return (dk || []).every(([a, p, b]) => { const f = PHEP[p]; if (!f) throw Error('phép lạ ' + p); return f(lay(C, a), gia(b, C)); }); }
  bacCua(nv) { return typeof nv.canhGioi === 'number' ? nv.canhGioi : this.bac[nv.canhGioi] ?? 0; }
  // nhân vật có được dùng tuyệt kỹ này không
  duocDung(nv, chieu, tt = {}) { const L = []; const can = this.bac[chieu.canhGioi] ?? chieu.canhGioi ?? 0; if (this.bacCua(nv) < can) L.push(`cần cảnh giới ${this.d.canhGioi[can]?.ten}, đang ở ${this.d.canhGioi[this.bacCua(nv)]?.ten}`); if (chieu.phai && chieu.phai !== nv.phai && !(nv.hocThem || []).includes(chieu.ma)) L.push(`tuyệt kỹ của phái khác (${chieu.phai})`); if (chieu.binh && nv.binh && chieu.binh !== nv.binh && chieu.binh !== 'tay không') L.push(`cần ${chieu.binh}, đang cầm ${nv.binh}`); if ((tt.noiLuc ?? 100) < (chieu.ton ?? 0)) L.push(`nội lực còn ${Math.round(tt.noiLuc)} dưới ${chieu.ton}`); if (chieu.tay === 2 && (tt.thuong || []).includes('tay')) L.push('đang thương ở tay'); if (/khinh/.test(chieu.loai || '') && (tt.thuong || []).includes('chân')) L.push('đang thương ở chân'); if ((tt.phongHuyet || 0) > 0) L.push('huyệt đạo bị phong'); return { ok: !L.length, lyDo: L }; }
  // tương khắc nội công
  heSo(a, b) { return this.d.tuongKhac.find(k => k[0] === a && k[1] === b)?.[2] ?? 1; }
  lucDanh(nv, tt, chieu = {}, dich = {}) { const b = this.bacCua(nv); return (10 + b * 7 + (chieu.luc || 0)) * (.55 + .45 * (tt.noiLuc ?? 100) / 100) * (.6 + .4 * (tt.mau ?? 100) / 100) * this.heSo(chieu.tinh || nv.tinh, dich.tinh); }
  // suy diễn: chạy luật tới khi không còn gì mới
  xet(C) { const kq = [], da = new Set(); let doi = true, vong = 0; while (doi && vong++ < 12) { doi = false; for (const l of this.d.luat) { if (da.has(l.ma) || !this.dung(l.khi, C)) continue; da.add(l.ma); doi = true; for (const [duong, phep, v] of l.thi || []) { const p = duong.split('.'), k = p.pop(); let o = C; for (const x of p) o = o[x] ??= {}; const g = gia(v, C); if (phep === 'dat') o[k] = g; else if (phep === 'cong') o[k] = Math.max(-100, Math.min(100, (o[k] || 0) + g)); else if (phep === 'them') { o[k] ||= []; if (!o[k].includes(g)) o[k].push(g); } else throw Error('hệ quả lạ ' + phep); } kq.push({ ma: l.ma, ten: l.ten, vi: l.vi }); } } return kq; }
}
