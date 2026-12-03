export const gameMeta = {
  title: "PROTOCOL: ZERO",
  sector: "SECTOR 01",
  version: "Versión mejorada — Tarea 3",
  engine: "Godot Engine 4.7.2",
  platform: "Windows · 64 bits",
  renderer: "GL Compatibility · OpenGL 3.3",
  repo: "https://github.com/laurreat/PROTOCOLZERO",
  releases: "https://github.com/laurreat/PROTOCOLZERO/releases",
} as const;

export type DescriptionBlock = {
  code: string;
  title: string;
  text: string;
  points: string[];
};

export const descriptionBlocks: DescriptionBlock[] = [
  {
    code: "NARRATIVA",
    title: "Una instalación a oscuras",
    text: "PROTOCOL: ZERO es un videojuego para un jugador de exploración, sigilo y resolución de problemas en tiempo real. El jugador despierta sin memoria en una instalación tecnológica después de un apagón general y debe recuperar el funcionamiento de los sistemas, superar obstáculos y descubrir qué provocó la activación del protocolo ZERO.",
    points: [
      "Ciencia ficción y terror industrial en una instalación abandonada.",
      "El Sector 01 se explora en vista cenital 2D, con narrativa contada por el entorno.",
      "Los documentos y mensajes revelan el origen del protocolo ZERO.",
    ],
  },
  {
    code: "MECÁNICAS",
    title: "Explorar, interactuar y sobrevivir",
    text: "La interacción ocurre en tiempo real con el entorno, los NPC y los sistemas de la instalación. Cada acción modifica el estado del mundo: restaurar la energía abre accesos, pero también puede alertar a los drones.",
    points: [
      "Movimiento en ocho direcciones e interacción contextual con E.",
      "Gestión de energía, terminales y puertas con estado propio.",
      "Pulse Device para aturdir drones y Dash con sistema de ruido.",
      "Drones con IA que patrullan, investigan y persiguen según la visión y el ruido.",
    ],
  },
  {
    code: "PÚBLICO",
    title: "Para quién está pensado",
    text: "El proyecto se dirige a jóvenes y adultos interesados en videojuegos de exploración, ciencia ficción, sigilo y resolución de desafíos. La interfaz prioriza la lectura clara del estado del mundo sin sacrificar la tensión de la exploración.",
    points: [
      "Jugadores de aventuras narrativas y sigilo en PC.",
      "Público que valora la resolución de problemas sobre la acción directa.",
      "Experiencia de un solo jugador, en Windows de 64 bits.",
    ],
  },
];

export const team = [
  { name: "Sara Maily Campos Calderón" },
  { name: "Margareth Yurani Hoyos Ordoñez" },
  { name: "Angie Daniela Murcia Bernal" },
  { name: "Luis Alberto Urrea Trujillo" },
];

export const teamMeta = {
  group: "213030_40",
  course: "Diseño Interactivo (213030)",
  tutor: "Andrwis Giovanni De Los Rios Lentino",
  school: "Escuela de Ciencias Básicas, Tecnologías e Ingenierías — ECBTI",
  university: "Universidad Nacional Abierta y a Distancia — UNAD",
} as const;

export type Step = {
  id: string;
  code: string;
  title: string;
  description: string;
  detail: string;
};

export const missionSteps: Step[] = [
  {
    id: "energia",
    code: "01",
    title: "Restaurar la energía",
    description:
      "El generador del Sector 01 está apagado. Interactúa y espera tres segundos.",
    detail:
      "Sin red energizada, terminales, puertas y el sistema ZERO permanecen fuera de servicio. El HUD lo indica con «No grid power — generator offline».",
  },
  {
    id: "terminales",
    code: "02",
    title: "Autorizar accesos",
    description:
      "Usa las terminales para desbloquear las puertas D1 y D2.",
    detail:
      "Cada puerta tiene nombre visible y responde con acceso concedido o denegado. El mensaje siempre indica qué requisito falta.",
  },
  {
    id: "tecnico",
    code: "03",
    title: "Pedir ayuda al técnico",
    description:
      "Una puerta dañada necesita reparación antes de volver a abrirse.",
    detail:
      "El técnico completa la reparación y devuelve la puerta a un estado operable. El prompt pasa a «Inspect damage [E]» hasta entonces.",
  },
  {
    id: "zero",
    code: "04",
    title: "Activar el sistema ZERO",
    description:
      "Con la red estabilizada, activa ZERO para abrir la vía de salida.",
    detail:
      "La interfaz distingue entre denegación y activación correcta, y anuncia cada objetivo completado.",
  },
  {
    id: "extraccion",
    code: "05",
    title: "Alcanzar la extracción",
    description:
      "Llega a la zona de extracción y completa la misión.",
    detail:
      "El contador de objetivos llega a 5/5. Los drones patrullan y reaccionan al ruido: usa el pulso o el dash con cuidado.",
  },
];

