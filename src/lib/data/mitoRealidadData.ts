export type MitoRealidadCategoria =
  | 'Sacerdocio'
  | 'Quórum'
  | 'Servicio y Ministración'
  | 'Templo y Familia';

export type MitoRealidadFiltro = 'Todas' | MitoRealidadCategoria;

export interface MitoRealidadItem {
  id			: number;
  afirmacion	: string;
  esRealidad	: boolean;
  etiqueta		: 'MITO' | 'REALIDAD';
  explicacion	: string;
  categoria		: MitoRealidadCategoria;
}

export interface MitoRealidadCategoryOption {
  id	: MitoRealidadFiltro;
  label	: string;
}

export interface MitoRealidadResultTier {
  titulo		: string;
  subtitulo		: string;
  mensaje		: string;
  badgeColor	: string;
}

export const PREGUNTAS_MITO_REALIDAD: MitoRealidadItem[] = [
  {
    id			: 1,
    afirmacion	: 'Solo los hombres de edad avanzada pueden recibir el título de "Élder".',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      'Aunque la palabra significa "anciano" como título de respeto bíblico, los hombres dignos pueden ser ordenados élderes desde los 18 años. El quórum reúne a jóvenes y adultos de todas las edades.',
    categoria	: 'Quórum',
  },
  {
    id			: 2,
    afirmacion	: 'Los líderes y maestros del Quórum de Élderes reciben un sueldo de la Iglesia.',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      'Todos servimos de manera 100 % voluntaria y sin remuneración. Trabajamos en nuestros empleos habituales y dedicamos nuestro tiempo libre a servir a Dios y a la comunidad.',
    categoria	: 'Quórum',
  },
  {
    id			: 3,
    afirmacion	: 'El Quórum de Élderes trabaja separado y sin coordinación con las mujeres de la Iglesia.',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      'Trabajamos en estrecha unidad con la Sociedad de Socorro (la organización de las mujeres adultas) y bajo la dirección del obispo para cuidar juntos a cada familia del barrio.',
    categoria	: 'Servicio y Ministración',
  },
  {
    id			: 4,
    afirmacion	: 'El Sacerdocio es la autoridad dada por Dios para bendecir y servir a los demás, no un cargo de poder personal.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'El Sacerdocio es la autoridad para actuar en nombre de Jesucristo: se usa para dar bendiciones de salud y consuelo, efectuar ordenanzas sagradas y servir con amor y humildad.',
    categoria	: 'Sacerdocio',
  },
  {
    id			: 5,
    afirmacion	: 'Existen dos divisiones en el Sacerdocio: el Sacerdocio Aarónico y el Sacerdocio de Melquisedec.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'El Sacerdocio Aarónico (preparatorio) se recibe desde los 11 años para servir en ordenanzas básicas como la Santa Cena, y el de Melquisedec (mayor) desde los 18 años para guiar espiritualmente y realizar ordenanzas del templo.',
    categoria	: 'Sacerdocio',
  },
  {
    id			: 6,
    afirmacion	: 'La Ministración consiste en parejas asignadas para acompañar y apoyar uno a uno a cada familia.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'Nos organizamos en parejas de hermanos para visitar, escuchar y brindar amistad genuina y ayuda práctica a las familias del vecindario, asegurando que nadie camine solo.',
    categoria	: 'Servicio y Ministración',
  },
  {
    id			: 7,
    afirmacion	: 'Solo los miembros bautizados de la Iglesia pueden asistir a las reuniones dominicales o recibir apoyo.',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      '¡Todos son bienvenidos! Cualquier vecino o amigo puede asistir libremente a nuestras reuniones los domingos, participar en actividades de servicio o pedir una oración o bendición de salud.',
    categoria	: 'Servicio y Ministración',
  },
  {
    id			: 8,
    afirmacion	: 'Cada poseedor del Sacerdocio puede trazar su línea de autoridad paso a paso hasta Jesucristo.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'La autoridad se confiere por imposición de manos en una línea ininterrumpida que se remonta a José Smith, los apóstoles Pedro, Santiago y Juan, y el propio Jesucristo.',
    categoria	: 'Sacerdocio',
  },
  {
    id			: 9,
    afirmacion	: 'El Templo y la capilla donde nos reunimos los domingos son exactamente lo mismo.',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      'Las capillas están abiertas todos los domingos para la adoración semanal y clases; el Templo es la Casa del Señor, un lugar sagrado donde se realizan convenios eternos y matrimonios que unen a las familias para siempre.',
    categoria	: 'Templo y Familia',
  },
  {
    id			: 10,
    afirmacion	: 'La Presidencia del Quórum está formada por un presidente y dos consejeros.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'Estos tres hermanos deliberan en consejo junto a un secretario para organizar las reuniones, coordinar la ministración y velar por el bienestar espiritual y temporal de todos los miembros.',
    categoria	: 'Quórum',
  },
  {
    id			: 11,
    afirmacion	: 'Un joven adulto de 19 años que aún no ha sido ordenado élder queda fuera del quórum hasta ordenarse.',
    esRealidad	: false,
    etiqueta	: 'MITO',
    explicacion	:
      'Desde los 18 o 19 años ya pertenece plenamente al Quórum de Élderes como "futuro élder", participa en las reuniones y sirve junto a sus compañeros mientras se prepara.',
    categoria	: 'Quórum',
  },
  {
    id			: 12,
    afirmacion	: 'El Quórum ayuda a las familias a descubrir sus raíces y antepasados mediante herramientas gratuitas.',
    esRealidad	: true,
    etiqueta	: 'REALIDAD',
    explicacion	:
      'Apoyamos a miembros y vecinos a construir su árbol genealógico usando FamilySearch.org, fortaleciendo los lazos familiares y preparándose para las ordenanzas del templo.',
    categoria	: 'Templo y Familia',
  },
];

