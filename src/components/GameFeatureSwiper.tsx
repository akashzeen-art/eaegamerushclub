import { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Mousewheel, Parallax, Scrollbar } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/scrollbar";
import "swiper/css/parallax";
import { GAMES, thumbFor, type Game } from "../data/games";
import { encodePath } from "../data/content";
import { useI18n } from "../i18n/LanguageContext";
import "./GameFeatureSwiper.css";

/** Skip the first 36 used by Game Deck so both sections show different games */
const DECK_OFFSET = 36;
const REEL_COUNT = 12;

function shortTitle(name: string): string {
  if (name.includes(" - ")) return name.split(" - ").slice(1).join(" - ");
  return name;
}

type Props = {
  onPlayGame: (game: Game) => void;
};

export function GameFeatureSwiper({ onPlayGame }: Props) {
  const { t, tGame } = useI18n();
  const slides = useMemo(() => {
    const pool = GAMES.filter(
      (g) =>
        g.square &&
        g.url &&
        !g.square.includes("&") &&
        !g.name.includes("&")
    );
    const slice = pool.slice(DECK_OFFSET, DECK_OFFSET + REEL_COUNT);
    return slice.length >= REEL_COUNT
      ? slice
      : [...slice, ...pool.slice(0, REEL_COUNT - slice.length)];
  }, []);

  return (
    <section
      className="slide game-swiper-section"
      id="featured-reel"
      data-ui-color="rgb(24, 16, 48)"
      data-ui-text-color="rgb(255, 255, 255)"
    >
      <div className="game-swiper-label">
        <span>{t("Featured Reel")}</span>
        <h2>{t("Pick Your Next Match")}</h2>
      </div>

      <div className="sectionWrapper">
        <Swiper
          className="game-swiper"
          modules={[Parallax, EffectCoverflow, Autoplay, Scrollbar, Mousewheel]}
          direction="horizontal"
          loop={false}
          speed={1500}
          slidesPerView={4}
          spaceBetween={40}
          mousewheel={{ forceToAxis: true, releaseOnEdges: true }}
          parallax
          centeredSlides
          effect="coverflow"
          coverflowEffect={{ rotate: 40, slideShadows: true, depth: 120, stretch: 0 }}
          autoplay={{ delay: 2200, pauseOnMouseEnter: true, disableOnInteraction: false }}
          scrollbar={{ el: ".game-swiper-scrollbar", draggable: true }}
          breakpoints={{
            0: {
              slidesPerView: 1,
              spaceBetween: 14,
              effect: "slide",
              coverflowEffect: { rotate: 0, slideShadows: false, depth: 0, stretch: 0 },
            },
            600: {
              slidesPerView: 2,
              spaceBetween: 28,
              effect: "coverflow",
              coverflowEffect: { rotate: 24, slideShadows: true, depth: 80, stretch: 0 },
            },
            1000: {
              slidesPerView: 3,
              spaceBetween: 36,
              effect: "coverflow",
              coverflowEffect: { rotate: 40, slideShadows: true, depth: 120, stretch: 0 },
            },
            1400: {
              slidesPerView: 4,
              spaceBetween: 40,
              effect: "coverflow",
              coverflowEffect: { rotate: 40, slideShadows: true, depth: 120, stretch: 0 },
            },
          }}
        >
          <div
            className="parallax-bg"
            data-swiper-parallax="-600"
            data-swiper-parallax-scale="0.85"
            slot="container-start"
          />

          {slides.map((game) => (
            <SwiperSlide key={game.url}>
              <button
                type="button"
                className="cardPopout interactable"
                data-swiper-parallax="30"
                data-swiper-parallax-scale="0.9"
                data-swiper-parallax-opacity="0.85"
                data-swiper-parallax-duration="1000"
                onClick={() => onPlayGame(game)}
                title={t("Play {name}", { name: tGame(game.name) })}
              >
                <img
                  src={encodePath(thumbFor(game, "square"))}
                  alt={tGame(game.name)}
                  width={600}
                  height={600}
                  loading="lazy"
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (game.landscape && img.dataset.fb !== "1") {
                      img.dataset.fb = "1";
                      img.src = encodePath(game.landscape);
                    }
                  }}
                />
                <h2
                  className="title"
                  data-swiper-parallax="80"
                  data-swiper-parallax-duration="1000"
                >
                  {shortTitle(tGame(game.name))}
                </h2>
              </button>
            </SwiperSlide>
          ))}

          <div className="game-swiper-scrollbar swiper-scrollbar" slot="container-end" />
        </Swiper>
      </div>
    </section>
  );
}
