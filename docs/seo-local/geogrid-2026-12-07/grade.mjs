// Foto do mapa em grade (geogrid) — item 3.22 (mês zero) / 6.10 (repetição) da ficha SEO da Keffer.
// Método copiado de ~/.mxc-build/conex-bpo/grade-mapa/grade.mjs (Conex, 23/11/2026), sem mexer nele.
// Uso: node grade.mjs [--teste] [--zoom N] [--refazer]
//   --refazer = lê grade.json e mede de novo só os pontos que falharam (posicao null), no mesmo dia
//   --teste = só o ponto central e a 1ª busca (não grava grade.json, grava teste-*.json)
// Mesma grade, mesmas buscas, mesmo aparelho (computador) em toda repetição.
import { createRequire } from 'node:module';
const require = createRequire('/Users/jmccl/.mxc-build/conex-bpo/'); // playwright 1.63 já instalado lá (só leitura)
const { chromium } = require('playwright');
import fs from 'node:fs';

const ALVO_NOME = /caroline\s+keffer/i;
const ALVO_CID = '0x56bd8f0e3f9f3a76';          // CID 6250309149219830390 em hexadecimal (aparece no link do resultado)
const CENTRO = { lat: -8.04107, lng: -34.90832 }; // alfinete do Perfil (Rua Araguatins 63, Torre), conferido em 03/11/2026
const LADO = 5, PASSO_KM = 1;                     // 5x5 = 25 pontos, 1 km entre eles (4 km de lado)
const arg = (k) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : null; };
const ZOOM = Number(arg('--zoom') || 16); // 16 = geometria da Conex (passo 4 km, zoom 14) reduzida 4x; ver README
const BUSCAS = ['veterinário', 'clínica veterinária', 'pet shop', 'clínica de exóticos'];
const teste = process.argv.includes('--teste');
const refazer = process.argv.includes('--refazer');
const PAUSA_MIN = 15000, PAUSA_MAX = 30000;        // ritmo humano: 15–30 s entre cargas, uma por vez

function pontos() {
  const out = [], m = (LADO - 1) / 2;
  const dLat = PASSO_KM / 111.32, dLng = PASSO_KM / (111.32 * Math.cos(CENTRO.lat * Math.PI / 180));
  for (let i = 0; i < LADO; i++) for (let j = 0; j < LADO; j++)
    out.push({ linha: i, col: j, lat: +(CENTRO.lat + (m - i) * dLat).toFixed(5), lng: +(CENTRO.lng + (j - m) * dLng).toFixed(5) });
  return out; // linha 0 = norte, col 0 = oeste; [2,2] = alfinete
}
const espera = ms => new Promise(r => setTimeout(r, ms));
const agora = () => new Date().toLocaleString('pt-BR', { timeZone: 'America/Recife' });
const dir = new URL('./', import.meta.url).pathname;
const arquivo = teste ? `${dir}teste-zoom${ZOOM}-${Date.now()}.json` : `${dir}grade.json`;

const anterior = refazer ? JSON.parse(fs.readFileSync(`${dir}grade.json`, 'utf8')) : null;
const inicio = anterior ? anterior.inicio : agora();
const lista = teste ? [pontos()[12]] : pontos();
const buscas = teste ? [BUSCAS[0]] : BUSCAS;
const resultados = anterior ? anterior.resultados : [];
const refeitos = anterior?.refeitos || [];
let parada = null;

function salvar(fim) {
  fs.writeFileSync(arquivo, JSON.stringify({
    inicio, fim: fim || null, parada, refeitos,
    aparelho: 'computador 1366x900, Chrome (Playwright headless) sem login, pt-BR, fuso America/Recife, geolocalização = o ponto',
    centro: CENTRO, lado: LADO, passo_km: PASSO_KM, zoom: ZOOM, buscas,
    alvo: { nome: 'Caroline Keffer', cid: '6250309149219830390', cid_hex: ALVO_CID },
    regra: 'posicao 1–20 entre os resultados orgânicos (anúncios "Patrocinado" fora); 21 = ausente do top 20',
    resultados,
  }, null, 1));
}

