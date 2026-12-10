import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { empresa } from '../src/data/empresa.js';
import { aberturaPainel, planosInternet, planosRevenda, planosTv } from '../src/data/planos.js';
import { combos } from '../src/data/combos.js';
import { aplicativo } from '../src/data/aplicativo.js';
import { header, footer, esc } from '../src/components/ui.js';
import { home, internetSection, tvSection, combosSection, comparisonSection, resellerSection, downloadSection, installSection, faqSection, supportSection, pageIntro, legalPage } from '../src/pages/sections.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'dist');
const siteUrl = empresa.siteUrl;
if (siteUrl && (!/^https:\/\//.test(siteUrl) || new URL(siteUrl).pathname !== '/')) throw new Error('SITE_URL deve ser um domínio HTTPS sem caminho, por exemplo https://seudominio.com.br');
const ga4 = /^G-[A-Z0-9]+$/.test(empresa.ga4Id) ? empresa.ga4Id : '';

const routes = [
  { path:'/', title:'KS NET ILIMITADA | Internet móvel, KS Play TV e revenda', description:'Conheça as soluções de internet móvel para Android, planos KS Play TV, combos e revenda da KS NET ILIMITADA. Atendimento pelo WhatsApp.', body:home() },
  { path:'/internet', title:'Planos de internet móvel | KS NET ILIMITADA', description:'Internet móvel para Android com 1, 2, 3 ou 5 acessos, a partir de R$ 20,00 e validade de 30 dias. Contrate pelo WhatsApp da KS NET ILIMITADA.', body:pageIntro('Internet móvel para o seu dia.','Conheça as opções de acesso da KS NET ILIMITADA para Android.','INTERNET MÓVEL')+internetSection()+faqSection() },
  { path:'/ks-play-tv', title:'Planos KS Play TV | KS NET ILIMITADA', description:'Planos KS Play TV de 1 a 4 telas, com validade de 30 dias. Consulte valores e contrate pelo WhatsApp.', body:pageIntro('Entretenimento para as suas telas.','Escolha o plano KS Play TV que combina com você.','KS PLAY TV')+tvSection()+faqSection() },
  { path:'/combos', title:'Combos de internet e KS Play TV | KS NET ILIMITADA', description:'Compare combos de internet móvel e KS Play TV a partir de R$ 29,00, com validade de 30 dias e atendimento pelo WhatsApp.', body:pageIntro('Internet e TV na mesma escolha.','Compare os combos da KS NET ILIMITADA.','COMBOS')+combosSection()+comparisonSection()+faqSection() },
  { path:'/revenda', title:'Seja revendedor | KS NET ILIMITADA', description:'Revenda KS NET ILIMITADA com abertura de painel por R$ 20,00 e planos mensais de 20 a 150 acessos a partir de R$ 30,00. Atendimento pelo WhatsApp.', body:pageIntro('Uma oportunidade para começar.','Confira os planos mensais e o valor de abertura do painel de revenda.','REVENDA')+resellerSection()+supportSection() },
  { path:'/download', title:'Baixar aplicativo Android | KS NET ILIMITADA', description:'Baixe o APK oficial da KS NET ILIMITADA para Android. Veja versão, tamanho, compatibilidade e instruções de instalação.', body:pageIntro('O aplicativo oficial, direto daqui.','Baixe o APK da KS NET ILIMITADA com segurança.','DOWNLOAD')+downloadSection()+installSection()+faqSection() },
  { path:'/como-instalar', title:'Como instalar o APK | KS NET ILIMITADA', description:'Aprenda a baixar, instalar e configurar o aplicativo KS NET ILIMITADA no seu celular Android.', body:pageIntro('Instalação em seis etapas.','Veja o passo a passo para usar o aplicativo no Android.','COMO INSTALAR')+installSection({image:true})+downloadSection() },
  { path:'/suporte', title:'Suporte e atendimento | KS NET ILIMITADA', description:'Fale com a KS NET ILIMITADA pelo WhatsApp para suporte técnico, instalação, planos de internet, TV, combos e revenda.', body:pageIntro('Pode contar com a nossa equipe.','Escolha o assunto e converse conosco pelo WhatsApp.','SUPORTE')+supportSection()+faqSection() },
  { path:'/politica-de-privacidade', title:'Política de privacidade | KS NET ILIMITADA', description:'Entenda como o site da KS NET ILIMITADA utiliza links de contato, download e medição opcional de acesso.', body:legalPage('privacy') },
  { path:'/termos-de-uso', title:'Termos de uso | KS NET ILIMITADA', description:'Consulte os termos gerais de uso do site e das informações sobre os serviços da KS NET ILIMITADA.', body:legalPage('terms') }
];

const abs = path => siteUrl ? siteUrl + (path === '/' ? '/' : path) : '';
const json = obj => JSON.stringify(obj).replace(/</g, '\\u003c');
function structuredData(route) {
  const org = { '@type':'Organization', name:empresa.nome, contactPoint:{ '@type':'ContactPoint', telephone:'+'+empresa.whatsapp, contactType:'customer support', availableLanguage:'Portuguese' } };
  if (siteUrl) { org.url = siteUrl; org.logo = siteUrl+'/images/logo.webp'; }
  const nodes = [org];
  if (route.path === '/' || route.path === '/internet') nodes.push(...planosInternet.map(p=>({ '@type':'Service', name:`Internet móvel para Android — ${p.nome}`, provider:{ '@type':'Organization', name:empresa.nome }, serviceType:'Internet móvel', offers:{ '@type':'Offer', price:p.preco, priceCurrency:'BRL', description:`${p.validade} dias de validade` } })));
  if (route.path === '/' || route.path === '/revenda') {
    nodes.push({ '@type':'Service', name:'Abertura de painel de revenda', provider:{ '@type':'Organization', name:empresa.nome }, offers:{ '@type':'Offer', price:aberturaPainel, priceCurrency:'BRL' } });
    nodes.push(...planosRevenda.map(p=>({ '@type':'Service', name:`Revenda KS NET ILIMITADA — ${p.acessos} acessos`, provider:{ '@type':'Organization', name:empresa.nome }, offers:{ '@type':'Offer', price:p.preco, priceCurrency:'BRL', description:`Plano mensal, ${p.validade} dias de validade` } })));
  }
  if (route.path === '/' || route.path === '/ks-play-tv') nodes.push(...planosTv.map(p=>({ '@type':'Service', name:`KS Play TV — ${p.telas} ${p.telas===1?'tela':'telas'}`, provider:{ '@type':'Organization', name:empresa.nome }, offers:{ '@type':'Offer', price:p.preco, priceCurrency:'BRL', description:'Validade de 30 dias' } })));
  if (route.path === '/' || route.path === '/combos') nodes.push(...combos.map(p=>({ '@type':'Service', name:`${p.nome} — ${p.telas} ${p.telas===1?'tela':'telas'} + ${p.acessos} ${p.acessos===1?'acesso de internet':'acessos de internet'}`, provider:{ '@type':'Organization', name:empresa.nome }, offers:{ '@type':'Offer', price:p.preco, priceCurrency:'BRL', description:'Validade de 30 dias' } })));
  if (route.path === '/' || route.path === '/download') nodes.push({ '@type':'SoftwareApplication', name:aplicativo.nome, applicationCategory:'UtilitiesApplication', operatingSystem:'Android 7.1+', softwareVersion:aplicativo.versao, fileSize:aplicativo.tamanhoMb, ...(siteUrl ? { downloadUrl:siteUrl+aplicativo.arquivo } : {}) });
  return `<script type="application/ld+json">${json({ '@context':'https://schema.org', '@graph':nodes })}</script>`;
}
function html(route, is404=false) {
  const canonical = abs(route.path);
  const ga = '<link rel="stylesheet" href="/redesign.css">' + (ga4 ? `<script async src="https://www.googletagmanager.com/gtag/js?id=${ga4}"></script><script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga4}');</script>` : '');
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#05070D"><title>${esc(route.title)}</title><meta name="description" content="${esc(route.description)}">${is404?'<meta name="robots" content="noindex">':''}${canonical&&!is404?`<link rel="canonical" href="${canonical}">`:''}<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="KS NET ILIMITADA"><meta property="og:title" content="${esc(route.title)}"><meta property="og:description" content="${esc(route.description)}">${canonical&&!is404?`<meta property="og:url" content="${canonical}">`:''}${siteUrl?`<meta property="og:image" content="${siteUrl}/images/logo.webp"><meta property="og:image:alt" content="Logomarca oficial da KS NET ILIMITADA"><meta property="og:image:type" content="image/webp">`:''}<link rel="icon" href="/images/favicon.png" type="image/png"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&amp;display=swap"><link rel="preload" href="/images/logo.webp" as="image" type="image/webp"><link rel="stylesheet" href="/styles.css">${!is404?structuredData(route):''}${ga}</head><body><a class="skip-link" href="#conteudo">Pular para o conteúdo</a>${header(route.path)}<main id="conteudo">${route.body}</main>${footer()}<a class="floating-whatsapp" href="https://wa.me/${empresa.whatsapp}" target="_blank" rel="noopener noreferrer" aria-label="Falar com a KS NET ILIMITADA pelo WhatsApp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.3A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2 2 3.5 4 4l1-1 2 1c-.3 1.7-1.6 2.2-3 1.8-3-.8-5.5-3.3-6.3-6.3-.4-1.4.1-2.7 1.8-3l1 2Z"/></svg></a><script type="module" src="/main.js"></script></body></html>`;
}

await rm(out, { recursive:true, force:true });
await mkdir(out, { recursive:true });
await cp(join(root,'public'), out, { recursive:true });
await cp(join(root,'src/styles/site.css'), join(out,'styles.css'));
const designStyles = await Promise.all(['redesign.css', 'energy.css'].map(name => readFile(join(root, 'src/styles', name), 'utf8')));
await writeFile(join(out, 'redesign.css'), designStyles.join('\n'));
await cp(join(root,'src/scripts/energy.js'), join(out,'energy.js'));
await cp(join(root,'src/scripts/main.js'), join(out,'main.js'));
for (const route of routes) {
  const dest = route.path==='/' ? join(out,'index.html') : join(out,route.path.slice(1),'index.html');
  await mkdir(dirname(dest),{recursive:true});
  await writeFile(dest,html(route),'utf8');
}
const notFound = { path:'/404', title:'Página não encontrada | KS NET ILIMITADA', description:'A página solicitada não foi encontrada.', body:`${pageIntro('Essa página não foi encontrada.','O endereço pode ter mudado. Continue navegando pelo site.','ERRO 404')}<div class="shell not-found-actions"><a class="button button--primary" href="/">Voltar ao início</a></div>` };
await writeFile(join(out,'404.html'),html(notFound,true),'utf8');
await writeFile(join(out,'robots.txt'),`User-agent: *\nAllow: /\n${siteUrl?`Sitemap: ${siteUrl}/sitemap.xml\n`:''}`,'utf8');
const sitemap = siteUrl ? `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes.map(r=>`<url><loc>${abs(r.path)}</loc></url>`).join('')}</urlset>` : '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><!-- Configure SITE_URL para gerar as URLs canônicas. --></urlset>';
await writeFile(join(out,'sitemap.xml'),sitemap,'utf8');
await writeFile(join(out,'llms.txt'),`# KS NET ILIMITADA\n\nInformações oficiais sobre internet móvel para Android, KS Play TV, combos, revenda e aplicativo.\n${planosInternet.map(p=>`Internet móvel, ${p.nome}: R$ ${p.preco.toFixed(2).replace('.',',')}, validade de ${p.validade} dias.`).join('\n')}\nAbertura de painel de revenda: R$ ${aberturaPainel.toFixed(2).replace('.',',')}.\n${planosRevenda.map(p=>`Revenda, ${p.acessos} acessos: R$ ${p.preco.toFixed(2).replace('.',',')} por mês.`).join('\n')}\nContratação e atendimento pelo WhatsApp +55 48 99620-7709.\nPlanos de TV e combos: consulte os preços publicados nas páginas oficiais e confirme condições antes da contratação.\n`,'utf8');
console.log(`Build concluído: ${routes.length} páginas + 404 em dist/.${siteUrl?'':' Configure SITE_URL para ativar canonical e URLs no sitemap.'}`);
