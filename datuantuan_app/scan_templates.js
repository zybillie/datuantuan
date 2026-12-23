const fs = require('fs');
const path = require('path');
const compiler = require('@dcloudio/uni-template-compiler');

const SRC = 'C:/Users/imgiv/Desktop/manong/project/datuantuan/datuantuan_app/src';
let count = 0, errors = [];
function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory()) { walk(p); continue; }
    if (!f.endsWith('.vue')) continue;
    const s = fs.readFileSync(p, 'utf8');
    const m = s.match(/<template>([\s\S]*?)<\/template>\s*<script/);
    if (!m) continue;
    count++;
    try {
      compiler.compile(m[1]);
    } catch (e) {
      errors.push([path.relative(SRC, p), e.message]);
    }
  }
}
walk(SRC);
console.log('扫描模板数:', count, '错误数:', errors.length);
for (const [rel, msg] of errors.slice(0, 30)) {
  console.log('ERR:', rel, '|', msg.slice(0, 150));
}
