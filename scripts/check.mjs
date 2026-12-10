import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { aberturaPainel, planosInternet, planosRevenda, planosTv } from '../src/data/planos.js';
import { combos } from '../src/data/combos.js';
import { empresa } from '../src/data/empresa.js';
import { moeda } from '../src/components/ui.js';

const root=join(process.cwd(),'dist');
const paths=['','internet','ks-play-tv','combos','revenda','download','como-instalar','suporte','politica-de-privacidade','termos-de-uso'];
for(const path of paths){
  const html=await readFile(join(root,path,'index.html'),'utf8');
  assert.match(html,/<html lang="pt-BR">/);
  assert.match(html,/<title>[^<]+<\/title>/);
  assert.match(html,/<meta name="description" content="[^"]+">/);
  const graph=JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1]);
  assert.equal(graph['@context'],'https://schema.org');
  assert.equal(graph['@graph'][0].contactPoint.telephone,'+'+empresa.whatsapp);
  if(empresa.siteUrl) assert(html.includes('rel="canonical" href="'+empresa.siteUrl+(path?'/'+path:'/')+'"'));
  for(const image of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(image[0],/\balt="/);
    assert.match(image[0],/\bwidth="\d+"/);
    assert.match(image[0],/\bheight="\d+"/);
  }
  assert.match(html,/<main id="conteudo">/);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`H1 de ${path||'/'} deve ser único`);
  assert.match(html,/https:\/\/wa\.me\/5548996207709/);
  assert.doesNotMatch(html,/192\.168\.1\.47|Kalel2408|TIM BHTTP/);
}
const tv=await readFile(join(root,'ks-play-tv','index.html'),'utf8');
const combo=await readFile(join(root,'combos','index.html'),'utf8');
for (const [route, plans] of [['internet', planosInternet], ['revenda', planosRevenda]]) {
  const html = await readFile(join(root, route, 'index.html'), 'utf8');
  const home = await readFile(join(root, 'index.html'), 'utf8');
  const messages = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)]
    .map(match => new URL(match[1].replace(/&amp;/g, '&')).searchParams.get('text') || '');
  for (const plan of plans) {
    assert(html.includes(moeda(plan.preco)));
    assert(home.includes(moeda(plan.preco)));
    const price = moeda(plan.preco).replace(/\u00a0/g, ' ');
    assert(messages.some(message => message.includes(`${plan.acessos} acesso`) && message.includes(price) && message.includes(`${plan.validade} dias`)));
  }
}
const revenda = await readFile(join(root, 'revenda', 'index.html'), 'utf8');
assert(revenda.includes(moeda(aberturaPainel)));
assert(decodeURIComponent(revenda).includes('abertura de painel de revenda no valor de R$ 20,00'));
for(const plan of planosTv) assert(tv.includes(moeda(plan.preco)),`Preço TV ${plan.preco}`);
for(const plan of combos) assert(combo.includes(moeda(plan.preco)),`Preço combo ${plan.preco}`);
for(const plan of combos) assert(combo.includes(plan.nome),`Nome do combo ${plan.nome}`);
assert(combo.includes('Plano recomendado'));
assert(combo.includes('Combo mais completo'));
assert(decodeURIComponent(combo).includes('combo KS TURBO: 3 telas de TV + 2 acessos de internet'));
assert(decodeURIComponent(combo).includes('combo KS ULTRA: 4 telas de TV + 3 acessos de internet'));
assert((await stat(join(root,'downloads','ks-net-ilimitada.apk'))).size>40_000_000);
const notFound = await readFile(join(root, '404.html'), 'utf8');
assert.match(notFound, /<meta name="robots" content="noindex">/);
assert(!notFound.includes('rel="canonical"'));
assert(combo.includes('tabindex="0" role="region"'));
const messages = [...combo.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)]
  .map(match => new URL(match[1].replace(/&amp;/g, '&')).searchParams.get('text') || '');
for (const plan of combos) {
  const price = moeda(plan.preco).replace(/\u00a0/g, ' ');
  assert(messages.some(message => message.includes(plan.nome) && message.includes(price)));
}
const robots = await readFile(join(root, 'robots.txt'), 'utf8');
const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
if (empresa.siteUrl) {
  assert(robots.includes('Sitemap: ' + empresa.siteUrl + '/sitemap.xml'));
  assert.equal((sitemap.match(/<loc>/g) || []).length, paths.length);
} else {
  assert(!sitemap.includes('<loc>'));
}
console.log('Verificação concluída: 10 rotas, H1, WhatsApp, preços, privacidade e APK.');