const browser = await chromium.launch({ channel: 'chrome' }); // headless (padrão)
try {
  let n = 0;
  laco: for (const q of buscas) {
    for (const p of lista) {
      const idx = resultados.findIndex(r => r.busca === q && r.linha === p.linha && r.col === p.col);
      if (refazer && (idx < 0 || resultados[idx].posicao != null)) continue;
      if (n++ > 0) await espera(PAUSA_MIN + Math.random() * (PAUSA_MAX - PAUSA_MIN));
      const ctx = await browser.newContext({ locale: 'pt-BR', timezoneId: 'America/Recife', geolocation: { latitude: p.lat, longitude: p.lng }, permissions: ['geolocation'], viewport: { width: 1366, height: 900 } });
      const page = await ctx.newPage();
      let erro = null, nomes = [], anuncios = [];
      try {
        const url = `https://www.google.com/maps/search/${encodeURIComponent(q)}/@${p.lat},${p.lng},${ZOOM}z?hl=pt-BR`;
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
        const bloqueio = async () => /\/sorry\/|captcha/i.test(page.url()) ||
          /tráfego incomum|unusual traffic|não sou um robô|not a robot/i.test(await page.evaluate(() => document.body?.innerText?.slice(0, 3000) || '').catch(() => ''));
        if (await bloqueio()) { parada = `captcha/tráfego incomum em "${q}" [${p.linha},${p.col}] às ${agora()}`; await ctx.close(); break laco; }
        const rej = page.getByRole('button', { name: /Rejeitar tudo/i }); if (await rej.count()) await rej.first().click().catch(() => {});
        await page.waitForSelector('div[role=feed], h1', { timeout: 30000 }).catch(() => {});
        await espera(2000);
        for (let k = 0; k < 8; k++) {
          const itens = await page.$$eval('div[role=feed] a.hfpxzc', as => as.map(a => {
            const card = a.closest('div.Nv2PK') || a.parentElement;
            return { nome: a.getAttribute('aria-label'), href: a.getAttribute('href') || '', patrocinado: /Patrocinado|Sponsored/i.test(card?.innerText || '') };
          }));
          anuncios = itens.filter(x => x.patrocinado).map(x => x.nome);
          nomes = itens.filter(x => !x.patrocinado);
          if (nomes.length >= 20) break;
          if (await page.$eval('div[role=feed]', f => /chegou ao final|end of the list/i.test(f.innerText)).catch(() => false)) break;
          await page.$eval('div[role=feed]', f => f.scrollBy(0, 3000)).catch(() => {});
          await espera(1800);
        }
        if (await bloqueio()) { parada = `captcha/tráfego incomum em "${q}" [${p.linha},${p.col}] às ${agora()}`; await ctx.close(); break laco; }
        if (!nomes.length) { const h = await page.$eval('h1', e => e.innerText).catch(() => ''); if (h) nomes = [{ nome: h, href: page.url() }]; }
      } catch (e) { erro = String(e.message || e).slice(0, 200); }
      const top20 = nomes.slice(0, 20);
      const pos = top20.findIndex(x => ALVO_NOME.test(x.nome || '') || (x.href || '').includes(ALVO_CID)) + 1;
      const novo = ({ busca: q, ...p, posicao: erro || !top20.length ? null : (pos || 21), top: top20.slice(0, 3).map(x => x.nome), lidos: top20.length, anuncios, erro, top20: top20.map(x => x.nome) });
      if (refazer) { refeitos.push({ busca: q, linha: p.linha, col: p.col, quando: agora(), erro_anterior: resultados[idx].erro }); resultados[idx] = novo; } else resultados.push(novo);
      console.log(agora(), q, `[${p.linha},${p.col}]`, erro ? 'ERRO ' + erro : (pos || '—'), `(${top20.length} lidos, ${anuncios.length} anúncio)`, '|', top20.slice(0, 3).map(x => x.nome).join(' · '));
      salvar();
      await ctx.close();
    }
  }
} finally {
  await browser.close();
}
const fim = anterior ? anterior.fim : agora();
salvar(fim);
if (parada) console.error('PARADO:', parada);
for (const q of buscas) {
  const r = resultados.filter(x => x.busca === q && x.posicao != null);
  if (!r.length) continue;
  const top3 = r.filter(x => x.posicao <= 3).length, aparece = r.filter(x => x.posicao <= 20).length;
  const media = (r.reduce((s, x) => s + x.posicao, 0) / r.length).toFixed(1);
  console.log(`${q}: top 3 em ${top3}/${r.length} (${Math.round(100 * top3 / r.length)}%), aparece em ${aparece}, posição média ${media}`);
  for (let i = 0; i < LADO && !teste; i++) console.log('  ' + r.filter(x => x.linha === i).map(x => String(x.posicao > 20 ? '·' : x.posicao).padStart(3)).join(''));
}
console.log('início', inicio, '· fim', fim, '· salvo em', arquivo);
