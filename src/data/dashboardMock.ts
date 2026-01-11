export const PADRE = {
  student: { name: "Estudiante Demo", course: "3ro Secundaria A" },
  stats: [
    { label: "Promedio general", value: "78%", hint: "Meta: 80%+" as const },
    { label: "Asistencia", value: "92%", hint: "Últimos 30 días" as const },
    {
      label: "Pendientes",
      value: "2",
      hint: "Actividades por entregar" as const,
    },
  ],
  grades: [
    { subject: "Matemática", score: "81", status: "En progreso" },
    { subject: "Lenguaje", score: "75", status: "En progreso" },
    { subject: "Ciencias", score: "79", status: "En progreso" },
    { subject: "Historia", score: "72", status: "En progreso" },
  ],
  alerts: [
    { title: "Reunión de padres", date: "2026-02-07", level: "Importante" },
    { title: "Evaluación trimestral", date: "2026-05-18", level: "Académico" },
  ],
};

export const DOCENTE = {
  teacher: { name: "Docente Demo", area: "Matemática" },
  stats: [
    { label: "Cursos asignados", value: "4", hint: "Gestión 2026" as const },
    { label: "Estudiantes", value: "120", hint: "Total (mock)" as const },
    { label: "Comunicados", value: "3", hint: "Publicados este mes" as const },
  ],
  tasks: [
    {
      task: "Subir guía de ejercicios",
      due: "2026-02-05",
      status: "Pendiente",
    },
    { task: "Registrar asistencia", due: "2026-02-02", status: "Hoy" },
    { task: "Revisar tareas", due: "2026-02-06", status: "Pendiente" },
  ],
  courses: [
    { course: "1ro A", progress: "35%", note: "Avance bajo" },
    { course: "2do B", progress: "52%", note: "Normal" },
    { course: "3ro A", progress: "61%", note: "Bien" },
  ],
};

export const ADMIN = {
  stats: [
    {
      label: "Usuarios",
      value: "1055",
      hint: "1000 estudiantes + docentes" as const,
    },
    { label: "Docentes", value: "50", hint: "Plantel aproximado" as const },
    { label: "Comunicados", value: "3", hint: "En portada (mock)" as const },
  ],
  system: [
    { item: "Estado del sistema", value: "Operativo" },
    { item: "Modo", value: "ETAPA 1 (UI)" },
    { item: "Próximo hito", value: "ETAPA 2 (Supabase)" },
  ],
  audit: [
    {
      action: "Cambio de rol (demo)",
      date: "2026-01-10",
      actor: "demo@pioxii.bo",
    },
    {
      action: "Publicar comunicado (mock)",
      date: "2026-01-10",
      actor: "Dirección",
    },
    { action: "Abrir calendario (mock)", date: "2026-01-10", actor: "Usuario" },
  ],
};
