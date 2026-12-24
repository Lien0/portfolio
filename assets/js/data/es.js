export default {
  meta: {
    home: { title: "Portafolio", description: "Portafolio de Enrique Liera Chávez, desarrollo web" },
    information: { title: "Sobre mí", description: "Experiencia, habilidades, formación y certificaciones de Enrique Liera Chávez" },
    projects: { title: "Proyectos", description: "Proyectos destacados de desarrollo web de Enrique Liera Chávez" },
    collaborations: { title: "Colaboraciones", description: "Colaboraciones profesionales de Enrique Liera Chávez" },
  },
  nav: {
    label: "Navegación principal",
    home: "Inicio",
    menu: "Menú",
    information: "Sobre mí",
    projects: "Proyectos",
    collaborations: "Colaboraciones",
  },
  footer: {
    emailSubject: "Contacto desde tu portafolio",
    rights: "Todos los derechos reservados.",
    switchTo: { code: "en", label: "View in English" },
  },
  home: {
    title: "Bienvenid@",
    text: "Mi nombre es Enrique Liera. Desarrollo aplicaciones web. Haz clic en el botón para conocer más.",
    button: "Conoce más sobre mí",
  },
  information: {
    title: "Sobre mí",
    experience: {
      title: "Trayectoria laboral",
      jobs: [
        {
          title: "Desarrollo y auditoría de software: El Arconte",
          meta: "Plataforma de RR. HH.",
          items: [
            "Diseñé y mantuve componentes clave en React, con una interfaz modular y fácil de mantener.",
            "Integré APIs para visualizar métricas de capital humano.",
            "Audité código generado por agentes de IA según estándares de limpieza y eficiencia.",
          ],
          link: { href: "https://github.com/Lien0/arconte", label: "El Arconte en GitHub" },
        },
        {
          title: "Diseño y maquetación web: Canis Gourmet",
          meta: "E-commerce",
          items: [
            "Mejoré la estética y la usabilidad del sitio, con una navegación fluida y responsiva.",
            "Identifiqué y resolví fallos visuales y de rendimiento en distintos dispositivos.",
          ],
          link: { href: "https://canisgourmet.cloud/", label: "Visitar Canis Gourmet" },
        },
        {
          title: "Desarrollo de aplicación web: Diarol",
          meta: "Sitio empresarial",
          items: [
            "Maqueté el sitio a partir del diseño del cliente: paginación, sliders, validación de formularios y páginas dinámicas con el router de Next.js.",
            "Creé un buzón interno que guarda las cotizaciones y registra cuáles ya fueron leídas.",
            "Probé y reforcé la seguridad con ayuda de agentes de IA, y desplegué y administré el servidor de hosting.",
          ],
          link: { href: "https://diarol.com.mx/", label: "Visitar Diarol" },
        },
        {
          title: "Supervisor de Mesas de Apuesta",
          meta: "Caliente Casino | Abr 2022 – Feb 2025",
          items: [
            "Coordiné equipos en un entorno de alta demanda y resolví conflictos de forma inmediata.",
            "Supervisé procesos operativos complejos y reduje los errores en un 15%.",
          ],
        },
        {
          title: "Supervisor de Campo y Logística",
          meta: "Encuestamx | Jun 2020 – Ago 2021",
          items: [
            "Lideré cuadrillas de 10 a 30 entrevistadores en campo, con viajes interestatales.",
            "Capacité a personal nuevo, controlé la calidad de las encuestas y cuidé el cumplimiento de los protocolos de neutralidad.",
          ],
        },
      ],
    },
    skills: {
      title: "Habilidades",
      items: [
        "<strong>Soporte técnico:</strong> SSH, Jira, documentación técnica, escalamiento de tickets.",
        "<strong>Desarrollo:</strong> JavaScript (ES6+), TypeScript, HTML5, CSS3, React, Next.js, Node.js.",
        "<strong>Herramientas:</strong> Git, Tailwind CSS, SQL, agentes de IA generativa.",
        "<strong>Diseño y UX:</strong> principios de UX/UI, diseño responsivo, optimización de interfaces.",
        "<strong>Calidad:</strong> auditoría de código, refactorización, estándares y buenas prácticas.",
        "<strong>Idiomas:</strong> español (nativo), inglés (B2, conversacional y técnico).",
      ],
    },
    education: {
      title: "Formación",
      items: [
        "Ingeniería en Sistemas Computacionales (en curso), UTEL, desde 2023.",
        "Licenciatura en Físico-Matemáticas (trunca), Universidad Michoacana de San Nicolás de Hidalgo, 2015 – 2017.",
        "Carrera técnica en Contabilidad, Centro de Bachillerato Tecnológico Agropecuario 7.",
      ],
    },
    certifications: {
      title: "Certificaciones",
      items: [
        "Python, Kaggle (2026)",
        "TypeScript, Programming Hub (2025)",
        "JavaScript Advanced, Programming Hub (2025)",
        "HTML y HTML Advanced, Programming Hub (2025)",
        "Building a Website, Programming Hub (2025)",
        "Angular, de Cero a Experto, 43 horas, Udemy (2024)",
      ],
    },
    story: {
      title: "Mi historia",
      paragraphs: [
        "Soy originario de Uruapan, Michoacán, y mi camino me ha llevado por diversas ciudades y realidades, desde Morelia hasta las cercanías de la Ciudad de México. Esos cambios me enseñaron a adaptarme y me dieron una visión clara: la vida es un viaje de momentos fugaces que merece ser vivido con intención. El tiempo es el recurso más valioso, por eso equilibro con disciplina mi trabajo, mis estudios de licenciatura y mi formación constante en diseño y desarrollo web.",
        "Mi meta profesional es unir el desarrollo de aplicaciones, los videojuegos y la inteligencia artificial. Entiendo el crecimiento como un ascenso constante, donde cada etapa sostiene a la siguiente. Hoy me enfoco en el desarrollo web, mientras sigo estudiando algoritmia, matemáticas avanzadas y nuevas tecnologías.",
      ],
    },
  },
  projects: {
    title: "Proyectos",
    viewSite: "Visitar sitio",
    viewCode: "Ver código",
    note: "Mantengo estos proyectos en refactorización y optimización constantes, aplicando nuevos estándares conforme los aprendo. Este portafolio está construido con tecnologías nativas (HTML, CSS y JavaScript) como muestra de mis fundamentos técnicos.",
    items: {
      sosuco: {
        title: "SOSUCO",
        alt: "Página de inicio del marketplace SOSUCO",
        description: "Marketplace donde empresas asociadas publican sus catálogos y los visitantes buscan, comparan y cotizan. Incluye un buscador de productos, un carrito que se convierte en cotización formal enviada por correo, un panel para que cada socio gestione sus productos y un panel de administración con estadísticas y exportación a Excel y PDF.",
      },
      canis: {
        title: "Canis Gourmet",
        alt: "Catálogo de productos del sitio Canis Gourmet",
        description: "App web que ayuda a Canis Gourmet a llegar a más público, con la descripción de sus servicios y un catálogo de productos. Se puede instalar como app y usa una base de datos local para manejar los datos sin conexión.",
      },
      arconte: {
        title: "El Arconte",
        alt: "Pantalla de inicio de El Arconte",
        description: "Simulador administrativo para gestionar personal en entornos de alta precisión (simuladores de vehículos autónomos). Agentes de IA automatizan roles como Recursos Humanos y las gerencias de Operación y Capacitación. Usa Prisma ORM para los datos, Zod para validar esquemas y JWT para la autenticación, con pruebas unitarias y E2E.",
      },
      petshop: {
        title: "E-Commerce de mascotas",
        alt: "Cuadrícula de productos de la tienda de mascotas",
        description: "Tienda en línea de productos para mascotas. El carrito se conserva en LocalStorage y el catálogo tiene paginado dinámico y un motor de búsqueda.",
      },
      diarol: {
        title: "Diarol",
        alt: "Página de inicio del sitio Diarol",
        description: "Aplicación web que amplía la presencia digital de Diarol y capta clientes. Incluye un sistema de gestión de cotizaciones a la medida del contratista, con acceso restringido para proteger la información de la base de datos.",
      },
      medical: {
        title: "Landing Page médica",
        alt: "Página de inicio de la landing page médica",
        description: "Desarrollo web puro sin frameworks, con JavaScript modular, diseño responsivo y secciones dinámicas de preguntas frecuentes y especialistas. Lighthouse: Performance 90, Accessibility 95, Best Practices 100, SEO 100.",
      },
      library: {
        title: "Landing Page de librería",
        alt: "Página de inicio de la landing page de librería",
        description: "Muestra el ciclo de vida de los datos en el front end: peticiones asíncronas con Fetch API convierten JSON en interfaces interactivas. Reutiliza una plantilla HTML para todas las secciones y organiza el CSS con variables de marca.",
      },
    },
  },
  collaborations: {
    title: "Colaboraciones",
    empty: "Este contenido estará disponible pronto.",
  },
};
