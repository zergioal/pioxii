export type StaffRole = "Directora" | "Docente" | "Administrativo";

export type StaffMember = {
  id: string;
  name: string;
  role: StaffRole;
  area?: string;
  bio?: string;
  photoSrc?: string; // /assets/...
};

export const DIRECTORA: StaffMember = {
  id: "d-001",
  name: "Mgr. Villma Soto Rollano",
  role: "Directora",
  area: "Dirección General",
  bio: "Directora del Colegio PIO XII. Lidera la gestión institucional con enfoque en formación integral, convivencia y excelencia académica. (Contenido mock: reemplazar por biografía real.)",
  photoSrc: "/assets/directora.jpg",
};

export const DOCENTES: StaffMember[] = [
  { id: "t-001", name: "Prof. Ana Pérez", role: "Docente", area: "Matemática" },
  {
    id: "t-002",
    name: "Prof. Carlos Rojas",
    role: "Docente",
    area: "Lenguaje",
  },
  { id: "t-003", name: "Prof. María López", role: "Docente", area: "Ciencias" },
  { id: "t-004", name: "Prof. José Flores", role: "Docente", area: "Historia" },
  { id: "t-005", name: "Prof. Lucía Vargas", role: "Docente", area: "Inglés" },
  {
    id: "t-006",
    name: "Prof. Diego Quispe",
    role: "Docente",
    area: "Educación Física",
  },
];

export const ADMINISTRATIVOS: StaffMember[] = [
  {
    id: "a-001",
    name: "Sr. (Nombre Apellido)",
    role: "Administrativo",
    area: "Secretaría",
  },
  {
    id: "a-002",
    name: "Sra. (Nombre Apellido)",
    role: "Administrativo",
    area: "Caja",
  },
  {
    id: "a-003",
    name: "Sr. (Nombre Apellido)",
    role: "Administrativo",
    area: "Regencia",
  },
  {
    id: "a-004",
    name: "Sra. (Nombre Apellido)",
    role: "Administrativo",
    area: "Portería",
  },
];
