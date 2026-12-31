// Nạp toàn bộ thư viện và luật ở phía Node (chạy với: node --import ./cong-cu/three-node.mjs …)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { docTep } from '../thu-vien/doc.js'; import { Luat } from './luat.js';
export const GOC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'); export const doc = f => fs.readFileSync(path.join(GOC, f), 'utf8'); export const js = f => JSON.parse(doc(f));
export function napHet() { const DT = {}; for (const f of ['giao-dau', 'binh-khi', 'khinh-cong', 'sinh-hoat']) Object.assign(DT, docTep(doc(`thu-vien/${f}.txt`))); return { DT, DD: js('thu-vien/do-don.json'), luat: new Luat(js('du-lieu/luat.json')), san: js('canh/san-dien.json') }; }
