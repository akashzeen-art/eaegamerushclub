import fs from "fs";

function loadExport(file, name) {
  let src = fs.readFileSync(file, "utf8");
  src = src.replace(/^export\s+/gm, "");
  return new Function(src + "; return " + name + ";")();
}

const premium = loadExport("apis/premiumgame.js", "premiumGames");
const timepass = loadExport("apis/gamedata.js", "gamesData");
const index = JSON.parse(fs.readFileSync("src/data/thumbIndex.json", "utf8"));

const folders = {
  landscape: "Gaming Landscape",
  portrait: "Gaming Portrait",
  square: "Gaming SQ",
};

function normalize(s) {
  return String(s)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[''\u2019\u2018]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "");
}

function buildMap(files) {
  const map = new Map();
  for (const f of files) map.set(normalize(f.replace(/\.[^.]+$/, "")), f);
  return map;
}

const maps = {
  landscape: buildMap(index.landscape),
  portrait: buildMap(index.portrait),
  square: buildMap(index.square),
};

function findThumb(name, aspect) {
  const key = normalize(name);
  const file =
    maps[aspect].get(key) || maps[aspect].get(key.replace(/game$/, ""));
  return file ? "/" + folders[aspect] + "/" + file : null;
}

function prettyFromFile(f) {
  return f
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

const byName = new Map();

for (const g of premium) {
  const name = g.title;
  const landscape = findThumb(name, "landscape");
  const portrait = findThumb(name, "portrait");
  let square = findThumb(name, "square");
  // Also try matching Gaming SQ by URL path slug (e.g. airportrush)
  if (!square && g.link) {
    const slug = decodeURIComponent(g.link.replace(/https?:\/\/[^/]+/i, ""))
      .replace(/\//g, " ")
      .trim();
    square = findThumb(slug, "square");
  }
  const imgFallback =
    g.img && String(g.img).includes("/Gaming SQ/")
      ? decodeURIComponent(g.img)
      : g.img || null;
  const squareFinal = square || (imgFallback?.includes("/Gaming SQ/") ? imgFallback : null);
  byName.set(normalize(name), {
    name,
    url: g.link,
    source: "premium",
    categories: [g.category || "Premium"],
    landscape,
    portrait,
    square: squareFinal,
    thumbnail: squareFinal || portrait || landscape || imgFallback || g.link,
  });
}

for (const g of timepass) {
  const name = g.name;
  const key = normalize(name);
  const landscape = findThumb(name, "landscape");
  const portrait = findThumb(name, "portrait");
  const square = findThumb(name, "square");
  if (byName.has(key)) {
    const e = byName.get(key);
    e.categories = Array.from(
      new Set([...e.categories, ...(g.categories || [])])
    );
    if (!e.landscape && landscape) e.landscape = landscape;
    if (!e.portrait && portrait) e.portrait = portrait;
    if (!e.square && square) e.square = square;
    e.thumbnail =
      e.square || e.portrait || e.landscape || e.thumbnail;
    continue;
  }
  byName.set(key, {
    name,
    url: g.game_url,
    source: "timepass",
    categories: g.categories || ["All Games"],
    landscape,
    portrait,
    square,
    thumbnail: square || portrait || landscape || g.thumbnail_url,
  });
}

/**
 * Games removed from the site. Matched on normalized name.
 * Kept in byName so their thumbnail files are not re-added as orphan "local" entries.
 */
const EXCLUDED_GAMES = new Set(
  [
    "Spider-Man - Mysterio Rush Game",
    "The Incredible Hulk - Chitauri Takedown",
    "CGB - Crash & Bernball",
    "Star Wars Arcade",
    "Star Wars Rebels - Chopper Chase",
    "Star Wars Rebels - Special Ops",
    "Star Wars Rebels - Team Tactics",
    "Tom and Jerry - River Recycle",
  ].map(normalize)
);

const games = Array.from(byName.values()).filter(
  (g) => g.thumbnail && !EXCLUDED_GAMES.has(normalize(g.name))
);

const knownSq = new Set(
  [...byName.values()]
    .map((g) => g.square && g.square.split("/").pop())
    .filter(Boolean)
);
const orphanSq = index.square.filter((f) => !knownSq.has(f));
const orphanEntries = orphanSq.map((f) => {
  const base = f.replace(/\.[^.]+$/, "");
  const portraitFile = maps.portrait.get(normalize(base));
  return {
    name: prettyFromFile(f),
    url: "",
    source: "local",
    categories: ["Local"],
    landscape: null,
    portrait: portraitFile
      ? "/" + folders.portrait + "/" + portraitFile
      : null,
    square: "/" + folders.square + "/" + f,
    thumbnail: "/" + folders.square + "/" + f,
  };
});

const out = `export type GameAspect = "square" | "portrait" | "landscape";

export type Game = {
  name: string;
  url: string;
  thumbnail: string;
  square: string | null;
  portrait: string | null;
  landscape: string | null;
  source: "premium" | "timepass" | "local";
  categories: string[];
};

export const GAMES: Game[] = ${JSON.stringify(games, null, 2)};

/** Extra local square/portrait assets not yet wired to a play URL */
export const LOCAL_THUMB_GAMES: Game[] = ${JSON.stringify(orphanEntries, null, 2)};

export const SQUARE_GAMES = GAMES.filter((g) => g.square);
export const PORTRAIT_GAMES = [
  ...GAMES.filter((g) => g.portrait),
  ...LOCAL_THUMB_GAMES.filter((g) => g.portrait),
];
export const LANDSCAPE_GAMES = GAMES.filter((g) => g.landscape);
export const GALLERY_SQUARE = [
  ...SQUARE_GAMES,
  ...LOCAL_THUMB_GAMES.filter((g) => g.square),
];

export function thumbFor(game: Game, aspect: GameAspect = "square"): string {
  if (aspect === "square") {
    if (game.square) return game.square;
    return game.thumbnail;
  }
  if (aspect === "portrait") {
    if (game.portrait) return game.portrait;
    return game.square || game.thumbnail;
  }
  if (game.landscape) return game.landscape;
  return game.square || game.thumbnail;
}

/**
 * All Games sections — exclusive (no repeats):
 * - Local-thumb games split across landscape / portrait / square
 * - Remaining API games (gamedata CDN) go to square only
 */
function partitionAllGames() {
  const playable = GAMES.filter((g) => Boolean(g.url));

  const hasLocalLand = (g: Game) =>
    Boolean(g.landscape && g.landscape.includes("/Gaming Landscape/"));
  const hasLocalPort = (g: Game) =>
    Boolean(g.portrait && g.portrait.includes("/Gaming Portrait/"));
  const hasLocalSq = (g: Game) =>
    Boolean(g.square && g.square.includes("/Gaming SQ/"));

  const localPool = playable.filter(
    (g) => hasLocalLand(g) || hasLocalPort(g) || hasLocalSq(g)
  );

  const landscape: Game[] = [];
  const portrait: Game[] = [];
  const squareLocal: Game[] = [];

  localPool.forEach((g, i) => {
    const slot = i % 3;
    if (slot === 0 && hasLocalLand(g)) landscape.push(g);
    else if (slot === 1 && hasLocalPort(g)) portrait.push(g);
    else if (hasLocalSq(g)) squareLocal.push(g);
    else if (hasLocalLand(g)) landscape.push(g);
    else if (hasLocalPort(g)) portrait.push(g);
    else squareLocal.push(g);
  });

  const used = new Set(
    [...landscape, ...portrait, ...squareLocal].map((g) => g.name)
  );
  const square = [
    ...squareLocal,
    ...playable.filter((g) => !used.has(g.name)),
  ];

  return { square, portrait, landscape };
}

export const ALL_GAMES_BY_ASPECT = partitionAllGames();

/** Premium catalog (playable only) */
export const PREMIUM_GAMES: Game[] = GAMES.filter(
  (g) => g.source === "premium" && Boolean(g.url)
);
`;

fs.writeFileSync("src/data/games.ts", out);

const playable = games.filter((g) => Boolean(g.url));
const localSquare = playable.filter(
  (g) => g.square && g.square.includes("/Gaming SQ/")
);
console.log({
  games: games.length,
  apiPremium: games.filter((g) => g.source === "premium").length,
  apiTimepass: games.filter((g) => g.source === "timepass").length,
  localSquare: localSquare.length,
  localPortrait: playable.filter(
    (g) => g.portrait && g.portrait.includes("/Gaming Portrait/")
  ).length,
  localLandscape: playable.filter(
    (g) => g.landscape && g.landscape.includes("/Gaming Landscape/")
  ).length,
  squareSection: localSquare.length + (playable.length - localSquare.length),
  orphans: orphanEntries.length,
});
