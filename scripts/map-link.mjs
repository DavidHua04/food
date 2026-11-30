// 从标准输入读一条地图链接（避免 & 和 ! 被命令行吃掉），打印可以放进 info.yaml 的内容
//   node scripts/map-link.mjs <<'EOF'
//   https://maps.app.goo.gl/xxxx
//   EOF
let input = ''; for await (const s of process.stdin) input += s;
const found = input.match(/https?:\/\/[^\s<>"，。）]+/);
const fail = m => { console.error(m); process.exit(1); };
if (!found) fail('没有找到链接');
const short = h => h === 'maps.app.goo.gl' || h === 'goo.gl';
const google = h => /^(www\.|maps\.)?google\.(com|[a-z]{2}|com?\.[a-z]{2})$/.test(h);
let url = new URL(found[0]);
// 只跟随 Google 自己的短链，一跳一跳走
for (let i = 0; i < 5 && short(url.hostname); i++) {
  const next = (await fetch(url, { redirect: 'manual', signal: AbortSignal.timeout(15000) })).headers.get('location');
  if (!next) fail('短链没有跳转，请在浏览器里打开后复制地址栏');
  url = new URL(next, url);
}
if (url.hostname === 'consent.google.com' && url.searchParams.get('continue')) url = new URL(url.searchParams.get('continue'));
if (!google(url.hostname)) fail(`不是 Google 地图链接（${url.hostname}）。其他地图请直接写进 link，并手动填坐标`);
let s = url.href; try { s = decodeURIComponent(s); } catch {}
const pair = [...s.matchAll(/!1s0x([0-9a-f]{1,16}):0x([0-9a-f]{1,16})/gi)].pop() ?? s.match(/[?&]ftid=0x([0-9a-f]{1,16}):0x([0-9a-f]{1,16})/i);
const id = url.searchParams.get('query_place_id') ?? s.match(/!19s(ChIJ[\w-]{23})/)?.[1];
const le = h => Buffer.from(h.padStart(16, '0'), 'hex').reverse();
const place = id ?? (pair && Buffer.concat([Buffer.from([0x0a, 0x12, 0x09]), le(pair[1]), Buffer.from([0x11]), le(pair[2])]).toString('base64url'));
if (!place) fail(`链接里没有地点编号（可能是搜索结果或一个区域）。请点进那家店再复制。\n展开后：${url.href}`);
// !3d!4d 才是地点坐标，@ 后面只是当时的屏幕中心
const at = [...s.matchAll(/!3d(-?[\d.]+)!4d(-?[\d.]+)/g)].pop();
const name = s.match(/\/maps\/place\/([^/@]+)/)?.[1]?.replaceAll('+', ' ');
if (name) console.log(`# 店名：${name}`);
console.log(at ? `at: [${at[2]}, ${at[1]}]` : '# 链接里没有坐标：打开下面的核对链接，再复制地址栏的长链接来一次');
console.log(`place: ${place}`);
console.log(`# 核对：https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name ?? 'restaurant')}&query_place_id=${place}`);
