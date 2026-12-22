// Datos de contacto y precios. Cambia los tres TODO antes de publicar.

export const SITE = {
  name: 'Mandao',
  owner: 'Mandao',
  city: 'Bucaramanga, Colombia',
  siteUrl: 'https://mandao.com.co',
  email: 'oscar@mandao.com.co',

  whatsappNumber: '573028439871',
  whatsappDisplay: '+57 302 843 9871',

  calUrl: 'https://cal.com/mandao-oscarm/15min',

  web3formsKey: '5341faa4-8252-4f1d-98d9-f70ac5455b5c',

  trialDays: 7,
  founderPrice: '$99.000',
  founderSlots: 5,
} as const;
0
export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
