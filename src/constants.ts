import { Product, Testimonial, BlogPost, FAQItem } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'chip-nuevo',
    name: 'CHIP NUEVO',
    price: 5,
    description: 'Activación rápida y entrega a domicilio.',
    type: 'chip'
  },
  {
    id: 'portabilidad',
    name: 'PORTABILIDAD CLARO',
    price: 0,
    description: 'Mantén tu número y mejora tu plan.',
    type: 'portability'
  },
  {
    id: 'plan-prepago',
    name: 'PLAN PREPAGO',
    price: 7,
    description: 'Datos + llamadas + WhatsApp ilimitado.',
    features: ['WhatsApp Ilimitado', 'Llamadas Nacionales', 'Gigas de Navegación'],
    type: 'plan'
  },
  {
    id: 'internet-hogar',
    name: 'INTERNET HOGAR',
    price: 20,
    description: 'Internet rápido y estable para toda la familia.',
    type: 'internet'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Carlos M.',
    text: 'Activé mi chip en minutos y con excelente atención.',
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: 2,
    name: 'Elena R.',
    text: 'La portabilidad fue rápida y sin complicaciones.',
    avatar: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    id: 3,
    name: 'Juan P.',
    text: 'Muy buen servicio y entrega rápida del chip.',
    avatar: 'https://picsum.photos/seed/user3/100/100'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: 'Cómo portar tu número a Claro',
    excerpt: 'Guía paso a paso para mantener tu número y cambiarte a la mejor red.',
    image: 'https://picsum.photos/seed/blog1/800/600'
  },
  {
    id: 2,
    title: 'Beneficios de los planes prepago',
    excerpt: 'Descubre por qué el prepago es la mejor opción para ahorrar.',
    image: 'https://picsum.photos/seed/blog2/800/600'
  },
  {
    id: 3,
    title: 'Cómo elegir el mejor plan móvil',
    excerpt: 'Analizamos tus necesidades para que no pagues de más.',
    image: 'https://picsum.photos/seed/blog3/800/600'
  }
];

export const FAQS: FAQItem[] = [
  {
    question: '¿Cuánto tarda la portabilidad?',
    answer: 'El proceso suele tardar entre 24 y 48 horas hábiles una vez confirmada la solicitud.'
  },
  {
    question: '¿Cómo activo mi chip?',
    answer: 'Solo debes insertar el chip en tu equipo y seguir las instrucciones que te llegarán por SMS o llamar al *102#.'
  },
  {
    question: '¿Cuánto tarda la entrega?',
    answer: 'Entregamos en menos de 24 horas en las principales ciudades del país.'
  },
  {
    question: '¿En qué ciudades entregan?',
    answer: 'Tenemos cobertura de entrega en Quito, Guayaquil, Cuenca, Manta y Ambato.'
  },
  {
    question: '¿Los planes incluyen WhatsApp?',
    answer: 'Sí, todos nuestros planes prepago desde $7 incluyen WhatsApp ilimitado.'
  }
];
