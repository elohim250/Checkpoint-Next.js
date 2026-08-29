export type Project = {
  slug: string;
  title: string;
  year: string;
  summary: string;
  stack: string[];
  image: string;
  url: string;
};

// Source unique : l'accueil et la page /projects lisent ce même tableau.
export const projects: Project[] = [
  {
    slug: "plateforme-elearning",
    title: "Plateforme e-learning",
    year: "2025",
    summary: "Espace de cours avec suivi de progression, quiz et tableau de bord formateur.",
    stack: ["Next.js", "Node.js", "MongoDB"],
    image: "https://i0.wp.com/htmlcodex.com/wp-content/uploads/2021/11/elearning-html-template.jpg?fit=740%2C463&ssl=1",
    url: "https://example.com",
  },
  {
    slug: "site-immobilier",
    title: "Site immobilier",
    year: "2025",
    summary: "Catalogue de biens avec recherche filtrée, galerie et formulaire de visite.",
    stack: ["Next.js", "Tailwind", "Cloudinary"],
    image: "https://mbluxury1.s3.amazonaws.com/2024/03/25072224/Luxury-Real-Estate-Website-Design-Millennium-Tower.jpg",
    url: "https://example.com",
  },
  {
    slug: "boutique-en-ligne",
    title: "Boutique en ligne",
    year: "2024",
    summary: "Vitrine produits, panier persistant et back-office de gestion des commandes.",
    stack: ["Next.js", "Express", "MongoDB"],
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRMRuauikBBkoTvE0DPWDy7k0AIFo827HrjZ_x8O8jqxw&s=10",
    url: "https://example.com",
  },
];
