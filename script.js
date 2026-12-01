(() => {
  "use strict";
  /* =========================================================
   DATA
   ========================================================= */
  const STYLE_IDS = ["cla", "div", "nos", "con", "mis", "tro", "rus", "fun"];
  const STYLE_NAMES = {
    cla: { pt: "Clássico", en: "Classic", es: "Clásico" },
    div: { pt: "Diva", en: "Diva", es: "Diva" },
    nos: { pt: "Nostálgico", en: "Nostalgic", es: "Nostálgico" },
    con: { pt: "Contemporâneo", en: "Contemporary", es: "Contemporáneo" },
    mis: { pt: "Misterioso", en: "Mysterious", es: "Misterioso" },
    tro: { pt: "Tropical", en: "Tropical", es: "Tropical" },
    rus: { pt: "Rústico", en: "Rustic", es: "Rústico" },
    fun: { pt: "Divertido", en: "Playful", es: "Divertido" },
    min: { pt: "Minimalista", en: "Minimalist", es: "Minimalista" },
    max: { pt: "Maximalista", en: "Maximalist", es: "Maximalista" },
  };
  const STYLE_TEXTS = {
    cla: {
      pt: 'Você é o Natal de comercial de panetone. Sabe a letra de "Noite Feliz" inteira e ainda acha que a ceia só começa com a família toda na mesa.',
      en: 'You are the Christmas from a holiday commercial. You know every word of "Silent Night", and dinner doesn\'t start until the whole family is at the table.',
      es: 'Eres la Navidad de anuncio de panetón. Te sabes "Noche de paz" entera y la cena no empieza hasta que toda la familia está en la mesa.',
    },
    div: {
      pt: "Sua árvore não decora a sala: ela faz a entrada. Se tiver luz, você brilha; se não tiver, você vira a luz.",
      en: "Your tree doesn't decorate the room: it makes an entrance. If there's a spotlight, you shine; if there isn't, you become it.",
      es: "Tu árbol no decora la sala: hace su entrada. Si hay luz, brillas; si no la hay, tú eres la luz.",
    },
    nos: {
      pt: "Você guarda o pisca-pisca que toca musiquinha desde 1998 e ele ainda funciona. Na sua casa, o Natal tem cheiro de casa de vó.",
      en: "You've kept the musical fairy lights since 1998, and they still work. At your place, Christmas smells like grandma's house.",
      es: "Guardas las lucecitas con musiquita desde 1998 y todavía funcionan. En tu casa, la Navidad huele a casa de abuela.",
    },
    con: {
      pt: "Seu Natal tem curadoria. Você já pensou na iluminação da foto antes de pensar na ceia.",
      en: "Your Christmas is curated. You planned the lighting for the photo before you planned dinner.",
      es: "Tu Navidad tiene curaduría. Pensaste en la iluminación de la foto antes que en la cena.",
    },
    mis: {
      pt: "Você não tirou a decoração de Halloween, só colocou um gorro nela. Noite feliz, sim; noite clara, jamais.",
      en: "You didn't take down the Halloween decor, you just gave it a Santa hat. Silent night, yes; bright night, never.",
      es: "No quitaste la decoración de Halloween, solo le pusiste un gorro. Noche de paz, sí; noche clara, jamás.",
    },
    tro: {
      pt: "Pra você, neve é algodão e o Natal é de chinelo. Sua ceia tem salada de fruta e a sobremesa é no quintal.",
      en: "For you, snow is cotton wool and Christmas happens in flip-flops. Dinner has fruit salad and dessert is in the backyard.",
      es: "Para ti, la nieve es algodón y la Navidad es en chanclas. La cena lleva ensalada de frutas y el postre es en el patio.",
    },
    rus: {
      pt: "Você faria a árvore com galhos do quintal se deixassem. Aposto que tem uma vela de canela acesa agora.",
      en: "You'd build the tree from backyard branches if they let you. I bet there's a cinnamon candle burning right now.",
      es: "Harías el árbol con ramas del jardín si te dejaran. Apuesto a que hay una vela de canela encendida ahora mismo.",
    },
    fun: {
      pt: "Sua árvore parece uma loja de brinquedos e você tem orgulho disso. Você é a pessoa que inventa a brincadeira do amigo secreto.",
      en: "Your tree looks like a toy store and you're proud of it. You're the one who invents the Secret Santa games.",
      es: "Tu árbol parece una juguetería y te enorgullece. Eres quien inventa los juegos del amigo invisible.",
    },
    min: {
      pt: 'Menos é mais, e você sabe disso. Sua árvore diz "eu tenho paz" e talvez "eu tenho preguiça", mas com elegância.',
      en: 'Less is more, and you know it. Your tree says "I am at peace" and maybe "I\'m a little lazy", but elegantly.',
      es: 'Menos es más, y lo sabes. Tu árbol dice "tengo paz" y quizás "tengo pereza", pero con elegancia.',
    },
    max: {
      pt: "Por que escolher se você pode ter tudo? Sua árvore é uma festa e todo enfeite foi convidado.",
      en: "Why choose when you can have it all? Your tree is a party and every ornament got an invite.",
      es: "¿Para qué elegir si puedes tenerlo todo? Tu árbol es una fiesta y todos los adornos están invitados.",
    },
  };
  const UI_TEXTS = {
    pt: {
      tag: "Monte sua árvore de Natal e descubra o que ela diz sobre você.",
      cta: "Montar minha árvore",
      steps: [
        "Escolha o cenário",
        "Escolha a árvore",
        "Escolha bolas e fitas",
        "Escolha figuras e ornamentos",
        "Escolha o topo",
        "Escolha o pisca-pisca",
        "Escolha os extras",
      ],
      hints: [
        "Escolha 1",
        "Escolha 1",
        "Até 4 itens",
        "Até 4 itens",
        "1 ou nenhum",
        "Até 2 itens",
        "Quantos quiser",
      ],
      step: (i) => `Etapa ${i} de 7`,
      back: "Voltar",
      next: "Próximo",
      light: "Acender a árvore",
      eyebrow: "Sua árvore é",
      touch: (s) => `com um toque de ${s}`,
      styleT: (s) => `Estilo ${s}`,
      save: "Salvar imagem",
      share: "Compartilhar",
      again: "Montar outra",
      lighting: "Acendendo as luzes...",
      saved: "Imagem salva.",
      copied: "Texto copiado. Cole junto com a imagem.",
      holdSave: "Toque e segure a imagem para salvar.",
      close: "Fechar",
      shareText: (s) => `Minha árvore de Natal é ${s}! Monte a sua no Christmas Tree Simulator.`,
      soundOn: "Som: ligado",
      soundOff: "Som: desligado",
      scene: "Sua árvore de Natal",
      declined: "Download cancelado.",
    },
    en: {
      tag: "Build your Christmas tree and find out what it says about you.",
      cta: "Build my tree",
      steps: [
        "Pick a room",
        "Pick a tree",
        "Pick baubles and ribbons",
        "Pick figures and ornaments",
        "Pick a topper",
        "Pick the lights",
        "Pick extras",
      ],
      hints: [
        "Pick 1",
        "Pick 1",
        "Up to 4 items",
        "Up to 4 items",
        "1 or none",
        "Up to 2 items",
        "As many as you like",
      ],
      step: (i) => `Step ${i} of 7`,
      back: "Back",
      next: "Next",
      light: "Light the tree",
      eyebrow: "Your tree is",
      touch: (s) => `with a touch of ${s}`,
      styleT: (s) => `${s} style`,
      save: "Save image",
      share: "Share",
      again: "Build another",
      lighting: "Turning on the lights...",
      saved: "Image saved.",
      copied: "Text copied. Paste it with the image.",
      holdSave: "Press and hold the image to save it.",
      close: "Close",
      shareText: (s) => `My Christmas tree is ${s}! Build yours in Christmas Tree Simulator.`,
      soundOn: "Sound: on",
      soundOff: "Sound: off",
      scene: "Your Christmas tree",
      declined: "Download cancelled.",
    },
    es: {
      tag: "Arma tu árbol de Navidad y descubre lo que dice de ti.",
      cta: "Armar mi árbol",
      steps: [
        "Elige el ambiente",
        "Elige el árbol",
        "Elige bolas y cintas",
        "Elige figuras y adornos",
        "Elige la punta",
        "Elige las luces",
        "Elige los extras",
      ],
      hints: [
        "Elige 1",
        "Elige 1",
        "Hasta 4 elementos",
        "Hasta 4 elementos",
        "1 o ninguna",
        "Hasta 2 elementos",
        "Los que quieras",
      ],
      step: (i) => `Paso ${i} de 7`,
      back: "Volver",
      next: "Siguiente",
      light: "Encender el árbol",
      eyebrow: "Tu árbol es",
      touch: (s) => `con un toque ${s}`,
      styleT: (s) => `Estilo ${s}`,
      save: "Guardar imagen",
      share: "Compartir",
      again: "Armar otro",
      lighting: "Encendiendo las luces...",
      saved: "Imagen guardada.",
      copied: "Texto copiado. Pégalo junto con la imagen.",
      holdSave: "Mantén presionada la imagen para guardarla.",
      close: "Cerrar",
      shareText: (s) => `¡Mi árbol de Navidad es ${s}! Arma el tuyo en Christmas Tree Simulator.`,
      soundOn: "Sonido: sí",
      soundOff: "Sonido: no",
      scene: "Tu árbol de Navidad",
      declined: "Descarga cancelada.",
    },
  };
  const LANGUAGES = [
    ["pt", "Português"],
    ["en", "English"],
    ["es", "Español"],
  ];
  const inLanguages = (pt, en, es) => ({ pt, en, es });

  const ROOMS = [
    { id: "sub", tags: { nos: 1 }, name: inLanguages("Subúrbio", "Suburb", "Barrio") },
    { id: "lar", tags: { cla: 1 }, name: inLanguages("Lareira", "Fireplace", "Chimenea") },
    { id: "fas", tags: { div: 1 }, name: inLanguages("Fashion", "Fashion", "Fashion") },
    { id: "lof", tags: { con: 1 }, name: inLanguages("Loft", "Loft", "Loft") },
    { id: "cas", tags: { mis: 1 }, name: inLanguages("Castelo", "Castle", "Castillo") },
    { id: "pra", tags: { tro: 1 }, name: inLanguages("Praia", "Beach", "Playa") },
    { id: "cab", tags: { rus: 1 }, name: inLanguages("Cabana", "Cabin", "Cabaña") },
    { id: "toy", tags: { fun: 1 }, name: inLanguages("Sala de jogos", "Game room", "Sala de juegos") },
  ];
  const TREES = [
    {
      id: "tra",
      fit: ["nos", "cla", "rus", "fun"],
      name: inLanguages("Tradicional", "Traditional", "Tradicional"),
    },
    { id: "nev", fit: ["div", "nos", "cla"], name: inLanguages("Nevado", "Snowy", "Nevado") },
    { id: "esc", fit: ["mis", "con"], name: inLanguages("Escuro", "Dark", "Oscuro") },
    { id: "bra", fit: ["div", "tro", "fun"], name: inLanguages("Branco", "White", "Blanco") },
    { id: "ter", fit: ["mis", "con", "rus", "tro"], name: inLanguages("Terroso", "Earthy", "Terroso") },
  ];
  /* The game's single palette (31 colors), see the GDD, "Game palette" */
  const PALETTE = {
    ink: "#130000",
    noite: "#1E0F22",
    violeta: "#4B2E63",
    grafite: "#3B3940",
    cinza: "#85828A",
    prata: "#CBCBCB",
    branco: "#FFFFFF",
    evergreen: "#0E2500",
    pinheiro: "#104400",
    verde: "#006C06",
    folha: "#3E9B2F",
    lima: "#88A203",
    agua: "#C7FFCA",
    granada: "#540800",
    sombra: "#A00D12",
    vermelho: "#FC1B14",
    magenta: "#E5145A",
    rosa: "#FF96B7",
    blush: "#FFCAC2",
    ferrugem: "#873600",
    caramelo: "#D9822B",
    laranja: "#FF4D00",
    trigo: "#F8DFB7",
    terra: "#9B7200",
    ouro: "#CBA046",
    limao: "#FAE71B",
    marinho: "#004085",
    azul: "#2A70C8",
    turquesa: "#1FB0B8",
    ceu: "#61ADFF",
    gelo: "#D4EEFF",
  };
  const ORNAMENT_CATEGORIES = [
    ["bolas", inLanguages("Bolas", "Baubles", "Bolas")],
    ["lacos", inLanguages("Laços e fitas", "Bows and tinsel", "Lazos y guirnaldas")],
    ["figuras", inLanguages("Figuras", "Figures", "Figuras")],
    ["naturais", inLanguages("Naturais", "Nature", "Naturales")],
    ["ornamentos", inLanguages("Ornamentos", "Ornaments", "Adornos")],
  ];
  const ORNAMENTS = [
    // Baubles
    { id: "o_red", cat: "bolas", tags: { cla: 2, nos: 1 }, name: inLanguages("Vermelhas", "Red", "Rojas") },
    {
      id: "o_colb",
      cat: "bolas",
      tags: { fun: 2, tro: 1 },
      name: inLanguages("Coloridas", "Colorful", "De colores"),
    },
    {
      id: "o_met",
      cat: "bolas",
      tags: { div: 2, con: 1 },
      name: inLanguages("Metalizadas", "Metallic", "Metalizadas"),
    },
    {
      id: "o_wood",
      cat: "bolas",
      tags: { rus: 2, mis: 1 },
      name: inLanguages("De madeira", "Wooden", "De madera"),
    },
    // Bows and ribbons
    {
      id: "o_vel",
      cat: "lacos",
      tags: { mis: 2, cla: 1 },
      name: inLanguages("Laço de veludo", "Velvet bow", "Lazo de terciopelo"),
    },
    {
      id: "o_raf",
      cat: "lacos",
      tags: { con: 2, rus: 1 },
      name: inLanguages("Fita de linho", "Linen ribbon", "Cinta de lino"),
    },
    {
      id: "o_tin",
      cat: "lacos",
      tags: { nos: 2, div: 1 },
      name: inLanguages("Festão brilhante", "Tinsel", "Guirnalda brillante"),
    },
    {
      id: "o_bowc",
      cat: "lacos",
      tags: { tro: 2, fun: 1 },
      name: inLanguages("Laços coloridos", "Colorful bows", "Lazos de colores"),
    },
    // Figures
    {
      id: "o_san",
      cat: "figuras",
      tags: { cla: 2, nos: 1 },
      name: inLanguages("Papai Noel", "Santa", "Papá Noel"),
    },
    { id: "o_ang", cat: "figuras", tags: { div: 2, cla: 1 }, name: inLanguages("Anjo", "Angel", "Ángel") },
    {
      id: "o_sol",
      cat: "figuras",
      tags: { nos: 2, mis: 1 },
      name: inLanguages("Soldadinho", "Tin soldier", "Soldadito"),
    },
    { id: "o_rei", cat: "figuras", tags: { con: 2, rus: 1 }, name: inLanguages("Rena", "Reindeer", "Reno") },
    {
      id: "o_pet",
      cat: "figuras",
      tags: { mis: 2, fun: 1 },
      name: inLanguages("Gatos e cães", "Cats and dogs", "Gatos y perros"),
    },
    { id: "o_elf", cat: "figuras", tags: { tro: 2, div: 1 }, name: inLanguages("Elfos", "Elves", "Elfos") },
    {
      id: "o_gin",
      cat: "figuras",
      tags: { rus: 2, con: 1 },
      name: inLanguages("Biscoitos", "Gingerbread", "Galletas"),
    },
    {
      id: "o_cap",
      cat: "figuras",
      tags: { fun: 2, tro: 1 },
      name: inLanguages("Capivara", "Capybara", "Capibara"),
    },
    // Natural (1 + 1)
    {
      id: "o_snow",
      cat: "naturais",
      tags: { con: 1, div: 1 },
      name: inLanguages("Flocos de neve", "Snowflakes", "Copos de nieve"),
    },
    {
      id: "o_poin",
      cat: "naturais",
      tags: { nos: 1, cla: 1 },
      name: inLanguages("Flores vermelhas", "Red flowers", "Flores rojas"),
    },
    {
      id: "o_holly",
      cat: "naturais",
      tags: { mis: 1, rus: 1 },
      name: inLanguages("Azevinho", "Holly", "Acebo"),
    },
    {
      id: "o_flow",
      cat: "naturais",
      tags: { tro: 1, fun: 1 },
      name: inLanguages("Flores coloridas", "Colorful flowers", "Flores de colores"),
    },
    // Ornaments
    {
      id: "o_can",
      cat: "ornamentos",
      tags: { cla: 2, con: 1 },
      name: inLanguages("Bengalas", "Candy canes", "Bastones"),
    },
    {
      id: "o_bell",
      cat: "ornamentos",
      tags: { div: 2, cla: 1 },
      name: inLanguages("Sinos", "Bells", "Campanas"),
    },
    {
      id: "o_house",
      cat: "ornamentos",
      tags: { nos: 2, mis: 1 },
      name: inLanguages("Casinhas", "Little houses", "Casitas"),
    },
    {
      id: "o_mush",
      cat: "ornamentos",
      tags: { con: 2, rus: 1 },
      name: inLanguages("Cogumelos", "Mushrooms", "Hongos"),
    },
    {
      id: "o_cand",
      cat: "ornamentos",
      tags: { mis: 2, div: 1 },
      name: inLanguages("Velas", "Candles", "Velas"),
    },
    {
      id: "o_fruit",
      cat: "ornamentos",
      tags: { tro: 2, fun: 1 },
      name: inLanguages("Frutinhas", "Fruits", "Frutitas"),
    },
    {
      id: "o_str",
      cat: "ornamentos",
      tags: { rus: 2, tro: 1 },
      name: inLanguages("Estrelas de palha", "Straw stars", "Estrellas de paja"),
    },
    {
      id: "o_toy",
      cat: "ornamentos",
      tags: { fun: 2, nos: 1 },
      name: inLanguages("Brinquedos", "Toys", "Juguetes"),
    },
  ];
  const ORNAMENTS_IN_ORDER = ORNAMENT_CATEGORIES.flatMap(([c]) => ORNAMENTS.filter((o) => o.cat === c));

  const TOPPERS = [
    {
      id: "t_gold",
      tags: { cla: 2 },
      name: inLanguages("Estrela dourada", "Golden star", "Estrella dorada"),
      glow: PALETTE.limao,
    },
    {
      id: "t_ang",
      tags: { nos: 2 },
      name: inLanguages("Anjo de porcelana", "Porcelain angel", "Ángel de porcelana"),
    },
    {
      id: "t_mir",
      tags: { div: 2 },
      name: inLanguages("Globo espelhado", "Mirror ball", "Bola de espejo"),
      glow: PALETTE.branco,
    },
    {
      id: "t_led",
      tags: { con: 2 },
      name: inLanguages("Estrela de LED", "LED star", "Estrella LED"),
      glow: PALETTE.gelo,
    },
    {
      id: "t_moon",
      tags: { mis: 2 },
      name: inLanguages("Lua e estrela", "Moon and star", "Luna y estrella"),
      glow: PALETTE.trigo,
    },
    {
      id: "t_surf",
      tags: { tro: 2 },
      name: inLanguages("Noel surfista", "Surfer Santa", "Papá Noel surfista"),
    },
    {
      id: "t_straw",
      tags: { rus: 2 },
      name: inLanguages("Estrela de palha", "Straw star", "Estrella de paja"),
    },
    { id: "t_dino", tags: { fun: 2 }, name: inLanguages("Dino de gorro", "Dino in a hat", "Dino con gorro") },
    { id: "none", tags: {}, name: inLanguages("Sem topo", "No topper", "Sin punta") },
  ];
  const LIGHT_STRINGS = [
    {
      id: "l_warm",
      tags: { cla: 1, nos: 1 },
      name: inLanguages("Luz quente", "Warm light", "Luz cálida"),
      cols: [PALETTE.trigo],
    },
    {
      id: "l_col",
      tags: { fun: 1, tro: 1 },
      name: inLanguages("Colorido", "Colorful", "De colores"),
      cols: [PALETTE.vermelho, PALETTE.agua, PALETTE.ceu, PALETTE.limao, PALETTE.rosa],
    },
    {
      id: "l_led",
      tags: { con: 1, div: 1 },
      name: inLanguages("LED frio", "Cool LED", "LED frío"),
      cols: [PALETTE.gelo],
    },
    {
      id: "l_amber",
      tags: { mis: 1, rus: 1 },
      name: inLanguages("Filamento âmbar", "Amber filament", "Filamento ámbar"),
      cols: [PALETTE.caramelo],
    },
  ];
  const EXTRAS = [
    { id: "e_gift", name: inLanguages("Presentes", "Gifts", "Regalos") },
    { id: "e_train", name: inLanguages("Trenzinho", "Toy train", "Trencito") },
    { id: "e_dog", name: inLanguages("Cachorro", "Dog", "Perro") },
    { id: "e_cat", name: inLanguages("Gato malhado", "Tabby cat", "Gato atigrado") },
  ];

  /* =========================================================
   STATE
   ========================================================= */
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const storage = {
    get(k) {
      try {
        return localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(k, v);
      } catch (e) {}
    },
  };
  function detectLanguage() {
    const s = storage.get("cts-lang");
    if (s && UI_TEXTS[s]) return s;
    const n = (navigator.language || "en").slice(0, 2).toLowerCase();
    return UI_TEXTS[n] ? n : "en";
  }
  const gameState = {
    lang: detectLanguage(),
    screen: "start",
    step: 0,
    sound: storage.get("cts-sound") !== "off",
    sel: { bg: null, tree: null, orn: [], top: null, lights: [], extras: [] },
    phase: "build",
    t0: 0,
    result: null,
  };
  const MAX_PICKS = { orn: 8, lights: 2 };

  /* =========================================================
   PIXEL HELPERS
   ========================================================= */
  const makeCanvas = (w, h) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const x = c.getContext("2d");
    x.imageSmoothingEnabled = false;
    return [c, x];
  };
  /* Palette: every color drawn on the canvas goes through snap(). Off-palette colors become the nearest one;
   in large areas, when no color is close enough, they become a dither of two palette colors. */
  const snapToPalette = (() => {
    const lin = (v) => {
      v /= 255;
      return v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92;
    };
    const rgb = (h) => {
      h = h.replace("#", "");
      if (h.length === 3)
        h = h
          .split("")
          .map((c) => c + c)
          .join("");
      return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
    };
    const labL = ([r, g, b]) => {
      const X = (0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047,
        Y = 0.2126 * r + 0.7152 * g + 0.0722 * b,
        Z = (0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883;
      const f = (v) => (v > 0.008856 ? Math.cbrt(v) : 7.787 * v + 16 / 116);
      return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))];
    };
    const P = Object.values(PALETTE).map((h) => {
      const l = rgb(h).map(lin);
      return { h, l, lab: labL(l) };
    });
    const pairs = [];
    for (let i = 0; i < P.length; i++)
      for (let j = i + 1; j < P.length; j++) {
        const m = P[i].l.map((v, k) => (v + P[j].l[k]) / 2);
        const d = Math.hypot(...P[i].lab.map((v, k) => v - P[j].lab[k]));
        if (d < 45) pairs.push({ a: P[i].h, b: P[j].h, lab: labL(m) });
      }
    const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
    const cache = {};
    return (c) => {
      if (typeof c !== "string" || c[0] !== "#") return { c };
      if (cache[c]) return cache[c];
      const lab = labL(rgb(c).map(lin));
      let best = P[0],
        bd = 1e9;
      for (const p of P) {
        const d = dist(lab, p.lab);
        if (d < bd) {
          bd = d;
          best = p;
        }
      }
      let r = { c: best.h };
      if (bd > 7) {
        let bp = null,
          bpd = 1e9;
        for (const q of pairs) {
          const d = dist(lab, q.lab);
          if (d < bpd) {
            bpd = d;
            bp = q;
          }
        }
        if (bp && bpd < bd - 3) r = { c: best.h, a: bp.a, b: bp.b };
      }
      return (cache[c] = r);
    };
  })();
  const fillPixelRect = (x, c, a, b, w, h) => {
    const s = snapToPalette(c);
    a |= 0;
    b |= 0;
    w |= 0;
    h |= 0;
    if (s.a && w >= 4 && h >= 4) {
      x.fillStyle = s.a;
      x.fillRect(a, b, w, h);
      x.fillStyle = s.b;
      for (let j = 0; j < h; j++) for (let i = (a + b + j) & 1; i < w; i += 2) x.fillRect(a + i, b + j, 1, 1);
      return;
    }
    x.fillStyle = s.c;
    x.fillRect(a, b, w, h);
  };
  function fillPixelCircle(x, c, cx, cy, r) {
    x.fillStyle = snapToPalette(c).c;
    for (let j = -r; j <= r; j++) {
      const w = Math.floor(Math.sqrt(r * r - j * j + r * 0.8));
      x.fillRect(cx - w, cy + j, w * 2 + 1, 1);
    }
  }
  const images = {};
  let imagesReady = false;
  const imagesLoaded = Promise.all(
    SCENE_DATA.arquivos.map(
      (n) =>
        new Promise((res) => {
          const i = new Image();
          i.onload = () => {
            images[n] = i;
            res();
          };
          i.onerror = () => res();
          i.src = "assets/" + n + ".png";
        }),
    ),
  ).then(() => {
    imagesReady = true;
  });
  const SCENE_W = 640,
    SCENE_H = 360,
    FLOOR_Y = SCENE_DATA.F;
  // style -> gift palette name
  const GIFT_PALETTE_BY_STYLE = {
    cla: "classico",
    div: "diva",
    nos: "nostalgico",
    con: "contemporaneo",
    mis: "misterioso",
    tro: "tropical",
    rus: "rustico",
    fun: "divertido",
    min: "contemporaneo",
    max: "classico",
  };
  // tinsel and ribbon colors (same as the approved scenes)
  const GARLANDS = {
    o_tin: { cols: ["gelo", "rosa", "agua", "blush"].map((k) => PALETTE[k]), matte: false },
    o_raf: { cols: ["trigo", "trigo", "ouro"].map((k) => PALETTE[k]), matte: true },
  };
  ORNAMENTS.forEach((o) => {
    o.vars = SCENE_DATA.variantes[o.id] || [o.id];
    if (GARLANDS[o.id]) o.garland = GARLANDS[o.id];
  });

  /* ---------- light layer: 4x4 Bayer, 0 to 16 levels ---------- */
  const BAYER_4X4 = [
    [0, 8, 2, 10],
    [12, 4, 14, 6],
    [3, 11, 1, 9],
    [15, 7, 13, 5],
  ];
  const DITHER_PATTERNS = [];
  (() => {
    const [c, x] = makeCanvas(4, 4);
    for (let lv = 0; lv <= 16; lv++) {
      x.clearRect(0, 0, 4, 4);
      x.fillStyle = "#000";
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++) if (BAYER_4X4[j][i] < lv) x.fillRect(i, j, 1, 1);
      DITHER_PATTERNS[lv] = x.createPattern(
        (() => {
          const [c2, x2] = makeCanvas(4, 4);
          x2.drawImage(c, 0, 0);
          return c2;
        })(),
        "repeat",
      );
    }
  })();
  const EXT_W = 1600,
    EXT_H = 1000,
    EXT_LEFT = 480,
    EXT_TOP = 320;
  let [mixCanvas, mixCtx] = makeCanvas(SCENE_W, SCENE_H);
  function ensureMixSize(w, h) {
    if (mixCanvas.width < w || mixCanvas.height < h) {
      [mixCanvas, mixCtx] = makeCanvas(Math.max(w, mixCanvas.width), Math.max(h, mixCanvas.height));
    }
  }
  function drawWithLight(x, base, lit, lv, dx = 0, dy = 0) {
    if (!base) return;
    if (lv <= 0 || !lit) {
      x.drawImage(base, dx, dy);
      return;
    }
    if (lv >= 16) {
      x.drawImage(lit, dx, dy);
      return;
    }
    x.drawImage(base, dx, dy);
    const w = lit.width,
      h = lit.height;
    ensureMixSize(w, h);
    mixCtx.globalCompositeOperation = "copy";
    mixCtx.fillStyle = DITHER_PATTERNS[lv];
    mixCtx.fillRect(0, 0, w, h);
    mixCtx.globalCompositeOperation = "source-in";
    mixCtx.drawImage(lit, 0, 0);
    mixCtx.globalCompositeOperation = "source-over";
    x.drawImage(mixCanvas, 0, 0, w, h, dx, dy, w, h);
  }
  function drawMaybeFlipped(x, im, dx, dy, mirror) {
    if (!im) return;
    if (!mirror) {
      x.drawImage(im, dx, dy);
      return;
    }
    x.save();
    x.translate(dx + im.width, dy);
    x.scale(-1, 1);
    x.drawImage(im, 0, 0);
    x.restore();
  }

  /* ---------- scene animations ---------- */
  function drawRoomAnimations(x, id, t, lv) {
    const k = reducedMotion ? 0 : Math.floor(t * 2.5) % 2;
    const suf = lv >= 8 ? "_luz" : "";
    const fr = (n) => images[n + "_" + (k + 1)];
    if (id === "sub") {
      const im = fr("bg_sub_tv");
      if (im) x.drawImage(im, 538, FLOOR_Y - 84 + 14);
    }
    if (id === "toy") {
      const a = fr("bg_toy_tv"),
        b = fr("bg_toy_fliper");
      if (a) x.drawImage(a, 410, FLOOR_Y + 14 - 84);
      if (b) x.drawImage(b, 564, FLOOR_Y + 14 - 120);
    }
    if (id === "lof") {
      drawBirds(x, t);
    }
    if (id === "fas") {
      birdsFashion(x, t);
    }
    if (id === "lar") {
      drawFireplaceFire(
        x,
        121,
        64,
        [
          [10, 18, 0],
          [14, 26, 1],
          [20, 22, 0],
          [26, 30, 1],
          [32, 20, 0],
          [38, 25, 1],
          [44, 16, 0],
        ],
        [
          [8, -6],
          [22, -8],
          [34, -6],
        ],
        true,
        t,
      );
      drawWindowSnow(x, 398, 58, 92, 120 - 16, t);
    }
    if (id === "cas") {
      drawFireplaceFire(
        x,
        170,
        56,
        [
          [12, 16, 0],
          [19, 24, 1],
          [26, 20, 0],
          [33, 27, 1],
          [40, 18, 0],
        ],
        [
          [8, -6],
          [22, -8],
          [34, -6],
        ],
        false,
        t,
      );
    }
    const P = SCENE_DATA.patches[id];
    if (P) {
      P.forEach(([px, py, w, h, n], i) => {
        const kk = reducedMotion
          ? 0
          : Math.floor(t * (n.includes("neve") ? 2 : n.includes("mar") ? 1.6 : 6) + i * 0.7) % 2;
        const im = images[n + "_" + (kk + 1) + suf];
        if (im) x.drawImage(im, px, py);
      });
    }
  }
  /* fireplace fire: redraws the flames every frame (the firebox back is Ink, lit or unlit) */
  function drawFireplaceFire(x, ox, ow, chamas, lenhas, linha, t) {
    const k = reducedMotion ? 0 : Math.floor(t * 7) % 4;
    x.fillStyle = PALETTE.ink;
    x.fillRect(ox + 4, FLOOR_Y - 40, ow - 8, 34);
    chamas.forEach(([dx, h, lim], i) => {
      const hh = Math.max(6, h + [0, 4, -3, 2][(k + i) % 4]);
      const sw = [0, 1, 0, -1][(k + i * 3) % 4];
      for (let r = 0; r < hh; r++) {
        const half = Math.max(0, Math.floor(4 * (1 - r / hh)));
        x.fillStyle = r > hh * 0.55 ? PALETTE.laranja : lim ? PALETTE.limao : PALETTE.vermelho;
        x.fillRect(ox + dx - half + (r > hh * 0.45 ? sw : 0), FLOOR_Y - 6 - r, half * 2 + 1, 1);
      }
    });
    lenhas.forEach(([dx, dy]) => {
      x.fillStyle = PALETTE.ferrugem;
      x.fillRect(ox + dx, FLOOR_Y + dy, 18, 5);
      x.fillStyle = PALETTE.caramelo;
      x.fillRect(ox + dx, FLOOR_Y + dy, 18, 1);
    });
    if (linha) {
      x.fillStyle = PALETTE.vermelho;
      x.fillRect(ox + 4, FLOOR_Y - 2, ow - 8, 2);
    }
  }
  /* snow falling in the Fireplace window (over the sky, with the window frames redrawn on top) */
  const WINDOW_SNOWFLAKES = Array.from({ length: 22 }, (_, i) => ({
    x: (i * 37) % 92,
    y: (i * 53) % 104,
    v: 6 + (i % 5) * 2,
  }));
  function drawWindowSnow(x, wx, wy, ww, wh, t) {
    x.save();
    x.beginPath();
    x.rect(wx, wy, ww, wh);
    x.clip();
    WINDOW_SNOWFLAKES.forEach((p, i) => {
      const y = reducedMotion ? p.y : (p.y + t * p.v) % wh;
      const xx = p.x + Math.round(Math.sin(t * 1.5 + i) * 1.5);
      x.fillStyle = i % 3 ? PALETTE.branco : PALETTE.gelo;
      x.fillRect(wx + xx, wy + (y | 0), 1, 1);
      if (i % 4 === 0) x.fillRect(wx + xx + 1, wy + (y | 0), 1, 1);
    });
    x.restore();
    x.fillStyle = PALETTE.trigo;
    x.fillRect(wx + ww / 2 - 2, wy, 4, wh);
    x.fillRect(wx, wy + 60 - 2, ww, 4);
    x.fillStyle = PALETTE.ouro;
    x.fillRect(wx + ww / 2 + 1, wy, 1, wh);
  }
  // birds flying past the window: wings up and down, 9x4 px
  const BIRD_UP = [
      [0, 0],
      [8, 0],
      [1, 1],
      [2, 1],
      [6, 1],
      [7, 1],
      [3, 2],
      [4, 2],
      [5, 2],
    ],
    BIRD_DOWN = [
      [3, 1],
      [4, 1],
      [5, 1],
      [1, 2],
      [2, 2],
      [6, 2],
      [7, 2],
      [0, 3],
      [8, 3],
    ];
  function drawBirds(x, t, [wx, wy, ww, wh] = [394, 22, 180, 132], n = 4, base = 0) {
    x.save();
    x.beginPath();
    x.rect(wx, wy, ww, wh);
    x.clip();
    x.fillStyle = PALETTE.noite;
    for (let i = 0; i < n; i++) {
      const span = ww + 40;
      const bx = (wx - 20 + ((t * (10 + i * 2) + i * 47 + base) % span)) | 0,
        by =
          (wy +
            Math.min(12, wh / 4) +
            i * Math.max(7, (wh - Math.min(24, wh / 2)) / n) +
            Math.sin(t * 1.2 + i * 2) * 3) |
          0;
      const P = Math.floor(t * 5 + i) % 2 ? BIRD_UP : BIRD_DOWN;
      P.forEach(([dx, dy]) => x.fillRect(bx + dx, by + dy, 1, 1));
    }
    x.restore();
  }
  // Fashion: birds in the pink sky (between the middle frame and the buildings), with the vertical frame redrawn on top
  function birdsFashion(x, t) {
    const wx = 394,
      wy = 90,
      ww = 106,
      wh = 32;
    drawBirds(x, t, [wx, wy, ww, wh], 3, 90);
    x.fillStyle = PALETTE.cinza;
    x.fillRect(wx + 52, wy, 2, wh);
    x.fillStyle = PALETTE.grafite;
    x.fillRect(wx + 54, wy, 1, wh);
  }

  /* ---------- fairy lights ---------- */
  function listBulbs(sel) {
    const list = [];
    if (!sel.lights.length) return list;
    SCENE_DATA.lamp.forEach(([px, py, k], i) => {
      const L = LIGHT_STRINGS.find((l) => l.id === sel.lights[k % sel.lights.length]);
      list.push({ x: px, y: py, L, i, k });
    });
    return list;
  }
  function bulbBrightness(L, i, t) {
    switch (L.id) {
      case "l_warm":
        return (((Math.floor(t * 5) - i) % 4) + 4) % 4 === 0 ? 1 : 0.55;
      case "l_col":
        return (Math.floor(t * 2) + i) % 2 ? 1 : 0.4;
      case "l_led":
        return (Math.floor(t * 12) + i) % 7 === 0 ? 1 : 0.5;
      case "l_amber":
        return 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 3 - i * 0.7));
    }
    return 1;
  }

  /* ---------- scene (always drawn at 640x360; the screen shows the middle crop) ---------- */
  const [sceneBuffer, sceneCtx] = makeCanvas(SCENE_W, SCENE_H);
  const [lightLayer, lightCtx] = makeCanvas(SCENE_W, SCENE_H);
  function hooksTopToBottom(T) {
    const tp = SCENE_DATA.dist[T];
    return SCENE_DATA.hooks.map((h, i) => ({ x: h[0], y: h[1], t: tp[i] })).sort((a, b) => a.y - b.y);
  }
  function currentGiftPalette() {
    if (gameState.result && gameState.phase !== "build") return GIFT_PALETTE_BY_STYLE[gameState.result.style];
    const bg = ROOMS.find((b) => b.id === gameState.sel.bg);
    return GIFT_PALETTE_BY_STYLE[bg ? Object.keys(bg.tags)[0] : "cla"];
  }
  function drawScene(x, W, H, t, opt) {
    const sel = gameState.sel,
      b = sceneCtx,
      lv = opt.light || 0;
    b.imageSmoothingEnabled = false;
    const bgId = sel.bg;
    if (bgId) {
      drawWithLight(b, images["bg_" + bgId], images["bg_" + bgId + "_luz"], lv);
      drawRoomAnimations(b, bgId, opt.still ? 0 : t, lv);
    } else {
      b.drawImage(images.bg_inicio, 0, 0);
    }
    const extras = new Set(sel.extras);
    // train: the back half of the loop runs behind the tree
    let train = null;
    if (extras.has("e_train")) {
      const a = opt.still ? 1.9 : t * 0.55;
      const im = images["trem_" + (reducedMotion || opt.still ? 1 : (Math.floor(t * 6) % 2) + 1)];
      train = {
        im,
        x: Math.round(SCENE_DATA.cx + Math.cos(a) * 112 - im.width / 2),
        y: Math.round(FLOOR_Y + 34 + Math.sin(a) * 12 - im.height),
        front: Math.sin(a) > 0,
      };
      if (!train.front) drawMaybeFlipped(b, train.im, train.x, train.y, true);
    }
    const tree = sel.tree ? images["tree_" + sel.tree] : null;
    if (tree) b.drawImage(tree, SCENE_DATA.tx, SCENE_DATA.ty);
    if (tree) {
      // tinsel and linen ribbon
      const gs = sel.orn.map((id) => ORNAMENTS.find((o) => o.id === id)).filter((o) => o.garland);
      gs.slice(0, 2).forEach((o, gi) => {
        const G = o.garland;
        const sh = opt.still || reducedMotion ? 0 : Math.floor(t * 3);
        SCENE_DATA.fest[gi].forEach(([px, py, i, dy]) => {
          let c = G.matte
            ? dy < 2
              ? G.cols[0]
              : G.cols[G.cols.length - 1]
            : G.cols[(i + dy + sh) % G.cols.length];
          if (!G.matte && ((i + sh) * 3 + dy) % 7 === 0) c = PALETTE.branco;
          b.fillStyle = c;
          b.fillRect(px, py, 1, 1);
        });
      });
      // fairy light wire
      if (sel.lights.length) {
        b.fillStyle = PALETTE.evergreen;
        SCENE_DATA.fio.forEach(([px, py]) => b.fillRect(px, py, 1, 1));
      }
      // ornaments: placement rule (each type as far as possible from the same type)
      const types = sel.orn.map((id) => ORNAMENTS.find((o) => o.id === id)).filter((o) => !o.garland);
      if (types.length) {
        const variantCount = {};
        hooksTopToBottom(Math.min(8, types.length)).forEach((h) => {
          const o = types[h.t];
          variantCount[o.id] = (variantCount[o.id] || 0) + 1;
          const im = images[o.vars[(variantCount[o.id] - 1) % o.vars.length]];
          if (im) b.drawImage(im, h.x - (im.width >> 1), h.y);
        });
      }
    }
    // bulbs and topper: with opt.layer they also go to their own layer (above the darkening and the vignette)
    const L = opt.layer ? lightCtx : null;
    if (L) L.clearRect(0, 0, SCENE_W, SCENE_H);
    const bulbs = listBulbs(sel);
    const litCount = opt.lit == null ? bulbs.length : opt.lit;
    const drawBulbs = (c) =>
      bulbs.forEach((bb, idx) => {
        const Lt = bb.L;
        const col = Lt.cols[bb.i % Lt.cols.length];
        const lit = idx < litCount;
        const br = lit && lv > 0 && !opt.still ? bulbBrightness(Lt, bb.i, t) : 1;
        // 3x3 bulb with a light center; when lit, it gets a dithered halo
        if (lit && (lv > 0 || opt.layer)) {
          const a = br * Math.max(opt.layer ? 0.6 : 0, Math.min(1, lv / 16));
          c.globalAlpha = 0.22 * a;
          c.fillStyle = col;
          c.fillRect(bb.x - 3, bb.y - 3, 8, 8);
          c.globalAlpha = 0.45 * a;
          c.fillRect(bb.x - 2, bb.y - 2, 6, 6);
          c.globalAlpha = 1;
        }
        c.fillStyle = lit ? col : PALETTE.verde;
        c.fillRect(bb.x - 1, bb.y - 1, 3, 3);
        if (lit) {
          c.fillStyle = br > 0.8 ? PALETTE.branco : col;
          c.fillRect(bb.x - 1, bb.y - 1, 1, 1);
        }
      });
    drawBulbs(b);
    if (L) drawBulbs(L);
    // topper
    const drawTop = (c) => {
      if (tree && sel.top && sel.top !== "none") {
        const im = images[sel.top];
        if (im) {
          const px = SCENE_DATA.cx - (im.width >> 1),
            py = SCENE_DATA.ty - im.height + 13;
          const T = TOPPERS.find((q) => q.id === sel.top);
          if (T && T.glow && lv > 0) {
            const p = opt.still ? 1 : 0.75 + 0.25 * Math.sin(t * 3);
            c.globalCompositeOperation = "lighter";
            c.fillStyle = T.glow;
            for (let r = 1; r <= 3; r++) {
              c.globalAlpha = 0.07 * p * (opt.topGlow || 0);
              fillPixelCircle(
                c,
                T.glow,
                px + (im.width >> 1),
                py + (im.height >> 1),
                (Math.max(im.width, im.height) / 2 + r * 4) | 0,
              );
            }
            c.globalAlpha = 1;
            c.globalCompositeOperation = "source-over";
          }
          c.drawImage(im, px, py);
        }
      }
    };
    drawTop(b);
    if (L) drawTop(L);
    // floor: gifts, pets and the front of the train, back to front
    const floorItems = [];
    if (extras.has("e_gift")) {
      const st = currentGiftPalette();
      [
        [3, 262, 311],
        [2, 338, 311],
        [1, 232, 317],
        [0, 370, 316],
      ].forEach(([k, px, yb]) => {
        const im = images["presente_" + st + "_" + (k + 1)];
        if (im) floorItems.push({ y: yb, f: (c) => c.drawImage(im, px, yb - im.height + 1) });
      });
    }
    if (extras.has("e_dog")) {
      const im = images["cachorro_" + (reducedMotion || opt.still ? 1 : (Math.floor(t * 3) % 2) + 1)];
      floorItems.push({ y: 336, f: (c) => c.drawImage(im, 396, 336 - im.height + 1) });
    }
    let catInTree = null;
    if (extras.has("e_cat")) {
      const cyc = reducedMotion || opt.still ? 0 : t % 9;
      // jump into the tree and back: quick and low
      if (cyc < 5.8)
        floorItems.push({ y: 332, f: (c) => c.drawImage(images.gato_1, 178, 332 - images.gato_1.height + 1) });
      else if (cyc < 6.2) {
        const k = (cyc - 5.8) / 0.4;
        const im = images.gato_2;
        const px = Math.round(178 + k * 70),
          yb = Math.round(332 - k * 96 - Math.sin(k * Math.PI) * 8);
        catInTree = (c) => drawMaybeFlipped(c, im, px, yb - im.height, true);
      } else if (cyc < 7.9) {
        catInTree = (c) => c.drawImage(images.gato_3, 262, 190);
      } else if (cyc < 8.25) {
        const k = (cyc - 7.9) / 0.35;
        const im = images.gato_2;
        const px = Math.round(256 - k * 80),
          yb = Math.round(236 + k * 96 - Math.sin(k * Math.PI) * 3);
        catInTree = (c) => c.drawImage(im, px, yb - im.height);
      } else floorItems.push({ y: 332, f: (c) => c.drawImage(images.gato_1, 178, 332 - images.gato_1.height + 1) });
    }
    if (train && train.front)
      floorItems.push({
        y: train.y + train.im.height,
        f: (c) => drawMaybeFlipped(c, train.im, train.x, train.y, false),
      });
    floorItems.sort((a, c) => a.y - c.y).forEach((e) => e.f(b));
    if (catInTree) catInTree(b);
    // whatever is in front of the lights erases those parts of the light layer
    if (L) {
      L.globalCompositeOperation = "destination-out";
      floorItems.forEach((e) => e.f(L));
      if (catInTree) catInTree(L);
      L.globalCompositeOperation = "source-over";
    }
    // middle crop for the screen
    if (x) {
      x.imageSmoothingEnabled = false;
      x.drawImage(sceneBuffer, (SCENE_W - W) >> 1, 0, W, H, 0, 0, W, H);
    }
    return bulbs.length;
  }

  /* ---------- stage: extended scene (wall and floor continue under the card), integer scale ---------- */
  // extensions: unlit ones for every room load gradually once the game opens; lit ones only for the most recent rooms
  const extImages = {},
    extLitImages = {},
    extLitOrder = [];
  let extVersion = 0,
    extPreloaded = false;
  function loadImage(src, cb) {
    const i = new Image();
    i.onload = () => cb(i);
    i.src = src;
  }
  function getExtImage(id) {
    if (!(id in extImages)) {
      extImages[id] = null;
      loadImage("assets/ext_" + id + ".png", (i) => {
        extImages[id] = i;
        extVersion++;
      });
    }
    return extImages[id];
  }
  function getExtLitImage(id) {
    if (!(id in extLitImages)) {
      extLitImages[id] = null;
      extLitOrder.push(id);
      while (extLitOrder.length > 2) delete extLitImages[extLitOrder.shift()];
      loadImage("assets/ext_" + id + "_luz.png", (i) => {
        if (id in extLitImages) {
          extLitImages[id] = i;
          extVersion++;
        }
      });
    }
    return extLitImages[id];
  }
  function preloadExtensions() {
    if (extPreloaded) return;
    extPreloaded = true;
    ROOMS.forEach((b, i) => setTimeout(() => getExtImage(b.id), 250 * i));
  }
  let extLayer = null,
    extLayerCtx = null,
    extLayerKey = "";
  let stage = null;
  function drawStage(t, opt) {
    if (!stage || stage.W !== stageCanvas.width || stage.H !== stageCanvas.height) layout();
    const g = stage,
      x = stageCtx,
      k = g.k;
    x.imageSmoothingEnabled = false;
    const id = gameState.sel.bg;
    if (!id) {
      drawVillage(t);
      return;
    }
    drawScene(null, SCENE_W, SCENE_H, t, opt);
    x.fillStyle = PALETTE.ink;
    x.fillRect(0, 0, g.W, g.H);
    preloadExtensions();
    const lv = opt.light || 0,
      base = getExtImage(id),
      lit = gameState.phase !== "build" || gameState.step >= 5 ? getExtLitImage(id) : null;
    if (!base) {
      // while the extension loads: the room edges are stretched, with no dark band
      const w = Math.round(SCENE_W * k),
        h = Math.round(SCENE_H * k);
      x.drawImage(sceneBuffer, 0, 0, 1, SCENE_H, 0, g.y0, g.x0, h);
      x.drawImage(sceneBuffer, SCENE_W - 1, 0, 1, SCENE_H, g.x0 + w, g.y0, g.W - g.x0 - w, h);
      x.drawImage(sceneBuffer, 0, SCENE_H - 1, SCENE_W, 1, 0, g.y0 + h, g.W, g.H - g.y0 - h);
      x.drawImage(sceneBuffer, 0, 0, SCENE_W, 1, 0, 0, g.W, g.y0);
    }
    if (base) {
      if (!extLayer) {
        [extLayer, extLayerCtx] = makeCanvas(EXT_W, EXT_H);
        extLayerCtx.imageSmoothingEnabled = false;
      }
      const key = id + "|" + (lit ? lv : 0) + "|" + extVersion;
      if (key !== extLayerKey) {
        drawWithLight(extLayerCtx, base, lit, lv);
        extLayerKey = key;
      }
      const a0 = Math.max(0, Math.floor(EXT_LEFT - g.x0 / k)),
        b0 = Math.max(0, Math.floor(EXT_TOP - g.y0 / k));
      const a1 = Math.min(EXT_W, Math.ceil(EXT_LEFT + (g.W - g.x0) / k)),
        b1 = Math.min(EXT_H, Math.ceil(EXT_TOP + (g.H - g.y0) / k));
      if (a1 > a0 && b1 > b0)
        x.drawImage(
          extLayer,
          a0,
          b0,
          a1 - a0,
          b1 - b0,
          Math.round(g.x0 + (a0 - EXT_LEFT) * k),
          Math.round(g.y0 + (b0 - EXT_TOP) * k),
          Math.round((a1 - a0) * k),
          Math.round((b1 - b0) * k),
        );
    }
    x.drawImage(
      sceneBuffer,
      0,
      0,
      SCENE_W,
      SCENE_H,
      g.x0,
      g.y0,
      Math.round(SCENE_W * k),
      Math.round(SCENE_H * k),
    );
    // when lighting up: the room darkens a little, the lights turn on and the edges get a vignette
    if (opt.dark > 0) {
      x.fillStyle = "rgba(19,0,0," + opt.dark.toFixed(3) + ")";
      x.fillRect(0, 0, g.W, g.H);
    }
    if (opt.vig > 0) {
      const cx = g.x0 + SCENE_DATA.cx * k,
        cy = g.y0 + 230 * k,
        r0 = Math.max(g.W, g.H) * 0.22,
        r1 = Math.hypot(Math.max(cx, g.W - cx), Math.max(cy, g.H - cy));
      const gr = x.createRadialGradient(cx, cy, r0, cx, cy, r1);
      gr.addColorStop(0, "rgba(19,0,0,0)");
      gr.addColorStop(0.55, "rgba(19,0,0," + (opt.vig * 0.35).toFixed(3) + ")");
      gr.addColorStop(1, "rgba(19,0,0," + opt.vig.toFixed(3) + ")");
      x.fillStyle = gr;
      x.fillRect(0, 0, g.W, g.H);
    }
    if (opt.layer)
      x.drawImage(
        lightLayer,
        0,
        0,
        SCENE_W,
        SCENE_H,
        g.x0,
        g.y0,
        Math.round(SCENE_W * k),
        Math.round(SCENE_H * k),
      );
  }
  /* scene step before picking one: the start-screen village fills the screen, as in the opening */
  function drawVillage(t) {
    const g = stage,
      x = stageCtx,
      W = g.W,
      H = g.H;
    x.imageSmoothingEnabled = false;
    let s, ox, oy;
    if (g.portrait) {
      s = g.k;
      ox = g.x0;
      oy = g.y0;
    } else {
      s = Math.max(W / SCENE_W, H / SCENE_H);
      ox = Math.round(Math.min(0, Math.max(W - SCENE_W * s, (g.cr + W) / 2 - SCENE_DATA.cx * s)));
      oy = Math.round((H - SCENE_H * s) * 0.62);
    }
    const aw = Math.round(SCENE_W * s),
      ah = Math.round(SCENE_H * s);
    x.fillStyle = PALETTE.noite;
    x.fillRect(0, 0, W, H);
    x.fillStyle = PALETTE.ceu;
    x.fillRect(0, oy + ah - 1, W, H - (oy + ah) + 1); // below the village: same color as its last row
    x.drawImage(images.bg_inicio, ox, oy, aw, ah);
    const fs = Math.max(5, Math.round(5 * s * 0.8));
    snowflakes.forEach((p) => {
      if (!reducedMotion) {
        p.y += p.v * 0.016;
        p.x += Math.sin(t + p.y * 10) * 0.0003;
        if (p.y > 1) {
          p.y = 0;
          p.x = Math.random();
        }
      }
      x.drawImage(images["floco_" + (p.k + 1)], (p.x * W) | 0, (p.y * H) | 0, fs, fs);
    });
  }

  /* ---------- start screen ---------- */
  const snowflakes = Array.from({ length: 120 }, () => ({
    x: Math.random(),
    y: Math.random(),
    v: 0.025 + Math.random() * 0.05,
    k: Math.random() < 0.6 ? 0 : Math.random() < 0.7 ? 1 : 2,
  }));
  let startLayout = null;
  function drawStartScreen(t) {
    const cv = $("startbg"),
      x = cv.getContext("2d");
    const W = cv.width,
      H = cv.height;
    x.imageSmoothingEnabled = false;
    if (!imagesReady) {
      x.fillStyle = PALETTE.noite;
      x.fillRect(0, 0, W, H);
      return;
    }
    // scale: covers the width without cropping the 360 px core; on portrait phones, fits the core to the width
    // portrait shows the middle 300 px (the whole logo fits); landscape covers the screen without cropping the 360 core
    let s = Math.max(W / SCENE_W, H / SCENE_H);
    s = Math.min(s, H > W ? W / 300 : W / 360);
    const aw = Math.round(SCENE_W * s),
      ah = Math.round(SCENE_H * s);
    const ox = Math.round((W - aw) / 2),
      oy = Math.max(0, Math.round((H - ah) * 0.62));
    const bg = images.bg_inicio;
    x.fillStyle = PALETTE.noite;
    x.fillRect(0, 0, W, oy + 1); // sky continues upward
    x.fillStyle = PALETTE.ceu;
    x.fillRect(0, oy + ah - 1, W, H - (oy + ah) + 1); // below the village: same color as its last row
    if (ox > 0) {
      x.fillStyle = PALETTE.noite;
      x.fillRect(0, oy, ox + 1, ah);
      x.fillRect(ox + aw - 1, oy, W - ox - aw + 1, ah);
    }
    x.drawImage(bg, ox, oy, aw, ah);
    const lg = images.logo,
      bt = images["botao_" + gameState.lang + (playPressed ? "_apertado" : "")] || images.botao_pt;
    const lx = ox + Math.round(((SCENE_W - lg.width) / 2) * s),
      ly = oy + Math.round(22 * s);
    x.drawImage(lg, lx, ly, Math.round(lg.width * s), Math.round(lg.height * s));
    const bx = ox + Math.round(((SCENE_W - bt.width) / 2) * s),
      by = oy + Math.round(184 * s);
    x.drawImage(bt, bx, by, Math.round(bt.width * s), Math.round(bt.height * s));
    startLayout = {
      bx,
      by,
      bw: Math.round(bt.width * s),
      bh: Math.round(bt.height * s),
      s,
      oy,
      ah,
      ly: ly + Math.round(lg.height * s),
    };
    snowflakes.forEach((p) => {
      if (!reducedMotion) {
        p.y += p.v * 0.016;
        p.x += Math.sin(t + p.y * 10) * 0.0003;
        if (p.y > 1) {
          p.y = 0;
          p.x = Math.random();
        }
      }
      const im = images["floco_" + (p.k + 1)];
      x.drawImage(
        im,
        (p.x * W) | 0,
        (p.y * H) | 0,
        Math.max(5, Math.round(5 * s * 0.8)),
        Math.max(5, Math.round(5 * s * 0.8)),
      );
    });
    placePlayButton();
  }
  let playPressed = false;
  function placePlayButton() {
    if (!startLayout) return;
    const dpr = window.devicePixelRatio || 1;
    const b = $("ctaBtn");
    const g = startLayout;
    b.style.left = g.bx / dpr + "px";
    b.style.top = g.by / dpr + "px";
    b.style.width = g.bw / dpr + "px";
    b.style.height = g.bh / dpr + "px";
    const tg = $("tagline");
    tg.style.top = g.ly / dpr + 6 + "px";
  }

  /* =========================================================
   DOM + LAYOUT
   ========================================================= */
  const $ = (id) => document.getElementById(id);
  const stageCanvas = $("scene"),
    stageCtx = stageCanvas.getContext("2d");
  function isPortrait() {
    return (innerHeight > innerWidth && innerWidth <= 1000) || (innerWidth <= 760 && innerHeight > 500);
  }
  function layout() {
    const dpr = window.devicePixelRatio || 1;
    if (gameState.screen === "start") {
      const cv = $("startbg");
      const W = Math.round(innerWidth * dpr),
        H = Math.round(innerHeight * dpr);
      if (cv.width !== W || cv.height !== H) {
        cv.width = W;
        cv.height = H;
      }
      cv.style.width = innerWidth + "px";
      cv.style.height = innerHeight + "px";
      return;
    }
    // the scene fills the screen at integer scale; the 360 px art core always stays clear of the card
    const W = Math.round(innerWidth * dpr),
      H = Math.round(innerHeight * dpr);
    if (stageCanvas.width !== W || stageCanvas.height !== H) {
      stageCanvas.width = W;
      stageCanvas.height = H;
    }
    stageCanvas.style.width = innerWidth + "px";
    stageCanvas.style.height = innerHeight + "px";
    const pn = $("panel");
    let k,
      x0,
      y0,
      cr = 0;
    if (isPortrait()) {
      const head = innerHeight < 700 ? 72 : 92;
      const maxH = innerHeight * 0.52 * dpr;
      k = Math.min(Math.floor(W / 360), Math.floor(maxH / 340));
      if (k < 1) k = Math.min(W / 360, maxH / 340);
      x0 = Math.round(W / 2 - SCENE_DATA.cx * k);
      y0 = Math.round(head * dpr);
      const topN = Math.round(head + (340 * k) / dpr);
      // on the result, the expanded card rises only enough to fit the full text and the buttons
      const topB =
        gameState.phase === "result"
          ? Math.min(topN, Math.round(innerHeight - resultNeed()))
          : Math.round(innerHeight * 0.2);
      pn.style.top = (gameState.cardBig ? Math.max(head + 8, topB) : topN) + "px";
      if (gameState.cardOff) {
        k = Math.min(Math.floor(W / 310), Math.floor((H - head * dpr) / 360));
        if (k < 1) k = Math.min(W / 310, (H - head * dpr) / 360);
        x0 = Math.round(W / 2 - SCENE_DATA.cx * k);
        y0 = Math.round(head * dpr + (H - head * dpr - 360 * k) / 2);
      }
    } else {
      pn.style.top = "";
      cr = gameState.cardOff ? 0 : Math.round((pn.offsetLeft + pn.offsetWidth + 12) * dpr);
      const free = W - cr;
      // only the part of the art with the tree, gifts and pets (x 165..475) must stay clear of the card
      k = Math.floor(H / 360);
      while (k > 1 && free < 310 * k) k--;
      if (free < 310 * k) k = Math.max(0.5, free / 310);
      x0 = Math.round(cr + free / 2 - SCENE_DATA.cx * k);
      x0 = Math.min(Math.max(x0, Math.round(cr - 165 * k)), Math.round(W - 475 * k));
      y0 = Math.round((H - 360 * k) / 2);
    }
    stage = { W, H, k, x0, y0, cr, portrait: isPortrait() };
    placeCardToggle();
  }
  // height the result needs with the full text (measures the whole text and keeps it as the minimum height)
  function resultNeed() {
    const box = $("resultBox"),
      p = $("ptext");
    if (!box || !p || !gameState.result) return innerHeight * 0.8;
    const typedTx = p.dataset.n;
    p.style.minHeight = "";
    p.textContent = STYLE_TEXTS[gameState.result.style][gameState.lang];
    const ph = p.offsetHeight;
    p.style.minHeight = ph + "px";
    p.dataset.n = "";
    p.dataset.n = typedTx;
    updateTypedText(true);
    const cs = getComputedStyle(box);
    let h = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    const kids = [...box.children];
    kids.forEach((c) => {
      h +=
        c.offsetHeight +
        (c.classList.contains("actions") ? 0 : parseFloat(getComputedStyle(c).marginTop) || 0);
    });
    return h + (parseFloat(cs.rowGap) || 0) * (kids.length - 1) + 2;
  }
  // hide/show card button: attached to the card edge while the card is visible
  function placeCardToggle() {
    const b = $("cardToggle"),
      ex = $("cardExpand");
    if (!b) return;
    if (gameState.cardOff || gameState.screen !== "game") {
      b.style.left = "";
      b.style.top = "";
      if (ex) {
        ex.style.left = "";
        ex.style.top = "";
      }
      return;
    }
    const p = $("panel"),
      l = p.offsetLeft,
      t = p.offsetTop,
      w = p.offsetWidth; // without the animation offset
    if (isPortrait()) {
      const top = Math.round((parseFloat(p.style.top) || t) + 10); // phone: top-right corner of the card
      b.style.left = Math.round(l + w - 14 - 36) + "px";
      b.style.top = top + "px";
      if (ex) {
        ex.style.left = Math.round(l + w - 14 - 36 - 8 - 36) + "px";
        ex.style.top = top + "px";
      }
    } else {
      b.style.left = Math.round(l + w - 20) + "px";
      b.style.top = Math.round(t + 22) + "px";
    }
  }
  addEventListener("resize", layout);

  /* ---------- sound ---------- */
  let audioCtx = null;
  function initAudio() {
    if (!gameState.sound) return null;
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) {
      audioCtx = null;
    }
    return audioCtx;
  }
  // bell: inharmonic partials (like a real bell) with long, staggered decays
  function playBell(freq, vol = 0.05, when = 0, len = 1.4) {
    const a = initAudio();
    if (!a) return;
    const t = a.currentTime + when;
    [
      [1, 1, 1],
      [2.0, 0.55, 0.7],
      [2.76, 0.35, 0.5],
      [5.4, 0.22, 0.3],
      [8.93, 0.12, 0.18],
    ].forEach(([r, amp, dec]) => {
      const o = a.createOscillator(),
        g = a.createGain();
      o.type = "sine";
      o.frequency.value = freq * r * (1 + (Math.random() - 0.5) * 0.004);
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vol * amp, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + len * dec);
      o.connect(g).connect(a.destination);
      o.start(t);
      o.stop(t + len * dec + 0.05);
    });
  }
  const BELL_NOTES = [1047, 1175, 1319, 1568, 1760, 2093];
  const playPlink = () => playBell(BELL_NOTES[Math.floor(Math.random() * BELL_NOTES.length)], 0.035, 0, 1.2);
  const playBlip = () => playBell(2637, 0.008, 0, 0.25);
  function playJingle() {
    const N = { E: 1319, G: 1568, C: 1047, D: 1175 };
    const seq = "E E E - E E E - E G C D E".split(" ");
    let w = 0;
    seq.forEach((n) => {
      if (n !== "-") playBell(N[n], 0.04, w, 1.1);
      w += n === "-" ? 0.14 : 0.2;
    });
  }

  /* ---------- toast ---------- */
  let toastTimer = 0;
  function showToast(msg) {
    const el = $("toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (el.hidden = true), 3200);
  }

  /* =========================================================
   THUMBNAILS
   ========================================================= */
  const thumbCache = {};
  function makeThumb(kind, id) {
    const key = kind + id;
    if (thumbCache[key]) return thumbCache[key];
    let c;
    const thumbCanvas = (w, h, ims) => {
      const [cc, x] = makeCanvas(w, h);
      x.imageSmoothingEnabled = false;
      ims.forEach(([im, dx, dy]) => {
        if (im) x.drawImage(im, dx, dy);
      });
      return cc;
    };
    if (kind === "bg") {
      const [cc, x] = makeCanvas(128, 72);
      x.imageSmoothingEnabled = true;
      x.drawImage(images["bg_" + id], 0, 0, 640, 360, 0, 0, 128, 72);
      c = cc;
    } else if (kind === "tree") {
      const im = images["tree_" + id];
      c = thumbCanvas(im.width, im.height, [[im, 0, 0]]);
    } else if (kind === "orn") {
      const o = ORNAMENTS.find((q) => q.id === id);
      const im = images[o.vars[0]] || images[o.id];
      c = thumbCanvas(28, 28, [[im, (28 - im.width) >> 1, (28 - im.height) >> 1]]);
    } else if (kind === "top") {
      if (id === "none") {
        const [cc, x] = makeCanvas(40, 40);
        fillPixelRect(x, PALETTE.verde, 8, 20, 24, 1);
        c = cc;
      } else {
        const im = images[id];
        c = thumbCanvas(44, 44, [[im, (44 - im.width) >> 1, (44 - im.height) >> 1]]);
      }
    } else if (kind === "light") {
      const L = LIGHT_STRINGS.find((l) => l.id === id);
      const [cc, x] = makeCanvas(24, 12);
      fillPixelRect(x, PALETTE.evergreen, 0, 5, 24, 1);
      for (let i = 0; i < 5; i++) {
        const px = 2 + i * 5,
          py = 4 + (i % 2);
        x.fillStyle = L.cols[i % L.cols.length];
        x.globalAlpha = 0.35;
        x.fillRect(px - 1, py - 1, 4, 4);
        x.globalAlpha = 1;
        x.fillRect(px, py, 2, 2);
        x.fillStyle = PALETTE.branco;
        x.fillRect(px, py, 1, 1);
      }
      c = cc;
    } else if (kind === "extra") {
      const g1 = images.presente_classico_3,
        g2 = images.presente_classico_1;
      if (id === "e_gift")
        c = thumbCanvas(56, 34, [
          [g1, 6, 34 - g1.height],
          [g2, 6 + g1.width - 6, 34 - g2.height],
        ]);
      if (id === "e_train") c = thumbCanvas(70, 34, [[images.trem_1, 2, 2]]);
      if (id === "e_dog") c = thumbCanvas(66, 66, [[images.cachorro_1, 1, 1]]);
      if (id === "e_cat") c = thumbCanvas(54, 56, [[images.gato_1, 1, 1]]);
    }
    return (thumbCache[key] = c);
  }

  /* =========================================================
   STEPS UI
   ========================================================= */
  const STEPS = [
    { key: "bg", kind: "bg", list: () => ROOMS, single: true, required: true, wide: true },
    { key: "tree", kind: "tree", list: () => TREES, single: true, required: true },
    {
      key: "orn",
      kind: "orn",
      group: "a",
      list: () => ORNAMENTS_IN_ORDER.filter((o) => ["bolas", "lacos", "naturais"].includes(o.cat)),
      max: 4,
    },
    {
      key: "orn",
      kind: "orn",
      group: "b",
      list: () => ORNAMENTS_IN_ORDER.filter((o) => ["figuras", "ornamentos"].includes(o.cat)),
      max: 4,
    },
    { key: "top", kind: "top", list: () => TOPPERS, single: true },
    { key: "lights", kind: "light", list: () => LIGHT_STRINGS, max: MAX_PICKS.lights },
    { key: "extras", kind: "extra", list: () => EXTRAS, max: 4 },
  ];
  const uiText = () => UI_TEXTS[gameState.lang];
  function renderStep() {
    const st = STEPS[gameState.step],
      u = uiText();
    $("stepLabel").textContent = u.step(gameState.step + 1);
    $("stepTitle").textContent = u.steps[gameState.step];
    $("stepHint").textContent = u.hints[gameState.step];
    [...$("progress").children].forEach((el, i) => {
      el.className = i < gameState.step ? "done" : i === gameState.step ? "now" : "";
    });
    const cnt = $("stepCount");
    cnt.textContent = st.max ? `${countPicks(st)}/${st.max}` : "";
    const box = $("options");
    box.innerHTML = "";
    let lastCat = null;
    st.list().forEach((item) => {
      if (item.cat && item.cat !== lastCat) {
        lastCat = item.cat;
        const h = document.createElement("h3");
        h.className = "cat-h";
        h.textContent = ORNAMENT_CATEGORIES.find((c) => c[0] === item.cat)[1][gameState.lang];
        box.appendChild(h);
      }
      const b = document.createElement("button");
      b.type = "button";
      b.className = "opt k-" + st.kind + (st.wide ? " wide" : "");
      b.id = "opt-" + item.id;
      const on = st.single ? gameState.sel[st.key] === item.id : gameState.sel[st.key].includes(item.id);
      b.setAttribute("aria-pressed", on ? "true" : "false");
      const cv = document.createElement("canvas");
      const tc = makeThumb(st.kind, item.id);
      cv.width = tc.width;
      cv.height = tc.height;
      const cx = cv.getContext("2d");
      cx.imageSmoothingEnabled = false;
      cx.drawImage(tc, 0, 0);
      if (st.kind === "bg") cv.style.imageRendering = "auto";
      const sp = document.createElement("span");
      sp.textContent = item.name[gameState.lang];
      b.append(cv, sp);
      b.addEventListener("click", () => togglePick(st, item.id));
      box.appendChild(b);
    });
    $("backBtn").textContent = u.back;
    $("backBtn").style.visibility = gameState.step === 0 ? "hidden" : "visible";
    $("nextBtn").textContent = gameState.step === STEPS.length - 1 ? u.light : u.next;
    $("nextBtn").disabled = !!(st.required && !gameState.sel[st.key]);
    if (gameState.step === STEPS.length - 1) $("nextBtn").className = "btn red";
    else $("nextBtn").className = "btn primary";
  }
  function countPicks(st) {
    const arr = gameState.sel[st.key];
    return st.group ? arr.filter((id) => st.list().some((o) => o.id === id)).length : arr.length;
  }
  function togglePick(st, id) {
    initAudio();
    const sel = gameState.sel;
    if (st.single) {
      sel[st.key] = sel[st.key] === id && !st.required ? null : id;
      playPlink();
    } else {
      const arr = sel[st.key];
      const i = arr.indexOf(id);
      if (i >= 0) arr.splice(i, 1);
      else {
        if (countPicks(st) >= st.max) {
          const c = $("stepCount");
          c.classList.remove("shake");
          void c.offsetWidth;
          c.classList.add("shake");
          playBell(330, 0.03, 0, 0.4);
          return;
        }
        arr.push(id);
        playPlink();
      }
    }
    renderStep();
  }
  $("backBtn").addEventListener("click", () => {
    if (gameState.step > 0) {
      gameState.step--;
      renderStep();
    }
  });
  $("nextBtn").addEventListener("click", () => {
    initAudio();
    if (gameState.step < STEPS.length - 1) {
      gameState.step++;
      renderStep();
      $("options").scrollTop = 0;
      if (isPortrait()) window.scrollTo({ top: 0, behavior: "smooth" });
    } else startReveal();
  });

  /* =========================================================
   SCORING
   ========================================================= */
  function computeStyle(sel) {
    const pts = {};
    const add = (tags) => {
      for (const k in tags) pts[k] = (pts[k] || 0) + tags[k];
    };
    const bg = ROOMS.find((b) => b.id === sel.bg);
    if (bg) add(bg.tags);
    sel.orn.forEach((id) => add(ORNAMENTS.find((o) => o.id === id).tags));
    const top = TOPPERS.find((q) => q.id === sel.top);
    if (top) add(top.tags);
    sel.lights.forEach((id) => add(LIGHT_STRINGS.find((l) => l.id === id).tags));
    const items =
      sel.orn.length + (sel.top && sel.top !== "none" ? 1 : 0) + sel.lights.length + sel.extras.length;
    const total = Object.values(pts).reduce((a, b) => a + b, 0) || 1;
    const sorted = STYLE_IDS.map((k) => [k, pts[k] || 0]).sort((a, b) => b[1] - a[1]);
    if (items <= 3) return { style: "min", pts, items, total };
    const strong = sorted.filter(([, v]) => v >= 2).length;
    // Maximalist: 7+ ornament types, 6+ styles with 2+ points and no style with 22% or more of the points (extras don't count)
    if (sel.orn.length >= 7 && strong >= 6 && sorted[0][1] / total < 0.22)
      return { style: "max", pts, items, total };
    const best = sorted[0][1];
    const tied = sorted.filter(([, v]) => v === best).map(([k]) => k);
    // tie-break order: background, tree (its matching styles), topper, lights, then the fixed style order
    const pri = [];
    if (bg) pri.push(Object.keys(bg.tags)[0]);
    const tr = TREES.find((q) => q.id === sel.tree);
    if (tr) {
      const m = tied.filter((k) => tr.fit.includes(k));
      if (m.length === 1) pri.push(m[0]);
    }
    if (top) pri.push(...Object.keys(top.tags));
    sel.lights.forEach((id) => pri.push(...Object.keys(LIGHT_STRINGS.find((l) => l.id === id).tags)));
    const rank = (k) => {
      const i = pri.indexOf(k);
      return i < 0 ? 100 + STYLE_IDS.indexOf(k) : i;
    };
    const ord = tied.slice().sort((a, b) => rank(a) - rank(b));
    const style = ord[0];
    let touch = null;
    if (ord.length > 1) touch = ord[1];
    else {
      const second = sorted.find(([k]) => k !== style);
      if (second && second[1] / total >= 0.25) touch = second[0];
    }
    return { style, touch, pts, items, total };
  }

  /* =========================================================
   REVEAL + RESULT
   ========================================================= */
  let lastLitBulb = 0,
    typedChars = 0,
    typingStartedAt = 0;
  function startReveal() {
    gameState.result = computeStyle(gameState.sel);
    gameState.phase = "reveal";
    gameState.t0 = performance.now() / 1000;
    lastLitBulb = 0;
    typedChars = 0;
    $("buildView").hidden = true;
    $("buildView").style.display = "none";
    $("resultView").hidden = false;
    $("resultView").style.display = "contents";
    $("resultBox").innerHTML = "";
    const w = document.createElement("p");
    w.className = "waiting";
    w.textContent = uiText().lighting;
    $("resultBox").appendChild(w);
    if (isPortrait()) window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function styleTitle(r, lang) {
    const u = UI_TEXTS[lang];
    return u.styleT(STYLE_NAMES[r.style][lang]);
  }
  function renderResult() {
    const u = uiText(),
      r = gameState.result,
      box = $("resultBox");
    box.innerHTML = "";
    const e = document.createElement("div");
    e.className = "eyebrow";
    e.textContent = u.eyebrow;
    const h = document.createElement("h2");
    h.className = "stylename";
    h.textContent = styleTitle(r, gameState.lang);
    box.append(e, h);
    if (r.touch) {
      const tc = document.createElement("div");
      tc.className = "touch";
      tc.textContent = u.touch(STYLE_NAMES[r.touch][gameState.lang]);
      box.appendChild(tc);
    }
    const p = document.createElement("p");
    p.className = "ptext";
    p.id = "ptext";
    box.appendChild(p);
    const acts = document.createElement("div");
    acts.className = "actions";
    const b1 = document.createElement("button");
    b1.className = "btn primary";
    b1.type = "button";
    b1.id = "saveBtn";
    b1.textContent = u.save;
    b1.addEventListener("click", saveImage);
    const b2 = document.createElement("button");
    b2.className = "btn ghost";
    b2.type = "button";
    b2.id = "shareBtn";
    b2.textContent = u.share;
    b2.addEventListener("click", share);
    const b3 = document.createElement("button");
    b3.className = "btn ghost";
    b3.type = "button";
    b3.id = "againBtn";
    b3.textContent = u.again;
    b3.addEventListener("click", restart);
    acts.append(b1, b2, b3);
    box.appendChild(acts);
    updateTypedText(true);
  }
  function updateTypedText(force) {
    const p = $("ptext");
    if (!p) return;
    const full = STYLE_TEXTS[gameState.result.style][gameState.lang];
    const n = Math.min(full.length, typedChars);
    if (!force && p.dataset.n == String(n)) return;
    p.dataset.n = n;
    p.textContent = full.slice(0, n);
    if (n < full.length) {
      const c = document.createElement("span");
      c.className = "cursor";
      p.appendChild(c);
    }
  }
  function restart() {
    gameState.sel = { bg: null, tree: null, orn: [], top: null, lights: [], extras: [] };
    gameState.step = 0;
    gameState.phase = "build";
    gameState.result = null;
    $("resultView").hidden = true;
    $("resultView").style.display = "none";
    $("buildView").hidden = false;
    $("buildView").style.display = "contents";
    renderStep();
  }

  /* ---------- share image ---------- */
  async function buildShareImage() {
    try {
      await Promise.all([
        document.fonts.load('40px "Press Start 2P"'),
        document.fonts.load('500 28px "IBM Plex Mono"'),
      ]);
    } catch (e) {}
    const [sc, sxx] = makeCanvas(360, 360);
    drawScene(sxx, 360, 360, 4.2, { light: 16, still: true, topGlow: 1 });
    const [c, x] = makeCanvas(1080, 1350);
    x.imageSmoothingEnabled = false;
    fillPixelRect(x, PALETTE.noite, 0, 0, 1080, 1350);
    fillPixelRect(x, "#873600", 168, 44, 744, 744);
    fillPixelRect(x, "#540800", 174, 50, 732, 732);
    x.drawImage(sc, 0, 0, 360, 360, 180, 56, 720, 720);
    const r = gameState.result,
      u = uiText();
    x.textAlign = "center";
    x.textBaseline = "alphabetic";
    x.font = '40px "Press Start 2P", monospace';
    x.fillStyle = "#130000";
    const title = styleTitle(r, gameState.lang);
    x.fillText(title, 540, 886);
    x.fillStyle = "#CBA046";
    x.fillText(title, 540, 880);
    let y = 934;
    if (r.touch) {
      x.font = '24px "Press Start 2P", monospace';
      x.fillStyle = "#F8DFB7";
      x.fillText(u.touch(STYLE_NAMES[r.touch][gameState.lang]), 540, y);
      y += 46;
    } else y += 6;
    x.font = '500 27px "IBM Plex Mono", monospace';
    x.fillStyle = "#FFFFFF";
    const words = STYLE_TEXTS[r.style][gameState.lang].split(" ");
    let line = "";
    const lines = [];
    words.forEach((w) => {
      const t = line ? line + " " + w : w;
      if (x.measureText(t).width > 880) {
        lines.push(line);
        line = w;
      } else line = t;
    });
    if (line) lines.push(line);
    lines.slice(0, 5).forEach((l, i) => x.fillText(l, 540, y + i * 40));
    x.font = '16px "Press Start 2P", monospace';
    x.fillStyle = "#CBCBCB";
    x.fillText("CHRISTMAS TREE SIMULATOR", 540, 1296);
    x.font = '13px "Press Start 2P", monospace';
    x.fillStyle = "#85828A";
    x.fillText("oknatalia.github.io/christmas-tree-simulator", 540, 1328);
    return new Promise((res) => c.toBlob((b) => res(b), "image/png"));
  }
  let downloadsApi = null;
  (async () => {
    try {
      downloadsApi = window.claude && window.claude.use ? await window.claude.use("downloads") : null;
    } catch (e) {
      downloadsApi = null;
    }
  })();
  async function saveImage() {
    const b = await buildShareImage();
    const name = `christmas-tree-${STYLE_NAMES[gameState.result.style].en.toLowerCase()}.png`;
    if (downloadsApi) {
      try {
        await downloadsApi.save({ filename: name, data: b });
        showToast(uiText().saved);
        return;
      } catch (e) {
        if (e && e.code === "declined") {
          showToast(uiText().declined);
          return;
        }
      }
    }
    showImage(b);
  }
  function showImage(blob) {
    const url = URL.createObjectURL(blob);
    const m = document.createElement("div");
    m.className = "modal";
    m.setAttribute("role", "dialog");
    const inner = document.createElement("div");
    inner.className = "modal-in";
    const img = new Image();
    img.src = url;
    img.alt = uiText().scene;
    const p = document.createElement("p");
    p.textContent = uiText().holdSave;
    const close = document.createElement("button");
    close.className = "btn ghost";
    close.type = "button";
    close.textContent = uiText().close;
    close.style.flex = "0 0 auto";
    close.style.padding = "12px 24px";
    close.addEventListener("click", () => {
      m.remove();
      URL.revokeObjectURL(url);
    });
    inner.append(img, p, close);
    m.appendChild(inner);
    document.body.appendChild(m);
    close.focus();
  }
  const SITE_URL = "https://oknatalia.github.io/christmas-tree-simulator/";
  async function share() {
    const r = gameState.result;
    const text = uiText().shareText(styleTitle(r, gameState.lang)) + " " + SITE_URL;
    try {
      if (navigator.share) {
        const b = await buildShareImage();
        const f = new File([b], "christmas-tree.png", { type: "image/png" });
        const data =
          navigator.canShare && navigator.canShare({ files: [f] }) ? { files: [f], text } : { text };
        await navigator.share(data);
        return;
      }
    } catch (e) {
      if (e && e.name === "AbortError") return;
    }
    try {
      await navigator.clipboard.writeText(text);
      showToast(uiText().copied);
    } catch (e) {
      showToast(text);
    }
  }

  /* =========================================================
   LANGUAGE + SCREENS
   ========================================================= */
  function applyLanguage() {
    const u = uiText();
    document.documentElement.lang = gameState.lang === "pt" ? "pt-BR" : gameState.lang;
    $("tagline").textContent = u.tag;
    $("ctaBtn").textContent = u.cta;
    ["langStart", "langChip"].forEach((id) => {
      const el = $(id);
      if (!el.options.length)
        LANGUAGES.forEach(([k, label]) => {
          const o = document.createElement("option");
          o.value = k;
          o.textContent = label;
          o.lang = k;
          el.appendChild(o);
        });
      el.value = gameState.lang;
    });
    $("soundChip").textContent = gameState.sound ? u.soundOn : u.soundOff;
    stageCanvas.setAttribute("aria-label", u.scene);
    if (gameState.screen === "game") {
      if (gameState.phase === "result") renderResult();
      else if (gameState.phase === "build") renderStep();
      else {
        const w = $("resultBox").querySelector(".waiting");
        if (w) w.textContent = u.lighting;
      }
    }
  }
  function setLanguage(k) {
    gameState.lang = k;
    storage.set("cts-lang", k);
    playBlip();
    applyLanguage();
  }
  ["langStart", "langChip"].forEach((id) =>
    $(id).addEventListener("change", (e) => setLanguage(e.target.value)),
  );
  $("soundChip").addEventListener("click", () => {
    gameState.sound = !gameState.sound;
    storage.set("cts-sound", gameState.sound ? "on" : "off");
    applyLanguage();
    if (gameState.sound) playPlink();
  });
  $("ctaBtn").addEventListener("pointerdown", () => {
    playPressed = true;
  });
  ["pointerup", "pointerleave", "pointercancel"].forEach((ev) =>
    $("ctaBtn").addEventListener(ev, () => {
      playPressed = false;
    }),
  );
  $("ctaBtn").addEventListener("click", async () => {
    initAudio();
    playPlink();
    await imagesLoaded;
    gameState.screen = "game";
    $("start").hidden = true;
    $("game").hidden = false;
    layout();
    renderStep();
  });

  /* =========================================================
   LOOP
   ========================================================= */
  function drawFrame(ms) {
    const t = ms / 1000;
    if (gameState.screen === "start") drawStartScreen(t);
    else {
      let opt = { light: 0 };
      if (gameState.phase === "reveal" || gameState.phase === "result") {
        const e = t - gameState.t0;
        const total = listBulbs(gameState.sel).length;
        const p = Math.max(0, Math.min(1, (e - 0.6) / 2.2));
        const lit = gameState.phase === "result" ? total : Math.floor(p * total);
        if (gameState.phase === "reveal") {
          for (let i = lastLitBulb; i < lit; i++) if (i % 2 === 0) playPlink();
          lastLitBulb = lit;
        }
        opt = { lit, topGlow: e > 2.9 ? Math.min(1, (e - 2.9) / 0.5) : 0 };
        if (gameState.phase === "reveal" && e > 3.3) {
          gameState.phase = "result";
          typedChars = reducedMotion ? 9999 : 0;
          typingStartedAt = t;
          renderResult();
          if (gameState.sel.lights.includes("l_col")) playJingle();
          else {
            playBell(1568, 0.05, 0, 2);
            playBell(2093, 0.03, 0.12, 2);
          }
        }
        if (gameState.phase === "result" && gameState.result) {
          const full = STYLE_TEXTS[gameState.result.style][gameState.lang].length;
          if (typedChars < full) {
            const n = Math.floor((t - typingStartedAt) * 38);
            if (n > typedChars) {
              if (n % 3 === 0) playBlip();
              typedChars = n;
              updateTypedText();
            }
          }
        }
      }
      if (gameState.phase !== "build") {
        const e = t - gameState.t0,
          cl = (v) => Math.max(0, Math.min(1, v));
        const up = cl((e - 1.2) / 1.6);
        opt.light = Math.floor(up * 16);
        opt.dark = 0.42 * cl(e / 0.5) * (1 - up);
        opt.vig = 0.6 * up;
        opt.layer = true;
      }
      drawStage(t, opt);
    }
    requestAnimationFrame(drawFrame);
  }
  const CARD_TOGGLE_TEXTS = {
    pt: ["Esconder opções", "Opções", "Expandir", "Recolher"],
    en: ["Hide options", "Options", "Expand", "Collapse"],
    es: ["Ocultar opciones", "Opciones", "Expandir", "Contraer"],
  };
  // collapsed card: the button shows the card title (the current step or the result style)
  function cardTitle() {
    const u = uiText();
    if (gameState.phase === "build") return u.steps[gameState.step];
    if (gameState.phase === "result" && gameState.result) return styleTitle(gameState.result, gameState.lang);
    return u.lighting;
  }
  function updateCardToggleText() {
    const t = CARD_TOGGLE_TEXTS[gameState.lang] || CARD_TOGGLE_TEXTS.pt,
      b = $("cardToggle"),
      nome = cardTitle();
    $("cardToggleTx").textContent = nome;
    const lbl = gameState.cardOff ? t[1] + ": " + nome : t[0];
    b.setAttribute("aria-label", lbl);
    b.title = lbl;
    const ex = $("cardExpand");
    if (ex) {
      const le = gameState.cardBig ? t[3] : t[2];
      ex.setAttribute("aria-label", le);
      ex.title = le;
      ex.setAttribute("aria-expanded", String(!!gameState.cardBig));
    }
  }
  gameState.cardOff = false;
  gameState.cardBig = false;
  // three heights on phones: hidden, normal and expanded; on desktop, only shown/hidden
  function setCardState(st) {
    gameState.cardOff = st === "off";
    gameState.cardBig = st === "big" && isPortrait();
    $("game").classList.toggle("card-off", gameState.cardOff);
    $("game").classList.toggle("card-big", gameState.cardBig);
    $("cardToggle").setAttribute("aria-expanded", String(!gameState.cardOff));
    $("panel").inert = gameState.cardOff;
    updateCardToggleText();
    layout();
  }
  let ignoreNextToggleClick = false;
  $("cardToggle").addEventListener("click", () => {
    if (ignoreNextToggleClick) {
      ignoreNextToggleClick = false;
      return;
    }
    setCardState(gameState.cardOff ? "normal" : "off");
  });
  $("cardExpand").addEventListener("click", () => {
    setCardState(gameState.cardBig ? "normal" : "big");
  });
  // dragging the sheet on phones: up expands, down collapses (like a modal)
  (() => {
    const pn = $("panel"),
      tg = $("cardToggle");
    let y0 = null,
      dy = 0,
      moved = false;
    const down = (e) => {
      if (!isPortrait()) return;
      y0 = e.clientY;
      dy = 0;
      moved = false;
      pn.style.transition = "none";
      tg.style.transition = "none";
    };
    const mv = (e) => {
      if (y0 == null) return;
      dy = e.clientY - y0;
      if (Math.abs(dy) > 8) moved = true;
      if (!moved || gameState.cardOff) return;
      const d = Math.max(dy, -(pn.offsetTop - 70));
      pn.style.transform = "translateY(" + d + "px)";
      tg.style.transform = "translateY(" + d + "px)";
      e.preventDefault();
    };
    const up = () => {
      if (y0 == null) return;
      y0 = null;
      pn.style.transition = "";
      tg.style.transition = "";
      pn.style.transform = "";
      tg.style.transform = "";
      if (!moved) return;
      ignoreNextToggleClick = true;
      setTimeout(() => {
        ignoreNextToggleClick = false;
      }, 350);
      if (gameState.cardOff) {
        if (dy < -30) setCardState("normal");
        return;
      }
      if (dy > 70) setCardState(gameState.cardBig ? "normal" : "off");
      else if (dy < -50) setCardState("big");
    };
    [tg, pn.querySelector(".phead"), $("resultBox")].forEach((el) => {
      el.addEventListener("pointerdown", (e) => {
        if (el.id === "resultBox" && (el.scrollTop > 0 || e.target.closest("button"))) return;
        down(e);
      });
    });
    addEventListener("pointermove", mv, { passive: false });
    addEventListener("pointerup", up);
    addEventListener("pointercancel", up);
  })();
  const baseRenderStep = renderStep;
  renderStep = function () {
    baseRenderStep();
    updateCardToggleText();
  };
  const baseRenderResult = renderResult;
  renderResult = function () {
    baseRenderResult();
    updateCardToggleText();
    layout();
  };
  const baseApplyLanguage = applyLanguage;
  applyLanguage = function () {
    baseApplyLanguage();
    [...$("langChip").options].forEach((o) => {
      o.textContent = o.value.toUpperCase();
    });
    updateCardToggleText();
  };
  // usage analytics (GoatCounter: counts only on the published site, no cookies or personal data)
  // events wait in a queue until the GoatCounter script (loaded async) is ready
  const trackQueue = [];
  let trackTries = 0;
  function flushTrack() {
    const g = window.goatcounter;
    if (g && g.count) {
      while (trackQueue.length) {
        const n = trackQueue.shift();
        try {
          g.count({ path: n, title: n, event: true });
        } catch (e) {}
      }
      return;
    }
    if (trackTries++ < 40) setTimeout(flushTrack, 500);
  }
  function track(n) {
    trackQueue.push(n);
    flushTrack();
  }
  // event names use each item's English name, e.g. "scene/game-room", "ornament/capybara"
  const slug = (t) =>
    t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  const enName = (list, id) => {
    const it = list.find((o) => o.id === id);
    return it ? slug(it.name.en) : id;
  };
  // device, operating system and browser, read from the user agent once per visit
  function visitorInfo() {
    const ua = navigator.userAgent,
      touch = navigator.maxTouchPoints || 0;
    const iPad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1);
    const device =
      iPad || /Tablet/.test(ua) || (/Android/.test(ua) && !/Mobile/.test(ua))
        ? "tablet"
        : /Mobi|iPhone|iPod|Android/.test(ua)
          ? "mobile"
          : "desktop";
    const os =
      /iPhone|iPod/.test(ua) || iPad
        ? "ios"
        : /Android/.test(ua)
          ? "android"
          : /Windows/.test(ua)
            ? "windows"
            : /CrOS/.test(ua)
              ? "chromeos"
              : /Macintosh|Mac OS X/.test(ua)
                ? "macos"
                : /Linux/.test(ua)
                  ? "linux"
                  : "other";
    const browser = /LinkedInApp/.test(ua)
      ? "linkedin-app"
      : /FBAN|FBAV/.test(ua)
        ? "facebook-app"
        : /Instagram/.test(ua)
          ? "instagram-app"
          : /SamsungBrowser/.test(ua)
            ? "samsung-internet"
            : /EdgA?\/|EdgiOS/.test(ua)
              ? "edge"
              : /OPR\/|Opera/.test(ua)
                ? "opera"
                : /FxiOS|Firefox\//.test(ua)
                  ? "firefox"
                  : /CriOS|Chrome\//.test(ua)
                    ? "chrome"
                    : /Safari\//.test(ua)
                      ? "safari"
                      : "other";
    return { device, os, browser };
  }
  {
    const v = visitorInfo();
    ["device/" + v.device, "os/" + v.os, "browser/" + v.browser, "language/" + gameState.lang].forEach(track);
  }
  ["langStart", "langChip"].forEach((id) =>
    $(id).addEventListener("change", () => track("language-changed/" + gameState.lang)),
  );
  $("soundChip").addEventListener("click", () => track("sound/" + (gameState.sound ? "on" : "off")));
  $("ctaBtn").addEventListener("click", () => track("started"));
  const _startReveal = startReveal;
  startReveal = function () {
    _startReveal();
    const s = gameState.sel;
    [
      "lit-tree",
      "played-in/" + gameState.lang,
      "style/" + slug(STYLE_NAMES[gameState.result.style].en),
      "scene/" + enName(ROOMS, s.bg),
      "tree/" + enName(TREES, s.tree),
      "topper/" + (s.top && s.top !== "none" ? enName(TOPPERS, s.top) : "none"),
    ].forEach(track);
    s.orn.forEach((o) => track("ornament/" + enName(ORNAMENTS_IN_ORDER, o)));
    s.lights.forEach((l) => track("lights/" + enName(LIGHT_STRINGS, l)));
    s.extras.forEach((e) => track("extra/" + enName(EXTRAS, e)));
  };
  const _saveImage = saveImage;
  saveImage = function () {
    track("saved-image");
    return _saveImage();
  };
  const _share = share;
  share = function () {
    track("shared");
    return _share();
  };
  const _restart = restart;
  restart = function () {
    track("played-again");
    _restart();
  };
  applyLanguage();
  layout();
  requestAnimationFrame(drawFrame);
  window.__cts = { S: gameState, score: computeStyle, buildImage: buildShareImage }; // for testing
})();
