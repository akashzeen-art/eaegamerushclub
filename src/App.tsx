import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GAMES } from "./data/games";
import {
  BRAND,
  encodePath,
  MODAL_CONTENT,
  NAV_LINKS,
  SECTIONS,
  type Game,
  type SlideData,
  type VerticalSection,
} from "./data/content";
import { AllGamesParallax, CrownIcon } from "./components/AllGamesParallax";
import { IsometricGameCards } from "./components/IsometricGameCards";
import { GameFeatureSwiper } from "./components/GameFeatureSwiper";
import { RecommendationsPanel } from "./components/RecommendationsPanel";
import {
  getRecommendationsForSession,
  recordPlay,
} from "./lib/recommendations";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { useI18n } from "./i18n/LanguageContext";
import "./styles/app.css";

function applyTheme(color: string, textColor: string) {
  document.documentElement.style.setProperty("--ui-theme", color);
  document.documentElement.style.setProperty("--ui-text", textColor);
}

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

function triggerConfetti() {
  const canvas = document.getElementById(
    "confetti-canvas"
  ) as HTMLCanvasElement | null;
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const emojis = ["🎮", "🕹️", "⭐", "🚀", "👾", "🏆", "💥"];
  const parts = Array.from({ length: 45 }, () => ({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
    vx: (Math.random() - 0.5) * 25,
    vy: (Math.random() - 0.5) * 25,
    e: emojis[Math.floor(Math.random() * emojis.length)],
    l: 120,
  }));

  const animate = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    parts.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.45;
      p.l -= 1;
      ctx.font = "32px Segoe UI Emoji, Arial";
      ctx.fillText(p.e, p.x, p.y);
    });
    if (parts.some((p) => p.l > 0)) requestAnimationFrame(animate);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
  animate();
}

const MODAL_ICONS: Record<string, string> = {
  action: "⚡",
  arcade: "🕹️",
  adventure: "🗺️",
  quality: "🌟",
  players: "🎮",
  intro: "🚀",
  theory: "🧠",
  about: "👋",
};

function GamePlayModal({
  game,
  onClose,
}: {
  game: Game;
  onClose: () => void;
}) {
  const { t, tGame } = useI18n();
  const name = tGame(game.name);
  return (
    <div className="game-play-modal">
      <div className="game-play-bar">
        <button
          type="button"
          className="game-play-back"
          onClick={onClose}
          aria-label={t("Back")}
        >
          {t("← Back")}
        </button>
        <span>{name}</span>
        <button type="button" onClick={onClose} aria-label={t("Close game")}>
          ✕
        </button>
      </div>
      <iframe
        src={game.url}
        title={name}
        className="game-play-frame"
        allowFullScreen
      />
    </div>
  );
}

