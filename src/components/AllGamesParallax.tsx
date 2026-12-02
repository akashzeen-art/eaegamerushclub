import { useEffect, useMemo, useRef, useState } from "react";
import {
  ALL_GAMES_BY_ASPECT,
  PREMIUM_GAMES,
  thumbFor,
  type Game,
} from "../data/games";
import { BRAND, encodePath, NAV_LINKS } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";

type CatalogMode = "all" | "premium";

type Props = {
  open: boolean;
  catalog?: CatalogMode;
  onClose: () => void;
  onPlayGame: (game: Game) => void;
  onNavigate: (href: string) => void;
};

type CarouselAspect = "square" | "portrait" | "landscape";

const GAMES_PER_ROW = 10;

const SQUARE_SECTION_TITLES = [
  "Hot Picks",
  "Fresh Drop",
  "Crowd Favorites",
  "Quick Play",
  "Daily Mix",
  "Arcade Box",
  "Puzzle Pack",
  "Action Lane",
  "Chill Zone",
  "Top Rated",
  "New Wave",
  "Bonus Round",
  "Party Mode",
  "Skill Test",
  "Endless Fun",
  "Pro League",
  "Night Ops",
  "Weekend Hits",
  "Hidden Gems",
  "Final Lap",
  "Extra Lives",
  "Champion Set",
] as const;

const PORTRAIT_SECTION_TITLES = [
  "Vertical Hits",
  "Tall Tales",
  "Side Quest",
  "Pocket Arena",
  "Story Mode",
  "Hero Stack",
  "Quest Line",
] as const;

const LANDSCAPE_SECTION_TITLES = [
  "Action Rush",
  "Arcade Heat",
  "Adventure Lane",
  "Power Plays",
  "Speed Run",
  "Boss Arena",
  "Final Wave",
] as const;

const PREMIUM_SECTION_TITLES = [
  "Premium Picks",
  "Premium Hits",
  "Studio Favorites",
  "Premium Classics",
  "Premium Rush",
  "Elite Play",
  "Premium Mix",
] as const;

function chunkRows(games: readonly Game[], size: number) {
  const rows: Game[][] = [];
  for (let i = 0; i < games.length; i += size) {
    rows.push(games.slice(i, i + size));
  }
  return rows;
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 60 60" fill="none" aria-hidden>
      <circle cx="30" cy="30" r="30" fill="rgba(0,0,0,0.5)" />
      <polygon points="24,18 46,30 24,42" fill="white" />
    </svg>
  );
}

export function CrownIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d="M3.5 16.5 5 8.5l3.8 3.2L12 5l3.2 6.7L19 8.5l1.5 8H3.5Zm0 2h17V20h-17v-1.5Z" />
    </svg>
  );
}

function CarouselCard({
  game,
  aspect,
  onPlayGame,
}: {
  game: Game;
  aspect: CarouselAspect;
  onPlayGame: (game: Game) => void;
}) {
  const { t, tGame } = useI18n();
  const name = tGame(game.name);
  const src = encodePath(thumbFor(game, aspect));
  const [touchGlow, setTouchGlow] = useState(false);
  const glowTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (glowTimer.current) clearTimeout(glowTimer.current);
    },
    []
  );

  const showTouchGlow = () => {
    if (glowTimer.current) clearTimeout(glowTimer.current);
    setTouchGlow(true);
  };

  const hideTouchGlow = () => {
    if (glowTimer.current) clearTimeout(glowTimer.current);
    // Keep glow visible briefly so it registers on tap (not just press)
    glowTimer.current = setTimeout(() => setTouchGlow(false), 450);
  };

  return (
    <button
      type="button"
      className={`carousel-card interactable aspect-${aspect}${
        touchGlow ? " touch-glow" : ""
      }`}
      onClick={() => onPlayGame(game)}
      title={t("Play {name}", { name })}
      onPointerDown={(e) => {
        if (e.pointerType === "touch" || e.pointerType === "pen") {
          showTouchGlow();
        }
      }}
      onPointerUp={hideTouchGlow}
      onPointerCancel={hideTouchGlow}
      onPointerLeave={hideTouchGlow}
      onBlur={() => {
        if (glowTimer.current) clearTimeout(glowTimer.current);
        setTouchGlow(false);
      }}
    >
      <div className={`carousel-card-img-wrap thumb-wrap ${aspect}`}>
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={(e) => {
            const img = e.currentTarget;
            if (img.dataset.fb === "1") return;
            img.dataset.fb = "1";
            if (game.square) img.src = encodePath(game.square);
            else if (game.thumbnail) img.src = encodePath(game.thumbnail);
          }}
        />
        <div className="carousel-card-overlay" />
        {game.source === "premium" ? (
          <span className="premium-crown-badge" title={t("Premium")}>
            <CrownIcon />
          </span>
        ) : null}
        <div className="play-icon">
          <PlayIcon />
        </div>
      </div>
      <div className="carousel-card-info">
        <span className="carousel-card-title">{name}</span>
      </div>
    </button>
  );
}

