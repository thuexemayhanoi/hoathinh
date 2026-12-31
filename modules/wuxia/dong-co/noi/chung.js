import { spawnSync, execFileSync } from 'node:child_process'; import fs from 'node:fs'; import path from 'node:path';
export const tim = (bien, ...ung) => { for (const f of [process.env[bien], ...ung]) if (f && (f.includes('/') ? fs.existsSync(f) : spawnSync('sh', ['-c', 'command -v ' + f]).status === 0)) return f; return null; };
export const chay = (f, a, o = {}) => execFileSync(f, a, { encoding: 'utf8', maxBuffer: 1 << 28, stdio: ['pipe', 'pipe', 'pipe'], ...o }); export const CC = process.env.CONG_CU || '/home/claude/cong-cu'; export { path, fs };
