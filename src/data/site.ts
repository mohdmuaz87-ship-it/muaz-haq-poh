export const site = {
  name: 'Muaz',
  fullName: 'Mohd Muaz Haq Poh',
  role: 'SEO consultant and specialist',
  location: 'Malaysia',
  whatsapp: '',
  whatsappMessage:
    'Hi Muaz, I want to talk about search demand and the nearest commercial opportunities for my business.',
}

export function whatsappHref(message = site.whatsappMessage) {
  if (!site.whatsapp) return null
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}
