import {
  GAMES,
  thumbFor,
  type Game,
} from "./games";

export type { Game };

export const encodePath = (path: string) => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return path
    .split("/")
    .map((segment) => {
      if (!segment) return "";
      try {
        return encodeURIComponent(decodeURIComponent(segment));
      } catch {
        return encodeURIComponent(segment);
      }
    })
    .join("/");
};

/** Safe CSS background url for paths with spaces, &, and curly quotes */
export const cssUrl = (path: string) => `url(${JSON.stringify(encodePath(path))})`;

export const BRAND = {
  name: "Game Rush",
  short: "GR",
  tagline: "Your rush.",
  domain: "gamerush.games",
  logo: "/GameRush.png",
} as const;

const findGame = (name: string) => {
  const norm = (s: string) =>
    s
      .toLowerCase()
      .replace(/[\u2018\u2019\u201A\u201B']/g, "'")
      .replace(/\s+/g, " ")
      .trim();
  const key = norm(name);
  return GAMES.find((g) => norm(g.name) === key) ?? GAMES[0];
};

/** Featured picks used across hero slides (square thumbs by default) */
export const FEATURED = {
  welcome: findGame("Henry Danger - Who’s Your Enemy"),
  action: [
    findGame("Hero Rescue"),
    findGame("Monster Destroyer"),
    findGame("Teenage Mutant Ninja Turtles - City Showdown"),
    findGame("Avenger Hydra Dash"),
  ],
  arcade: [
    findGame("Space Shooter"),
    findGame("X-Wing Fighter"),
    findGame("Looney Tunes - Acme Rocket Dash"),
    findGame("DisneyNOW - Cart Blaster"),
  ],
  adventure: [
    findGame("Kim Possible - Mission Improbable"),
    findGame("Kung Fu Panda - Paw'Some Panda"),
    findGame("Elena of Avalor - Adventures in Avalor"),
    findGame("Goldie & Bear - Fairy Tale Forest Adventures"),
  ],
  promos: findGame("Food Fight"),
  project: findGame("Plane Shooter"),
  allGames: findGame("Tetris"),
} as const;

export type SlideData = {
  id: string;
  label: string;
  emoji: string;
  title: string;
  excerpt: string;
  body: string;
  cta: string;
  nextId?: string;
  playGame?: Game;
  color: string;
  textColor: string;
  image: string;
};

export type VerticalSection =
  | {
      kind: "intro";
      id: string;
      color: string;
      textColor: string;
    }
  | {
      kind: "footer";
      id: string;
      color: string;
      textColor: string;
    }
  | {
      kind: "isometric";
      id: string;
      color: string;
      textColor: string;
    }
  | {
      kind: "swiper";
      id: string;
      color: string;
      textColor: string;
    }
  | {
      kind: "single";
      id: string;
      color: string;
      textColor: string;
      label: string;
      emoji?: string;
      title: string;
      excerpt: string;
      body: string;
      cta: string;
      nextId?: string;
      playGame?: Game;
      image: string;
      pills?: { label: string; modalKey: string; icon: string }[];
      openAllGames?: boolean;
    }
  | {
      kind: "horizontal";
      id: string;
      color: string;
      textColor: string;
      slides: SlideData[];
    };

const gameSlide = (
  game: Game,
  opts: {
    id: string;
    label: string;
    emoji: string;
    excerpt: string;
    body: string;
    cta: string;
    nextId?: string;
    color: string;
    textColor: string;
  }
): SlideData => ({
  id: opts.id,
  label: opts.label,
  emoji: opts.emoji,
  title: game.name.includes(" - ")
    ? game.name.split(" - ").slice(1).join(" - ")
    : game.name,
  excerpt: opts.excerpt,
  body: opts.body,
  cta: opts.cta,
  nextId: opts.nextId,
  playGame: game,
  color: opts.color,
  textColor: opts.textColor,
  image: encodePath(thumbFor(game, "square")),
});

export const SECTIONS: VerticalSection[] = [
  {
    kind: "intro",
    id: "intro",
    color: "rgb(8, 8, 20)",
    textColor: "rgb(255, 255, 255)",
  },
  {
    kind: "single",
    id: "welcome",
    color: "rgb(88, 28, 135)",
    textColor: "rgb(255, 255, 255)",
    label: "Welcome",
    emoji: "🎮",
    title: "Welcome to {brand}",
    excerpt: BRAND.tagline,
    body: "Stream {count}+ HTML5 games instantly in {brand} — heroes, arcade blasts, adventures, and more. Pick a title and press play.",
    cta: "Browse Action",
    nextId: "action",
    playGame: FEATURED.welcome,
    image: encodePath(thumbFor(FEATURED.welcome, "square")),
  },
  {
    kind: "horizontal",
    id: "action",
    color: "rgb(220, 38, 38)",
    textColor: "rgb(255, 255, 255)",
    slides: [
      gameSlide(FEATURED.action[0], {
        id: "spiderman",
        label: "Action",
        emoji: "⚡",
        excerpt: "Rescue the day, one hero at a time.",
        body: "Jump into Hero Rescue and save the day in high-speed action.",
        cta: "Play Now",
        nextId: "hulk",
        color: "rgb(220, 38, 38)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.action[1], {
        id: "hulk",
        label: "Power",
        emoji: "💥",
        excerpt: "Smash everything in your path.",
        body: "Take on the monsters and smash your way to the top in Monster Destroyer.",
        cta: "Play Now",
        nextId: "tmnt",
        color: "rgb(22, 163, 74)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.action[2], {
        id: "tmnt",
        label: "Team-Up",
        emoji: "🐢",
        excerpt: "Cowabunga combat in the concrete jungle.",
        body: "Pick your turtle and clear the streets in Teenage Mutant Ninja Turtles: City Showdown.",
        cta: "Play Now",
        nextId: "hydra",
        color: "rgb(34, 197, 94)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.action[3], {
        id: "hydra",
        label: "Hero",
        emoji: "⚡",
        excerpt: "Dash hard. Save the day.",
        body: "Jump into Avenger Hydra Dash for high-speed hero action straight from the Game Rush library.",
        cta: "Arcade Next",
        nextId: "arcade",
        color: "rgb(185, 28, 28)",
        textColor: "rgb(255, 255, 255)",
      }),
    ],
  },
  {
    kind: "horizontal",
    id: "arcade",
    color: "rgb(234, 88, 12)",
    textColor: "rgb(255, 255, 255)",
    slides: [
      gameSlide(FEATURED.arcade[0], {
        id: "star-wars",
        label: "Arcade",
        emoji: "🚀",
        excerpt: "Blast through the stars and clear the sector.",
        body: "Blast through the stars in Space Shooter — pure arcade fun, one more run.",
        cta: "Play Now",
        nextId: "xwing",
        color: "rgb(37, 99, 235)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.arcade[1], {
        id: "xwing",
        label: "Pilot",
        emoji: "✨",
        excerpt: "Lock S-foils in attack position.",
        body: "Take the stick and weave through enemy fire in X-Wing Fighter.",
        cta: "Play Now",
        nextId: "looney",
        color: "rgb(14, 165, 233)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.arcade[2], {
        id: "looney",
        label: "Chaos",
        emoji: "💥",
        excerpt: "Wile E. energy. Road Runner pace.",
        body: "Dash and detonate through Looney Tunes: Acme Rocket Dash.",
        cta: "Play Now",
        nextId: "cart",
        color: "rgb(250, 204, 21)",
        textColor: "rgb(20, 20, 20)",
      }),
      gameSlide(FEATURED.arcade[3], {
        id: "cart",
        label: "Speed",
        emoji: "🏎️",
        excerpt: "Carts, chaos, and cartoon velocity.",
        body: "Blast the track in DisneyNOW Cart Blaster — pure arcade fun.",
        cta: "Adventure",
        nextId: "adventure",
        color: "rgb(234, 88, 12)",
        textColor: "rgb(255, 255, 255)",
      }),
    ],
  },
  {
    kind: "horizontal",
    id: "adventure",
    color: "rgb(79, 70, 229)",
    textColor: "rgb(255, 255, 255)",
    slides: [
      gameSlide(FEATURED.adventure[0], {
        id: "kim",
        label: "Spy",
        emoji: "🕵️",
        excerpt: "What’s the sitch? Saving the day.",
        body: "Stealth, gadgets, and globe-trotting ops in Kim Possible: Mission Improbable.",
        cta: "Play Now",
        nextId: "panda",
        color: "rgb(124, 58, 237)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.adventure[1], {
        id: "panda",
        label: "Martial",
        emoji: "🐼",
        excerpt: "Skadoosh your way to legend status.",
        body: "Train and combo with Kung Fu Panda: Paw'Some Panda.",
        cta: "Play Now",
        nextId: "elena",
        color: "rgb(245, 158, 11)",
        textColor: "rgb(20, 20, 20)",
      }),
      gameSlide(FEATURED.adventure[2], {
        id: "elena",
        label: "Quest",
        emoji: "👑",
        excerpt: "Royal adventures in Avalor.",
        body: "Explore Elena of Avalor: Adventures in Avalor — story-led play for curious explorers.",
        cta: "Play Now",
        nextId: "goldie",
        color: "rgb(79, 70, 229)",
        textColor: "rgb(255, 255, 255)",
      }),
      gameSlide(FEATURED.adventure[3], {
        id: "goldie",
        label: "Fairy Tale",
        emoji: "🌲",
        excerpt: "Forest magic and friendly quests.",
        body: "Wander fairy-tale trails in Goldie & Bear: Fairy Tale Forest Adventures.",
        cta: "Game Deck",
        nextId: "game-deck",
        color: "rgb(16, 185, 129)",
        textColor: "rgb(255, 255, 255)",
      }),
    ],
  },
  {
    kind: "isometric",
    id: "game-deck",
    color: "rgb(18, 18, 32)",
    textColor: "rgb(255, 255, 255)",
  },
  {
    kind: "single",
    id: "all-games",
    color: "rgb(15, 23, 42)",
    textColor: "rgb(255, 255, 255)",
    label: "Catalog",
    emoji: "🕹️",
    title: "All Games",
    excerpt: "",
    body: "",
    cta: "View All Games",
    nextId: "promos",
    openAllGames: true,
    image: encodePath(thumbFor(FEATURED.allGames, "square")),
  },
  {
    kind: "single",
    id: "promos",
    color: "rgb(190, 24, 93)",
    textColor: "rgb(255, 255, 255)",
    label: "Featured",
    emoji: "🎁",
    title: "Player Picks",
    excerpt: "Hand-picked drops from the catalog.",
    body: "Start with Food Fight or jump into any featured title.",
    cta: "Play Food Fight",
    playGame: FEATURED.promos,
    nextId: "featured-reel",
    image: encodePath(thumbFor(FEATURED.promos, "square")),
  },
  {
    kind: "swiper",
    id: "featured-reel",
    color: "rgb(24, 16, 48)",
    textColor: "rgb(255, 255, 255)",
  },
  {
    kind: "single",
    id: "project",
    color: "rgb(219, 39, 119)",
    textColor: "rgb(255, 255, 255)",
    label: "Project Insights",
    emoji: "🧠",
    title: "Behind Game Rush",
    excerpt: "Crafted with code. Tuned for joy.",
    body: "Scroll-snap storytelling, magnetic UI, and parallax motion across the Game Rush experience.",
    cta: "Back to Top",
    nextId: "site-footer",
    image: encodePath(thumbFor(FEATURED.project, "square")),
  },
  {
    kind: "footer",
    id: "site-footer",
    color: "rgb(8, 8, 16)",
    textColor: "rgb(255, 255, 255)",
  },
];

export const MODAL_CONTENT: Record<string, { title: string; html: string }> = {
  action: {
    title: "Action",
    html: `<h2>Action</h2><p>Hero missions and combat games ready to launch inside <strong>Game Rush</strong>.</p>`,
  },
  arcade: {
    title: "Arcade",
    html: `<h2>Arcade</h2><p>Quick sessions and sticky score chases — classic arcade energy, modern HTML5 play.</p>`,
  },
  adventure: {
    title: "Adventure",
    html: `<h2>Adventure</h2><p>Story-led quests and character worlds for players who love the journey.</p>`,
  },
  intro: {
    title: "The Game Rush Experience",
    html: `<h2>The Game Rush Experience</h2><p>An immersive gaming showcase with parallax motion and instant play.</p>`,
  },
  theory: {
    title: "Crafting Playful Motion",
    html: `<h2>Crafting Playful Motion</h2><p>React + Vite + GSAP, with scroll-snapping, parallax layers, and iframe embeds for instant play.</p>`,
  },
  about: {
    title: "Stay Connected",
    html: `<h2>Stay Connected</h2><p>Built for the New Games Theme project as <strong>Game Rush</strong>.</p>`,
  },
};

export const NAV_LINKS = [
  { href: "#intro", label: "Home" },
  { href: "#action", label: "Action" },
  { href: "#arcade", label: "Arcade" },
  { href: "#adventure", label: "Adventure" },
  { href: "#featured-reel", label: "Reel" },
  { href: "#premium-games", label: "Premium" },
  { href: "#all-games", label: "All Games" },
];