function ContentBlock({
  label,
  emoji,
  title,
  excerpt,
  body,
  cta,
  nextId,
  playGame,
  pills,
  image,
  openAllGames,
  onOpenModal,
  onPlayGame,
  onOpenAllGames,
  extra,
}: {
  label: string;
  emoji?: string;
  title: string;
  excerpt: string;
  body: string;
  cta: string;
  nextId?: string;
  playGame?: Game;
  pills?: { label: string; modalKey: string; icon: string }[];
  image: string;
  openAllGames?: boolean;
  onOpenModal: (key: string) => void;
  onPlayGame: (game: Game) => void;
  onOpenAllGames?: () => void;
  extra?: React.ReactNode;
}) {
  const { t, tGame } = useI18n();
  const displayTitle = playGame ? tGame(playGame.name) : t(title);
  const playLabel = cta.includes("Play")
    ? t(cta)
    : t("Play {name}", { name: t(cta) });
  const candidates = playGame
    ? [
        playGame.square,
        playGame.landscape,
        playGame.portrait,
        playGame.thumbnail,
        image,
      ].filter((p): p is string => Boolean(p))
    : [image];
  const thumbSrc = encodePath(candidates[0] || image);

  return (
    <div className="content-wrapper content-ready">
      <div className="text-content">
        <span className="category-label">{t(label)}</span>
        <div className="title-container">
          {emoji ? (
            <span className="emoji-float tilt-emoji" aria-hidden>
              {emoji}
            </span>
          ) : null}
          <h1>{displayTitle}</h1>
        </div>
        {excerpt ? <h2 className="excerpt">{t(excerpt)}</h2> : null}
        {body ? <p>{t(body)}</p> : null}
        {pills ? (
          <div className="pill-container">
            {pills.map((pill) => (
              <button
                key={pill.modalKey}
                type="button"
                className="btn-pill interactable magnetic-btn"
                onClick={() => onOpenModal(pill.modalKey)}
              >
                {t(pill.label)}
              </button>
            ))}
          </div>
        ) : null}
        {extra}
        <div className="cta-row">
          {openAllGames && onOpenAllGames ? (
            <button
              type="button"
              className="main-btn interactable magnetic-btn all-games-glow"
              onClick={() => {
                triggerConfetti();
                onOpenAllGames();
              }}
            >
              <span className="corner-light" aria-hidden="true" />
              <span className="main-btn-label">▶ {t(cta)}</span>
            </button>
          ) : null}
          {playGame && !openAllGames ? (
            <button
              type="button"
              className="main-btn interactable magnetic-btn"
              onClick={() => {
                triggerConfetti();
                onPlayGame(playGame);
              }}
            >
              ▶ {playLabel}
            </button>
          ) : null}
          {nextId ? (
            <button
              type="button"
              className={`main-btn interactable magnetic-btn${
                playGame || openAllGames ? " main-btn-ghost" : ""
              }`}
              onClick={() => {
                triggerConfetti();
                scrollToId(nextId);
              }}
            >
              {playGame || openAllGames ? t("Next →") : t(cta)}
            </button>
          ) : null}
        </div>
      </div>
      <div className="image-content">
        <button
          type="button"
          className={`featured-thumb interactable${
            openAllGames ? " all-games-glow" : ""
          }`}
          onClick={() => {
            if (openAllGames && onOpenAllGames) onOpenAllGames();
            else if (playGame) onPlayGame(playGame);
          }}
          disabled={!playGame && !openAllGames}
        >
          <img
            src={thumbSrc}
            alt={displayTitle}
            loading="eager"
            decoding="async"
            onError={(e) => {
              const img = e.currentTarget;
              const step = Number(img.dataset.fb || "0");
              const next = candidates[step + 1];
              if (next) {
                img.dataset.fb = String(step + 1);
                img.src = encodePath(next);
              }
            }}
          />
          {openAllGames ? (
            <span className="corner-light" aria-hidden="true" />
          ) : null}
          {openAllGames || playGame ? (
            <span className="play-badge">
              {openAllGames ? t("▶ All Games") : t("▶ Play")}
            </span>
          ) : null}
        </button>
      </div>
    </div>
  );
}

