import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { planosTv } from '../src/data/planos.js';
import { combos } from '../src/data/combos.js';
import { moeda } from '../src/components/ui.js';

const root=join(process.cwd(),'dist');
const paths=['','internet','ks-play-tv','combos','revenda','download','como-instalar','suporte','politica-de-privacidade','termos-de-uso'];
for(const path of paths){
  const html=await readFile(join(root,path,'index.html'),'utf8');
  assert.match(html,/<html lang="pt-BR">/);
  assert.match(html,/<main id="conteudo">/);
  assert.equal((html.match(/<h1\b/g)||[]).length,1,`H1 de ${path||'/'} deve ser único`);
  assert.match(html,/https:\/\/wa\.me\/5548996207709/);
  assert.doesNotMatch(html,/192\.168\.1\.47|Kalel2408|TIM BHTTP/);
}
const tv=await readFile(join(root,'ks-play-tv','index.html'),'utf8');
const combo=await readFile(join(root,'combos','index.html'),'utf8');
for(const plan of planosTv) assert(tv.includes(moeda(plan.preco)),`Preço TV ${plan.preco}`);
for(const plan of combos) assert(combo.includes(moeda(plan.preco)),`Preço combo ${plan.preco}`);
for(const plan of combos) assert(combo.includes(plan.nome),`Nome do combo ${plan.nome}`);
assert(combo.includes('Plano recomendado'));
assert(combo.includes('Combo mais completo'));
assert(decodeURIComponent(combo).includes('combo KS TURBO: 3 telas de TV + 2 acessos de internet'));
assert(decodeURIComponent(combo).includes('combo KS ULTRA: 4 telas de TV + 3 acessos de internet'));
assert((await stat(join(root,'downloads','ks-net-ilimitada.apk'))).size>40_000_000);
assert.match(await readFile(join(root,'404.html'),'utf8'),/Página não encontrada/);
console.log('Verificação concluída: 10 rotas, H1, WhatsApp, preços, privacidade e APK.');
