export type InfraItem = {
  id: string;
  title: string;
  imageSrc: string;
};

export const INFRA_GALLERY: InfraItem[] = [
  { id: "i1", title: "Patio central", imageSrc: "/assets/infra1.jpg" },
  {
    id: "i2",
    title: "Laboratorio de informática",
    imageSrc: "/assets/infra2.jpg",
  },
  { id: "i3", title: "Aulas y pasillos", imageSrc: "/assets/infra3.jpg" },
  { id: "i4", title: "Cancha / Deportes", imageSrc: "/assets/infra4.jpg" },
];
