export const servicesData = [
  {
    id: 'exploracion',
    title: 'Exploración',
    subtitle: 'Para dudas concretas y primer contacto sobre el terreno.',
    price: '95',
    currency: '€',
    period: '/ sesión',
    popular: false,
    highlight: false,
    ctaText: 'Pagar con PayPal (95€)',
    paypalUrl: 'https://paypal.me/marcoslopezsapitri/95EUR',
    ctaLink: '/contacto?plan=exploracion',
    whatsappMessage: 'Hola Marcos, he realizado el pago de la sesión de Exploración (95€) por PayPal y me gustaría agendar la fecha.',
    features: [
      'Sesión 1 a 1 de 60 minutos vía Google Meet',
      'Resolución de dudas sobre visados, costes y zonas',
      'Grabación completa en video de la sesión',
      'Envío de enlaces y recursos clave verificados'
    ]
  },
  {
    id: 'relocacion',
    title: 'Relocación Total',
    subtitle: 'Acompañamiento integral paso a paso de principio a fin.',
    price: '450',
    currency: '€',
    period: '',
    popular: true,
    badge: 'Más Elegido',
    highlight: true,
    ctaText: 'Contratar Plan (450€)',
    paypalUrl: 'https://paypal.me/marcoslopezsapitri/450EUR',
    ctaLink: '/contacto?plan=relocacion',
    whatsappMessage: 'Hola Marcos, he contratado el plan de Relocación Total (450€) por PayPal. Te escribo para comenzar el proceso.',
    features: [
      '4 Sesiones estratégicas individuales de 60 min',
      'Guía paso a paso en gestión de visado (Kitas / B211A)',
      'Asesoría y verificación de vivienda y contratos',
      'Soporte prioritario por WhatsApp durante 30 días',
      'Checklist operativa de salud, banca y transporte'
    ]
  },
  {
    id: 'inversion',
    title: 'Inversión & Negocios',
    subtitle: 'Para emprendedores, inversores y proyectos hoteleros.',
    price: 'A Medida',
    currency: '',
    period: '',
    popular: false,
    highlight: false,
    ctaText: 'Solicitar Presupuesto',
    paypalUrl: null,
    ctaLink: '/contacto?plan=inversion',
    whatsappMessage: 'Hola, tengo un proyecto de inversión/negocios en Bali y me gustaría solicitar una consultoría a medida.',
    features: [
      'Estructuración y creación de PT PMA (Empresa extranjera)',
      'Análisis de viabilidad comercial y zonas de alta rentabilidad',
      'Conexión con notarios, abogados y gestores locales de confianza',
      'Auditoría y asesoramiento en gestión hotelera operativa'
    ]
  }
];

export const trustPoints = [
  'Experiencia directa sobre el terreno',
  'Gestión hotelera real y en activo',
  'Cero mitos de influencers, 100% legal y operativo'
];

export const faqs = [
  {
    question: '¿Por qué elegir tu asesoría en lugar de buscar en internet?',
    answer: 'La normativa en Indonesia cambia constantemente y la mayoría de la información en redes sociales está desactualizada o sesgada por agencias con comisiones infladas. Como gestor hotelero residente en Bali, vivo la realidad administrativa, bancaria y legal todos los días.'
  },
  {
    question: '¿Cómo se realizan las sesiones de consultoría?',
    answer: 'Las sesiones se hacen por videollamada (Google Meet). Al terminar, te entrego la grabación en video y un documento resumen con los pasos y contactos recomendados.'
  },
  {
    question: '¿Tramitas los visados directamente?',
    answer: 'Te asesoro en la elección del visado exacto para tu caso para que no gastes de más y te conecto directamente con agentes oficiales y verificados en Indonesia, supervisando que el trámite sea correcto.'
  },
  {
    question: '¿Cuáles son las formas de pago?',
    answer: 'Puedes abonar tu sesión o plan directamente y con total seguridad a través de PayPal (mediante tarjeta de crédito, débito o saldo de tu cuenta), o por transferencia bancaria SEPA.'
  }
];
