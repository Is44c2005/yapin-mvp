export type Beneficio = {
  id: string;
  comercio: string;
  categoria: "Comida" | "Entretenimiento" | "Viajes" | "Académico";
  badge: string;
  tipoBadge: "descuento" | "yapitas";
  yapitas: number;
  descripcion: string;
  razonPersonalizacion: string;
  incluye: string[];
  terminosYCondiciones: string;
  /** Recursos gráficos definitivos. Mientras no existan, los componentes muestran un placeholder neutro. */
  logoUrl?: string;
  bannerUrl?: string;
  imagenPromocionalUrl?: string;
};

export type BeneficioPorYapitas = {
  id: string;
  nombre: string;
  costo: number;
  imagenUrl?: string;
};

export const beneficios: Beneficio[] = [
  {
    id: "papa-johns",
    comercio: "Papa John's",
    categoria: "Comida",
    badge: "2x1",
    tipoBadge: "descuento",
    yapitas: 5,
    descripcion:
      "Disfruta de una promoción 2x1 en pizzas medianas y grandes presentando tu tarjeta Discover UDLA en cualquier local a nivel nacional.",
    razonPersonalizacion: "Porque te gusta pedir comida entre clases",
    incluye: [
      "2x1 en pizzas medianas y grandes",
      "Válido en pedidos para llevar y a domicilio",
      "Aplica en todos los locales a nivel nacional",
    ],
    terminosYCondiciones:
      "Válido presentando tu tarjeta Discover UDLA física o virtual. No acumulable con otras promociones. Sujeto a disponibilidad del local.",
    logoUrl: "/comercios/papa-johns.png",
    bannerUrl: "/comercios/papa-johns.png",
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
    incluye: [
      "2x1 en milanesas clásicas",
      "Válido de lunes a jueves",
      "Disponible en Quito, Santo Domingo y Loja",
    ],
    terminosYCondiciones:
      "Presenta tu tarjeta Discover UDLA al momento de pagar. No válido en feriados ni días festivos. Un beneficio por mesa.",
    logoUrl: "/comercios/la-casa-de-la-milanesa.png",
    bannerUrl: "/comercios/la-casa-de-la-milanesa.png",
  },
  {
    id: "fridays",
    comercio: "Friday's",
    categoria: "Comida",
    badge: "2x1 + 15 Yapitas",
    tipoBadge: "yapitas",
    yapitas: 15,
    descripcion:
      "2x1 en platos fuertes seleccionados en Quito y Guayaquil, además de Yapitas extra por tu primera visita del mes.",
    razonPersonalizacion: "Porque sueles salir los fines de semana",
    incluye: [
      "2x1 en platos fuertes seleccionados",
      "Yapitas extra por tu primera visita del mes",
      "Válido en Quito y Guayaquil",
    ],
    terminosYCondiciones:
      "Aplica en platos fuertes seleccionados del menú. Las Yapitas adicionales solo se otorgan en la primera visita de cada mes. Presenta tu tarjeta Discover UDLA.",
    logoUrl: "/comercios/fridays.png",
    bannerUrl: "/comercios/fridays.png",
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
    incluye: [
      "10% de descuento en hospedaje",
      "Válido todo el año excepto feriados",
      "Aplica en todas las cabañas del complejo",
    ],
    terminosYCondiciones:
      "Descuento aplicable sobre la tarifa regular, no acumulable con otras promociones. Sujeto a disponibilidad. Presenta tu tarjeta Discover UDLA al hacer el check-in.",
    logoUrl: "/comercios/monte-selva.png",
    bannerUrl: "/comercios/monte-selva.png",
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
    incluye: [
      "2x1 en pastas artesanales",
      "Válido en el local de Quito",
      "Aplica en el menú de pastas de la casa",
    ],
    terminosYCondiciones:
      "Presenta tu tarjeta Discover UDLA antes de ordenar. No válido para servicio a domicilio. Un beneficio por mesa.",
    logoUrl: "/comercios/carmine.jpg",
    bannerUrl: "/comercios/carmine.jpg",
  },
];

export const beneficiosPorYapitas: BeneficioPorYapitas[] = [
  { id: "r1", nombre: "Cashback simulado $2", costo: 100 },
  { id: "r2", nombre: "Entrada a evento universitario", costo: 200 },
  { id: "r3", nombre: "Sorteo mensual", costo: 50 },
  { id: "r4", nombre: "Cashback simulado $5", costo: 500 },
];

export const usuarioDemo = {
  nombre: "Daniela",
  iniciales: "DM",
};

/** Ilustración oficial del personaje Yapín (moneda). Usar solo en momentos importantes: overlay, Mi experiencia, estados vacíos. */
export const YAPIN_PERSONAJE_URL = "/yapin/yapin-personaje.png";