export const runSteps = [
  {
    code: "01",
    title: "Descargar los archivos",
    text: "Obtén PROTOCOL-ZERO.exe y PROTOCOL-ZERO.pck desde la release publicada. Ambos deben estar juntos.",
  },
  {
    code: "02",
    title: "Extraer el contenido",
    text: "Si el paquete viene comprimido, descomprímelo en una carpeta local.",
  },
  {
    code: "03",
    title: "Ejecutar el juego",
    text: "Abre PROTOCOL-ZERO.exe. No hace falta instalar Godot para jugar.",
  },
  {
    code: "04",
    title: "Esperar el menú principal",
    text: "Carga la escena inicial scenes/menu/main_menu.tscn.",
  },
  {
    code: "05",
    title: "Seleccionar JUGAR",
    text: "Pulsa el botón JUGAR para entrar en el Sector 01.",
  },
];

export type CaptureCategory = "Interfaz" | "Mecánicas" | "Amenaza";

export type Capture = {
  id: string;
  src: string;
  title: string;
  code: string;
  category: CaptureCategory;
  description: string;
};

export const captures: Capture[] = [
  {
    id: "01",
    src: "/captures/DESPUES_01_Menu_principal.png",
    title: "Menú principal",
    code: "CAM-00",
    category: "Interfaz",
    description: "Punto de entrada: JUGAR, Instrucciones, Configuración y Salir.",
  },
  {
    id: "02",
    src: "/captures/DESPUES_02_Exploracion_y_objetos.png",
    title: "Exploración y objetos",
    code: "CAM-01",
    category: "Interfaz",
    description: "Anillo cian discontinuo sobre el interactuable más cercano.",
  },
  {
    id: "03",
    src: "/captures/DESPUES_03_Controles_HUD.png",
    title: "Controles en el HUD",
    code: "CAM-02",
    category: "Interfaz",
    description: "Tarjeta de controles al iniciar y pista persistente con H.",
  },
  {
    id: "04",
    src: "/captures/DESPUES_04_Energia_y_accesos.png",
    title: "Energía y accesos",
    code: "CAM-03",
    category: "Mecánicas",
    description: "Estado de la red y puertas con nombre y resultado de acceso.",
  },
  {
    id: "05",
    src: "/captures/DESPUES_05_Pulse_Device.png",
    title: "Pulse Device",
    code: "CAM-04",
    category: "Mecánicas",
    description: "Radio de 220 px, aturdimiento de 4 s y cooldown de 6 s.",
  },
  {
    id: "06",
    src: "/captures/DESPUES_06_Dron_seguridad.png",
    title: "Drón de seguridad",
    code: "CAM-05",
    category: "Amenaza",
    description: "Etiqueta de estado en palabras y chip SECURITY en el HUD.",
  },
  {
    id: "07",
    src: "/captures/DESPUES_07_Retroalimentacion.png",
    title: "Retroalimentación",
    code: "CAM-06",
    category: "Mecánicas",
    description: "Éxito, fallo y aviso con color y prefijo, sin texto duplicado.",
  },
  {
    id: "08",
    src: "/captures/DESPUES_08_Objetivo_actual.png",
    title: "Objetivo actual",
    code: "CAM-07",
    category: "Interfaz",
    description: "OBJECTIVE n/5 en la parte superior y aviso de completado.",
  },
];

export type Improvement = {
  code: string;
  title: string;
  text: string;
};

export const improvements: Improvement[] = [
  {
    code: "CAM-01",
    title: "Objetos interactivos",
    text: "Anillo cian discontinuo calculado desde el radio real del objeto; solo se resalta el candidato más cercano.",
  },
  {
    code: "CAM-02",
    title: "Controles visibles",
    text: "Tarjeta automática los primeros 8 segundos y tecla H para mostrarla u ocultarla cuando quieras.",
  },
  {
    code: "CAM-03",
    title: "Energía y accesos",
    text: "Subtítulo de red, puertas con nombre y mensajes que distinguen acceso concedido, denegado y dañado.",
  },
  {
    code: "CAM-04",
    title: "Pulse Device",
    text: "Señales de activación y fin: sabes cuándo aturdis un dron y cuándo vuelve a estar operativo.",
  },
  {
    code: "CAM-05",
    title: "Drones legibles",
    text: "PATROL, DETECTING, INVESTIGATING, CHASE!, SEARCHING y STUNNED, más el chip SECURITY del HUD.",
  },
  {
    code: "CAM-06",
    title: "Feedback con resultado",
    text: "Verde para éxito, rojo para fallo, ámbar para aviso. El mensaje ya no se solapa con el prompt.",
  },
  {
    code: "CAM-07",
    title: "Objetivo permanente",
    text: "OBJECTIVE n/5 durante la exploración y anuncio de cada objetivo completado.",
  },
];

export type Control = {
  keys: string[];
  action: string;
  detail: string;
};

export const controls: Control[] = [
  {
    keys: ["W", "A", "S", "D"],
    action: "Movimiento",
    detail: "También funcionan las flechas. Ocho direcciones en el Sector 01.",
  },
  { keys: ["E"], action: "Interactuar", detail: "Documentos, terminales, puertas, generador y técnico." },
  { keys: ["SPACE"], action: "Pulso", detail: "Aturde drones en 220 px. Hace ruido y no causa daño." },
  { keys: ["SHIFT"], action: "Dash", detail: "3 s de recarga. Los drones acuden al ruido." },
  { keys: ["ESC"], action: "Pausa", detail: "Continuar, reiniciar, configuración e instrucciones." },
  { keys: ["H"], action: "Controles", detail: "Muestra u oculta la tarjeta de controles en el HUD." },
];
