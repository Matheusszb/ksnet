import { empresa, whatsapp, mensagens } from '../data/empresa.js';

export const rotas = [
  ['/', 'Início'], ['/internet', 'Internet'], ['/ks-play-tv', 'KS Play TV'],
  ['/combos', 'Combos'], ['/revenda', 'Revenda'], ['/download', 'Download'],
  ['/como-instalar', 'Como instalar'], ['/suporte', 'Suporte']
];

export const moeda = valor => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
export const esc = valor => String(valor).replace(/[&<>"']/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[c]);

const paths = {
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  down: '<path d="M12 4v14m-5-5 5 5 5-5M4 20h16"/>',
  whatsapp: '<path d="M20 11.5a8 8 0 0 1-11.7 7.1L4 20l1.4-4.3A8 8 0 1 1 20 11.5Z"/><path d="M9 8.5c.5 2 2 3.5 4 4l1-1 2 1c-.3 1.7-1.6 2.2-3 1.8-3-.8-5.5-3.3-6.3-6.3-.4-1.4.1-2.7 1.8-3l1 2Z"/>',
  tv: '<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8m-4-3v3m-2-12 5 2.5-5 2.5V9Z"/>',
  wifi: '<path d="M2 9a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0m-11 3a6 6 0 0 1 8 0m-4 4h.01"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  spark: '<path d="m13 2-8 11h6l-1 9 9-12h-6l1-8Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 2-2.5 2.5-2.5 4m0 4h.01"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  close: '<path d="M5 5 19 19M19 5 5 19"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a16 16 0 0 1 0 20M12 2a16 16 0 0 0 0 20"/>'
};
export function icon(name, cls='') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.spark}</svg>`;
}

export function button(label, href, { variant='primary', iconName='arrow', attrs='' }={}) {
  return `<a class="button button--${variant} electric-button" href="${esc(href)}" ${attrs}>${icon(iconName)}<span>${esc(label)}</span></a>`;
}
export function waButton(label, mensagem, options={}) {
  return button(label, whatsapp(mensagem), { iconName:'whatsapp', attrs:'target="_blank" rel="noopener noreferrer"', ...options });
}
export function sectionHeading(eyebrow, title, intro='') {
  return `<div class="section-heading reveal"><span class="section-index">${esc(eyebrow)}</span><h2>${title}</h2>${intro ? `<p>${intro}</p>` : ''}</div>`;
}
export function divider() { return '<div class="energy-divider" aria-hidden="true"><span></span></div>'; }

export function header(active) {
  return `<header class="site-header" id="topo"><div class="header-inner shell">
    <a class="brand logo-aura" href="/" aria-label="KS NET ILIMITADA — página inicial"><img src="/images/logo.webp" alt="" width="78" height="78"></a>
    <nav class="desktop-nav" aria-label="Navegação principal">${rotas.map(([href,label])=>`<a href="${href}" ${active===href?'aria-current="page"':''}>${label}</a>`).join('')}</nav>
    <div class="header-action">${waButton('Contratar', mensagens.geral, {variant:'gold', iconName:'arrow'})}</div>
    <button class="menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="mobile-menu">${icon('menu')}</button>
  </div><nav class="mobile-nav" id="mobile-menu" aria-label="Navegação móvel" hidden>${rotas.map(([href,label])=>`<a href="${href}" ${active===href?'aria-current="page"':''}>${label}</a>`).join('')}${waButton('Contratar pelo WhatsApp', mensagens.geral, {variant:'gold'})}</nav></header>`;
}
export function footer() {
  return `<footer class="site-footer"><div class="shell footer-main"><div class="footer-brand"><img src="/images/logo.webp" alt="KS NET ILIMITADA" width="100" height="100" loading="lazy"><p>Internet móvel para Android, entretenimento digital e oportunidades de revenda, com atendimento pelo WhatsApp.</p></div><div><h2>Navegue</h2>${rotas.slice(0,4).map(([u,l])=>`<a href="${u}">${l}</a>`).join('')}</div><div><h2>Informações</h2>${rotas.slice(4).map(([u,l])=>`<a href="${u}">${l}</a>`).join('')}<a href="/politica-de-privacidade">Política de privacidade</a><a href="/termos-de-uso">Termos de uso</a></div><div class="footer-contact"><h2>Vamos conversar?</h2><p>Fale com a equipe para conhecer os planos e receber orientação.</p>${waButton(empresa.whatsappExibicao, mensagens.geral, {variant:'outline'})}</div></div><div class="footer-bottom shell"><span>© <span data-year>${new Date().getFullYear()}</span> KS NET ILIMITADA. Todos os direitos reservados.</span><a href="${empresa.desenvolvedoraUrl}" target="_blank" rel="noopener noreferrer">Desenvolvido por ${empresa.desenvolvedora}.</a></div></footer>`;
}

export function planCard({titulo,preco,detalhes, mensagem, destaque=false, tipo='tv', selo=''}) {
  const level = destaque === true ? 'gold' : destaque;
  const planIcon = tipo === 'combo' ? `<span class="plan-card__icons">${icon('tv')}${icon('wifi')}</span>` : icon(tipo==='tv'?'tv':'layers');
  return `<article class="plan-card electric-border ${tipo==='combo'?'plan-card--combo':''} ${level?`plan-card--${level}`:''}">${selo?`<span class="plan-card__badge">${esc(selo)}</span>`:''}<div class="plan-card__top">${planIcon}<h3>${esc(titulo)}</h3></div><div class="plan-card__price">${moeda(preco)}</div><ul>${detalhes.map(d=>`<li>${icon('check')}${esc(d)}</li>`).join('')}</ul>${waButton('Contratar pelo WhatsApp', mensagem, {variant:level==='gold'?'gold':'primary', iconName:'arrow'})}</article>`;
}
