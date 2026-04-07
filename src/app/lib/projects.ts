export type Project = {
  index: string;
  slug: string;
  name: string;
  tagline: string;
  tags: string[];
  year: string;
  status: "En vivo" | "En progreso" | "Próximamente" | "Archivado";
  liveUrl?: string;
  previewGradient: string;
  // Detail page fields
  why: string;
  description: string;
  screenshots: string[]; // paths in /public
  videoUrl?: string;
  embedUrl?: string;
  localVideoUrl?: string;
  breakdown?: { label: string; value: string }[];
};

export const projects: Project[] = [
  {
    index: "01",
    slug: "liteport",
    name: "LITEPORT",
    tagline: "Finanzas personales para gente que odia las finanzas personales",
    tags: ["React", "Supabase", "TypeScript"],
    year: "2025",
    status: "En vivo",
    liveUrl: "#",
    previewGradient: "linear-gradient(135deg, #0c0b09 0%, #2a2520 55%, #3d3830 100%)",
    why: "La mayoría de apps de finanzas te hacen sentir que estás rellenando una declaración de la renta. Quería algo que simplemente funcionara, sin categorías infinitas ni dashboards que asustan.",
    description: "Liteport es un tracker de finanzas personales construido para gente que quiere saber en qué gasta sin volverse loca en el proceso. Sin suscripciones, sin gamificación absurda. Solo números y claridad.",
    screenshots: [],
  },
  {
    index: "02",
    slug: "linefire",
    name: "LINEFIRE",
    tagline: "Top-down shooter con mecánica de squad. Inspirado en un juego flash que casi nadie recuerda.",
    tags: ["TypeScript", "PixiJS", "Zustand", "Hono", "Turso"],
    year: "2024",
    status: "En vivo",
    liveUrl: "#",
    previewGradient: "linear-gradient(135deg, #060614 0%, #0f0f3a 55%, #1e1e7a 100%)",
    why: "Snake Squad era un juego flash de Armor Games al que jugaba de pequeño. Me enganchó, le perdí la pista, y en algún momento dejé de buscarlo y empecé a construirlo.",
    description: "Linefire es un top-down shooter de waves con mecánica de squad. Controlas un personaje que arrastra una cadena de aliados — cuanto mayor el squad, más potencia de fuego, pero más difícil esquivar. Las waves escalan en dificultad, hay una tienda de mejoras entre partidas, y un ranking donde puedes compararte con otros.",
    screenshots: [],
    localVideoUrl: "/linefire-gameplay.mp4",
    breakdown: [
      { label: "El squad", value: "Cada aliado sigue tu rastro formando una cadena. Cuantos más llevas, más fuego — pero también más difícil esquivar. Tu mayor ventaja y tu mayor problema a la vez." },
      { label: "Las waves", value: "La dificultad escala con cada ronda: más enemigos, más rápidos, más resistentes. Boss garantizado cada 5 rondas. Entre partida y partida, una tienda donde decides cómo mejorar." },
      { label: "Controles", value: "Solo te mueves — el personaje dispara solo. WASD o flechas para moverse, E para escudo, Q para ataque aéreo. En móvil, joystick virtual detectado automáticamente." },
      { label: "Feedback", value: "Camera shake en impactos y muertes de boss. Viñeta roja parpadeante cuando la vida está al límite. Partículas en cada muerte de enemigo." },
      { label: "HUD", value: "Barra de HP, número de wave, enemigos restantes y oro — siempre visible. Al morir: estadísticas de la run y ranking global." },
      { label: "Cómo está hecho", value: "TypeScript modular con PixiJS para el renderizado. Estado global en Zustand. Game loop con requestAnimationFrame y delta time real — velocidad independiente del framerate." },
      { label: "El ranking", value: "Leaderboard global y semanal persistente. El score combina kills, combos, tamaño del squad y oro acumulado." },
    ],
  },
  {
    index: "03",
    slug: "gymker",
    name: "GYMKER",
    tagline: "Registro de entrenamiento. Sin apps de suscripción, sin basura.",
    tags: ["React", "Node.js", "MongoDB"],
    year: "2025",
    status: "En progreso",
    previewGradient: "linear-gradient(135deg, #071007 0%, #0d2e0d 55%, #1a5c1a 100%)",
    why: "Todas las apps de gym o son de pago, o tienen anuncios, o te piden crear una cuenta para mirar el historial de la semana pasada. Canté basta.",
    description: "Gymker es un tracker de entrenamiento sin fricción. Registras, consultas, comparas. Sin paywall, sin notificaciones de motivación que nadie pidió. En progreso.",
    screenshots: [],
  },
  {
    index: "04",
    slug: "the-fisherman-collection",
    name: "THE FISHERMAN COLLECTION",
    tagline: "Pescados en pixel art autogenerados con capas de Figma. Nunca fueron NFT.",
    tags: ["JavaScript", "Figma API"],
    year: "2023",
    status: "Archivado",
    previewGradient: "linear-gradient(135deg, #00080f 0%, #002a3a 55%, #004d5c 100%)",
    why: "Era 2023, todo el mundo hablaba de NFTs. Pensé: si voy a hacer algo con esto, que al menos sea bonito. Así que generé una colección de pescados en pixel art usando capas de Figma y JavaScript.",
    description: "Cada pescado se genera combinando capas — cuerpo, aletas, ojos, color, fondo. El resultado son cientos de peces únicos. Nunca llegaron a ser NFT. Siguen siendo bonitos igual.",
    screenshots: [],
  },
  {
    index: "05",
    slug: "nothng",
    name: "NOTHNG",
    tagline: "Un gestor de tareas que no estresa. La estética de Nothing, la calma de Things.",
    tags: ["React Native", "TypeScript"],
    year: "2026",
    status: "Próximamente",
    previewGradient: "linear-gradient(135deg, #0c0b09 0%, #1a1a1a 55%, #2a2a2a 100%)",
    why: "Things es la mejor app de tareas que existe en diseño pero solo está en Apple. Nothing tiene una estética de hardware que me parece fascinante. Quería mezclar los dos mundos.",
    description: "NOTHNG es un gestor de tareas con la filosofía minimalista de Things y la estética punk-tech de Nothing Phone. En desarrollo.",
    screenshots: [],
  },
];
