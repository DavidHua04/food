// 英文更新完以后运行：npm run stamp -- <id...>   记下英文对应的是哪一版中文
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { parse } from 'yaml';
import { fingerprint } from '../src/lib/source.mjs';
const ids = process.argv.slice(2);
if (!ids.length) { console.error('用法：npm run stamp -- <id...>'); process.exit(1); }
for (const id of ids) {
  const dir = (await readdir('src/cases')).find(d => d.replace(/^\d{3}-/, '') === id);
  if (!dir) { console.error(`没有找到 ${id}`); process.exit(1); }
  const f = `src/cases/${dir}/info.yaml`, raw = await readFile(f, 'utf8');
  const text = await readFile(`src/cases/${dir}/zh.md`, 'utf8').catch(() => '');
  const line = `en_source: "${fingerprint(parse(raw), text)}"`;
  await writeFile(f, /^en_source:.*$/m.test(raw) ? raw.replace(/^en_source:.*$/m, line) : raw.trimEnd() + `\n${line}\n`);
  console.log(`${id} 已标记`);
}
