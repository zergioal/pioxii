export type Comunicado = {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string; // ISO
  category: "General" | "Académico" | "Administrativo";
  author: string;
};

export const COMUNICADOS: Comunicado[] = [
  {
    id: "c-001",
    title: "Inicio de actividades 2026 y recomendaciones",
    excerpt:
      "Recordamos a toda la comunidad educativa revisar horarios, materiales y lineamientos de convivencia para el inicio del año escolar.",
    content:
      "Comunidad educativa: damos inicio a la gestión 2026. Se recomienda revisar horarios, materiales y reforzar hábitos de estudio. Mantendremos comunicación oficial mediante comunicados en la web y reuniones por nivel.",
    date: "2026-01-05",
    category: "General",
    author: "Dirección Académica",
  },
  {
    id: "c-002",
    title: "Reunión informativa con padres de familia",
    excerpt:
      "Se realizará una reunión general por niveles para presentar plan anual, normas y canales de comunicación oficiales.",
    content:
      "Invitamos a madres y padres de familia a la reunión informativa. Presentaremos el plan anual, normas de convivencia y canales oficiales. La asistencia es importante para mantener coordinación permanente.",
    date: "2026-01-03",
    category: "Administrativo",
    author: "Administración",
  },
  {
    id: "c-003",
    title: "Refuerzo académico y acompañamiento",
    excerpt:
      "Se habilitan horarios de apoyo y tutorías. Próximamente se publicará el calendario de sesiones por curso.",
    content:
      "Habilitamos espacios de refuerzo académico y tutorías por áreas. Pronto se publicarán horarios por curso. Recomendamos que los estudiantes se inscriban con anticipación.",
    date: "2026-01-02",
    category: "Académico",
    author: "Coordinación Pedagógica",
  },
];

export function getLatestComunicado() {
  return [...COMUNICADOS].sort((a, b) => (a.date < b.date ? 1 : -1))[0];
}