function HorizontalSection({
  section,
  onOpenModal,
  onPlayGame,
}: {
  section: Extract<VerticalSection, { kind: "horizontal" }>;
  onOpenModal: (key: string) => void;
  onPlayGame: (game: Game) => void;
}) {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const slideCount = section.slides.length;

  useEffect(() => {
    const main = document.getElementById("main_scroll");
    const sectionEl = sectionRef.current;
    const track = trackRef.current;
    if (!main || !sectionEl || !track) return;

    const update = () => {
      const mainRect = main.getBoundingClientRect();
      const sectionRect = sectionEl.getBoundingClientRect();
      const viewH = main.clientHeight;
      const scrollable = Math.max(1, sectionEl.offsetHeight - viewH);
      const traveled = mainRect.top - sectionRect.top;
      const progress = Math.min(1, Math.max(0, traveled / scrollable));

      // Map vertical scroll → horizontal slide index
      const idx = Math.min(
        slideCount - 1,
        Math.max(0, Math.round(progress * (slideCount - 1)))
      );

      track.style.transform = `translate3d(${-idx * 100}vw, 0, 0)`;

      if (idx !== activeRef.current) {
        activeRef.current = idx;
        setActive(idx);
        const slide = section.slides[idx];
        if (slide) applyTheme(slide.color, slide.textColor);
      }
    };

    main.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();

    return () => {
      main.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [section.slides, slideCount]);

  const go = (idx: number) => {
    const main = document.getElementById("main_scroll");
    const sectionEl = sectionRef.current;
    if (!main || !sectionEl) return;

    const viewH = main.clientHeight;
    const scrollable = Math.max(1, sectionEl.offsetHeight - viewH);
    const sectionTop =
      sectionEl.getBoundingClientRect().top -
      main.getBoundingClientRect().top +
      main.scrollTop;
    const target =
      sectionTop + (idx / Math.max(1, slideCount - 1)) * scrollable;

    main.scrollTo({ top: target, behavior: "smooth" });
  };

  return (
    <section
      ref={sectionRef}
      className="horizontal-wrapper"
      id={section.id}
      data-ui-color={section.color}
      data-ui-text-color={section.textColor}
      style={{ height: `${slideCount * 100}vh` }}
    >
      <div className="horizontal-pin">
        <div className="horizontal-track" ref={trackRef}>
          {section.slides.map((slide: SlideData) => (
            <div
              key={slide.id}
              className="horizontal-slide"
              id={slide.id}
              data-ui-color={slide.color}
              data-ui-text-color={slide.textColor}
            >
              <ContentBlock
                label={slide.label}
                emoji={slide.emoji}
                title={slide.title}
                excerpt={slide.excerpt}
                body={slide.body}
                cta={slide.cta}
                nextId={undefined}
                playGame={slide.playGame}
                image={slide.image}
                onOpenModal={onOpenModal}
                onPlayGame={onPlayGame}
              />
            </div>
          ))}
        </div>

        <nav className="horizontal-nav" aria-label="Horizontal section navigation">
          <button
            type="button"
            className="nav-arrow prev interactable"
            style={{
              opacity: active === 0 ? 0 : 1,
              pointerEvents: active === 0 ? "none" : "auto",
            }}
            onClick={() => go(Math.max(0, active - 1))}
            aria-label={t("Previous slide")}
          >
            ‹
          </button>
          {section.slides.map((slide, i) => (
            <button
              key={slide.id}
              type="button"
              className={`dot interactable${i === active ? " active" : ""}`}
              onClick={() => go(i)}
              aria-label={t("Go to slide {n}", { n: i + 1 })}
            />
          ))}
          <button
            type="button"
            className="nav-arrow next interactable"
            style={{
              opacity: active === slideCount - 1 ? 0 : 1,
              pointerEvents: active === slideCount - 1 ? "none" : "auto",
            }}
            onClick={() => go(Math.min(slideCount - 1, active + 1))}
            aria-label={t("Next slide")}
          >
            ›
          </button>
        </nav>

        <div className="horizontal-scroll-hint" aria-hidden>
          {t("Scroll for next →")}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const { t } = useI18n();
  const [modalKey, setModalKey] = useState<string | null>(null);
  const modalItem = modalKey ? MODAL_CONTENT[modalKey] : undefined;
  const modal = modalItem
    ? {
        title: t(modalItem.title),
        html: t(modalItem.html),
        icon: MODAL_ICONS[modalKey!] ?? "🎮",
      }
    : null;
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [recSeed, setRecSeed] = useState<Game | null>(null);
  const [recGames, setRecGames] = useState<Game[]>([]);
  const [allGamesOpen, setAllGamesOpen] = useState(false);
  const [gamesCatalog, setGamesCatalog] = useState<"all" | "premium">("all");
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVertical, setActiveVertical] = useState(0);
  const gridRef = useRef<HTMLDivElement>(null);
  const activeGameRef = useRef<Game | null>(null);
  const allGamesOpenRef = useRef(false);
  const skipHistoryPopRef = useRef(false);

  activeGameRef.current = activeGame;
  allGamesOpenRef.current = allGamesOpen;

  const dismissRecommendations = useCallback(() => {
    setRecSeed(null);
    setRecGames([]);
  }, []);

  const closeActiveGame = useCallback(() => {
    const justPlayed = activeGameRef.current;
    if (!justPlayed) return;

    skipHistoryPopRef.current = true;
    setActiveGame(null);
    if (window.history.state?.playarena === "game") {
      window.history.back();
    } else {
      skipHistoryPopRef.current = false;
    }

    const picks = getRecommendationsForSession(justPlayed, 8);
    if (picks.length) {
      setRecSeed(justPlayed);
      setRecGames(picks);
    }
  }, []);

  const playGame = useCallback((game: Game) => {
    dismissRecommendations();
    recordPlay(game);
    setActiveGame(game);
    window.history.pushState({ playarena: "game" }, "");
  }, [dismissRecommendations]);

  const closeAllGames = useCallback(() => {
    if (!allGamesOpenRef.current) return;
    skipHistoryPopRef.current = true;
    setAllGamesOpen(false);
    const state = window.history.state?.playarena;
    if (state === "all-games" || state === "premium-games") {
      window.history.back();
    } else {
      skipHistoryPopRef.current = false;
    }
  }, []);

  const openAllGames = useCallback(() => {
    setGamesCatalog("all");
    setAllGamesOpen(true);
    window.history.pushState({ playarena: "all-games" }, "");
  }, []);

  const openPremiumGames = useCallback(() => {
    setGamesCatalog("premium");
    setAllGamesOpen(true);
    window.history.pushState({ playarena: "premium-games" }, "");
  }, []);

  const goNav = useCallback(
    (href: string) => {
      setMenuOpen(false);
      if (href === "#all-games") {
        openAllGames();
        return;
      }
      if (href === "#premium-games") {
        openPremiumGames();
        return;
      }
      scrollToId(href.slice(1));
    },
    [openAllGames, openPremiumGames]
  );

  const catalogNav = useCallback(
    (href: string) => {
      if (href === "#all-games") {
        setGamesCatalog("all");
        window.history.replaceState({ playarena: "all-games" }, "");
        return;
      }
      if (href === "#premium-games") {
        setGamesCatalog("premium");
        window.history.replaceState({ playarena: "premium-games" }, "");
        return;
      }
      closeAllGames();
      window.setTimeout(() => scrollToId(href.slice(1)), 40);
    },
    [closeAllGames]
  );

  useEffect(() => {
    const onPopState = () => {
      if (skipHistoryPopRef.current) {
        skipHistoryPopRef.current = false;
        return;
      }
      // Phone/browser back: close game first (with recs), then All Games
      if (activeGameRef.current) {
        const justPlayed = activeGameRef.current;
        setActiveGame(null);
        const picks = getRecommendationsForSession(justPlayed, 8);
        if (picks.length) {
          setRecSeed(justPlayed);
          setRecGames(picks);
        }
        return;
      }
      if (allGamesOpenRef.current) {
        setAllGamesOpen(false);
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const openModal = useCallback((key: string) => {
    if (MODAL_CONTENT[key]) setModalKey(key);
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const dot = document.getElementById("cursor-dot");
    const outline = document.getElementById("cursor-outline");
    if (!dot || !outline) return;

    const onMove = (e: MouseEvent) => {
      dot.style.left = `${e.clientX}px`;
      dot.style.top = `${e.clientY}px`;
      outline.animate(
        { left: `${e.clientX}px`, top: `${e.clientY}px` },
        { duration: 500, fill: "forwards" }
      );
    };

    window.addEventListener("mousemove", onMove);
    const bindHover = () => {
      document.querySelectorAll("a, button, .interactable").forEach((el) => {
        el.addEventListener("mouseenter", () =>
          document.body.classList.add("hovering")
        );
        el.addEventListener("mouseleave", () =>
          document.body.classList.remove("hovering")
        );
      });
    };
    bindHover();
    return () => window.removeEventListener("mousemove", onMove);
  }, [modalKey, activeGame]);

  useEffect(() => {
    const canvas = document.getElementById(
      "bg-canvas"
    ) as HTMLCanvasElement | null;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const mouse = { x: -1000, y: -1000 };
    let raf = 0;

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w;
      canvas.height = h;
    };

    class Particle {
      x = 0;
      y = 0;
      vx = 0;
      vy = 0;
      size = 1;
      opacity = 0.1;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 1.4;
        this.vy = (Math.random() - 0.5) * 1.4;
        this.size = 2 + Math.random() * 3;
        this.opacity = 0.08 + Math.random() * 0.12;
      }
      update() {
        const dx = this.x - mouse.x;
        const dy = this.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 200) {
          const f = (200 - dist) / 200;
          const a = Math.atan2(dy, dx);
          this.vx += Math.cos(a) * f * 1.2;
          this.vy += Math.sin(a) * f * 1.2;
        }
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.99;
        this.vy *= 0.99;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }
      draw() {
        ctx!.save();
        ctx!.globalAlpha = this.opacity;
        ctx!.fillStyle = getComputedStyle(document.body).color;
        ctx!.beginPath();
        ctx!.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.restore();
      }
    }

    resize();
    const particles = Array.from({ length: 28 }, () => new Particle());
    const onMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  useEffect(() => {
    const container = gridRef.current;
    if (!container) return;
    container.innerHTML = "";

    const rows = 6;
    const cols = 40;
    const tweens: gsap.core.Tween[] = [];
    const withSquare = GAMES.filter(
      (g) =>
        g.square &&
        !g.square.includes("&") &&
        !g.name.includes("&")
    );
    const pool = withSquare.length ? withSquare : GAMES.filter((g) => g.square);
    const thumbs = pool.map((g) => encodePath(g.square || g.thumbnail));

    for (let r = 0; r < rows; r++) {
      const line = document.createElement("div");
      line.className = "line";
      let last = -1;
      for (let c = 0; c < cols; c++) {
        const item = document.createElement("div");
        item.className = "item";
        const img = document.createElement("img");
        let idx = Math.floor(Math.random() * thumbs.length);
        while (idx === last && thumbs.length > 1) {
          idx = Math.floor(Math.random() * thumbs.length);
        }
        last = idx;
        img.src = thumbs[idx];
        img.alt = "";
        img.loading = "lazy";
        img.onerror = () => {
          // Swap to another thumb; hide card if none load
          let tries = 0;
          const swap = () => {
            tries += 1;
            if (tries > 6) {
              item.remove();
              return;
            }
            const next = Math.floor(Math.random() * thumbs.length);
            img.src = thumbs[next];
          };
          img.onerror = swap;
          swap();
        };
        item.appendChild(img);
        line.appendChild(item);
      }
      container.appendChild(line);
    }

    container.querySelectorAll(".line").forEach((line, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      gsap.set(line, { x: 0 });
      tweens.push(
        gsap.to(line, {
          x: () => dir * ((line as HTMLElement).scrollWidth / 3),
          duration: 120 + Math.random() * 80,
          ease: "none",
          repeat: -1,
        })
      );
    });

    return () => tweens.forEach((t) => t.kill());
  }, []);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const els = document.querySelectorAll(".magnetic-btn");
    const cleanups: Array<() => void> = [];

    els.forEach((el) => {
      const node = el as HTMLElement;
      const onMove = (e: MouseEvent) => {
        const rect = node.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(node, {
          x: x * 0.35,
          y: y * 0.35,
          duration: 0.3,
          ease: "power2.out",
        });
      };
      const onLeave = () => {
        gsap.to(node, {
          x: 0,
          y: 0,
          duration: 0.8,
          ease: "elastic.out(1, 0.4)",
        });
      };
      node.addEventListener("mousemove", onMove);
      node.addEventListener("mouseleave", onLeave);
      cleanups.push(() => {
        node.removeEventListener("mousemove", onMove);
        node.removeEventListener("mouseleave", onLeave);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  useEffect(() => {
    const verticalSlides = document.querySelectorAll("#main_scroll > section");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const target = entry.target as HTMLElement;
          let color = target.dataset.uiColor;
          let text = target.dataset.uiTextColor;

          if (target.classList.contains("horizontal-wrapper")) {
            const slides = target.querySelectorAll(".horizontal-slide");
            const track = target.querySelector(
              ".horizontal-track"
            ) as HTMLElement | null;
            let idx = 0;
            if (track) {
              const match = track.style.transform.match(/-?(\d+(?:\.\d+)?)/);
              if (match) idx = Math.round(Number(match[1]) / 100);
            }
            const slide = slides[idx] as HTMLElement | undefined;
            color = slide?.dataset.uiColor || color;
            text = slide?.dataset.uiTextColor || text;
          }

          if (color && text) applyTheme(color, text);

          const idx = Array.from(verticalSlides).indexOf(target);
          if (idx !== -1) setActiveVertical(idx);

          target.classList.add("section-visible");
          gsap.to(
            target.querySelectorAll(
              "h1, p, .category-label, .excerpt, img, .pill-container, .featured-thumb img"
            ),
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              stagger: 0.04,
              overwrite: "auto",
            }
          );
        });
      },
      { threshold: [0, 0.08, 0.15], rootMargin: "0px 0px -10% 0px" }
    );

    verticalSlides.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  /** Main-page scroll parallax (skip tall sticky sections — they break content) */
  useEffect(() => {
    const main = document.getElementById("main_scroll");
    if (!main) return;

    const updateParallax = () => {
      const sections = main.querySelectorAll<HTMLElement>(
        "#main_scroll > section.slide:not(.game-swiper-section)"
      );
      const viewH = window.innerHeight;

      sections.forEach((section) => {
        if (section.classList.contains("horizontal-wrapper")) return;
        if (section.classList.contains("iso-section")) return;

        const rect = section.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewH) return;

        const progress = Math.max(
          -1,
          Math.min(1, (viewH / 2 - (rect.top + rect.height / 2)) / viewH)
        );

        const text = section.querySelector<HTMLElement>(".text-content");
        const media = section.querySelector<HTMLElement>(".image-content");
        const emoji = section.querySelector<HTMLElement>(".emoji-float");

        if (text) gsap.set(text, { y: progress * 36, force3D: true });
        if (media) gsap.set(media, { y: progress * -48, force3D: true });
        if (emoji) gsap.set(emoji, { y: progress * 60, force3D: true });
      });

      const introGrid = document.querySelector<HTMLElement>("#intro .grid");
      const introLogo = document.querySelector<HTMLElement>(
        "#intro .cover .logo"
      );
      const introHint = document.querySelector<HTMLElement>(
        "#intro .scroll-hint"
      );
      const introSection = document.getElementById("intro");
      if (introSection && introGrid) {
        const rect = introSection.getBoundingClientRect();
        const progress = Math.min(1, Math.max(0, -rect.top / viewH));
        gsap.set(introGrid, {
          y: progress * 180,
          scale: 1 + progress * 0.08,
          force3D: true,
        });
        if (introLogo) {
          gsap.set(introLogo, {
            y: progress * -90,
            opacity: Math.max(0, 1 - progress * 1.2),
          });
        }
        if (introHint) {
          gsap.set(introHint, { opacity: Math.max(0, 1 - progress * 2) });
        }
      }
    };

    main.addEventListener("scroll", updateParallax, { passive: true });
    window.addEventListener("resize", updateParallax);
    updateParallax();

    return () => {
      main.removeEventListener("scroll", updateParallax);
      window.removeEventListener("resize", updateParallax);
    };
  }, []);

  return (
    <>
      <canvas id="bg-canvas" />
      <canvas id="confetti-canvas" />
      <div className="cursor-dot" id="cursor-dot" />
      <div className="cursor-outline" id="cursor-outline" />

      {activeGame ? (
        <GamePlayModal game={activeGame} onClose={closeActiveGame} />
      ) : null}

      {recSeed && recGames.length && !activeGame ? (
        <RecommendationsPanel
          seed={recSeed}
          recommendations={recGames}
          onPlay={playGame}
          onDismiss={dismissRecommendations}
        />
      ) : null}

      <AllGamesParallax
        open={allGamesOpen}
        catalog={gamesCatalog}
        onClose={closeAllGames}
        onPlayGame={playGame}
        onNavigate={catalogNav}
      />

      <header className="fixed-header">
        <a
          href="#intro"
          className="brand-mark interactable magnetic-btn"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            scrollToId("intro");
          }}
        >
          <img
            src={BRAND.logo}
            alt={BRAND.name}
            className="brand-logo"
          />
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`interactable magnetic-btn${
                link.href === "#premium-games" ? " nav-premium" : ""
              }`}
              onClick={(e) => {
                e.preventDefault();
                goNav(link.href);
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
        <button
          type="button"
          className="premium-crown-btn interactable magnetic-btn"
          aria-label={t("Open Premium Games")}
          title={t("Premium Games")}
          onClick={() => {
            setMenuOpen(false);
            openPremiumGames();
          }}
        >
          <CrownIcon />
        </button>
        <div className="header-actions">
          <LanguageSwitcher />
          <button
            type="button"
            className={`nav-burger interactable${menuOpen ? " is-open" : ""}`}
            aria-label={menuOpen ? t("Close menu") : t("Open menu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <div
        className={`mobile-nav-overlay${menuOpen ? " active" : ""}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <nav
        className={`mobile-nav-drawer${menuOpen ? " active" : ""}`}
        aria-label="Mobile navigation"
      >
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={`interactable${
              link.href === "#premium-games" ? " nav-premium" : ""
            }`}
            onClick={(e) => {
              e.preventDefault();
              goNav(link.href);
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

      <div
        className={`modal-overlay${modal ? " active" : ""}`}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-card">
          <button
            type="button"
            className="modal-close interactable magnetic-btn"
            onClick={() => setModalKey(null)}
            aria-label={t("Close")}
          >
            ×
          </button>
          <span id="m_icon">{modal?.icon}</span>
          <h1 className="modal-title">{modal?.title}</h1>
          <div
            className="modal-desc"
            dangerouslySetInnerHTML={{ __html: modal?.html ?? "" }}
          />
        </div>
      </div>

      <nav className="vertical-nav" aria-label="Section navigation">
        {SECTIONS.map((section, i) => (
          <button
            key={section.id}
            type="button"
            className={`dot interactable magnetic-btn${
              i === activeVertical ? " active" : ""
            }`}
            onClick={() => scrollToId(section.id)}
            aria-label={`Go to ${section.id}`}
          />
        ))}
      </nav>

      <main className="vertical-scroll-snap" id="main_scroll">
        {SECTIONS.map((section) => {
          if (section.kind === "intro") {
            return (
              <section
                key={section.id}
                className="slide"
                id="intro"
                data-ui-color={section.color}
                data-ui-text-color={section.textColor}
                onClick={() => {
                  triggerConfetti();
                  scrollToId("welcome");
                }}
              >
                <div className="cover">
                  <div className="logo">
                    <img
                      src={BRAND.logo}
                      alt={BRAND.name}
                      className="intro-logo"
                    />
                    <small>{t(BRAND.tagline)}</small>
                  </div>
                </div>
                <div
                  className="grid"
                  id="grid-container"
                  ref={gridRef}
                  aria-hidden
                />
                <div className="scroll-hint">{t("Scroll to Explore")}</div>
      </section>
            );
          }

          if (section.kind === "footer") {
            return (
              <footer
                key={section.id}
                className="slide site-footer"
                id={section.id}
                data-ui-color={section.color}
                data-ui-text-color={section.textColor}
              >
                <div className="site-footer-inner">
                  <a
                    href="#intro"
                    className="site-footer-brand interactable"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToId("intro");
                    }}
                  >
                    <img
                      src={BRAND.logo}
                      alt={BRAND.name}
                      className="footer-logo"
                    />
                  </a>
                  <p className="site-footer-tagline">{t(BRAND.tagline)}</p>
                  <nav className="site-footer-nav" aria-label="Footer">
                    {NAV_LINKS.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        className="interactable"
                        onClick={(e) => {
                          e.preventDefault();
                          if (link.href === "#all-games") {
                            openAllGames();
                            return;
                          }
                          if (link.href === "#premium-games") {
                            openPremiumGames();
                            return;
                          }
                          scrollToId(link.href.slice(1));
                        }}
                      >
                        {t(link.label)}
                      </a>
                    ))}
                  </nav>
                  <p className="site-footer-copy">
                    © {new Date().getFullYear()} Copyright. All rights reserved.
                  </p>
                </div>
              </footer>
            );
          }

          if (section.kind === "isometric") {
            return (
              <IsometricGameCards
                key={section.id}
                onPlayGame={playGame}
              />
            );
          }

          if (section.kind === "swiper") {
            return (
              <GameFeatureSwiper
                key={section.id}
                onPlayGame={playGame}
              />
            );
          }

          if (section.kind === "horizontal") {
            return (
              <HorizontalSection
                key={section.id}
                section={section}
                onOpenModal={openModal}
                onPlayGame={playGame}
              />
            );
          }

          return (
            <section
              key={section.id}
              className="slide"
              id={section.id}
              data-ui-color={section.color}
              data-ui-text-color={section.textColor}
            >
              <ContentBlock
                label={section.label}
                emoji={section.emoji}
                title={section.title}
                excerpt={section.excerpt}
                body={section.body}
                cta={section.cta}
                nextId={section.nextId}
                playGame={section.playGame}
                pills={section.pills}
                image={section.image}
                openAllGames={section.openAllGames}
                onOpenModal={openModal}
                onPlayGame={playGame}
                onOpenAllGames={openAllGames}
              />
            </section>
          );
        })}
      </main>
    </>
  );
}
