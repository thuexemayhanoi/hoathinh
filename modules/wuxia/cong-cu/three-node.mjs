// Cho node dùng chung bản three của repo (không cài trùng): node --import ./cong-cu/three-node.mjs …
import { registerHooks } from 'node:module'; import { pathToFileURL, fileURLToPath } from 'node:url'; import path from 'node:path'; import fs from 'node:fs';
const goc = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), T = [path.join(goc, '../../nhan-vat/kho/node_modules/three'), path.join(goc, 'node_modules/three')].find(p => fs.existsSync(p));
registerHooks({ resolve(s, c, n) { if (s === 'three') return { url: pathToFileURL(T + '/build/three.module.js').href, shortCircuit: true }; if (s.startsWith('three/addons/')) return { url: pathToFileURL(T + '/examples/jsm/' + s.slice(13)).href, shortCircuit: true }; return n(s, c); } });
