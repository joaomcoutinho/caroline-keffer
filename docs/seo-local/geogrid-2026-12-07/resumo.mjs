// Lê grade.json e imprime as métricas da régua em markdown (pro README). Uso: node resumo.mjs
import fs from 'node:fs';
const d = JSON.parse(fs.readFileSync(new URL('./grade.json', import.meta.url), 'utf8'));
const ALVO = /caroline\s+keffer/i;
for (const q of d.buscas) {
  const r = d.resultados.filter(x => x.busca === q);
  const ok = r.filter(x => x.posicao != null);
  if (!r.length) { console.log(`### "${q}"\n\nnão medida (parada antes)\n`); continue; }
  const top3 = ok.filter(x => x.posicao <= 3).length, aparece = ok.filter(x => x.posicao <= 20).length;
  const media = (ok.reduce((s, x) => s + x.posicao, 0) / ok.length).toFixed(1).replace('.', ',');
  console.log(`### "${q}"\n`);
  console.log(`- Keffer no top 3: **${top3}/${ok.length} pontos (${Math.round(100 * top3 / ok.length)}%)**`);
  console.log(`- Posição média em todos os pontos (ausente = 21): **${media}**`);
  console.log(`- Pontos em que ela aparece (top 20): **${aparece}/${ok.length}**`);
  if (ok.length < r.length) console.log(`- Pontos que falharam: ${r.length - ok.length}`);
  const anunc = r.filter(x => x.anuncios?.length).length;
  console.log(`- Pontos com anúncio na lista (fora da contagem): ${anunc}\n`);
  console.log('```\n        oeste ←       → leste\n' + [0, 1, 2, 3, 4].map(i => (i === 0 ? 'norte ' : i === 4 ? 'sul   ' : '      ') + r.filter(x => x.linha === i).sort((a, b) => a.col - b.col).map(x => String(x.posicao == null ? 'x' : x.posicao > 20 ? '·' : x.posicao).padStart(4)).join('')).join('\n') + '\n```');
  console.log('`·` = fora do top 20 · `x` = ponto falhou · centro [2,2] = alfinete\n');
  const cont = {};
  for (const x of r) for (const n of x.top || []) if (!ALVO.test(n)) cont[n] = (cont[n] || 0) + 1;
  const lista = Object.entries(cont).sort((a, b) => b[1] - a[1]).slice(0, 6);
  console.log('Quem mais aparece no top 3 (pontos de 25):\n');
  for (const [n, c] of lista) console.log(`- ${n}: ${c}`);
  console.log('');
}
