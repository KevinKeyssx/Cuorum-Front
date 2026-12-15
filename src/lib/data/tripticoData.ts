export type QuestionCategory =
  | 'todas'
  | 'quorum'
  | 'sacerdocio'
  | 'templo'
  | 'servicio';

export interface QuestionCard {
  id: number;
  question: string;
  answer: string;
  category: Exclude<QuestionCategory, 'todas'>;
  categoryLabel: string;
}

export interface PillarItem {
  number: string;
  title: string;
  description: string;
  icon: 'scriptures' | 'hands' | 'family' | 'light';
}

export interface MinistryBlock {
  kicker: string;
  title: string;
  description: string;
  icon: 'homeVisit' | 'temple' | 'council';
}

export interface NavAnchor {
  id: string;
  shortLabel: string;
  fullLabel: string;
}

export const BRAND_ASSETS = {
  logo		: '/assets/logo/logo.avif',
  favicon	: '/assets/logo/favicon.avif',
} as const;

export const ARTWORK_ASSETS = {
  frontExterior: '/assets/triptico/exterior.avif',
  insideInterior: '/assets/triptico/interior.avif',
} as const;

export const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Fernandez+Albano+095,+La+Cisterna,+Chile';

export const NAV_ANCHORS: NavAnchor[] = [
  { id: 'que-es', shortLabel: 'Qué es', fullLabel: '1. Qué es el Quórum' },
  { id: 'pilares', shortLabel: '4 Pilares', fullLabel: '2. Nuestros 4 Pilares' },
  { id: 'ministracion', shortLabel: 'Ministración', fullLabel: '3. Ministración y Templo' },
  { id: 'preguntas', shortLabel: 'Preguntas', fullLabel: '4. Preguntas sin Filtro' },
  { id: 'mito-realidad', shortLabel: 'Mito o Realidad', fullLabel: '5. Mito o Realidad' },
  { id: 'visitanos', shortLabel: 'Visítanos', fullLabel: '6. Visítanos' },
  { id: 'buzon', shortLabel: 'Buzón', fullLabel: '7. Buzón de Servicio' },
];

export const PILLARS: PillarItem[] = [
  {
    number: '01',
    title: 'Vivir el Evangelio',
    description:
      'Estudiamos las Escrituras, compartimos experiencias de fe y nos apoyamos como padres, esposos e hijos.',
    icon: 'scriptures',
  },
  {
    number: '02',
    title: 'Cuidar de los Necesitados',
    description:
      'Ayuda práctica en mudanzas, reparaciones en hogares, asistencia en emergencias y servicio comunitario.',
    icon: 'hands',
  },
  {
    number: '03',
    title: 'Unir a las Familias',
    description:
      'Impulsamos la historia familiar (FamilySearch), genealogía y preparación para el templo.',
    icon: 'family',
  },
  {
    number: '04',
    title: 'Compartir la Luz de Cristo',
    description:
      'Recibimos con los brazos abiertos a todo vecino que desee conocer más del Salvador.',
    icon: 'light',
  },
];

export const MINISTRY_BLOCKS: MinistryBlock[] = [
  {
    kicker: 'Ministración',
    title: 'Ministración (Cuidar uno a uno)',
    description:
      'Nos organizamos en parejas para visitar, escuchar y acompañar de forma constante a cada familia del barrio, asegurando que nadie enfrente sus desafíos en soledad.',
    icon: 'homeVisit',
  },
  {
    kicker: 'El Santo Templo',
    title: 'Preparación para el Templo',
    description:
      'Convenios sagrados y familias unidas por la eternidad. Ayudamos a los hermanos y sus familias a prepararse espiritualmente para asistir al Santo Templo.',
    icon: 'temple',
  },
  {
    kicker: 'Administración y Servicio',
    title: 'Administración en Consejo',
    description:
      'El quórum es guiado por una presidencia (un presidente y dos consejeros) que delibera en consejo para velar por el bienestar espiritual y el progreso de cada hermano.',
    icon: 'council',
  },
];

