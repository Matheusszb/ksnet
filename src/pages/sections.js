import { aplicativo } from '../data/aplicativo.js';
import { combos } from '../data/combos.js';
import { mensagens, whatsapp } from '../data/empresa.js';
import { aberturaPainel, planosInternet, planosRevenda, planosTv } from '../data/planos.js';
import { button, divider, esc, icon, moeda, planCard, sectionHeading, waButton } from '../components/ui.js';

const plural = (n, singular, plural) => `${n} ${n === 1 ? singular : plural}`;
const precoMensagem = valor => moeda(valor).replace(/\u00a0/g, ' ');

export function hero() {
  return `<section class="hero" aria-labelledby="hero-title"><div class="shell hero-grid"><div class="hero-brandmark"><img src="/images/logo.webp" width="360" height="360" alt="Logomarca oficial da KS NET ILIMITADA" fetchpriority="high"></div><div class="hero-copy"><span class="hero-kicker">Internet móvel · KS Play TV · Combos</span><h1 id="hero-title">Internet e entretenimento <span>em um só lugar.</span></h1><p>Escolha como se conectar e aproveitar suas telas. A KS NET ILIMITADA reúne planos para Android, KS Play TV e atendimento direto pelo WhatsApp.</p><div class="hero-actions">${waButton('Contratar pelo WhatsApp',mensagens.geral,{iconName:'arrow'})}${button('Ver planos','/combos',{variant:'outline',iconName:'layers'})}</div><a class="hero-download" href="/download">${icon('down')} Baixar aplicativo para Android ${icon('arrow')}</a></div><div class="hero-device"><div class="phone-frame"><img src="/images/aplicativo.webp" width="842" height="1870" alt="Captura do aplicativo KS NET ILIMITADA com informações privadas ocultas" fetchpriority="high"></div></div></div></section>`;
}

export function pillars() {
  return `<div class="pillars shell" aria-label="Soluções da KS NET ILIMITADA"><a href="/internet">${icon('wifi')}<span><strong>Internet móvel</strong><small>Para celulares Android</small></span>${icon('arrow')}</a><a href="/ks-play-tv">${icon('tv')}<span><strong>KS Play TV</strong><small>Entretenimento digital</small></span>${icon('arrow')}</a><a href="/revenda">${icon('layers')}<span><strong>Revenda</strong><small>Uma nova oportunidade</small></span>${icon('arrow')}</a></div>`;
}

