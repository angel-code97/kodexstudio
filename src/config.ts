// Datos editables del sitio. Todo lo que diga PENDIENTE lo tiene que confirmar Luis.

export const SITIO = {
  nombre: 'Kódex Studio',
  url: 'https://kodexstudio.com.mx',
  descripcion:
    'Páginas web, sistemas y herramientas digitales para tu negocio. Tú lo imaginas, nosotros lo creamos.',
  lema: 'Soluciones Digitales',
  ubicacion: 'Guerrero, México',
  autor: 'Luis Angel Soto',
};

// PENDIENTE: correo (se puede crear con Cloudflare Email Routing). Mientras un dato esté vacío,
// la página muestra un recuadro marcado en su lugar.
export const CONTACTO = {
  // Solo dígitos, con lada de país. Ejemplo: '5217331234567'
  whatsapp: '525565367904',
  correo: '',
  facebook: 'https://www.facebook.com/kodexstudio',
  messenger: 'https://m.me/kodexstudio',
  instagram: '', // URL completa
};

export const MENSAJE_WHATSAPP =
  'Hola, vi la página de Kódex Studio y me interesa cotizar un proyecto para mi negocio.';

export function enlaceWhatsApp(mensaje: string = MENSAJE_WHATSAPP): string {
  if (!CONTACTO.whatsapp) return '#contacto';
  return `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(mensaje)}`;
}

export const PROYECTOS = [
  {
    nombre: 'Huitzuco Jaripeyero',
    tipo: 'Cartelera de eventos',
    url: 'https://huitzucojaripeyero.kodexstudio.com.mx',
    dominio: 'huitzucojaripeyero.kodexstudio.com.mx',
    resumen:
      'La cartelera web de una página de Facebook de jaripeo ranchero con más de 30 mil seguidores. Reúne los jaripeos y ferias tradicionales de la región en un solo lugar.',
    puntos: [
      'Cada feria tiene su propia página',
      'Galería de flyers con visor',
      'Cuenta regresiva al próximo evento',
      'Contacto directo por WhatsApp',
      'Estadísticas de visitas',
    ],
  },
];

// Preguntas frecuentes. PENDIENTE: Luis escribe las respuestas.
// Mientras una respuesta esté vacía, la página muestra un recuadro marcado.
export const PREGUNTAS = [
  { pregunta: '¿Cuánto tarda en estar lista mi página?', respuesta: '' },
  { pregunta: '¿Necesito tener dominio o hosting?', respuesta: '' },
  { pregunta: '¿Puedo pedir cambios después de publicada?', respuesta: '' },
  { pregunta: '¿Cómo se paga?', respuesta: '' },
  { pregunta: '¿Qué necesito tener listo para empezar?', respuesta: '' },
];
