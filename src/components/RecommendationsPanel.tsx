import { thumbFor, type Game } from "../data/games";
import { encodePath } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";

type Props = {
  seed: Game;
  recommendations: Game[];
  onPlay: (game: Game) => void;
  onDismiss: () => void;
};

export function RecommendationsPanel({
  seed,
  recommendations,
  onPlay,
  onDismiss,
}: Props) {
  const { t, tGame } = useI18n();
  if (!recommendations.length) return null;

  return (
    <div className="recs-overlay" role="dialog" aria-modal="true">
      <div className="recs-card">
        <header className="recs-header">
          <div>
            <p className="recs-kicker">{t("Because you played")}</p>
            <h2>{tGame(seed.name)}</h2>
            <p className="recs-sub">{t("Similar games you might like")}</p>
          </div>
          <button
            type="button"
            className="recs-close interactable"
            onClick={onDismiss}
            aria-label={t("Close recommendations")}
          >
            ✕
          </button>
        </header>

        <div className="recs-grid">
          {recommendations.map((game) => {
            const src = encodePath(thumbFor(game, "square"));
            const name = tGame(game.name);
            return (
              <button
                key={game.url}
                type="button"
                className="recs-item interactable"
                onClick={() => onPlay(game)}
                title={t("Play {name}", { name })}
              >
                <div className="recs-thumb">
                  <img
                    src={src}
                    alt=""
                    loading="lazy"
                    onError={(e) => {
                      const img = e.currentTarget;
                      if (img.dataset.fb === "1") return;
                      img.dataset.fb = "1";
                      if (game.landscape) img.src = encodePath(game.landscape);
                      else if (game.thumbnail)
                        img.src = encodePath(game.thumbnail);
                    }}
                  />
                </div>
                <span className="recs-title">{name}</span>
              </button>
            );
          })}
        </div>

        <button type="button" className="recs-skip interactable" onClick={onDismiss}>
          {t("Not now")}
        </button>
      </div>
    </div>
  );
}
