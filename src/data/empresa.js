export const empresa = {
  nome: 'KS NET ILIMITADA',
  whatsapp: '5548996207709',
  whatsappExibicao: '(48) 99620-7709',
  desenvolvedora: 'MTS Arts',
  desenvolvedoraUrl: 'https://mtsarts.com.br',
  // Endereço oficial confirmado. SITE_URL permite uma futura troca de domínio.
  siteUrl: (process.env.SITE_URL || 'https://ksnetilimitada.vercel.app').replace(/\/$/, ''),
  ga4Id: process.env.GA4_MEASUREMENT_ID || ''
};

export function whatsapp(mensagem) {
  return `https://wa.me/${empresa.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

export const mensagens = {
  geral: 'Olá! Vim pelo site da KS NET ILIMITADA e gostaria de conhecer os serviços.',
  internet: 'Olá! Vim pelo site da KS NET ILIMITADA e gostaria de conhecer os planos de internet móvel.',
  revenda: 'Olá! Vim pelo site da KS NET ILIMITADA e gostaria de saber mais sobre os planos de revenda.',
  suporte: 'Olá! Vim pelo site da KS NET ILIMITADA e preciso de suporte técnico.',
  instalacao: 'Olá! Vim pelo site da KS NET ILIMITADA e preciso de ajuda para instalar o aplicativo.'
};