function CarouselRow({
  games,
  title,
  aspect,
  onPlayGame,
}: {
  games: Game[];
  title: string;
  aspect: CarouselAspect;
  onPlayGame: (game: Game) => void;
}) {
  const { t } = useI18n();
  const label = t(title);
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector(".carousel-card") as HTMLElement | null;
    const step = card ? (card.offsetWidth + 14) * 2 : track.clientWidth * 0.8;
    track.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section className="carousel-section">
      <h3 className="carousel-section-title">{label}</h3>
      <div className="carousel-row">
        <button
          type="button"
          className="all-games-scroll-btn prev interactable"
          aria-label={t("Scroll {title} left", { title: label })}
          onClick={() => scroll(-1)}
        >
          ‹
        </button>
        <div className={`carousel-track aspect-${aspect}`} ref={trackRef}>
          {games.map((game) => (
            <CarouselCard
              key={`${aspect}-${game.name}-${game.url}`}
              game={game}
              aspect={aspect}
              onPlayGame={onPlayGame}
            />
          ))}
        </div>
        <button
          type="button"
          className="all-games-scroll-btn next interactable"
          aria-label={t("Scroll {title} right", { title: label })}
          onClick={() => scroll(1)}
        >
          ›
        </button>
      </div>
    </section>
  );
}

function AspectCarouselSections({
  aspect,
  titles,
  games,
  onPlayGame,
  skipTitles = [],
}: {
  aspect: CarouselAspect;
  titles: readonly string[];
  games: readonly Game[];
  onPlayGame: (game: Game) => void;
  skipTitles?: readonly string[];
}) {
  const rows = useMemo(() => chunkRows(games, GAMES_PER_ROW), [games]);
  const skip = useMemo(() => new Set(skipTitles), [skipTitles]);

  if (!rows.length) return null;

  return (
    <div className={`aspect-carousel-sections aspect-${aspect}`}>
      {rows.map((row, rowIndex) => {
        const title = titles[rowIndex % titles.length];
        if (skip.has(title)) return null;
        return (
          <CarouselRow
            key={`${aspect}-row-${rowIndex}`}
            games={row}
            aspect={aspect}
            title={title}
            onPlayGame={onPlayGame}
          />
        );
      })}
    </div>
  );
}

