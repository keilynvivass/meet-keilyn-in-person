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

  accessibility: { pause: "Pausar animaciones", resume: "Reanudar animaciones", skip: "Saltar al contenido" },
  legal: {
    draft: "Borrador para revisión jurídica. No constituye una certificación de cumplimiento.",
    privacy: { title: "Política de privacidad", intro: "Cómo tratamos los datos de este jardín digital.", sections: [
      { title: "Responsable y contacto", text: "Este sitio presenta el trabajo de Keilyn Vivas. Para consultas sobre privacidad y derechos, escribe a contact.itskeilyn@gmail.com. La identificación jurídica completa de la persona responsable y los datos exigibles según su actividad deben confirmarse antes de adoptar este borrador como política definitiva." },
      { title: "Datos que envías y finalidad", text: "Los formularios de portfolio recogen nombre, correo electrónico y detalles de tu solicitud; negocio, WhatsApp, presupuesto y algunos campos del cuestionario son opcionales. Se guardan en Lovable Cloud para evaluar tu proyecto y responderte. No los usamos para una lista publicitaria. No envíes documentos de identidad, datos sensibles ni información identificable de menores. El tratamiento de una solicitud de presupuesto puede encuadrarse en actuaciones previas a un contrato solicitadas por ti; la base jurídica de cada finalidad debe ser revisada conforme a la LGPD." },
      { title: "Conservación y acceso", text: "La regla adoptada es conservar las consultas sin respuesta durante seis meses, salvo obligaciones legales justificadas. La eliminación debe ser gestionada por la responsable; el sitio no ejecuta una eliminación automática. Si una consulta se convierte en una relación contractual, deberán definirse sus plazos de conservación por separado. Las consultas no se muestran al público. El acceso de gestión corresponde a las personas autorizadas a administrar el proyecto." },
      { title: "Estadísticas del sitio", text: "Lovable recoge estos datos para nosotros. Su política de privacidad, disponible en https://lovable.dev/privacy, explica cómo los trata. Sus estadísticas no usan cookies, no guardan datos en tu dispositivo, no conservan direcciones IP ni identifican a los visitantes. Registran páginas visitadas, procedencia, país, navegador, sistema operativo, tipo de dispositivo, tiempo de visita, velocidad de carga y errores. Los datos detallados se conservan 90 días y los resúmenes diarios un año." },
      { title: "Tu elección de medición", text: "Pedimos tu elección a todos los visitantes. Registramos clics únicamente después de aceptar. Si tu navegador envía una señal Global Privacy Control, no registramos esos clics. Contamos estadísticas básicas de todos los visitantes, independientemente de lo que elijan en el aviso: páginas visitadas, tiempo en la página, velocidad y errores. Esta medición no usa cookies ni te identifica. Tu elección se guarda en tu navegador durante seis meses después de rechazar y doce meses después de aceptar. Puedes cambiarla en Configuración de privacidad." },
      { title: "Proveedores y enlaces externos", text: "Lovable aloja el sitio y guarda las consultas en Lovable Cloud. Cloudflare interviene en la entrega y protección del sitio. Las fuentes de Google Fonts se descargan desde Google, que recibe los datos técnicos necesarios para esa petición; no instalamos un píxel publicitario de Google. Instagram, Pinterest y TikTok solo se abren cuando sigues sus enlaces y aplican sus propias políticas. El correo que envías fuera de los formularios se procesa mediante tu proveedor de correo y el de la destinataria. Los contratos de tratamiento, ubicación del almacenamiento y garantías para transferencias internacionales deben ser confirmados por la responsable con sus proveedores." },
      { title: "Tus derechos", text: "Escribe a contact.itskeilyn@gmail.com para solicitar confirmación del tratamiento, acceso, corrección, información sobre destinatarios, anonimización, bloqueo o eliminación cuando proceda, portabilidad según la regulación aplicable, oposición o revocación del consentimiento. Se podrá pedir una verificación proporcional de identidad sin solicitar datos innecesarios. También puedes acudir a la ANPD. Las excepciones, plazos de respuesta y procedimiento deben revisarse jurídicamente; no prometemos una eliminación que contradiga una obligación legal." },
      { title: "Cookies necesarias", text: "Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria. Garantiza que todas las páginas que cargas provengan de la misma versión del sitio. No contiene información sobre ti y caduca en un máximo de siete días. La protección de Cloudflare también puede establecer una cookie técnica de prevención de bots; en la revisión de este sitio se observó una caducidad de 30 minutos. Estas funciones no dependen de aceptar la medición opcional." }
    ] },
    cookies: { title: "Cookies y preferencias", intro: "Opciones de medición y funciones necesarias del sitio.", sections: [
      { title: "Funciones necesarias", text: "El alojamiento utiliza una cookie necesaria para mantener la misma versión del sitio durante tu visita, sin información sobre ti, durante un máximo de siete días. Cloudflare puede utilizar una cookie técnica de prevención de bots, observada con duración de 30 minutos. No se bloquean mediante la elección de medición." },
      { title: "Medición opcional", text: "Lovable cuenta visitas básicas sin identificarte y sin cookies de analítica. Los clics solo se registran después de aceptar; Global Privacy Control impide registrarlos. Rechazar no impide navegar ni enviar una consulta. No se han instalado etiquetas publicitarias, reproductores externos ni herramientas de remarketing." },
      { title: "Guardar y cambiar tu elección", text: "Tu navegador guarda la elección de medición en almacenamiento local durante seis meses tras rechazar y doce meses tras aceptar. Configuración de privacidad permite cambiarla sin recargar el sitio. La política de privacidad describe las estadísticas básicas que se cuentan con cualquier elección." }
    ] },
    terms: { title: "Términos de uso", intro: "Condiciones generales de navegación; borrador sujeto a revisión.", sections: [
      { title: "Finalidad del sitio", text: "Hello Keilyn presenta el trabajo creativo de Keilyn Vivas y permite contactar o solicitar una propuesta. Enviar una consulta no constituye un contrato ni confirma un precio, disponibilidad o resultado. Cualquier servicio se acuerda por separado." },
      { title: "Uso respetuoso", text: "No envíes contenido ilícito, suplantaciones, spam ni información personal innecesaria. No intentes acceder a consultas ajenas ni interferir en la seguridad del sitio. Estas condiciones no limitan derechos que la legislación aplicable garantice." },
      { title: "Imágenes, marcas y contenidos", text: "El sitio combina materiales facilitados para el portfolio y recursos visuales creados con asistencia de IA. Los nombres y marcas de proyectos pertenecen a sus respectivos titulares. La autorización para mostrar cada proyecto, fotografía, imagen de personas y material de terceros debe ser confirmada por la responsable. No se concede una licencia de reutilización por visitar este sitio. Las fuentes utilizadas son Cormorant Garamond, DM Sans y Gaegu, distribuidas mediante Google Fonts; sus licencias originales deben conservarse cuando se redistribuyan." },
      { title: "Resultados y enlaces", text: "Las visualizaciones presentadas en los casos no equivalen a alcance, seguidores, ventas o resultados garantizados. Los campos señalados como pendientes no son hechos confirmados. Los enlaces externos llevan a servicios independientes, con sus propias condiciones y políticas." },
      { title: "Contacto y revisión", text: "Para dudas, correcciones, solicitudes de accesibilidad o reclamaciones sobre un contenido, escribe a contact.itskeilyn@gmail.com. La identificación jurídica, los procedimientos, la legislación aplicable y cualquier cláusula contractual deberán ser revisados por un profesional antes de adoptar este borrador como definitivo." }
    ] }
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
