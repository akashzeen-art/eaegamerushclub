import { useEffect, useMemo, useRef } from "react";
import { GAMES, thumbFor, type Game } from "../data/games";
import { cssUrl, encodePath } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import "./IsometricGameCards.css";

const CARD_COUNT = 36;

function playableSquarePool(): Game[] {
  const pool = GAMES.filter(
    (g) => g.square && g.url && !g.square.includes("&")
  );
  return pool.length ? pool : GAMES.filter((g) => g.url && g.square);
}

function genreFor(name: string): string {
  const n = name.toLowerCase();
  if (/spider|hulk|avenger|ninja|turtle|danger|hydra|rogue|special ops/.test(n))
    return "Action Hero";
  if (/star wars|arcade|x-wing|cart|rocket|table tennis|blast/.test(n))
    return "Arcade Blitz";
  if (/kim|panda|elena|goldie|dora|puss|descendants|adventure/.test(n))
    return "Adventure Quest";
  if (/barbie|makeup|dress|matching|snap|creator/.test(n))
    return "Casual Play";
  return "HTML5 Game";
}

function shortTitle(name: string): string {
  if (name.includes(" - ")) return name.split(" - ").slice(1).join(" - ");
  return name;
}

type Props = {
  onPlayGame: (game: Game) => void;
};

export function IsometricGameCards({ onPlayGame }: Props) {
  const { t, tGame } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  const deck = useMemo(() => {
    const source = playableSquarePool();
    return Array.from({ length: CARD_COUNT }, (_, i) => {
      const game = source[i % source.length];
      const thumb = thumbFor(game, "square");
      return {
        game,
        genre: genreFor(game.name),
        thumbSrc: encodePath(thumb),
        thumbCss: cssUrl(thumb),
      };
    });
  }, []);

  useEffect(() => {
    const main = document.getElementById("main_scroll");
    const section = sectionRef.current;
    const cards = cardsRef.current;
    if (!main || !section || !cards) return;

    const mobileQuery = window.matchMedia("(max-width: 768px)");

    const scrollGrid = () => {
      if (mobileQuery.matches) {
        cards.style.setProperty("--scroll", "0%");
        return;
      }
      const mainRect = main.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const viewH = main.clientHeight;
      const scrollable = Math.max(1, section.offsetHeight - viewH);
      const traveled = mainRect.top - sectionRect.top;
      const progress = Math.min(1, Math.max(0, traveled / scrollable));
      cards.style.setProperty("--scroll", `${progress * -100}%`);
    };

    main.addEventListener("scroll", scrollGrid, { passive: true });
    window.addEventListener("resize", scrollGrid);
    mobileQuery.addEventListener("change", scrollGrid);
    scrollGrid();

    return () => {
      main.removeEventListener("scroll", scrollGrid);
      window.removeEventListener("resize", scrollGrid);
      mobileQuery.removeEventListener("change", scrollGrid);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="iso-section"
      id="game-deck"
      data-ui-color="rgb(18, 18, 32)"
      data-ui-text-color="rgb(255, 255, 255)"
    >
      <div className="iso-pin">
        <div className="iso-section-label">
          <span>{t("Game Deck")}</span>
          <h2>{t("Scroll the Arena")}</h2>
          <p className="iso-desktop-hint">{t("Hover to peel layers · click a card to play")}</p>
          <p className="iso-mobile-hint">{t("Tap a card to play")}</p>
        </div>

        <div className="iso-stage">
          <div className="iso-cards" ref={cardsRef}>
            {deck.map((card, i) => {
              const name = tGame(card.game.name);
              const title = shortTitle(name);
              return (
              <button
                key={`${card.game.url}-${i}`}
                type="button"
                className="iso-stack interactable"
                onClick={() => onPlayGame(card.game)}
                aria-label={t("Play {name}", { name })}
              >
                <div
                  className="iso-card top"
                  style={{ backgroundImage: card.thumbCss }}
                >
                  <div className="iso-contents iso-contents-desktop">
                    <div className="iso-brand">
                      <strong>Play</strong>Arena
                    </div>
                    <h3>{title}</h3>
                    <p className="iso-genre">{t(card.genre)}</p>
                    <p className="iso-meta">{t("▶ Click to play")}</p>
                  </div>
                  <img
                    className="iso-thumb-badge"
                    src={card.thumbSrc}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (
                        card.game.landscape &&
                        img.dataset.fb !== "1"
                      ) {
                        img.dataset.fb = "1";
                        img.src = encodePath(card.game.landscape);
                      }
                    }}
                  />
                </div>
                <div
                  className="iso-card mid"
                  style={{ backgroundImage: card.thumbCss }}
                />
                <div
                  className="iso-card bottom"
                  style={{ backgroundImage: card.thumbCss }}
                />
                <div className="iso-card shadow" />
                <span className="iso-mobile-title">{title}</span>
              </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
