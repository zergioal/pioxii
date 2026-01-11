export type CalendarTag =
  | "Académico"
  | "Administrativo"
  | "Cívico"
  | "Deportivo";

export type CalendarEvent = {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // "08:00"
  location?: string;
  tag: CalendarTag;
  description: string;
};

export const CALENDAR_2026: CalendarEvent[] = [
  {
    id: "e-001",
    title: "Inicio de clases",
    date: "2026-02-02",
    time: "08:00",
    location: "Patio central",
    tag: "Académico",
    description:
      "Bienvenida general e indicaciones por nivel. Presentación de normas y horarios.",
  },
  {
    id: "e-002",
    title: "Reunión de padres (Primaria)",
    date: "2026-02-07",
    time: "09:00",
    location: "Auditorio",
    tag: "Administrativo",
    description:
      "Presentación del plan anual, canales de comunicación y fechas importantes.",
  },
  {
    id: "e-003",
    title: "Acto cívico",
    date: "2026-03-19",
    time: "08:30",
    location: "Patio central",
    tag: "Cívico",
    description: "Acto cívico con participación de cursos asignados.",
  },
  {
    id: "e-004",
    title: "Campeonato interno",
    date: "2026-04-11",
    time: "10:00",
    location: "Cancha",
    tag: "Deportivo",
    description:
      "Jornada deportiva por equipos. Recomendación: hidratación y uniforme.",
  },
  {
    id: "e-005",
    title: "Evaluación trimestral (inicio)",
    date: "2026-05-18",
    tag: "Académico",
    description:
      "Inicio de evaluaciones del primer trimestre según cronograma.",
  },
];

export const MONTHS_ES = [
  "Enero",
  "Febrero",
  "Marzo",
  "Abril",
  "Mayo",
  "Junio",
  "Julio",
  "Agosto",
  "Septiembre",
  "Octubre",
  "Noviembre",
  "Diciembre",
] as const;