export function AllGamesParallax({
  open,
  catalog = "all",
  onClose,
  onPlayGame,
  onNavigate,
}: Props) {
  const { t } = useI18n();
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const isPremium = catalog === "premium";

  useEffect(() => {
    if (!open) setMenuOpen(false);
  }, [open, catalog]);

  const handleNav = (href: string) => {
    setMenuOpen(false);
    onNavigate(href);
  };

  const premiumRows = useMemo(
    () => chunkRows(PREMIUM_GAMES, GAMES_PER_ROW),
    []
  );

  const squareGames = useMemo(() => {
    const list = ALL_GAMES_BY_ASPECT.square;
    return list.filter((g) => Boolean(g.url));
  }, []);
  const portraitGames = useMemo(
    () =>
      ALL_GAMES_BY_ASPECT.portrait.filter(
        (g) =>
          Boolean(g.url) &&
          Boolean(g.portrait) &&
          g.portrait!.includes("/Gaming Portrait/")
      ),
    []
  );
  const landscapeGames = useMemo(
    () =>
      ALL_GAMES_BY_ASPECT.landscape.filter(
        (g) =>
          Boolean(g.url) &&
          Boolean(g.landscape) &&
          g.landscape!.includes("/Gaming Landscape/")
      ),
    []
  );

  const squareRows = useMemo(
    () => chunkRows(squareGames, GAMES_PER_ROW),
    [squareGames]
  );
  const portraitRows = useMemo(
    () => chunkRows(portraitGames, GAMES_PER_ROW),
    [portraitGames]
  );
  const landscapeRows = useMemo(
    () => chunkRows(landscapeGames, GAMES_PER_ROW),
    [landscapeGames]
  );

  const tallTalesIndex = PORTRAIT_SECTION_TITLES.indexOf("Tall Tales");
  const sideQuestIndex = PORTRAIT_SECTION_TITLES.indexOf("Side Quest");
  const heroStackIndex = PORTRAIT_SECTION_TITLES.indexOf("Hero Stack");
  const storyModeIndex = PORTRAIT_SECTION_TITLES.indexOf("Story Mode");
  const verticalHitsIndex = PORTRAIT_SECTION_TITLES.indexOf("Vertical Hits");
  const bossArenaIndex = LANDSCAPE_SECTION_TITLES.indexOf("Boss Arena");
  const actionRushIndex = LANDSCAPE_SECTION_TITLES.indexOf("Action Rush");
  const speedRunIndex = LANDSCAPE_SECTION_TITLES.indexOf("Speed Run");
  const powerPlaysIndex = LANDSCAPE_SECTION_TITLES.indexOf("Power Plays");
  const arcadeHeatIndex = LANDSCAPE_SECTION_TITLES.indexOf("Arcade Heat");
  const adventureLaneIndex = LANDSCAPE_SECTION_TITLES.indexOf("Adventure Lane");

  const tallTalesRowRaw =
    tallTalesIndex >= 0 ? portraitRows[tallTalesIndex] ?? [] : [];
  const sideQuestRowRaw =
    sideQuestIndex >= 0 ? portraitRows[sideQuestIndex] ?? [] : [];
  // Balance Tall Tales + Side Quest to 6 each (they previously split 10 + 2)
  const tallSidePool = [...tallTalesRowRaw, ...sideQuestRowRaw];
  const tallTalesRow = tallSidePool.slice(0, 6);
  const sideQuestRow = tallSidePool.slice(6, 12);
  const heroStackRow =
    heroStackIndex >= 0 ? portraitRows[heroStackIndex] : undefined;
  const storyModeRow =
    storyModeIndex >= 0 ? portraitRows[storyModeIndex] : undefined;
  const verticalHitsRow =
    verticalHitsIndex >= 0 ? portraitRows[verticalHitsIndex] : undefined;
  const bossArenaRow =
    bossArenaIndex >= 0 ? landscapeRows[bossArenaIndex] : undefined;
  const actionRushRow =
    actionRushIndex >= 0 ? landscapeRows[actionRushIndex] : undefined;
  const speedRunRow =
    speedRunIndex >= 0 ? landscapeRows[speedRunIndex] : undefined;
  const powerPlaysRow =
    powerPlaysIndex >= 0 ? landscapeRows[powerPlaysIndex] : undefined;
  const arcadeHeatRowRaw =
    arcadeHeatIndex >= 0 ? landscapeRows[arcadeHeatIndex] ?? [] : [];
  const adventureLaneRowRaw =
    adventureLaneIndex >= 0 ? landscapeRows[adventureLaneIndex] ?? [] : [];
  // Balance Arcade Heat + Adventure Lane to 6 and 7 (were 10 + 3)
  const arcadeAdventurePool = [...arcadeHeatRowRaw, ...adventureLaneRowRaw];
  const arcadeHeatRow = arcadeAdventurePool.slice(0, 6);
  const adventureLaneRow = arcadeAdventurePool.slice(6, 13);

  const hotPicksRow = squareRows[0];
  const freshDropRow = squareRows[1];
  const crowdFavoritesRow = squareRows[2];
  const quickPlayRow = squareRows[3];
  const dailyMixRow = squareRows[4];
  const arcadeBoxRow = squareRows[5];
  const puzzlePackRow = squareRows[6];
  const nightOpsIndex = SQUARE_SECTION_TITLES.indexOf("Night Ops");
  const weekendHitsIndex = SQUARE_SECTION_TITLES.indexOf("Weekend Hits");
  const squareToNightOps = squareRows.slice(7, nightOpsIndex + 1);
  const weekendHitsRow =
    weekendHitsIndex >= 0 ? squareRows[weekendHitsIndex] : undefined;
  const squareAfterWeekendHits = squareRows.slice(weekendHitsIndex + 1);

  useEffect(() => {
    if (!open) return;
    const scroller = scrollerRef.current;
    if (scroller) scroller.scrollTop = 0;

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        return;
      }
      onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, catalog, menuOpen]);

  if (!open) return null;

  return (
    <div
      className={`all-games-overlay${isPremium ? " is-premium" : ""}${
        menuOpen ? " menu-open" : ""
      }`}
      role="dialog"
      aria-modal="true"
    >
      <div className="all-games-bg" aria-hidden />
      <header className="all-games-header">
        <div className="all-games-brand">
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="all-games-brand-logo"
          />
          <span className="all-games-brand-label">
            {isPremium ? (
              <>
                <CrownIcon className="premium-title-crown" />
                {t("Premium")}
              </>
            ) : (
              t("All Games")
            )}
          </span>
        </div>
        <nav className="all-games-nav" aria-label="Catalog navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`interactable${
                link.href === "#premium-games" ? " nav-premium" : ""
              }${
                (link.href === "#all-games" && !isPremium) ||
                (link.href === "#premium-games" && isPremium)
                  ? " is-active"
                  : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                handleNav(link.href);
              }}
            >
              {link.href === "#premium-games" ? (
                <>
                  <CrownIcon className="nav-crown" />
                  {t(link.label)}
                </>
              ) : (
                t(link.label)
              )}
            </a>
          ))}
        </nav>
        <div className="all-games-header-actions">
          <button
            type="button"
            className={`all-games-burger-btn interactable${
              menuOpen ? " is-open" : ""
            }`}
            aria-label={menuOpen ? t("Close menu") : t("Open menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
          <button
            type="button"
            className="all-games-close interactable"
            onClick={onClose}
            aria-label={
              isPremium ? t("Close premium games") : t("Close all games")
            }
          >
            ×
          </button>
        </div>
      </header>

      <div
        className={`all-games-nav-overlay${menuOpen ? " active" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <nav
        className={`all-games-nav-drawer${menuOpen ? " active" : ""}`}
        aria-label="Mobile catalog navigation"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`interactable${
              link.href === "#premium-games" ? " nav-premium" : ""
            }${
              (link.href === "#all-games" && !isPremium) ||
              (link.href === "#premium-games" && isPremium)
                ? " is-active"
                : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              handleNav(link.href);
            }}
          >
            {link.href === "#premium-games" ? (
              <>
                <CrownIcon className="nav-crown" />
                {t(link.label)}
              </>
            ) : (
              t(link.label)
            )}
          </a>
        ))}
        <button
          type="button"
          className="all-games-drawer-close interactable"
          onClick={() => {
            setMenuOpen(false);
            onClose();
          }}
        >
          {t("Close catalog")}
        </button>
      </nav>

      <div className="all-games-scroller" ref={scrollerRef}>
        {isPremium ? (
          <div className="aspect-carousel-sections aspect-square">
            {premiumRows.map((row, i) => (
              <CarouselRow
                key={`premium-row-${i}`}
                games={row}
                aspect="square"
                title={
                  PREMIUM_SECTION_TITLES[i % PREMIUM_SECTION_TITLES.length]
                }
                onPlayGame={onPlayGame}
              />
            ))}
          </div>
        ) : (
          <>
        <div className="aspect-carousel-sections aspect-square">
          {hotPicksRow ? (
            <CarouselRow
              games={hotPicksRow}
              aspect="square"
              title="Hot Picks"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {bossArenaRow ? (
            <CarouselRow
              games={bossArenaRow}
              aspect="landscape"
              title="Boss Arena"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {tallTalesRow.length ? (
            <CarouselRow
              games={tallTalesRow}
              aspect="portrait"
              title="Tall Tales"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {freshDropRow ? (
            <CarouselRow
              games={freshDropRow}
              aspect="square"
              title="Fresh Drop"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {sideQuestRow.length ? (
            <CarouselRow
              games={sideQuestRow}
              aspect="portrait"
              title="Side Quest"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {actionRushRow ? (
            <CarouselRow
              games={actionRushRow}
              aspect="landscape"
              title="Action Rush"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {crowdFavoritesRow ? (
            <CarouselRow
              games={crowdFavoritesRow}
              aspect="square"
              title="Crowd Favorites"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {quickPlayRow ? (
            <CarouselRow
              games={quickPlayRow}
              aspect="square"
              title="Quick Play"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {speedRunRow ? (
            <CarouselRow
              games={speedRunRow}
              aspect="landscape"
              title="Speed Run"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {heroStackRow ? (
            <CarouselRow
              games={heroStackRow}
              aspect="portrait"
              title="Hero Stack"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {dailyMixRow ? (
            <CarouselRow
              games={dailyMixRow}
              aspect="square"
              title="Daily Mix"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {arcadeBoxRow ? (
            <CarouselRow
              games={arcadeBoxRow}
              aspect="square"
              title="Arcade Box"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {puzzlePackRow ? (
            <CarouselRow
              games={puzzlePackRow}
              aspect="square"
              title="Puzzle Pack"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {storyModeRow ? (
            <CarouselRow
              games={storyModeRow}
              aspect="portrait"
              title="Story Mode"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {powerPlaysRow ? (
            <CarouselRow
              games={powerPlaysRow}
              aspect="landscape"
              title="Power Plays"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {squareToNightOps.map((row, i) => (
            <CarouselRow
              key={`square-mid-${i}`}
              games={row}
              aspect="square"
              title={
                SQUARE_SECTION_TITLES[(i + 7) % SQUARE_SECTION_TITLES.length]
              }
              onPlayGame={onPlayGame}
            />
          ))}
          {verticalHitsRow ? (
            <CarouselRow
              games={verticalHitsRow}
              aspect="portrait"
              title="Vertical Hits"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {weekendHitsRow ? (
            <CarouselRow
              games={weekendHitsRow}
              aspect="square"
              title="Weekend Hits"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {arcadeHeatRow.length ? (
            <CarouselRow
              games={arcadeHeatRow}
              aspect="landscape"
              title="Arcade Heat"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {adventureLaneRow.length ? (
            <CarouselRow
              games={adventureLaneRow}
              aspect="landscape"
              title="Adventure Lane"
              onPlayGame={onPlayGame}
            />
          ) : null}
          {squareAfterWeekendHits.map((row, i) => (
            <CarouselRow
              key={`square-rest-${i}`}
              games={row}
              aspect="square"
              title={
                SQUARE_SECTION_TITLES[
                  (i + weekendHitsIndex + 1) % SQUARE_SECTION_TITLES.length
                ]
              }
              onPlayGame={onPlayGame}
            />
          ))}
        </div>
        <AspectCarouselSections
          aspect="portrait"
          titles={PORTRAIT_SECTION_TITLES}
          games={portraitGames}
          onPlayGame={onPlayGame}
          skipTitles={[
            "Tall Tales",
            "Side Quest",
            "Hero Stack",
            "Story Mode",
            "Vertical Hits",
          ]}
        />
        <AspectCarouselSections
          aspect="landscape"
          titles={LANDSCAPE_SECTION_TITLES}
          games={landscapeGames}
          onPlayGame={onPlayGame}
          skipTitles={[
            "Boss Arena",
            "Action Rush",
            "Speed Run",
            "Power Plays",
            "Arcade Heat",
            "Adventure Lane",
          ]}
        />
        <footer className="all-games-footer">
          <p>© {new Date().getFullYear()} {t("Copyright. All rights reserved.")}</p>
        </footer>
          </>
        )}
      </div>
    </div>
  );
}
