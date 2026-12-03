// Todos los textos de la página, en los dos idiomas.
// Inglés es el idioma principal (va en "/"); español va en "/es/".
// Versión mínima armada a partir del CV; después se expande.

export type Idioma = "en" | "es";
export const IDIOMAS: Idioma[] = ["en", "es"];
export const RUTA: Record<Idioma, string> = { en: "/", es: "/es/" };

const nombre = "Iván Agustín Bravo";

// datos que no dependen del idioma
const mail = "bravoivanagustin@gmail.com";
const perfiles = [
  { t: "GitHub", h: "https://github.com/bravoivanagustin" },
  { t: "LinkedIn", h: "https://www.linkedin.com/in/bravoivanagustin" },
];
const repo = (nombre: string) => `https://github.com/bravoivanagustin/${nombre}`;
// diapositivas de la clase de scraping de Laboratorio de Datos (en español), servidas desde public/
const CLASE_SCRAPING = "/clases/scraping-laboratorio-de-datos.pdf";

interface Proyecto { titulo: string; estado: string; texto: string; temas: string[]; enlace?: string }
interface Cita { autores: string; año?: string; titulo: string; medio?: string; enlaces: { t: string; h: string }[] }
/** un cargo o un título: fechas, qué, dónde y, si hace falta, una línea más */
/** párrafo de texto; las partes { t, h } son enlaces dentro del texto */
export type Parrafo = string | (string | { t: string; h: string })[];
interface Fila { años: string; titulo: string; lugar: string; detalle?: string | string[] }

