// 36 KHUÔN MẶT: 24 nam, 12 nữ. Mỗi khuôn khác hình đầu, mắt, mày, mũi, miệng. Nhân vật cùng khuôn vẫn lệch nhau vài phần trăm theo mã (lechMat).
// Mặt tự thiết kế, không lấy từ người thật, tượng thờ hay tranh thờ nào.
// dam: đẩy mạnh chỗ khác nhau so với mặt trung bình để nhìn xa vẫn phân biệt được
const dam = (v, tb, k) => tb + (v - tb) * k, doi = o => ({ ...o, gian: dam(o.gian ?? .0395, .0395, 1.5), mayXeo: dam(o.mayXeo ?? .0035, .0035, 1.45), mayCong: dam(o.mayCong ?? .0048, .0048, 1.35), may: (o.may || 0) * 1.3 });
const E = (w, h, cheo, o = {}) => ({ w: .0215 * dam(w, 1, 1.5), h: .0142 * dam(h, 1, 1.3), cheo: dam(cheo, .14, 1.25), mi: 1, day: .0040, ...doi(o) }), F = (w, h, cheo, o = {}) => ({ w: .0222 * dam(w, 1, 1.3), h: .0166 * dam(h, 1, 1.3), cheo: dam(cheo, .18, 1.2), mi: 1.3, day: .0044, ...doi(o) });
export const KHUON = {
  // —— nam ——
  M01: { ta: 'mặt vuông, mày lưỡi mác, mắt sáng', dau: 'dien', mat: { kieuMat: E(1.05, 1.02, .16, { mayXeo: .0075, mayCong: .0030 }), dayMay: .0086, songMui: .5 } },
  M02: { ta: 'mặt dài, gầy, mắt nhỏ sắc', dau: 'dai', mat: { kieuMat: E(1.02, .70, .24, { mayXeo: .0055, gian: .0375 }), dayMay: .0052, songMui: .8, hop: .5, mieng: .92 } },
  M03: { ta: 'dân sông nước, má cao, môi dày, mắt tròn', dau: { goc: 'go', rong: .101, ham: .28 }, mat: { kieuMat: E(.98, 1.22, .06, { gian: .0425, mayCong: .0062, iris: .92 }), dayMay: .0080, muiR: 1.35, mieng: 1.15, moiDay: 1.1 } },
  M04: { ta: 'tròn hiền, mắt cười', dau: 'tron', mat: { kieuMat: E(.94, .90, -.02, { mayCong: .0078, mayXeo: -.0015, gian: .0415 }), dayMay: .0062, muiR: 1.25, mieng: 1.08 } },
  M05: { ta: 'hàm bạnh, mày rậm, mắt dữ', dau: 'vam', mat: { kieuMat: E(1.0, .84, .22, { mayXeo: .0085, mayCong: .0018, may: -.0030 }), dayMay: .0118, mayRam: 1, muiR: 1.5, mieng: 1.2, songMui: .6 } },
  M06: { ta: 'thư sinh, cằm nhọn, mắt dài', dau: 'nhon', mat: { kieuMat: E(1.14, .88, .18, { mayXeo: .0050, mayCong: .0050 }), dayMay: .0050, muiR: .88, mieng: .90 } },
  M07: { ta: 'khắc khổ, má hóp, mày xệch', dau: 'go', mat: { kieuMat: E(.98, .92, .08, { mayXeo: -.0035, mayCong: .0052, gian: .0385 }), dayMay: .0070, hop: 1, bong: .6, songMui: .7 } },
  M08: { ta: 'quý tộc, trán cao, mày dài', dau: 'traxoan', mat: { kieuMat: E(1.12, .96, .15, { mayXeo: .0060, mayCong: .0058, may: .0026 }), dayMay: .0060, songMui: .6, muiR: .95 } },
  M09: { ta: 'mập, má xệ, mắt ti hí', dau: 'le', mat: { kieuMat: E(.86, .62, .10, { gian: .0425, mayCong: .0066, may: .0035 }), dayMay: .0048, muiR: 1.4, mieng: .88, bong: .8 } },
  M10: { ta: 'mặt ngựa, mũi dài, cằm lệch', dau: { goc: 'dai', cao: .144, cam: .018, mui: 1.6 }, mat: { kieuMat: E(.92, .86, .02, { gian: .0365, may: .0015 }), dayMay: .0066, muiR: 1.1, mieng: 1.0, miengCao: -.003, songMui: .9 } },
  M11: { ta: 'thảo nguyên, mặt bẹt rộng, mắt xếch', dau: { goc: 'tron', rong: .116, sau: .108, ma: .018, mui: .85 }, mat: { kieuMat: E(1.06, .58, .34, { gian: .0440, mayXeo: .0080, mayCong: .0024, may: .0015 }), dayMay: .0056, muiR: 1.3, mieng: 1.06 } },
  M12: { ta: 'tướng thảo nguyên, gò má gồ, mày chĩa', dau: { goc: 'vam', ma: .020, mui: 1.0 }, mat: { kieuMat: E(1.10, .66, .36, { gian: .0425, mayXeo: .0115, mayCong: .0010, may: -.0015 }), dayMay: .0092, mayRam: .6, muiR: 1.35, mieng: 1.1 } },
  M13: { ta: 'mặt chữ điền đứng tuổi, mắt điềm', dau: { goc: 'dien', rong: .105, cao: .132 }, mat: { kieuMat: E(1.06, .84, .08, { mayCong: .0044, may: .0010 }), dayMay: .0074, bong: .5, muiR: 1.12 } },
  M14: { ta: 'mặt chuột, mắt liếc, cằm nhọn', dau: { goc: 'nhon', rong: .093, ham: .58, mui: 1.5 }, mat: { kieuMat: E(.84, .72, .26, { gian: .0355, mayXeo: .0070, mayCong: .0015 }), dayMay: .0042, muiR: .85, mieng: .84, songMui: .5 } },
  M15: { ta: 'trai làng, mặt ngắn, mũi hếch', dau: { goc: 'tron', rong: .104, cao: .118, ham: .30, mui: .9 }, mat: { kieuMat: E(1.0, 1.16, .04, { gian: .0405, mayCong: .0064, may: .0015 }), dayMay: .0070, muiR: 1.22, mieng: 1.06 } },
  M16: { ta: 'kiêu binh, mắt một mí, miệng trễ', dau: { goc: 'dien', ham: .22, cam: .018 }, mat: { kieuMat: E(1.10, .60, .18, { mayXeo: .0045, mayCong: .0025, may: .0005 }), dayMay: .0078, mieng: 1.12, miengCao: -.002, songMui: .5 } },
  M17: { ta: 'quan văn, mặt trái xoan, mắt hẹp', dau: { goc: 'traxoan', rong: .094, cao: .135 }, mat: { kieuMat: E(1.08, .66, .12, { mayXeo: .0015, mayCong: .0066, may: .0030 }), dayMay: .0044, muiR: .92, mieng: .84, bong: .4 } },
  M18: { ta: 'sẹo chiến, mày đứt, mắt lì', dau: { goc: 'go', rong: .104, ham: .20, cam: .016 }, mat: { kieuMat: E(.96, .78, .14, { mayXeo: .0060, mayCong: .0016, may: -.0020 }), dayMay: .0084, seo: 'trai', songMui: .7, muiR: 1.2 } },
  M19: { ta: 'lực điền, cổ to, mắt thật thà', dau: { goc: 'vam', ham: .18, cam: .010 }, mat: { kieuMat: E(.98, 1.06, -.04, { gian: .0425, mayCong: .0050, mayXeo: -.0005 }), dayMay: .0092, muiR: 1.4, mieng: 1.14, moiDay: .9 } },
  M20: { ta: 'miền núi, da sạm, gò má rộng, mắt sâu', dau: { goc: 'go', rong: .105, cao: .127, ma: .020, ham: .30 }, mat: { kieuMat: E(1.04, .86, .16, { gian: .0410, may: -.0025, mayCong: .0030, mayXeo: .0040 }), dayMay: .0088, mayRam: .5, muiR: 1.28 } },
  M21: { ta: 'người trẻ tuổi đôi mươi, mặt thanh', dau: { goc: 'traxoan', cao: .125, ham: .34 }, mat: { kieuMat: E(1.06, 1.14, .12, { mayXeo: .0055, mayCong: .0052 }), dayMay: .0068 } },
  M22: { ta: 'mặt rỗ, mũi sư tử, miệng rộng', dau: { goc: 'vam', rong: .111, mui: 1.5 }, mat: { kieuMat: E(.94, .94, .10, { gian: .0430, may: -.0015 }), dayMay: .0104, mayRam: .8, muiR: 1.7, mieng: 1.28, ro: 1 } },
  M23: { ta: 'ẩn sĩ, mặt thon, mắt khép', dau: { goc: 'dai', rong: .095, cao: .136, ham: .38 }, mat: { kieuMat: E(1.06, .54, .05, { mayXeo: -.0025, mayCong: .0070, may: .0040 }), dayMay: .0046, hop: .6, mieng: .9 } },
  M24: { ta: 'xấu lạ, trán dô, mắt to, tai lớn', dau: { goc: 'le', rong: .108, cao: .126, ham: .36, mui: .8 }, mat: { kieuMat: E(.92, 1.30, -.06, { gian: .0450, mayCong: .0040, mayXeo: -.0020, may: .0045, iris: .84 }), dayMay: .0058, muiR: 1.55, mieng: 1.26, moiDay: 1 } },
  // —— nữ ——
  F01: { ta: 'trái xoan, mắt phượng', dau: 'nu', mat: { kieuMat: F(1.08, .92, .30, { mayXeo: .0055 }), dayMay: .0038 } },
  F02: { ta: 'tròn, mắt bồ câu', dau: 'nutron', mat: { kieuMat: F(1.0, 1.14, .08, { mayCong: .0060, gian: .0410 }), dayMay: .0042, mieng: 1.05 } },
  F03: { ta: 'sắc, cằm nhọn, mày kiếm', dau: 'nusac', mat: { kieuMat: F(1.06, .84, .34, { mayXeo: .0085, mayCong: .0020 }), dayMay: .0056, songMui: .4 } },
  F04: { ta: 'mặt dài, mắt buồn', dau: 'nudai', mat: { kieuMat: F(1.04, .96, .04, { mayXeo: -.0015, mayCong: .0056 }), dayMay: .0034, mieng: .92 } },
  F05: { ta: 'mặt vuông nữ tướng, mày rõ', dau: 'nudien', mat: { kieuMat: F(1.06, .96, .20, { mayXeo: .0065, mayCong: .0032 }), dayMay: .0066, mieng: 1.1, songMui: .4 } },
  F06: { ta: 'gái sông nước, da bánh mật, mắt to', dau: { goc: 'nutron', ham: .38, ma: .010 }, mat: { kieuMat: F(1.06, 1.20, .12, { gian: .0418, mayCong: .0052 }), dayMay: .0052, muiR: 1.18, mieng: 1.12 } },
  F07: { ta: 'bà già miền quê, má hóp', dau: 'nugia', mat: { kieuMat: F(.94, .74, -.02, { mayCong: .0058, mayXeo: -.0020 }), dayMay: .0036, hop: .7, bong: .8 } },
  F08: { ta: 'miền núi, gò má cao, mắt dài', dau: { goc: 'nusac', rong: .101, ma: .013, ham: .40 }, mat: { kieuMat: F(1.14, .80, .24, { gian: .0420, mayXeo: .0045 }), dayMay: .0050, muiR: 1.1 } },
  F09: { ta: 'cung cấm, mặt nhỏ, mắt nghiêng', dau: { goc: 'nu', rong: .093, ham: .44 }, mat: { kieuMat: F(1.10, 1.0, .22, { mayXeo: .0020, mayCong: .0070, may: .0015 }), dayMay: .0030, mieng: .86 } },
  F10: { ta: 'đàn bà đảm, mặt đầy, môi dày', dau: { goc: 'nudien', rong: .106, ham: .22 }, mat: { kieuMat: F(.98, .88, .10, { gian: .0415, mayCong: .0044 }), dayMay: .0050, muiR: 1.2, mieng: 1.18, bong: .3 } },
  F11: { ta: 'thiếu phụ nghiêm, mắt lạnh', dau: { goc: 'nudai', rong: .096, ham: .34, cam: .012 }, mat: { kieuMat: F(1.10, .72, .20, { mayXeo: .0050, mayCong: .0036, may: -.0010 }), dayMay: .0044, mieng: .94, songMui: .5 } },
  F12: { ta: 'lanh lợi, mũi nhỏ, miệng tươi', dau: { goc: 'nutron', rong: .096, cao: .116, mui: .6 }, mat: { kieuMat: F(1.0, 1.08, .18, { mayXeo: .0040, mayCong: .0062, may: .0020 }), dayMay: .0042, muiR: .85, mieng: 1.1 } },
};
// lệch nhẹ theo mã nhân vật: hai người cùng khuôn vẫn khác nhau
export function layMat(khuon, r, DAU) { const K = KHUON[khuon]; if (!K) throw Error('không có khuôn mặt ' + khuon); const q = (v, b) => +(v * (1 + (r() * 2 - 1) * b)).toFixed(5), g = typeof K.dau === 'object' ? { ...DAU[K.dau.goc], ...K.dau } : { ...DAU[K.dau] }; const dau = { ...g, rong: q(g.rong, .022), cao: q(g.cao, .018), ham: q(g.ham, .12), cam: q(g.cam, .2), mui: q(g.mui, .08) }, m = K.mat, e = { ...m.kieuMat }; e.w = q(e.w, .05); e.h = q(e.h, .07); e.cheo = +(e.cheo + (r() - .5) * .05).toFixed(4); e.gian = q(e.gian ?? .0395, .025); e.mayCong = q(e.mayCong ?? .0048, .18); return { dau, mat: { ...m, kieuMat: e, dayMay: q(m.dayMay, .1), muiR: q(m.muiR || 1, .06), mieng: q(m.mieng || 1, .05) } }; }