export const MITO_REALIDAD_CATEGORIES: MitoRealidadCategoryOption[] = [
  { id: 'Todas', label: `Todas (${PREGUNTAS_MITO_REALIDAD.length})` },
  { id: 'Sacerdocio', label: 'Sacerdocio' },
  { id: 'Quórum', label: 'Quórum' },
  { id: 'Servicio y Ministración', label: 'Servicio y Ministración' },
  { id: 'Templo y Familia', label: 'Templo y Familia' },
];

export function getResultTier( score: number, total: number ): MitoRealidadResultTier {
  const ratio: number = total > 0 ? score / total : 0;

  if ( ratio === 1 ) {
    return {
      titulo		: '¡Puntaje Perfecto!',
      subtitulo		: 'Experto del Quórum',
      mensaje		:
        'Desmentiste cada mito y reconociste cada realidad sin fallar una sola vez. ¡Te esperamos este domingo para saludarte en persona!',
      badgeColor	: 'border-[#E5C158] bg-[#D4AF37]/20 text-[#F3D98B]',
    };
  }

  if ( ratio >= 0.75 ) {
    return {
      titulo		: '¡Excelente Resultado!',
      subtitulo		: 'Gran Conocedor',
      mensaje		:
        'Tienes muy claro cómo servimos, cómo funciona el sacerdocio y cuál es nuestra misión en el barrio. ¡Muy bien jugado!',
      badgeColor	: 'border-emerald-400/50 bg-emerald-500/15 text-emerald-300',
    };
  }

  if ( ratio >= 0.5 ) {
    return {
      titulo		: '¡Buen Desempeño!',
      subtitulo		: 'Explorador Curioso',
      mensaje		:
        'Acertaste la mayoría y descubriste varios datos nuevos sobre el Quórum de Élderes. ¿Te animas a jugar otra ronda para lograr el 100 %?',
      badgeColor	: 'border-sky-400/50 bg-sky-500/15 text-sky-300',
    };
  }

  return {
    titulo		: '¡Gracias por Participar!',
    subtitulo		: 'Primer Acercamiento',
    mensaje		:
      'Para eso son nuestras Puertas Abiertas: resolver dudas y conocer la realidad sin filtros. ¡Vuelve a intentarlo ahora que conoces las respuestas!',
    badgeColor	: 'border-[#D4AF37]/45 bg-[#132C50] text-[#E5C158]',
  };
}