export const contenido = {
  en: {
    nombre,
    metaDescripcion: "Iván Agustín Bravo — data science student at UBA and AI researcher working on reasoning and evaluation of large language models.",
    descripcion: "Data science student at the University of Buenos Aires and AI researcher. I'm interested in reasoning and evaluation of large language models, interpretability, generative modeling, the foundations of machine learning and the computational neuroscience of language.",
    bajar: "Scroll down to the sections",
    codigo: "Code on GitHub",
    cambiar: { etiqueta: "ES", nombre: "Leer en español" },
    secciones: {
      educacion: "Education",
      proyectos: "Projects",
      investigacion: "Research",
      docencia: "Teaching",
      extension: "Outreach",
      contacto: "Contact",
    },
    educacion: [
      {
        años: "2022 – 2026",
        titulo: "Licenciatura in Data Science (5.5\u2011year B.Sc. + M.Sc. equivalent)",
        lugar: "University of Buenos Aires (UBA) · expected Dec 2026",
        detalle: [
          "Thesis: Automated Grading of Reading Comprehension Exams with Language Models. Advisors: Juan Kamienkowski and Pablo Riera.",
          "Selected coursework: Natural Language Processing, Machine Learning, Stochastic Calculus, Topological Data Analysis, Case Studies in Statistics, Mobile Robotics, Computer Organization.",
        ],
      },
    ] as Fila[],
    proyectos: [
      {
        titulo: "Microclimate of museum collection rooms",
        estado: "Completed",
        texto: "Consulting project for the Museo Argentino de Ciencias Naturales (MACN): how outdoor temperature reaches the rooms where the collections are stored, modeled with distributed-lag regression and AR(1) errors on datalogger records from 2014 to 2025. Using only past outdoor data, the models forecast the next day's indoor maximum with an error of 0.5 to 1.6\u00a0°C.",
        temas: ["Statistical learning", "Time series"],
        enlace: repo("macn-microclimate"),
      },
      {
        titulo: "Score-based diffusion models from scratch",
        estado: "Completed",
        texto: "Score-based generative models (VP and VE SDEs) implemented from first principles, with a U-Net score network trained to generate cat faces.",
        temas: ["Generative modeling", "Stochastic calculus"],
        enlace: repo("score-based-diffusion"),
      },
      {
        titulo: "Spanish punctuation and capitalization restoration",
        estado: "Completed",
        texto: "Restores punctuation and casing in lowercase, unpunctuated Spanish text, using only mBERT's frozen static embeddings. On validation, Random Forests that see one word at a time reach a mean macro F1 of 0.54; a BiLSTM that reads the whole window reaches 0.82.",
        temas: ["Sequence modeling", "RNNs", "NLP"],
        enlace: repo("spanish-punctuation-restoration"),
      },
      {
        titulo: "Webcam-based eye tracking for reading experiments",
        estado: "In progress",
        texto: "A low-cost eye tracker built from a standard webcam, for pilot experiments on eye movements during reading. It also works as a gaze-controlled mouse.",
        temas: ["Eye tracking"],
        enlace: repo("visual-tracker"),
      },
    ] as Proyecto[],
    investigacion: {
      cargos: [
        {
          años: "Apr 2026 – present",
          titulo: "AI Engineer & Researcher",
          lugar: "PlusZero",
          detalle: "Research on LLM reasoning in collaboration with Apple, extending The Illusion of Thinking (Shojaee et al., 2025). I am also developing a pipeline that detects investment opportunities in official U.S. government documents.",
        },
        {
          años: "Apr 2026 – present",
          titulo: "Research Fellow",
          lugar: "Applied Artificial Intelligence Lab (LIAA), ICC, UBA",
          detalle: "Automated grading of reading comprehension exams with language models.",
        },
      ] as Fila[],
      manuscritos: "Manuscripts in preparation",
      citas: [
        { autores: "I. A. Bravo, A. Lotfi, S. Bengio, M. Demaría, M. Der", titulo: "The Evolution of the Illusion", enlaces: [] },
        { autores: "I. A. Bravo, J. Kamienkowski, P. Riera", titulo: "Automated Grading of Reading Comprehension Exams with Language Models", enlaces: [] },
      ] as Cita[],
    },
    docencia: {
      filas: [
        { años: "Apr 2026 – present", materia: "Data Laboratory", lugar: "FCEN, UBA", rol: "Teaching Assistant" },
        { años: "Aug 2024 – Aug 2025", materia: "Calculus", lugar: "CBC, UBA", rol: "Adjunct Instructor" },
        { años: "Jan – Mar 2024", materia: "Bridging program for incoming students", lugar: "FCEN, UBA", rol: "Instructor" },
      ],
      parrafos: [
        "In every course I taught classes, answered students' questions and graded exams and assignments.",
        [
          "In Data Laboratory I gave ",
          { t: "a class on web scraping", h: CLASE_SCRAPING },
          " (PDF, in Spanish) and designed the second assignment of the term, in which students classify drawings from a subset of the classes of Google's Quick, Draw! dataset.",
        ],
      ] as Parrafo[],
    },
    extension: {
      cargo: { años: "Apr 2026 – present", titulo: "Science Communicator", lugar: "Institute of Calculus, FCEN, UBA" } as Fila,
      parrafos: <Parrafo[]>[
        "I organize and host outreach events on mathematics, computing and data. In September 2026, during Science Teaching Week, I taught a workshop on programming interactive exercises for math classes.",
        "In October 2026, as part of my work at PlusZero, I designed a hackathon track at FCEN, UBA around detecting investment opportunities in official U.S. government documents, and served on its jury.",
        ["On December 16, 2026 I will present ", { t: "the MACN microclimate project", h: repo("macn-microclimate") }, " at the MACN's annual meeting of internal presentations, to researchers, professionals and students in heritage conservation."],
      ],
    },
    contacto: { mail, enlaces: perfiles },
  },

  es: {
    nombre,
    metaDescripcion: "Iván Agustín Bravo — estudiante de Ciencia de Datos en la UBA e investigador en IA; trabaja en razonamiento y evaluación de modelos de lenguaje.",
    descripcion: "Estudiante de Ciencia de Datos en la Universidad de Buenos Aires e investigador en IA. Me interesan el razonamiento y la evaluación de modelos de lenguaje, la interpretabilidad, los modelos generativos, los fundamentos del aprendizaje automático y la neurociencia computacional del lenguaje.",
    bajar: "Bajar a las secciones",
    codigo: "Código en GitHub",
    cambiar: { etiqueta: "EN", nombre: "Read in English" },
    secciones: {
      educacion: "Educación",
      proyectos: "Proyectos",
      investigacion: "Investigación",
      docencia: "Docencia",
      extension: "Extensión",
      contacto: "Contacto",
    },
    educacion: [
      {
        años: "2022 – 2026",
        titulo: "Licenciatura en Ciencia de Datos",
        lugar: "Universidad de Buenos Aires (UBA) · finaliza en dic. 2026",
        detalle: [
          "Tesis: Automated Grading of Reading Comprehension Exams with Language Models. Directores: Juan Kamienkowski y Pablo Riera.",
          "Materias destacadas: Procesamiento del Lenguaje Natural, Aprendizaje Automático, Cálculo Estocástico, Análisis Topológico de Datos, Estudio de Casos en Estadística, Robótica Móvil, Organización del Computador.",
        ],
      },
    ] as Fila[],
    proyectos: [
      {
        titulo: "Microclima de las salas de colecciones de un museo",
        estado: "Terminado",
        texto: "Consultoría para el Museo Argentino de Ciencias Naturales (MACN): cómo llega la temperatura exterior a las salas donde se guardan las colecciones, modelado con regresión de rezagos distribuidos y errores AR(1) sobre registros de dataloggers de 2014 a 2025. Usando solo datos exteriores pasados, los modelos pronostican la máxima interior del día siguiente con un error de 0,5 a 1,6\u00a0°C.",
        temas: ["Aprendizaje estadístico", "Series de tiempo"],
        enlace: repo("macn-microclimate"),
      },
      {
        titulo: "Modelos de difusión basados en score, desde cero",
        estado: "Terminado",
        texto: "Modelos generativos basados en score (SDE VP y VE) implementados desde los fundamentos, con una U-Net entrenada para generar caras de gatos.",
        temas: ["Modelos generativos", "Cálculo estocástico"],
        enlace: repo("score-based-diffusion"),
      },
      {
        titulo: "Restauración de puntuación y mayúsculas en español",
        estado: "Terminado",
        texto: "Restaura la puntuación y las mayúsculas en texto en español escrito sin puntuar y en minúsculas, usando solo los embeddings estáticos de mBERT, congelados. En validación, los Random Forests que ven una palabra por vez llegan a un F1 macro promedio de 0,54; un BiLSTM que lee toda la ventana llega a 0,82.",
        temas: ["Modelado de secuencias", "RNNs", "PLN"],
        enlace: repo("spanish-punctuation-restoration"),
      },
      {
        titulo: "Eye tracking con webcam para experimentos de lectura",
        estado: "En desarrollo",
        texto: "Un eye tracker de bajo costo hecho con una webcam común, para experimentos piloto sobre los movimientos oculares durante la lectura. También funciona como mouse controlado con la mirada.",
        temas: ["Eye tracking"],
        enlace: repo("visual-tracker"),
      },
    ] as Proyecto[],
    investigacion: {
      cargos: [
        {
          años: "abr. 2026 – hoy",
          titulo: "AI Engineer & Researcher",
          lugar: "PlusZero",
          detalle: "Investigación sobre razonamiento en LLMs en colaboración con Apple, como extensión de The Illusion of Thinking (Shojaee et al., 2025). También desarrollo un pipeline que detecta oportunidades de inversión en documentación oficial del gobierno de EE. UU.",
        },
        {
          años: "abr. 2026 – hoy",
          titulo: "Becario de investigación",
          lugar: "Laboratorio de Inteligencia Artificial Aplicada (LIAA), ICC, UBA",
          detalle: "Corrección automática de exámenes de comprensión lectora con modelos de lenguaje.",
        },
      ] as Fila[],
      manuscritos: "Manuscritos en preparación",
      citas: [
        { autores: "I. A. Bravo, A. Lotfi, S. Bengio, M. Demaría, M. Der", titulo: "The Evolution of the Illusion", enlaces: [] },
        { autores: "I. A. Bravo, J. Kamienkowski, P. Riera", titulo: "Automated Grading of Reading Comprehension Exams with Language Models", enlaces: [] },
      ] as Cita[],
    },
    docencia: {
      filas: [
        { años: "abr. 2026 – hoy", materia: "Laboratorio de Datos", lugar: "FCEN, UBA", rol: "Ayudante de segunda" },
        { años: "ago. 2024 – ago. 2025", materia: "Análisis Matemático", lugar: "CBC, UBA", rol: "Profesor Adjunto" },
        { años: "ene. – mar. 2024", materia: "Curso de ingreso a Exactas", lugar: "FCEN, UBA", rol: "Instructor" },
      ],
      parrafos: [
        "En todas las materias di clases, respondí consultas y corregí exámenes y trabajos prácticos.",
        [
          "En Laboratorio de Datos di ",
          { t: "una clase sobre web scraping", h: CLASE_SCRAPING },
          " (PDF) y armé el segundo trabajo práctico de la materia, en el que los estudiantes clasifican dibujos de un subconjunto de las clases del dataset Quick, Draw! de Google.",
        ],
      ] as Parrafo[],
    },
    extension: {
      cargo: { años: "abr. 2026 – hoy", titulo: "Divulgador científico", lugar: "Instituto de Cálculo, FCEN, UBA" } as Fila,
      parrafos: <Parrafo[]>[
        "Organizo y coordino actividades de divulgación sobre matemática, computación y datos. En septiembre de 2026, en la Semana de la Enseñanza de las Ciencias, di un taller sobre cómo programar ejercicios interactivos para clases de matemática.",
        "En octubre de 2026, como parte de mi trabajo en PlusZero, diseñé un track de hackatón en la FCEN, UBA, sobre detección de oportunidades de inversión en documentación oficial del gobierno de EE. UU., y fui jurado de ese track.",
        ["El 16 de diciembre de 2026 presento ", { t: "el proyecto de microclima del MACN", h: repo("macn-microclimate") }, " en la reunión anual de comunicaciones internas del MACN, ante investigadores, profesionales y estudiantes de conservación."],
      ],
    },
    contacto: { mail, enlaces: perfiles },
  },
} satisfies Record<Idioma, unknown>;
