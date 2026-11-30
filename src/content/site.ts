/**
 * ✿ EDIT YOUR WEBSITE HERE ✿
 * All the text, photos and links of the site live in this one file.
 * - To add a photo / project / trip: copy one { ... } block in the list, paste it below, change the text.
 * - Images: put a link ("https://...") or import a file from src/assets (see the imports below).
 */
import gardenImg from "@/assets/koi_garden_night.jpg.asset.json";
import lotusImgRaw from "@/assets/lotus_night.jpg";

const src = (x: unknown): string => (typeof x === "string" ? x : (x as { url: string }).url);
const lotusImg = src(lotusImgRaw);

export const site = {
  title: "A World of My Own",
  greeting: "Hi, I'm Keilyn.", // stays in English
  tagline: "Bienvenida a mi pequeño jardín: fotografía, historias y todo lo que me inspira.",
  heroImage: gardenImg.url,

  nav: [
    { label: "Fotografía", to: "/fotografia" },
    { label: "Estudio creativo", to: "/estudio-creativo" },
    { label: "Diario de viajes", to: "/diario-de-viajes" },
    { label: "Sobre mí", to: "/sobre-mi" },
    { label: "Contacto", to: "/contacto" },
  ] as const,

  photography: {
    title: "Fotografía",
    intro: "Pequeños instantes de luz, agua y calma que quiero recordar.",
    photos: [] as Array<{ image: string; title: string; description: string }>,
  },

  studio: {
    title: "Estudio creativo",
    intro: "Proyectos visuales, ideas digitales y todo lo que nace en mi cuaderno.",
    projects: [] as Array<{ image: string; title: string; category: string; description: string; link: string }>,
  },

  travel: {
    title: "Diario de viajes",
    intro: "Lugares que me cambiaron un poquito.",
    entries: [] as Array<{ image: string; destination: string; date: string; story: string }>,
  },

  about: {
    title: "Sobre mí",
    image: lotusImg,
    paragraphs: [
      "Soy Keilyn, y este es mi propio mundo: un rincón donde guardo mis fotos, mis viajes y mis ideas.",
      "Me inspiran los jardines de noche, el agua, los faroles y los pequeños detalles que casi nadie mira.",
      "Me encanta contar historias con imágenes y crear cosas que se sientan personales.",
    ],
    interests: ["Fotografía", "Viajes", "Ilustración", "Jardines", "Narrativa digital"],
  },

  contact: {
    title: "Contacto",
    intro: "¿Quieres colaborar o simplemente saludar? Escríbeme.",
    email: "contact.itskeilyn@gmail.com",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/keilynvivass?gwpx=MXFid2VuN2lmZGF4Zw==" },
      { label: "Pinterest", url: "https://pin.it/Z55XEDSlP" },
      { label: "TikTok", url: "https://www.tiktok.com/@keilynvivass?_r=1&_t=ZS-9BpLdwwYy6I" },
    ],
  },
};
