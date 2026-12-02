import type { Game } from "../data/games";
import { GAMES } from "../data/games";

const STOP = new Set([
  "the",
  "a",
  "an",
  "of",
  "and",
  "or",
  "to",
  "in",
  "on",
  "for",
  "with",
  "game",
  "games",
  "play",
  "free",
  "online",
]);

const PLAY_HISTORY_KEY = "playarena.playHistory";
const MAX_HISTORY = 24;

function normalizeToken(raw: string): string {
  return raw
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "");
}

/** Meaningful name tokens for similarity (franchise + keywords). */
export function gameTokens(game: Game): Set<string> {
  const tokens = new Set<string>();
  const name = game.name;
  const parts = name.split(/\s*[-–—:|]\s*/);

  // Franchise / series prefix (e.g. "Bugs Bunny", "Star Wars Rebels")
  if (parts[0]) {
    const prefix = normalizeToken(parts[0]);
    if (prefix.length >= 3) tokens.add(prefix);
    for (const w of parts[0].split(/\s+/)) {
      const t = normalizeToken(w);
      if (t.length >= 3 && !STOP.has(t)) tokens.add(t);
    }
  }

  for (const w of name.split(/[\s\-_/]+/)) {
    const t = normalizeToken(w);
    if (t.length >= 3 && !STOP.has(t)) tokens.add(t);
  }

  for (const cat of game.categories) {
    const t = normalizeToken(cat);
    if (t && t !== "allgames" && t !== "premium") tokens.add(t);
  }

  tokens.add(`src:${game.source}`);
  return tokens;
}

function jaccard(a: Set<string>, b: Set<string>): number {
  if (!a.size || !b.size) return 0;
  let inter = 0;
  for (const t of a) if (b.has(t)) inter += 1;
  const union = a.size + b.size - inter;
  return union ? inter / union : 0;
}

function scoreSimilarity(seed: Game, candidate: Game): number {
  if (seed.url === candidate.url || seed.name === candidate.name) return -1;

  const seedTok = gameTokens(seed);
  const candTok = gameTokens(candidate);
  let score = jaccard(seedTok, candTok) * 100;

  // Same franchise prefix bonus
  const seedPrefix = normalizeToken(seed.name.split(/\s*[-–—:|]\s*/)[0] || "");
  const candPrefix = normalizeToken(
    candidate.name.split(/\s*[-–—:|]\s*/)[0] || ""
  );
  if (seedPrefix && seedPrefix === candPrefix && seedPrefix.length >= 4) {
    score += 40;
  }

  // Shared real categories (ignore generic Premium / All Games)
  const seedCats = new Set(
    seed.categories
      .map(normalizeToken)
      .filter((c) => c && c !== "premium" && c !== "allgames")
  );
  const candCats = new Set(
    candidate.categories
      .map(normalizeToken)
      .filter((c) => c && c !== "premium" && c !== "allgames")
  );
  for (const c of seedCats) {
    if (candCats.has(c)) score += 18;
  }

  if (seed.source === candidate.source) score += 6;

  // Prefer candidates with a usable real thumb (skip placeholder stock photos)
  const thumb = candidate.square || candidate.thumbnail || "";
  if (thumb.includes("/Gaming SQ/") || thumb.includes("cdn.timepass.games") || thumb.includes("simpleviralgames")) {
    score += 4;
  }
  if (thumb.includes("play365thumb.b-cdn.net")) score -= 50;

  return score;
}

export function getSimilarGames(
  seed: Game,
  limit = 8,
  pool: readonly Game[] = GAMES
): Game[] {
  const playable = pool.filter((g) => Boolean(g.url));
  return playable
    .map((g) => ({ g, score: scoreSimilarity(seed, g) }))
    .filter((x) => x.score > 8)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.g);
}

/** Blend last-played game with recent history for broader picks. */
export function getRecommendationsForSession(
  lastPlayed: Game,
  limit = 8,
  historyNames: string[] = readPlayHistory()
): Game[] {
  const byName = new Map(GAMES.map((g) => [g.name, g]));
  const historyGames = historyNames
    .map((n) => byName.get(n))
    .filter((g): g is Game => Boolean(g));

  const scores = new Map<string, number>();

  const bump = (game: Game, weight: number, seed: Game) => {
    if (game.name === lastPlayed.name) return;
    const s = scoreSimilarity(seed, game);
    if (s <= 8) return;
    scores.set(game.name, (scores.get(game.name) ?? 0) + s * weight);
  };

  for (const g of GAMES) {
    if (!g.url) continue;
    bump(g, 1, lastPlayed);
  }

  // Soft boost from earlier plays in this browser
  historyGames.slice(0, 5).forEach((seed, i) => {
    const w = 0.35 - i * 0.05;
    if (w <= 0) return;
    for (const g of GAMES) {
      if (!g.url) continue;
      bump(g, w, seed);
    }
  });

  return [...scores.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name]) => byName.get(name)!)
    .filter(Boolean);
}

export function readPlayHistory(): string[] {
  try {
    const raw = localStorage.getItem(PLAY_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function recordPlay(game: Game): void {
  try {
    const prev = readPlayHistory().filter((n) => n !== game.name);
    const next = [game.name, ...prev].slice(0, MAX_HISTORY);
    localStorage.setItem(PLAY_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore quota / private mode
  }
}