export function benefits() {
  const itens = [
    ['phone','Feito para Android','Aplicativo oficial com download direto e instalação orientada.'],
    ['tv','TV para suas telas','Planos KS Play TV com opções de 1 a 4 telas.'],
    ['layers','Planos combinados','Internet móvel e entretenimento em um mesmo combo.'],
    ['whatsapp','Conversa direta','Escolha o serviço e fale com a equipe pelo WhatsApp.']
  ];
  return `<section class="section benefits-section" id="beneficios"><div class="shell">${sectionHeading('01 / PRINCIPAIS BENEFÍCIOS','Tudo conectado ao que você precisa.','Opções claras para escolher, instalar e contratar com orientação da equipe.')}<div class="benefits-grid">${itens.map(([i,t,d])=>`<article class="benefit">${icon(i)}<h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>`;
}

export function internetSection() {
  const cards = `<div class="plans-grid internet-plans">${planosInternet.map(p => planCard({ titulo:p.nome, preco:p.preco, detalhes:[plural(p.acessos,'acesso de internet','acessos de internet'),`${p.validade} dias de validade`,...(p.beneficios||[])], mensagem:`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o plano de internet de ${p.nome}, com ${p.validade} dias de validade, no valor de ${precoMensagem(p.preco)}.`,tipo:'internet', destaque:p.destaque, selo:p.selo })).join('')}</div>`;
  return `<section class="section internet-section" id="planos-internet"><div class="shell">${sectionHeading('02 / INTERNET MÓVEL','Internet para acompanhar o seu ritmo.','Conheça as opções de acesso para Android e contrate com orientação da nossa equipe.')}${cards}</div></section>`;
}

export function tvSection() {
  return `<section class="section tv-section" id="ks-play-tv"><div class="shell"><div class="tv-feature reveal"><img src="/images/ks-play-tv.webp" alt="Televisor com arte abstrata de ondas elétricas azuis" width="1536" height="1024" loading="lazy"><div>${sectionHeading('03 / KS PLAY TV','Seu entretenimento em um só lugar.','Escolha a quantidade de telas para o seu plano. Validade de 30 dias.')}</div></div><div class="plans-grid">${planosTv.map(p=>planCard({titulo:plural(p.telas,'tela','telas'),preco:p.preco,detalhes:[plural(p.telas,'tela simultânea','telas simultâneas'),'30 dias de validade'],mensagem:`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o plano KS PLAY TV de ${plural(p.telas,'tela','telas')} no valor de ${precoMensagem(p.preco)}.`,destaque:p.destaque,selo:p.selo})).join('')}</div><p class="section-footnote">Consulte o suporte para informações sobre funcionamento e conteúdos autorizados.</p></div></section>`;
}

export function combosSection() {
  return `<section class="section combos-section" id="combos"><div class="shell">${sectionHeading('04 / COMBOS','Escolha seu próximo nível.','Internet móvel e KS Play TV em quatro combinações com validade de 30 dias.')}<div class="plans-grid combo-grid">${combos.map(p=>planCard({titulo:p.nome,preco:p.preco,detalhes:[plural(p.telas,'tela de TV','telas de TV'),plural(p.acessos,'acesso de internet','acessos de internet'),'30 dias de validade'],mensagem:`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o combo ${p.nome}: ${plural(p.telas,'tela de TV','telas de TV')} + ${plural(p.acessos,'acesso de internet','acessos de internet')}, com 30 dias de validade, no valor de ${precoMensagem(p.preco)}.`,destaque:p.destaque,selo:p.selo,tipo:'combo'})).join('')}</div></div></section>`;
}

export function comparisonSection() {
  const rows = [
    ...planosTv.map(p=>({nome:`KS Play TV · ${plural(p.telas,'tela','telas')}`,inclui:plural(p.telas,'tela simultânea','telas simultâneas'),validade:p.validade,preco:p.preco,mensagem:`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o plano KS PLAY TV de ${plural(p.telas,'tela','telas')} no valor de ${precoMensagem(p.preco)}.`})),
    ...combos.map(p=>({nome:p.nome,inclui:`${plural(p.telas,'tela de TV','telas de TV')} + ${plural(p.acessos,'acesso de internet','acessos de internet')}`,validade:p.validade,preco:p.preco,mensagem:`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o combo ${p.nome}: ${plural(p.telas,'tela de TV','telas de TV')} + ${plural(p.acessos,'acesso de internet','acessos de internet')}, com 30 dias de validade, no valor de ${precoMensagem(p.preco)}.`}))
  ];
  return `<section class="section comparison-section" id="comparativo"><div class="shell">${sectionHeading('05 / COMPARATIVO','Compare e decida com clareza.','Confira telas, acessos, validade e preço em uma única visão.')}<div class="comparison-wrap" tabindex="0" role="region" aria-label="Comparativo de planos, role horizontalmente para ver todas as colunas"><table><caption class="sr-only">Planos KS Play TV e combos, com serviços incluídos, validade, preço e contratação.</caption><thead><tr><th scope="col">Plano</th><th scope="col">O que inclui</th><th scope="col">Validade</th><th scope="col">Valor</th><th scope="col"><span class="sr-only">Contratação</span></th></tr></thead><tbody><tr class="comparison-group"><th colspan="5" scope="colgroup">KS Play TV</th></tr>${rows.map((p,i)=>`${i===planosTv.length?'<tr class="comparison-group"><th colspan="5" scope="colgroup">Combos de internet + TV</th></tr>':''}<tr><th scope="row">${esc(p.nome)}</th><td>${esc(p.inclui)}</td><td>${p.validade} dias</td><td class="comparison-price">${moeda(p.preco)}</td><td><a href="${whatsapp(p.mensagem)}" target="_blank" rel="noopener noreferrer" aria-label="Contratar ${esc(p.nome)} pelo WhatsApp">Contratar ${icon('arrow')}</a></td></tr>`).join('')}</tbody></table></div><p class="comparison-note">Confira também os <a href="/internet">planos individuais de internet móvel</a>.</p></div></section>`;
}

export function hiringSection() {
  return `<section class="section hiring-section" id="como-contratar"><div class="shell hiring-layout"><div>${sectionHeading('06 / CONTRATAÇÃO','Da escolha à conversa, sem complicação.','O atendimento acontece pelo WhatsApp oficial da KS NET ILIMITADA.')}${waButton('Falar com a equipe',mensagens.geral,{variant:'outline',iconName:'arrow'})}</div><ol class="hiring-steps"><li><span>01</span><div><h3>Escolha sua opção</h3><p>Compare os planos de internet móvel, TV e os combos e escolha sua opção.</p></div></li><li><span>02</span><div><h3>Inicie a conversa</h3><p>O botão do plano abre o WhatsApp com as informações selecionadas.</p></div></li><li><span>03</span><div><h3>Receba orientação</h3><p>A equipe confirma as condições e orienta os próximos passos de acesso e instalação.</p></div></li></ol></div></section>`;
}

export function finalCtaSection() {
  return `<section class="section final-cta"><div class="shell final-cta__inner"><img src="/images/logo.webp" width="136" height="136" alt="" loading="lazy"><div><span class="section-index">PRONTO PARA COMEÇAR?</span><h2>Sua próxima conexão começa com uma conversa.</h2><p>Escolha um plano ou fale com a equipe para encontrar a opção disponível para você.</p></div><div class="final-cta__actions">${waButton('Contratar pelo WhatsApp',mensagens.geral,{variant:'gold',iconName:'arrow'})}${button('Comparar planos','/combos',{variant:'outline',iconName:'layers'})}</div></div></section>`;
}

export function resellerSection() {
  const cards = planosRevenda.map(p => planCard({
    titulo: plural(p.acessos, 'acesso', 'acessos'),
    preco: p.preco,
    detalhes: [plural(p.acessos, 'acesso para revenda', 'acessos para revenda'), 'Plano mensal', `${p.validade} dias de validade`],
    mensagem: `Olá! Vim pelo site da KS NET ILIMITADA e gostaria de contratar o plano mensal de revenda de ${p.acessos} acessos, com ${p.validade} dias de validade, no valor de ${precoMensagem(p.preco)}.`,
    destaque: p.destaque,
    selo: p.selo,
    tipo: 'revenda'
  })).join('');
  return `<section class="section reseller-section" id="revenda"><div class="shell reseller-grid"><div class="reseller-copy">${sectionHeading('05 / REVENDA','Transforme conexões em oportunidades.','Conheça os planos de revenda da KS NET ILIMITADA e descubra como começar a comercializar nossos serviços.')}<p>A revenda pode ser uma opção para buscar renda extra. Confira os planos mensais abaixo e fale com nossa equipe para receber orientação.</p>${waButton('Quero ser revendedor',mensagens.revenda,{variant:'gold',iconName:'arrow'})}</div><div class="reseller-visual electric-border reveal"><div class="reseller-orbit">${icon('globe')}</div><div class="reseller-line"><span>01</span><strong>Conheça os serviços</strong></div><div class="reseller-line"><span>02</span><strong>Consulte as condições</strong></div><div class="reseller-line"><span>03</span><strong>Converse com a equipe</strong></div></div><div class="reseller-pricing"><div class="reseller-opening"><div><h3>Abertura de painel</h3><p>${moeda(aberturaPainel)}</p></div>${waButton('Abrir painel',`Olá! Vim pelo site da KS NET ILIMITADA e gostaria de solicitar a abertura de painel de revenda no valor de ${precoMensagem(aberturaPainel)}.`,{variant:'outline'})}</div><h3 class="reseller-plans-title">Planos mensais de revenda</h3><div class="plans-grid reseller-plans">${cards}</div></div></div></section>`;
}

export function downloadSection() {
  return `<section class="section download-section" id="aplicativo"><div class="shell download-grid"><div>${sectionHeading('06 / APLICATIVO','A conexão começa aqui.','Baixe o aplicativo oficial da KS NET ILIMITADA e siga o tutorial para instalar no Android.')}<div class="app-identity"><img src="/images/logo.webp" width="54" height="54" alt=""><div><strong>${esc(aplicativo.nome)}</strong><span>Aplicativo oficial para Android</span></div></div><div class="app-meta"><div><span>Versão</span><strong>${esc(aplicativo.versao)}</strong></div><div><span>Tamanho</span><strong>${esc(aplicativo.tamanhoMb)}</strong></div><div><span>Compatibilidade</span><strong>${esc(aplicativo.androidMinimo)}</strong></div><div><span>Última atualização</span><strong>${aplicativo.ultimaAtualizacao ? esc(aplicativo.ultimaAtualizacao) : 'Não informada'}</strong></div></div>${aplicativo.disponivel ? button('Baixar APK oficial',aplicativo.arquivo,{iconName:'down',attrs:'download="ks-net-ilimitada.apk" data-apk-download'}) : '<p class="notice">Download temporariamente indisponível. Fale com o suporte para mais informações.</p>'}<p class="download-note">O botão inicia o download do APK. Para contratar um plano, entre em contato pelo WhatsApp.</p></div><div class="download-phone reveal"><div class="phone-frame"><img src="/images/aplicativo.webp" width="842" height="1870" alt="Tela do aplicativo KS NET ILIMITADA com dados privados ocultos" loading="lazy"></div></div></div></section>`;
}

const etapas = [
  ['down','Baixe o aplicativo oficial','Use o botão de download deste site.'],
  ['phone','Abra o arquivo APK','Localize o arquivo baixado no seu celular Android.'],
  ['shield','Autorize a instalação, se solicitado','Permita temporariamente a instalação pela fonte utilizada, mantendo as proteções de segurança do aparelho.'],
  ['check','Instale e abra','Conclua a instalação e abra o aplicativo.'],
  ['whatsapp','Fale com a equipe','Entre em contato pelo WhatsApp para contratar um plano e receber instruções de acesso.'],
  ['spark','Configure com o suporte','Siga as orientações oficiais fornecidas pela equipe.']
];
export function installSection({ image=false }={}) {
  return `<section class="section install-section" id="como-instalar"><div class="shell">${sectionHeading('07 / PASSO A PASSO','Pronto para instalar.','Siga estas etapas no seu celular Android.')}${image?'<div class="install-image"><img src="/images/aplicativo.webp" alt="Captura do aplicativo com dados privados ocultos" width="842" height="1870" loading="lazy"><p>Visual do aplicativo oficial. Dados de acesso ocultos nesta apresentação.</p></div>':''}<ol class="steps">${etapas.map(([i,t,d],n)=>`<li class="reveal"><span class="step-number">${String(n+1).padStart(2,'0')}</span><div class="step-content">${icon(i)}<h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol><div class="steps-actions">${button('Ir para o download','/download',{iconName:'down'})}${waButton('Ajuda na instalação',mensagens.instalacao,{variant:'outline'})}</div></div></section>`;
}

const perguntas = [
  ['Como faço para contratar?','Escolha um plano de internet móvel, TV ou combo e toque em “Contratar pelo WhatsApp”. A mensagem já inclui as informações do plano selecionado.'],
  ['O aplicativo funciona no iPhone?','O aplicativo disponibilizado neste site é para Android. Para outras opções, consulte o suporte.'],
  ['Como baixar o aplicativo?','Acesse a página Download e toque em “Baixar APK oficial”. O arquivo será baixado diretamente deste site.'],
  ['Como instalar o APK?','Abra o arquivo baixado. Se o Android solicitar, autorize temporariamente a instalação pela fonte utilizada. Depois, conclua a instalação e abra o aplicativo.'],
  ['Como funcionam os combos?','Cada combo reúne a quantidade de telas da KS Play TV e de acessos de internet indicada no card, com validade de 30 dias. Consulte o suporte para detalhes de utilização.'],
  ['Qual é a validade dos planos de TV?','Os planos da KS Play TV apresentados neste site têm validade de 30 dias.'],
  ['Como me tornar um revendedor?','Acesse a página Revenda, confira o valor de abertura do painel e os planos mensais e use o botão de WhatsApp para contratar com a equipe.'],
  ['Como atualizar o aplicativo?','Consulte esta página para verificar a versão disponível. Se precisar de orientação para atualizar, fale com o suporte.'],
  ['Como entrar em contato com o suporte?','Acesse a página Suporte ou use o botão de WhatsApp do site.']
];
export function faqSection() {
  return `<section class="section faq-section" id="perguntas"><div class="shell faq-grid">${sectionHeading('08 / DÚVIDAS FREQUENTES','Tudo mais claro, em poucas respostas.','Se precisar de uma orientação específica, nossa equipe atende pelo WhatsApp.')}<div class="faq-list">${perguntas.map(([q,a])=>`<details class="faq-item"><summary><span>${q}</span>${icon('plus')}</summary><div class="faq-answer"><p>${a}</p></div></details>`).join('')}</div></div></section>`;
}

export function supportSection() {
  return `<section class="section support-section" id="suporte"><div class="shell support-grid"><div>${sectionHeading('09 / ATENDIMENTO','A gente ajuda você a seguir.','Escolha o assunto e inicie uma conversa com a equipe da KS NET ILIMITADA.')}<p class="support-number">${icon('whatsapp')} (48) 99620-7709</p></div><div class="support-links">${[['Planos de internet',mensagens.internet],['Ajuda na instalação',mensagens.instalacao],['Suporte técnico',mensagens.suporte],['Quero ser revendedor',mensagens.revenda]].map(([t,m])=>`<a href="${whatsapp(m)}" target="_blank" rel="noopener noreferrer"><span>${t}</span>${icon('arrow')}</a>`).join('')}</div></div></section>`;
}

export function pageIntro(title, text, label) {
  return `<section class="page-intro"><div class="shell"><span class="section-index">${esc(label)}</span><h1>${title}</h1><p>${text}</p></div></section>`;
}

export function home() {
  return `${hero()}${benefits()}${internetSection()}${tvSection()}${combosSection()}${comparisonSection()}${hiringSection()}${resellerSection()}${downloadSection()}${installSection()}${faqSection()}${finalCtaSection()}`;
}

export function legalPage(kind) {
  if (kind === 'privacy') return `${pageIntro('Política de privacidade','Informações sobre os dados tratados durante a visita ao site.','PRIVACIDADE')}<article class="legal-content shell"><h2>Sobre este site</h2><p>Este site apresenta os serviços da KS NET ILIMITADA e oferece links para contato via WhatsApp e download do aplicativo Android. Não há cadastro de usuários, login ou banco de dados neste site.</p><h2>Contato pelo WhatsApp</h2><p>Ao escolher um botão de contato, você será direcionado ao WhatsApp. A mensagem pré-preenchida identifica o assunto do seu interesse. O tratamento das mensagens trocadas ocorre também conforme as regras da plataforma WhatsApp.</p><h2>Medição de acesso</h2><p>O Google Analytics 4 pode ser habilitado pelo responsável do site. Quando habilitado, ele poderá registrar interações, como o clique no download do APK. Esse evento representa um clique, não confirma que o download terminou. Consulte a configuração de privacidade do navegador para gerenciar tecnologias de rastreamento.</p><h2>Aplicativo Android</h2><p>O APK é disponibilizado para download direto. Esta política descreve o site; para dúvidas sobre dados e permissões usados pelo aplicativo, entre em contato com a equipe antes de instalar.</p><h2>Contato</h2><p>Para dúvidas sobre esta política, fale com a KS NET ILIMITADA pelo WhatsApp ${waButton('(48) 99620-7709',mensagens.geral,{variant:'text'})}.</p></article>`;
  return `${pageIntro('Termos de uso','Condições gerais para utilizar este site e suas informações.','TERMOS DE USO')}<article class="legal-content shell"><h2>Uso do site</h2><p>As informações apresentadas neste site ajudam você a conhecer os serviços da KS NET ILIMITADA. As condições específicas de contratação devem ser confirmadas com a equipe pelo WhatsApp.</p><h2>Planos e valores</h2><p>Os preços publicados para internet móvel, KS Play TV, combos, abertura de painel e planos mensais de revenda são os informados pela empresa para este site. Antes de contratar, confirme as condições aplicáveis com a equipe.</p><h2>Download do aplicativo</h2><p>O APK é oferecido diretamente neste site para Android. Siga o tutorial de instalação e as orientações oficiais do suporte. A compatibilidade do dispositivo e a autorização de instalação são verificadas pelo Android.</p><h2>Conteúdo e marcas</h2><p>A marca KS NET ILIMITADA e os materiais próprios apresentados neste site pertencem aos respectivos titulares. O conteúdo de entretenimento deve ser utilizado conforme as autorizações e condições informadas pela empresa.</p><h2>Dúvidas</h2><p>Entre em contato com a equipe pelo ${waButton('WhatsApp',mensagens.geral,{variant:'text'})}.</p></article>`;
}
