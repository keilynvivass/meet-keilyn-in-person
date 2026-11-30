/**
 * ✿ EDIT YOUR WEBSITE HERE ✿
 * All the text, photos and links of the site live in this one file.
 * - To add a photo / project / trip: copy one { ... } block in the list, paste it below, change the text.
 * - Images: put a link ("https://...") or import a file from src/assets (see the imports below).
 */
import gardenImg from "@/assets/koi_garden_night.jpg.asset.json";
import waterImg from "@/assets/water_light.jpg.asset.json";
import lotusImgRaw from "@/assets/lotus_night.jpg";
import villageImgRaw from "@/assets/travel_village.jpg";
import studioImgRaw from "@/assets/studio_flatlay.jpg";
import seaImgRaw from "@/assets/travel_sea.jpg";

const src = (x: unknown): string => (typeof x === "string" ? x : (x as { url: string }).url);
const lotusImg = src(lotusImgRaw);
const villageImg = src(villageImgRaw);
const studioImg = src(studioImgRaw);
const seaImg = src(seaImgRaw);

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
    photos: [
      { image: gardenImg.url, title: "Jardín de koi", description: "Un estanque al anochecer, lleno de faroles." },
      { image: lotusImg, title: "Loto bajo el farol", description: "La flor que se abre aunque sea de noche." },
      { image: waterImg.url, title: "Luz sobre el agua", description: "Reflejos dorados que nunca se repiten." },
      { image: seaImg, title: "Hora dorada", description: "El mar quieto antes de la puesta de sol." },
      { image: villageImg, title: "Pueblo entre la niebla", description: "Montañas, faroles y caminos de piedra." },
      { image: studioImg, title: "Mesa de trabajo", description: "Cámara, cuaderno y flores secas." },
    ],
  },

  studio: {
    title: "Estudio creativo",
    intro: "Proyectos visuales, ideas digitales y todo lo que nace en mi cuaderno.",
    projects: [
      { image: studioImg, title: "Cuaderno de koi", category: "Ilustración", description: "Una serie de bocetos de peces dibujados a mano.", link: "" },
      { image: lotusImg, title: "Noches de loto", category: "Dirección de arte", description: "Una propuesta visual inspirada en jardines nocturnos.", link: "" },
      { image: waterImg.url, title: "Historias de agua", category: "Narrativa digital", description: "Contar emociones a través de reflejos y luz.", link: "" },
    ],
  },

  travel: {
    title: "Diario de viajes",
    intro: "Lugares que me cambiaron un poquito.",
    entries: [
      { image: villageImg, destination: "Pueblo de montaña", date: "Primavera", story: "Caminé entre la niebla mientras se encendían los faroles. Todo olía a lluvia y a té." },
      { image: seaImg, destination: "Costa al atardecer", date: "Verano", story: "Un barco pequeño, el mar en calma y el sol bajando despacio. Un día perfecto." },
    ],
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
    email: "hola@keilyn.com",
    links: [
      { label: "Instagram", url: "https://instagram.com/" },
      { label: "Pinterest", url: "https://pinterest.com/" },
    ],
  },
};
