// node cong-cu/do-don.mjs → thu-vien/do-don.json (sinh tự động, chạy lại khi sửa động tác)
import { mo } from '../../../phim/may/trinh-duyet.mjs'; import fs from 'node:fs';
const { pg, loi, dong } = await mo('modules/wuxia/xem/trang.html', [320, 200]); const r = await pg.evaluate(async () => (await nap('/modules/wuxia/xem/do-don.js')).chay()); await dong(); if (loi.length) { console.log(loi.join('\n')); process.exit(1); }
const o = r[0].tin; fs.writeFileSync(new URL('../thu-vien/do-don.json', import.meta.url), '{\n' + Object.entries(o).map(([k, v]) => ` "${k}": ${JSON.stringify(v)}`).join(',\n') + '\n}\n'); console.log(Object.keys(o).length, 'động tác,', Object.values(o).filter(x => x.don).length, 'đòn có điểm trúng');
