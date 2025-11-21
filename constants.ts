import { Emotion, EmotionColor } from './types';

// Helper to create IDs
const id = (str: string) => str.toLowerCase().replace(/\s/g, '-');

export const EMOTIONS_DATA: Emotion[] = [
  // --- IRA (ROJO) ---
  {
    id: id('Ira'),
    name: 'Ira',
    emoji: '😠',
    color: EmotionColor.RED,
    description: 'Cuando sientes fuego por dentro y ganas de gritar.',
    children: [
      {
        id: id('Herido'),
        name: 'Herido',
        emoji: '🤕',
        color: EmotionColor.RED,
        description: 'Dolor en el corazón porque alguien te lastimó.',
        children: [
          { id: id('Devastado'), name: 'Devastado', emoji: '💔', color: EmotionColor.RED, description: 'Sentirse totalmente roto por dentro.' },
          { id: id('Apenado'), name: 'Apenado', emoji: '😟', color: EmotionColor.RED, description: 'Triste y con un poco de vergüenza.' }
        ]
      },
      {
        id: id('Amenazado'),
        name: 'Amenazado',
        emoji: '😰',
        color: EmotionColor.RED,
        description: 'Miedo de que algo malo te vaya a pasar.',
        children: [
          { id: id('Atacado'), name: 'Atacado', emoji: '🛡️', color: EmotionColor.RED, description: 'Sentir que alguien va contra ti.' },
          { id: id('Celoso'), name: 'Celoso', emoji: '😒', color: EmotionColor.RED, description: 'Querer lo que tiene otro o miedo a perder a alguien.' }
        ]
      },
      {
        id: id('Lleno de Odio'),
        name: 'Lleno de Odio',
        emoji: '😡',
        color: EmotionColor.RED,
        description: 'Cuando algo o alguien te cae muy, muy mal.',
        children: [
          { id: id('Resentido'), name: 'Resentido', emoji: '😤', color: EmotionColor.RED, description: 'Seguir enojado por algo que pasó hace tiempo.' },
          { id: id('Ultrajado'), name: 'Ultrajado', emoji: '🤬', color: EmotionColor.RED, description: 'Muy ofendido, como si te faltaran al respeto.' }
        ]
      },
      {
        id: id('Loco'),
        name: 'Loco',
        emoji: '🤪',
        color: EmotionColor.RED,
        description: 'Enojo tan grande que pierdes el control.',
        children: [
          { id: id('Furioso'), name: 'Furioso', emoji: '🌋', color: EmotionColor.RED, description: 'Enojo explosivo, como un volcán.' },
          { id: id('Rabioso'), name: 'Rabioso', emoji: '👿', color: EmotionColor.RED, description: 'Enojo que te hace querer morder o gritar fuerte.' }
        ]
      },
      {
        id: id('Agresivo'),
        name: 'Agresivo',
        emoji: '🥊',
        color: EmotionColor.RED,
        description: 'Tener ganas de pelear o discutir.',
        children: [
          { id: id('Provocador'), name: 'Provocador', emoji: '😏', color: EmotionColor.RED, description: 'Buscar pelea o molestar a propósito.' },
          { id: id('Hostil'), name: 'Hostil', emoji: '😠', color: EmotionColor.RED, description: 'Actuar mal, como si fueras un enemigo.' }
        ]
      },
      {
        id: id('Frustrado'),
        name: 'Frustrado',
        emoji: '😖',
        color: EmotionColor.RED,
        description: 'Molesto porque no te sale lo que quieres.',
        children: [
          { id: id('Enfurecido'), name: 'Enfurecido', emoji: '😤', color: EmotionColor.RED, description: 'Mucho más que enojado.' },
          { id: id('Irritado'), name: 'Irritado', emoji: '🦟', color: EmotionColor.RED, description: 'Molesto por cosas pequeñas.' }
        ]
      },
      {
        id: id('Distante'),
        name: 'Distante',
        emoji: '😶',
        color: EmotionColor.RED,
        description: 'Querer estar lejos de los demás.',
        children: [
          { id: id('Introvertido'), name: 'Introvertido', emoji: '🐚', color: EmotionColor.RED, description: 'Guardarte tus sentimientos para ti.' },
          { id: id('Desconfiado'), name: 'Desconfiado', emoji: '🧐', color: EmotionColor.RED, description: 'No creer en lo que dicen los otros.' }
        ]
      },
      {
        id: id('Critico'),
        name: 'Crítico',
        emoji: '🤔',
        color: EmotionColor.RED,
        description: 'Fijarse solo en los errores de otros.',
        children: [
          { id: id('Esceptico'), name: 'Escéptico', emoji: '🤨', color: EmotionColor.RED, description: 'Dudar mucho de que algo sea verdad.' },
          { id: id('Sarcastico'), name: 'Sarcástico', emoji: '🙄', color: EmotionColor.RED, description: 'Decir lo contrario de lo que piensas para burlarte.' }
        ]
      }
    ]
  },

  // --- MIEDO (GRIS) ---
  {
    id: id('Miedo'),
    name: 'Miedo',
    emoji: '😱',
    color: EmotionColor.GRAY,
    description: 'Susto, temblor y ganas de esconderse.',
    children: [
      {
        id: id('Humillado'),
        name: 'Humillado',
        emoji: '😳',
        color: EmotionColor.GRAY,
        description: 'Sentir mucha vergüenza frente a todos.',
        children: [
          { id: id('Ridiculizado'), name: 'Ridiculizado', emoji: '🤡', color: EmotionColor.GRAY, description: 'Sentir que se burlaron de ti.' },
          { id: id('Irrespetado'), name: 'Irrespetado', emoji: '😤', color: EmotionColor.GRAY, description: 'Sentir que no te trataron bien.' }
        ]
      },
      {
        id: id('Rechazado'),
        name: 'Rechazado',
        emoji: '✋',
        color: EmotionColor.GRAY,
        description: 'Sentir que no te quieren en el grupo.',
        children: [
          { id: id('Alienado'), name: 'Alienado', emoji: '👽', color: EmotionColor.GRAY, description: 'Sentirse extraño y diferente a todos.' },
          { id: id('Marginado'), name: 'Marginado', emoji: '🏚️', color: EmotionColor.GRAY, description: 'Dejado afuera del círculo de amigos.' }
        ]
      },
      {
        id: id('Sumiso'),
        name: 'Sumiso',
        emoji: '🙇',
        color: EmotionColor.GRAY,
        description: 'Obedecer todo sin decir lo que piensas.',
        children: [
          { id: id('Inutil'), name: 'Inútil', emoji: '🗑️', color: EmotionColor.GRAY, description: 'Sentir que no sirves para ayudar.' },
          { id: id('Insignificante'), name: 'Insignificante', emoji: '🐜', color: EmotionColor.GRAY, description: 'Sentirse muy pequeñito e invisible.' }
        ]
      },
      {
        id: id('Inseguro'),
        name: 'Inseguro',
        emoji: '🫤',
        color: EmotionColor.GRAY,
        description: 'Dudar de ti mismo.',
        children: [
          { id: id('Inferior'), name: 'Inferior', emoji: '📉', color: EmotionColor.GRAY, description: 'Sentirse menos importante que los demás.' },
          { id: id('Insuficiente'), name: 'Insuficiente', emoji: '🤏', color: EmotionColor.GRAY, description: 'Sentir que no lo haces lo bastante bien.' }
        ]
      },
      {
        id: id('Ansioso'),
        name: 'Ansioso',
        emoji: '😰',
        color: EmotionColor.GRAY,
        description: 'Nervios en la panza por lo que va a pasar.',
        children: [
          { id: id('Agobiado'), name: 'Agobiado', emoji: '😵‍💫', color: EmotionColor.GRAY, description: 'Sentir que tienes demasiadas cosas encima.' },
          { id: id('Preocupado'), name: 'Preocupado', emoji: '😟', color: EmotionColor.GRAY, description: 'Pensar mucho en problemas del futuro.' }
        ]
      },
      {
        id: id('Asustado'),
        name: 'Asustado',
        emoji: '🙀',
        color: EmotionColor.GRAY,
        description: 'Tener miedo de repente.',
        children: [
          { id: id('Espantado'), name: 'Espantado', emoji: '👻', color: EmotionColor.GRAY, description: 'Un susto muy fuerte que te congela.' },
          { id: id('Aterrado'), name: 'Aterrado', emoji: '🧟', color: EmotionColor.GRAY, description: 'Miedo gigante, pánico total.' }
        ]
      }
    ]
  },

  // --- SORPRESA (AMARILLO) ---
  {
    id: id('Sorpresa'),
    name: 'Sorpresa',
    emoji: '😲',
    color: EmotionColor.YELLOW,
    description: '¡Oh! Cuando pasa algo que no esperabas.',
    children: [
      {
        id: id('Sorprendido'),
        name: 'Sorprendido',
        emoji: '😮',
        color: EmotionColor.YELLOW,
        description: 'Quedarse con la boca abierta.',
        children: [
          { id: id('Conmocionado'), name: 'Conmocionado', emoji: '⚡', color: EmotionColor.YELLOW, description: 'Muy impactado, en shock.' },
          { id: id('Abatido'), name: 'Abatido', emoji: '📉', color: EmotionColor.YELLOW, description: 'Sorpresa triste que te quita energía.' }
        ]
      },
      {
        id: id('Confundido'),
        name: 'Confundido',
        emoji: '😵',
        color: EmotionColor.YELLOW,
        description: 'No entender qué está pasando.',
        children: [
          { id: id('Perplejo'), name: 'Perplejo', emoji: '🤔', color: EmotionColor.YELLOW, description: 'Muy extrañado, buscando una explicación.' },
          { id: id('Desilusionado'), name: 'Desilusionado', emoji: '😞', color: EmotionColor.YELLOW, description: 'Triste porque no fue como esperabas.' }
        ]
      },
      {
        id: id('Asombrado'),
        name: 'Asombrado',
        emoji: '✨',
        color: EmotionColor.YELLOW,
        description: 'Ver algo increíble y maravilloso.',
        children: [
          { id: id('Impresionado'), name: 'Impresionado', emoji: '🤩', color: EmotionColor.YELLOW, description: 'Admirar algo grandioso.' },
          { id: id('Estupefacto'), name: 'Estupefacto', emoji: '😶', color: EmotionColor.YELLOW, description: 'Quedarse mudo de la impresión.' }
        ]
      },
      {
        id: id('Entusiasmado'),
        name: 'Entusiasmado',
        emoji: '🙌',
        color: EmotionColor.YELLOW,
        description: 'Muy emocionado por algo bueno que viene.',
        children: [
          { id: id('Energico'), name: 'Enérgico', emoji: '⚡', color: EmotionColor.YELLOW, description: 'Con muchas pilas y fuerza.' },
          { id: id('Entusiasta'), name: 'Entusiasta', emoji: '🎉', color: EmotionColor.YELLOW, description: 'Con muchas ganas de participar.' }
        ]
      }
    ]
  },

  // --- FELICIDAD (NARANJA) ---
  {
    id: id('Felicidad'),
    name: 'Felicidad',
    emoji: '😁',
    color: EmotionColor.ORANGE,
    description: 'Sentirse bien, contento y sonreír.',
    children: [
      {
        id: id('Alegre'),
        name: 'Alegre',
        emoji: '😄',
        color: EmotionColor.ORANGE,
        description: 'Risas y buen humor.',
        children: [
          { id: id('Liberado'), name: 'Liberado', emoji: '🦋', color: EmotionColor.ORANGE, description: 'Sentirse libre, como si volaras.' },
          { id: id('Euforico'), name: 'Eufórico', emoji: '🎢', color: EmotionColor.ORANGE, description: 'Felicidad gigante y emocionante.' }
        ]
      },
      {
        id: id('Interesado'),
        name: 'Interesado',
        emoji: '🤓',
        color: EmotionColor.ORANGE,
        description: 'Querer saber más y prestar atención.',
        children: [
          { id: id('Curioso'), name: 'Curioso', emoji: '🔍', color: EmotionColor.ORANGE, description: 'Ganas de explorar y preguntar.' },
          { id: id('Entretenido'), name: 'Entretenido', emoji: '🤹', color: EmotionColor.ORANGE, description: 'Pasarlo bien, divirtiéndose.' }
        ]
      },
      {
        id: id('Orgulloso'),
        name: 'Orgulloso',
        emoji: '🦁',
        color: EmotionColor.ORANGE,
        description: 'Sentirse muy bien por lo que lograste.',
        children: [
          { id: id('Importante'), name: 'Importante', emoji: '👑', color: EmotionColor.ORANGE, description: 'Sentir que vales mucho.' },
          { id: id('Seguro'), name: 'Seguro', emoji: '😌', color: EmotionColor.ORANGE, description: 'Confiar en que puedes hacerlo.' }
        ]
      },
      {
        id: id('Aceptado'),
        name: 'Aceptado',
        emoji: '🤝',
        color: EmotionColor.ORANGE,
        description: 'Sentir que eres parte del equipo.',
        children: [
          { id: id('Respetado'), name: 'Respetado', emoji: '🫡', color: EmotionColor.ORANGE, description: 'Que los demás te escuchan y valoran.' },
          { id: id('Satisfecho'), name: 'Satisfecho', emoji: '🍰', color: EmotionColor.ORANGE, description: 'Contento con lo que has hecho.' }
        ]
      },
      {
        id: id('Poderoso'),
        name: 'Poderoso',
        emoji: '💪',
        color: EmotionColor.ORANGE,
        description: 'Sentir que tienes fuerza y control.',
        children: [
          { id: id('Provocativo'), name: 'Provocativo', emoji: '😏', color: EmotionColor.ORANGE, description: 'Atrevido, invitando a la acción.' },
          { id: id('Valiente'), name: 'Valiente', emoji: '🦸', color: EmotionColor.ORANGE, description: 'Enfrentar el miedo con coraje.' }
        ]
      },
      {
        id: id('Pacifico'),
        name: 'Pacífico',
        emoji: '🧘',
        color: EmotionColor.ORANGE,
        description: 'Calma y tranquilidad total.',
        children: [
          { id: id('Esperanzado'), name: 'Esperanzado', emoji: '🙏', color: EmotionColor.ORANGE, description: 'Creer que todo va a salir bien.' },
          { id: id('Cariñoso'), name: 'Cariñoso', emoji: '🥰', color: EmotionColor.ORANGE, description: 'Dar y recibir amor suavemente.' }
        ]
      },
      {
        id: id('Intimo'),
        name: 'Íntimo',
        emoji: '🤗',
        color: EmotionColor.ORANGE,
        description: 'Sentirse muy cerca de alguien especial.',
        children: [
          { id: id('Bromista'), name: 'Bromista', emoji: '😜', color: EmotionColor.ORANGE, description: 'Juguetón y divertido con otros.' },
          { id: id('Sensible'), name: 'Sensible', emoji: '🥺', color: EmotionColor.ORANGE, description: 'Conectado con tus sentimientos.' }
        ]
      },
      {
        id: id('Optimista'),
        name: 'Optimista',
        emoji: '🌅',
        color: EmotionColor.ORANGE,
        description: 'Ver el lado bueno de las cosas.',
        children: [
          { id: id('Inspirado'), name: 'Inspirado', emoji: '💡', color: EmotionColor.ORANGE, description: 'Tener ideas nuevas y geniales.' },
          { id: id('Abierto'), name: 'Abierto', emoji: '👐', color: EmotionColor.ORANGE, description: 'Listo para recibir cosas nuevas.' }
        ]
      }
    ]
  },

  // --- TRISTEZA (MORADO) ---
  {
    id: id('Tristeza'),
    name: 'Tristeza',
    emoji: '😢',
    color: EmotionColor.PURPLE,
    description: 'Corazón arrugado y ganas de llorar.',
    children: [
      {
        id: id('Culpable'),
        name: 'Culpable',
        emoji: '😔',
        color: EmotionColor.PURPLE,
        description: 'Sentir que hiciste algo malo.',
        children: [
          { id: id('Arrepentido'), name: 'Arrepentido', emoji: '🛐', color: EmotionColor.PURPLE, description: 'Desear no haber hecho eso.' },
          { id: id('Avergonzado'), name: 'Avergonzado', emoji: '🙈', color: EmotionColor.PURPLE, description: 'Querer esconderse de pena.' }
        ]
      },
      {
        id: id('Abandonado'),
        name: 'Abandonado',
        emoji: '🏚️',
        color: EmotionColor.PURPLE,
        description: 'Sentirse dejado atrás por todos.',
        children: [
          { id: id('Ignorado'), name: 'Ignorado', emoji: '👻', color: EmotionColor.PURPLE, description: 'Como si fueras invisible.' },
          { id: id('Victimizado'), name: 'Victimizado', emoji: '🩹', color: EmotionColor.PURPLE, description: 'Sentir que te tratan injustamente.' }
        ]
      },
      {
        id: id('Desesperado'),
        name: 'Desesperado',
        emoji: '😫',
        color: EmotionColor.PURPLE,
        description: 'Perder la esperanza, no ver salida.',
        children: [
          { id: id('Desvalido'), name: 'Desvalido', emoji: '🥀', color: EmotionColor.PURPLE, description: 'Sin poder defenderse o ayudarse.' },
          { id: id('Vulnerable'), name: 'Vulnerable', emoji: '🥚', color: EmotionColor.PURPLE, description: 'Frágil, fácil de lastimar.' }
        ]
      },
      {
        id: id('Deprimido'),
        name: 'Deprimido',
        emoji: '🌧️',
        color: EmotionColor.PURPLE,
        description: 'Tristeza profunda y larga.',
        children: [
          { id: id('Melancolico'), name: 'Melancólico', emoji: '🍂', color: EmotionColor.PURPLE, description: 'Extrañar algo con tristeza suave.' },
          { id: id('Vacio'), name: 'Vacío', emoji: '🕳️', color: EmotionColor.PURPLE, description: 'Sentir que te falta algo por dentro.' }
        ]
      },
      {
        id: id('Solo'),
        name: 'Solo',
        emoji: '🚶',
        color: EmotionColor.PURPLE,
        description: 'Estar sin compañía y sentirse mal.',
        children: [
          { id: id('Desamparado'), name: 'Desamparado', emoji: '🥺', color: EmotionColor.PURPLE, description: 'Sin nadie que te cuide.' },
          { id: id('Aislado'), name: 'Aislado', emoji: '🏝️', color: EmotionColor.PURPLE, description: 'Separado completamente de los demás.' }
        ]
      },
      {
        id: id('Aburrido'),
        name: 'Aburrido',
        emoji: '🥱',
        color: EmotionColor.PURPLE,
        description: 'Sin ganas de hacer nada.',
        children: [
          { id: id('Apatico'), name: 'Apático', emoji: '😐', color: EmotionColor.PURPLE, description: 'No sentir ni bueno ni malo.' },
          { id: id('Indiferente'), name: 'Indiferente', emoji: '🤷', color: EmotionColor.PURPLE, description: 'Que te da igual todo.' }
        ]
      }
    ]
  },

  // --- ASCO (VERDE) ---
  {
    id: id('Asco'),
    name: 'Asco',
    emoji: '🤢',
    color: EmotionColor.GREEN,
    description: '¡Guácala! Algo que te da rechazo.',
    children: [
      {
        id: id('Disconforme'),
        name: 'Disconforme',
        emoji: '🤨',
        color: EmotionColor.GREEN,
        description: 'No estar de acuerdo, no te gusta.',
        children: [
          { id: id('Moralista'), name: 'Moralista', emoji: '👨‍⚖️', color: EmotionColor.GREEN, description: 'Juzgar si algo es bueno o malo.' },
          { id: id('Reacio'), name: 'Reacio', emoji: '🙅', color: EmotionColor.GREEN, description: 'No querer hacer algo para nada.' }
        ]
      },
      {
        id: id('Decepcionado'),
        name: 'Decepcionado',
        emoji: '😞',
        color: EmotionColor.GREEN,
        description: 'Cuando esperabas algo mejor y no pasó.',
        children: [
          { id: id('Repugnante'), name: 'Repugnante', emoji: '🤮', color: EmotionColor.GREEN, description: 'Algo que te da asco de verdad.' },
          { id: id('Revoltoso'), name: 'Revoltoso', emoji: '🥴', color: EmotionColor.GREEN, description: 'Que te revuelve el estómago.' }
        ]
      },
      {
        id: id('Horrible'),
        name: 'Horrible',
        emoji: '🧟‍♂️',
        color: EmotionColor.GREEN,
        description: 'Sentirse muy mal, espantoso.',
        children: [
          { id: id('Asco-borde'), name: 'Asco', emoji: '😖', color: EmotionColor.GREEN, description: 'Repulsión intensa.' },
          { id: id('Odioso'), name: 'Odioso', emoji: '😠', color: EmotionColor.GREEN, description: 'Algo o alguien muy desagradable.' }
        ]
      },
      {
        id: id('Abstinencia'),
        name: 'Abstinencia',
        emoji: '🤐',
        color: EmotionColor.GREEN,
        description: 'Querer evitar algo a toda costa.',
        children: [
          { id: id('Aversion'), name: 'Aversión', emoji: '🖐️', color: EmotionColor.GREEN, description: 'Rechazo total a algo.' },
          { id: id('Vacilante'), name: 'Vacilante', emoji: '👣', color: EmotionColor.GREEN, description: 'Dudar, no estar seguro de avanzar.' }
        ]
      }
    ]
  }
];