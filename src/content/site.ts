/**
 * ✿ EDIT YOUR WEBSITE HERE ✿
 * All the text, photos and links of the site live in this one file.
 * - To add a photo / project / trip: copy one { ... } block in the list, paste it below, change the text.
 * - Images: put a link ("https://...") or import a file from src/assets (see the imports below).
 */
import gardenImg from "@/assets/koi_garden_night.jpg.asset.json";
import tainaInterior from "@/assets/portfolio/taina_interior.jpg.asset.json";
import tainaSignage from "@/assets/portfolio/taina_signage.jpg.asset.json";
import tainaAmbience from "@/assets/portfolio/taina_ambience.jpg.asset.json";
import tainaMenuBook from "@/assets/portfolio/taina_menu_book.jpg.asset.json";
import tainaStationery from "@/assets/portfolio/taina_stationery.jpg.asset.json";
import tainaStoriesMenu from "@/assets/portfolio/taina_stories_menu.jpg.asset.json";
import tainaStoriesOpen from "@/assets/portfolio/taina_stories_open.jpg.asset.json";
import lotusAsset from "@/assets/lotus_night.webp.asset.json";

const src = (x: unknown): string => (typeof x === "string" ? x : (x as { url: string }).url);
const lotusImg = src(lotusAsset);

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
    { label: "Portfolio", to: "/portfolio" },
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

  /** PORTFOLIO page (/portfolio). Copy is Portuguese, headlines in English, as Keilyn wrote them.
   *  Empty strings ("") show as "em breve" placeholders on the page — fill them when ready. */
  portfolio: {
    name: "Keilyn Vivas",
    positioning: "Direção de Arte, Conteúdo & Estratégia Digital",
    headline: "Good ideas deserve to be seen.",
    intro: [
      "Sou Keilyn, profissional criativa apaixonada por comunicação visual, storytelling e pelo potencial das ideias bem executadas.",
      "Trabalho entre direção de arte, criação de conteúdo e estratégia digital, ajudando pequenos negócios e marcas a construir uma presença online mais profissional, consistente e interessante.",
    ],
    credentials: [
      "Social Media Certified — HubSpot Academy",
      "Experiência prática com direção de arte, branding, criação de conteúdo e gestão de redes sociais",
    ],
    portrait: "", // put your portrait link here
    instagram: { handle: "@hellokeilyn", url: "https://www.instagram.com/hellokeilyn" },

    taina: {
      number: "01",
      title: "Bar Tainá Kãn",
      category: "Branding / Visual Identity / Art Direction",
      cover: tainaSignage.url,
      // Each chapter: fill "text" with your own words. Empty = placeholder.
      chapters: [
        { label: "Conceito da marca", text: "" },
        { label: "Direção criativa", text: "" },
        { label: "Identidade visual", text: "" },
      ],
      typography: "", // e.g. font names
      colors: [] as Array<{ name: string; hex: string }>, // e.g. { name: "Verde floresta", hex: "#1E2A22" }
      gallery: [
        { image: tainaInterior.url, caption: "Ambiente e sinalização" },
        { image: tainaStationery.url, caption: "Papelaria e cardápio" },
        { image: tainaMenuBook.url, caption: "Cardápio" },
        { image: tainaStoriesMenu.url, caption: "Design de stories" },
        { image: tainaStoriesOpen.url, caption: "Design de stories" },
        { image: tainaAmbience.url, caption: "Atmosfera da marca" },
      ],
    },

    abrigo: {
      number: "02",
      title: "Abrigo O Coração do Pai",
      category: "Social Media Management / Content Strategy / Digital Communication",
      context: "Gerenciei e criei o conteúdo das redes sociais do Abrigo O Coração do Pai, instituição de acolhimento de crianças e adolescentes em Manaus, Brasil.",
      period: "60 dias",
      scope: ["Criação de conteúdo", "Comunicação visual", "Gestão de redes sociais"],
      formats: ["Posts no Instagram", "Reels", "Stories", "Conteúdo educativo", "Campanhas institucionais", "Planejamento de conteúdo"],
      examples: [] as Array<{ image: string; caption: string }>, // add post/reel/story images here
      results: {
        source: "Instagram Insights · 60 dias",
        views: 39121,
        viewers: 5765,
        viewsGrowth: "+106,6%",
        viewersGrowth: "+297,6%",
        byFormat: [
          { label: "Reels", value: 15.8 },
          { label: "Posts", value: 15.7 },
          { label: "Stories", value: 7.4 },
        ],
        september: { value: "≈ 8.000", metric: "[métrica a confirmar]" },
      },
    },

    services: [
      { n: "01", title: "Captação de Conteúdo", text: "Produção de fotos e vídeos para marcas e pequenos negócios, incluindo conteúdo para redes sociais, bastidores e storytelling visual.", problem: "Para quem não tem imagens próprias e depende de banco de imagens genérico." },
      { n: "02", title: "Edição de Fotos e Vídeos", text: "Edição criativa de imagens, Reels, vídeos promocionais e conteúdo digital.", problem: "Para quem grava, mas não tem tempo de transformar o material em algo publicável." },
      { n: "03", title: "Landing Pages & Websites", text: "Criação de landing pages e websites modernos, responsivos e funcionais utilizando desenvolvimento assistido por IA e vibe coding.", problem: "Para quem precisa de um endereço profissional além do Instagram." },
      { n: "04", title: "Consultoria de Redes Sociais", text: "Orientação estratégica para melhorar o posicionamento, a comunicação, o perfil e as oportunidades de crescimento no Instagram e outras redes.", problem: "Para quem posta, mas sente que o perfil não comunica o valor do negócio." },
      { n: "05", title: "Planejamento de Conteúdo", text: "Criação de calendários editoriais, pilares de conteúdo, ideias criativas e estratégias práticas de publicação.", problem: "Para quem nunca sabe o que postar — nem quando." },
    ],

    about: {
      headline: "Creative thinking. Practical execution.",
      paragraphs: [
        "Sempre me interessei pelo momento em que uma ideia ganha forma: a escolha de uma tipografia, a luz de uma foto, a frase que faz alguém parar de rolar a tela.",
        "Hoje uno direção de arte, branding, storytelling visual e comunicação digital para criar marcas e conteúdos que parecem intencionais — bonitos, mas também claros e úteis para o negócio.",
        "Sou certificada em Social Media pela HubSpot Academy, e gosto de trabalhar perto de quem eu atendo: entender a história, pensar junto e executar com cuidado.",
      ],
    },

    process: [
      { n: "01", title: "Conversar", text: "Entender o negócio, seus objetivos e desafios." },
      { n: "02", title: "Planejar", text: "Definir a estratégia, a direção criativa e o escopo do projeto." },
      { n: "03", title: "Criar", text: "Transformar a ideia em algo real." },
    ],
    budgets: ["Até R$ 500", "R$ 500 – 1.500", "R$ 1.500 – 3.000", "Acima de R$ 3.000", "Ainda não sei"],
  },
};
