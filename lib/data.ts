export type Beneficio = {
  id: string;
  comercio: string;
  categoria: "Comida" | "Entretenimiento" | "Viajes" | "Académico";
  badge: string;
  tipoBadge: "descuento" | "yapitas";
  yapitas: number;
  descripcion: string;
  razonPersonalizacion: string;
  microleccionId?: string;
};

export type Microleccion = {
  id: string;
  titulo: string;
  duracion: string;
  contenido: string;
  pregunta: string;
  opciones: { texto: string; correcta: boolean }[];
  yapitas: number;
};

export const carreras = [
  "Administración de Empresas",
  "Ingeniería en Sistemas",
  "Diseño Gráfico",
  "Comunicación",
  "Arquitectura",
  "Derecho",
  "Psicología",
  "Gastronomía",
];

export const intereses = [
  { id: "comida", label: "Comida", icon: "Beef" },
  { id: "entretenimiento", label: "Entretenimiento", icon: "Clapperboard" },
  { id: "viajes", label: "Viajes", icon: "Plane" },
  { id: "deporte", label: "Deporte", icon: "Dumbbell" },
  { id: "tecnologia", label: "Tecnología", icon: "Cpu" },
  { id: "moda", label: "Moda", icon: "Shirt" },
] as const;

export const beneficios: Beneficio[] = [
  {
    id: "papa-johns",
    comercio: "Papa Johns",
    categoria: "Comida",
    badge: "2x1",
    tipoBadge: "descuento",
    yapitas: 5,
    descripcion:
      "Disfruta de una promoción 2x1 en pizzas medianas y grandes presentando tu tarjeta Discover UDLA en cualquier local a nivel nacional.",
    razonPersonalizacion: "Porque te gusta pedir comida entre clases",
    microleccionId: "pago-minimo",
  },
  {
    id: "casa-milanesa",
    comercio: "La Casa de la Milanesa",
    categoria: "Comida",
    badge: "2x1",
    tipoBadge: "descuento",
    yapitas: 5,
    descripcion:
      "2x1 en milanesas clásicas en Quito, Santo Domingo y Loja, válido de lunes a jueves.",
    razonPersonalizacion: "Porque te gusta descubrir nuevos lugares para comer",
  },
  {
    id: "fridays",
    comercio: "Friday's",
    categoria: "Comida",
    badge: "2x1 + 15 yapitas",
    tipoBadge: "yapitas",
    yapitas: 15,
    descripcion:
      "2x1 en platos fuertes seleccionados en Quito y Guayaquil, además de Yapitas extra por tu primera visita del mes.",
    razonPersonalizacion: "Porque sueles salir los fines de semana",
    microleccionId: "corte-tarjeta",
  },
  {
    id: "monte-selva",
    comercio: "Monte Selva",
    categoria: "Viajes",
    badge: "10% OFF",
    tipoBadge: "descuento",
    yapitas: 5,
    descripcion:
      "10% de descuento en hospedaje presentando tu tarjeta Discover UDLA, válido todo el año excepto feriados.",
    razonPersonalizacion: "Porque te interesan los planes de fin de semana",
  },
  {
    id: "carmine",
    comercio: "Carmine",
    categoria: "Comida",
    badge: "2x1",
    tipoBadge: "descuento",
    yapitas: 5,
    descripcion: "2x1 en pastas artesanales en el local de Quito.",
    razonPersonalizacion: "Porque te gusta la comida italiana",
  },
];

export const microlecciones: Microleccion[] = [
  {
    id: "pago-minimo",
    titulo: "¿Qué es el pago mínimo?",
    duracion: "2 min",
    contenido:
      "El pago mínimo es el valor más bajo que puedes pagar de tu tarjeta de crédito para mantenerla al día. Pagar solo el mínimo evita que te reporten como moroso, pero genera intereses sobre el saldo restante. Pagar el total de tu estado de cuenta cada mes es la forma más inteligente de evitar esos intereses.",
    pregunta: "¿Qué pasa si solo pagas el pago mínimo cada mes?",
    opciones: [
      { texto: "Tu tarjeta se bloquea automáticamente", correcta: false },
      { texto: "Generas intereses sobre el saldo restante", correcta: true },
      { texto: "Ganas más Yapitas", correcta: false },
    ],
    yapitas: 15,
  },
  {
    id: "corte-tarjeta",
    titulo: "Entendiendo el corte de tu tarjeta",
    duracion: "2 min",
    contenido:
      "La fecha de corte es el día en que se cierra tu ciclo de facturación. Todo lo que consumas antes de esa fecha aparece en tu siguiente estado de cuenta. Conocer tu fecha de corte te ayuda a planificar compras grandes y organizar tus pagos sin sorpresas.",
    pregunta: "¿Para qué te sirve conocer tu fecha de corte?",
    opciones: [
      { texto: "Para planificar compras grandes y tus pagos", correcta: true },
      { texto: "Para ganar cashback automático", correcta: false },
      { texto: "No tiene ninguna utilidad práctica", correcta: false },
    ],
    yapitas: 15,
  },
];

export const etapas = [
  "Recién llegado",
  "Explorador Discover",
  "Estudiante activo",
  "Embajador Discover",
];

export const insignias = [
  { id: "1", nombre: "Primer descubrimiento", desbloqueada: true },
  { id: "2", nombre: "Primera lección", desbloqueada: true },
  { id: "3", nombre: "Racha de 3 días", desbloqueada: true },
  { id: "4", nombre: "Racha de 7 días", desbloqueada: false },
  { id: "5", nombre: "Explorador gastro", desbloqueada: true },
  { id: "6", nombre: "Explorador viajes", desbloqueada: false },
  { id: "7", nombre: "100 Yapitas", desbloqueada: true },
  { id: "8", nombre: "5 beneficios reclamados", desbloqueada: false },
];

export const recompensas = [
  { id: "r1", nombre: "Cashback simulado $2", costo: 100 },
  { id: "r2", nombre: "Entrada a evento universitario", costo: 200 },
  { id: "r3", nombre: "Sorteo mensual", costo: 50 },
];

export const usuarioDemo = {
  nombre: "Daniela",
  iniciales: "DM",
  rachaDias: 4,
};
