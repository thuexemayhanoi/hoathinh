import test from 'node:test'; import { spawnSync } from 'node:child_process'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const G = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), PY = process.env.PYTHON || 'python3', co = !spawnSync(PY, ['-c', 'import numpy,scipy']).status;
test('âm thanh: không có khâu nào sinh tiếng rè', { skip: co ? false : 'máy thiếu numpy, scipy' }, () => { const r = spawnSync(PY, ['thu/am_thanh.py'], { cwd: G, encoding: 'utf8' }); if (r.status) throw new Error(r.stdout + r.stderr); });
