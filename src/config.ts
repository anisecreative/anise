const e = import.meta.env
export const cfg = {
  email: (e.VITE_EMAIL as string) || 'hello@anise.in',
  whatsapp: ((e.VITE_WHATSAPP as string) || '917406886226').replace(/\D/g, ''),
  phoneDisplay: '+91 74068 86226',
  instagram: (e.VITE_INSTAGRAM as string) || '',
  formEndpoint: (e.VITE_FORM_ENDPOINT as string) || '',
}
