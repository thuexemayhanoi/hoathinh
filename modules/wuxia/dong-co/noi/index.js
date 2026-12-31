// ADAPTER THỐNG NHẤT: mọi công nghệ ngoài đều nói cùng một kiểu { ten, loai, giayPhep, batBuoc, sanSang() → {ok, ban, lyDo}, lam(viec, o) }.
// Phần lõi chỉ gọi qua đây nên thay hay bỏ một công nghệ không phải sửa chỗ khác.
import { ink } from './ink.js'; import { yarn } from './yarn.js'; import { ffmpeg } from './ffmpeg.js'; import { hyperframes } from './hyperframes.js'; import { blender } from './blender.js'; import { godot } from './godot.js'; import { threejs } from './threejs.js'; import { giong } from './giong.js';
export const NOI = { ink, yarn, threejs, ffmpeg, giong, hyperframes, blender, godot };
export const lay = ten => { const a = NOI[ten]; if (!a) throw Error('không có adapter ' + ten); return a; };
export async function kiemHet() { const r = []; for (const a of Object.values(NOI)) { let s; try { s = await a.sanSang(); } catch (e) { s = { ok: false, lyDo: String(e.message || e).slice(0, 160) }; } r.push({ ten: a.ten, loai: a.loai, giayPhep: a.giayPhep, batBuoc: !!a.batBuoc, ...s }); } return r; }