export const QUESTION_CATEGORIES: { id: QuestionCategory; label: string }[] = [
  { id: 'todas', label: 'Todas (18)' },
  { id: 'quorum', label: 'Quórum y Liderazgo' },
  { id: 'sacerdocio', label: 'Sacerdocio y Fe' },
  { id: 'templo', label: 'Templo y Familias' },
  { id: 'servicio', label: 'Comunidad y Servicio' },
];

export const UNFILTERED_QUESTIONS: QuestionCard[] = [
  {
    id: 1,
    question: '¿Qué es lo que hace un Quórum de Élderes en la práctica?',
    answer:
      'Grupo de hombres adultos reunidos con sacerdocio para servir y cuidar a los miembros. Nos dedicamos a cuatro cosas muy concretas: 1. Cuidar y apoyar a las personas, 2. Fortalecer la fe, 3. Dar la bienvenida y compartir su fe, 4. Ayudar con la historia familiar.',
    category: 'quorum',
    categoryLabel: 'Quórum y Liderazgo',
  },
  {
    id: 2,
    question: '¿Qué es el Sacerdocio y para qué sirve?',
    answer:
      'Es la autoridad que Dios da al hombre para actuar en Su nombre. Lo usamos para bendecir enfermos, consolar a familias en momentos difíciles y administrar las ordenanzas sagradas.',
    category: 'sacerdocio',
    categoryLabel: 'Sacerdocio y Fe',
  },
  {
    id: 3,
    question: '¿Cuáles sacerdocios existen?',
    answer:
      'Existen dos: el Sacerdocio Aarónico (preparatorio, enfocado en el servicio y las ordenanzas básicas) y el Sacerdocio de Melquisedec (mayor, enfocado en la guía espiritual y ordenanzas del templo).',
    category: 'sacerdocio',
    categoryLabel: 'Sacerdocio y Fe',
  },
  {
    id: 4,
    question: '¿Qué significa el título de "Élder"?',
    answer:
      'Significa "anciano" o ministro ordenado en el Sacerdocio de Melquisedec, tal como existía en la Iglesia primitiva de Jesucristo. No indica edad, sino un llamamiento sagrado para servir y velar por las familias de la congregación.',
    category: 'sacerdocio',
    categoryLabel: 'Sacerdocio y Fe',
  },
  {
    id: 5,
    question: '¿Tienen pastores o líderes pagados?',
    answer:
      'No. Todos nuestros líderes, misioneros y maestros son voluntarios. Trabajamos en empleos normales y servimos en la Iglesia en nuestro tiempo libre por amor a Dios y al prójimo.',
    category: 'quorum',
    categoryLabel: 'Quórum y Liderazgo',
  },
  {
    id: 6,
    question: '¿Qué es la Presidencia del Quórum?',
    answer:
      'Es un grupo de tres hombres (un presidente y dos consejeros) llamados para organizar, guiar, ministrar y velar por el bienestar espiritual y temporal de todos los miembros del quórum.',
    category: 'quorum',
    categoryLabel: 'Quórum y Liderazgo',
  },
  {
    id: 7,
    question: '¿Qué pasa en una reunión de Quórum?',
    answer:
      'Nos reunimos como hermanos para aprender de las Escrituras, compartir experiencias de fe, deliberar en consejo sobre cómo ayudar a los demás y apoyarnos mutuamente.',
    category: 'quorum',
    categoryLabel: 'Quórum y Liderazgo',
  },
  {
    id: 8,
    question: '¿Qué debo hacer para ir al Templo?',
    answer:
      'Prepararte espiritualmente siguiendo las enseñanzas de Jesucristo, guardar los mandamientos y conversar con tu obispo para recibir una recomendación vigente para el templo.',
    category: 'templo',
    categoryLabel: 'Templo y Familias',
  },
  {
    id: 9,
    question: '¿Qué es la Historia Familiar?',
    answer:
      'Es descubrir nuestras raíces, conocer a nuestros antepasados y conectar generaciones mediante herramientas gratuitas como FamilySearch, fortaleciendo nuestra identidad y amor familiar.',
    category: 'templo',
    categoryLabel: 'Templo y Familias',
  },
  {
    id: 10,
    question: '¿Cualquiera puede asistir o es solo para miembros?',
    answer:
      '¡Cualquier persona es bienvenida! No necesitas ser miembro ni conocer las Escrituras. Si quieres conocer a Jesucristo, servir o tener una comunidad de apoyo, este es tu lugar.',
    category: 'servicio',
    categoryLabel: 'Comunidad y Servicio',
  },
  {
    id: 11,
    question: '¿Cómo puedo pedir ayuda o servicio?',
    answer:
      'Si necesitas apoyo en una mudanza, ayuda con adultos mayores o una bendición de salud, puedes acercarte a cualquier hermano o miembro del quórum.',
    category: 'servicio',
    categoryLabel: 'Comunidad y Servicio',
  },
  {
    id: 12,
    question: '¿Por qué hacen tantos proyectos de servicio?',
    answer:
      'Creemos que servir al prójimo es servir a Jesucristo. En La Cisterna buscamos ser manos útiles ante necesidades cotidianas, catástrofes o emergencias familiares.',
    category: 'servicio',
    categoryLabel: 'Comunidad y Servicio',
  },
  {
    id				: 13,
    question		: '¿Qué es la ministración?',
    answer			:
      'Es cuidar y apoyar a las personas uno a uno, tal como lo haría Jesucristo. Nos organizamos en parejas para visitar, escuchar y brindar amistad genuina y ayuda práctica a cada familia del barrio.',
    category		: 'servicio',
    categoryLabel	: 'Comunidad y Servicio',
  },
  {
    id				: 14,
    question		: '¿Qué es el templo?',
    answer			:
      'Es la Casa del Señor, un lugar sagrado de paz y adoración distinto a nuestras capillas dominicales, donde las familias hacen promesas solemnes con Dios y se unen por la eternidad.',
    category		: 'templo',
    categoryLabel	: 'Templo y Familias',
  },
  {
    id				: 15,
    question		: '¿Qué es el Sacerdocio Menor?',
    answer			:
      'Es el Sacerdocio Aarónico, un sacerdocio preparatorio que reciben los jóvenes desde los 11 años para servir, bendecir y repartir la Santa Cena y ayudar en las necesidades de la congregación.',
    category		: 'sacerdocio',
    categoryLabel	: 'Sacerdocio y Fe',
  },
  {
    id				: 16,
    question		: '¿Qué es el Sacerdocio Mayor?',
    answer			:
      'Es el Sacerdocio de Melquisedec, que reciben los hombres adultos desde los 18 años para dirigir la obra espiritual de la Iglesia, dar bendiciones de salud y consuelo y realizar las ordenanzas del templo.',
    category		: 'sacerdocio',
    categoryLabel	: 'Sacerdocio y Fe',
  },
  {
    id				: 17,
    question		: '¿Qué son las ordenanzas del sacerdocio?',
    answer			:
      'Son ceremonias sagradas realizadas con la autoridad de Dios, como el bautismo, la confirmación, la Santa Cena, las bendiciones de salud y el matrimonio eterno en el templo.',
    category		: 'sacerdocio',
    categoryLabel	: 'Sacerdocio y Fe',
  },
  {
    id				: 18,
    question		: '¿Qué es un profeta?',
    answer			:
      'Es un hombre llamado y autorizado por Dios para recibir revelación, enseñar Su voluntad, testificar de Jesucristo y guiar a toda la Iglesia y al mundo en nuestros días.',
    category		: 'sacerdocio',
    categoryLabel	: 'Sacerdocio y Fe',
  },
];

export const STAND_CONVERSATION_TOPICS = [
  {
    title: 'Visitas en el hogar',
    detail: 'Acompañamiento cercano y escucha para ti y tu familia.',
    icon: 'homeVisit' as const,
  },
  {
    title: 'Bendiciones de consuelo',
    detail: 'Oración y bendiciones del sacerdocio en momentos de necesidad.',
    icon: 'blessing' as const,
  },
  {
    title: 'Historia familiar',
    detail: 'Orientación gratuita para descubrir tus raíces en FamilySearch.',
    icon: 'family' as const,
  },
  {
    title: 'Servicio comunitario',
    detail: 'Manos dispuestas en mudanzas, apoyo vecinal y emergencias.',
    icon: 'hands' as const,
  },
];
