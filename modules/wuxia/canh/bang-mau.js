// BẢNG MÀU: kho cảnh gốc chỉ có độ sáng (đen trắng). File này cho mỗi loại vật liệu một màu, mỗi bối cảnh chọn một bảng.
// Màu là hệ số nhân (tuyến tính) lên độ sáng gốc nên vân, bóng, độ đậm nhạt của kho gốc giữ nguyên.
import * as THREE from 'three';
const GOC = {
  earth: [1.16, 1.02, .58], stone: [.98, 1.0, 1.0], wood: [1.5, .95, .6], cloth: [1.12, .98, .86], brick: [1.3, .98, .82], crack: [1.2, .95, .7], skin: [1.2, .98, .8], ink: [.9, .95, 1.05],
  ngoi: [.72, .92, 1.12], tuong: [1.14, 1.04, .88], go: [1.55, .92, .56], son: [2.3, .52, .34], gach: [1.2, .98, .86], da: [.98, 1.0, 1.02], vang: [1.55, 1.12, .42], vai: [1.9, .55, .42], giay: [1.75, 1.0, .46],
  gom: [1.15, .92, .72], sang: [1.75, 1.05, .5], ngoc: [.5, 1.25, .95], su: [.85, 1.05, 1.2], xu: [.7, 1.1, .95], sat: [.95, 1, 1.08], thep: [.95, 1.02, 1.1], nuoc_vat: [.7, 1, 1.05],
  tranh: [1.42, 1.10, .56], phen: [1.40, 1.12, .62], leu: [1.26, 1.10, .82], dat: [1.38, .98, .62], rom: [1.62, 1.22, .48],
  la_la: [.72, 1.28, .34], la_thong: [.50, 1.14, .52], la_linhsam: [.50, 1.10, .62], la_lieu: [.82, 1.34, .32], la_hoa: [1.55, .86, 1.0], la_tre: [.66, 1.32, .32], la_co: [.80, 1.28, .30], la_lau: [1.25, 1.08, .72], la_duong: [.62, 1.12, .5], la_lua: [1.35, 1.2, .3],
  nuoc: [[.45, .95, 1.0], [.92, 1.02, 1.06]], thac: [[.7, 1, 1.1], [1, 1.03, 1.05]], dungnham: [[2.4, .4, .1], [1.9, 1.1, .4]], may: [[.72, .86, 1.1], [1.1, 1.02, .95]], tia: [1.25, 1.02, .72], sao: [.9, 1, 1.25], hat: [1, 1, 1], lua: [1.7, .85, .28], suong: [1, 1.02, 1.05],
};
const lay = (o, k) => ({ ...GOC, ...o, _: k });
export const BANG = {
  ngay: lay({}, 'ngay'),
  binhminh: lay({ may: [[.75, .72, 1.0], [1.35, .98, .74]], stone: [1.0, .98, 1.02], nuoc: [[.4, .75, .95], [1.3, .95, .75]], tia: [1.5, 1.0, .6] }, 'binhminh'),
  hoanghon: lay({ earth: [1.25, .92, .62], stone: [1.08, .97, .94], la_co: [1.1, 1.0, .4], la_la: [1.1, .95, .36], nuoc: [[.5, .62, .8], [1.55, .85, .5]], may: [[.8, .6, .85], [1.6, .88, .55]], tia: [1.7, .95, .45] }, 'hoanghon'),
  dem: lay({ earth: [.8, .95, 1.1], stone: [.8, .95, 1.2], la_la: [.55, 1.0, .85], la_tre: [.55, 1.05, .8], la_thong: [.5, .95, .9], la_co: [.6, 1.0, .85], nuoc: [[.35, .6, 1.0], [.7, .95, 1.35]], may: [[.5, .66, 1.1], [.75, .95, 1.3]], tia: [.7, .95, 1.4], suong: [.7, .9, 1.25] }, 'dem'),
  thu: lay({ earth: [1.25, .92, .56], la_la: [1.75, .78, .2], la_co: [1.35, 1.0, .36], la_lieu: [1.5, 1.05, .3], la_thong: [.85, 1.0, .5], la_hoa: [2.0, .55, .22], tia: [1.5, 1, .55] }, 'thu'),
  xuan: lay({ la_hoa: [1.6, .78, .98], la_co: [.8, 1.2, .45], tia: [1.3, 1.05, .8] }, 'xuan'),
  tuyet: lay({ earth: [.92, .99, 1.1], stone: [.9, .98, 1.1], ngoi: [.85, .95, 1.1], la_thong: [.6, .92, .82], la_linhsam: [.62, .95, .92], la_co: [1.0, 1.0, .85], nuoc: [[.5, .8, 1.05], [.95, 1.02, 1.1]], tia: [1.0, 1.05, 1.2] }, 'tuyet'),
  samac: lay({ earth: [1.45, .98, .58], stone: [1.35, .92, .66], la_co: [1.1, .98, .5], may: [[1.0, .8, .7], [1.4, 1.0, .7]] }, 'samac'),
  trongnha: lay({ stone: [1.05, .98, .92], brick: [1.15, .98, .85], tuong: [1.2, 1.02, .82] }, 'trongnha'),
  maumau: lay({ earth: [1.4, .72, .55], stone: [1.2, .85, .82], nuoc: [[.8, .3, .3], [1.6, .8, .7]], may: [[.9, .45, .5], [1.6, .75, .6]], la_la: [1.3, .6, .4], tia: [1.8, .6, .4] }, 'maumau'),
};
let nay = BANG.ngay;
export const datBang = k => { nay = typeof k === 'string' ? BANG[k] || BANG.ngay : lay(k, k._ || JSON.stringify(k).length); return nay; };
export const bangHienTai = () => nay._;
export const nhuom = (c, ten) => { const m = nay[ten]; if (!m || Array.isArray(m[0])) return c; c.r *= m[0]; c.g *= m[1]; c.b *= m[2]; return c; };
const v = a => `vec3(${a.map(x => x.toFixed(3)).join(',')})`;
// màu chèn thẳng vào shader lúc dựng cảnh: tối ngả màu đầu, sáng ngả màu sau
export const mauG = (ten, l = 'l') => { const m = nay[ten]; return Array.isArray(m?.[0]) ? `mix(${v(m[0])}, ${v(m[1])}, smoothstep(.0, .75, ${l}))` : v(m || [1, 1, 1]); };
