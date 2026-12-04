// 给书房墙上（桌上）的世界地图用：住过的地方和每处立了几宗案（样例不算）。
import { homes } from '../homes';
import { loadCases } from '../lib/cases';

export async function GET() {
  const cases = (await loadCases('en')).filter(c => !c.sample);
  const list = homes.map(({ id, name, at, from, to, city }) => ({ id, name, at, from, to, cases: city ? cases.filter(c => c.city === city).length : 0 }));
  return new Response(JSON.stringify({ homes: list }), { headers: { 'content-type': 'application/json' } });
}
