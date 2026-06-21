"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  useScroll,
  useSpring,
  useMotionValueEvent,
} from "framer-motion";

/* ─── Frame paths ─── */
// Files are named frame_000.webp … frame_081.webp in public/sequence/
const TOTAL_FRAMES = 82;
const FRAME_PATHS: string[] = Array.from(
  { length: TOTAL_FRAMES },
  (_, i) => `/sequence/frame_${String(i).padStart(3, "0")}.webp`
);

/* ─── Colors ─── */
const NAVY = "#0a1628";
const GOLD = "#c9a84c";
const GOLD_LIGHT = "#e6c86e";
const GOLD_DIM = "#8a7535";

/* ─── Text overlay breakpoints ─── */
interface TextOverlay {
  progress: number;
  text: string;
  subtitle?: string;
  align: "center" | "left" | "right";
  hasCta?: boolean;
  isStats?: boolean;
}

const TEXT_OVERLAYS: TextOverlay[] = [
  {
    progress: 0.0,
    text: "Precision. Trust. Growth.",
    subtitle: "Where every number tells a story",
    align: "center",
  },
  {
    progress: 0.25,
    text: "From Chaos\nto Clarity.",
    align: "left",
  },
  {
    progress: 0.45,
    text: "",
    align: "center",
    isStats: true,
  },
  {
    progress: 0.65,
    text: "Every Number.\nEvery Detail.\nAccounted For.",
    align: "right",
  },
  {
    progress: 0.88,
    text: "Book Your\nConsultation.",
    align: "center",
    hasCta: true,
  },
];

const SCROLL_STATS = [
  { value: "15+", label: "Years" },
  { value: "500+", label: "Clients" },
  { value: "₹200Cr+", label: "Tax Saved" },
  { value: "99.8%", label: "Compliance" },
];

/** Compute opacity for an overlay — smooth ease in/out around target */
function getOverlayOpacity(current: number, target: number): number {
  const fadeWidth = 0.14;
  const dist = Math.abs(current - target);
  if (dist > fadeWidth) return 0;
  const t = 1 - dist / fadeWidth;
  return t * t * (3 - 2 * t); // smoothstep
}

/* ─── Component ─── */
export default function DocScroll() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  const [isLoaded, setIsLoaded] = useState(false);
  const [loadProgress, setLoadProgress] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showScrollHint, setShowScrollHint] = useState(true);

  /* ─── Preload all frames via new Image() ─── */
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);

    FRAME_PATHS.forEach((src, i) => {
      const img = new Image();
      img.src = src;
      img.onload = () => {
        loadedCount++;
        setLoadProgress(loadedCount / TOTAL_FRAMES);
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
      img.onerror = () => {
        loadedCount++;
        setLoadProgress(loadedCount / TOTAL_FRAMES);
        if (loadedCount === TOTAL_FRAMES) {
          imagesRef.current = images;
          setIsLoaded(true);
        }
      };
      images[i] = img;
    });
  }, []);

  /* ─── Canvas drawing ─── */
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[frameIndex];
    if (!canvas || !ctx || !img) return;

    const dpr = window.devicePixelRatio || 1;
    const logicalW = window.innerWidth;
    const logicalH = window.innerHeight;
    const bufferW = Math.round(logicalW * dpr);
    const bufferH = Math.round(logicalH * dpr);

    if (canvas.width !== bufferW || canvas.height !== bufferH) {
      canvas.width = bufferW;
      canvas.height = bufferH;
    }

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    // Cover fit in logical coordinates
    const imgAspect = img.naturalWidth / img.naturalHeight;
    const canvasAspect = logicalW / logicalH;
    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (imgAspect > canvasAspect) {
      drawH = logicalH;
      drawW = logicalH * imgAspect;
      drawX = (logicalW - drawW) / 2;
      drawY = 0;
    } else {
      drawW = logicalW;
      drawH = logicalW / imgAspect;
      drawX = 0;
      drawY = (logicalH - drawH) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  /* ─── Scroll tracking ─── */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    mass: 0.5,
  });

  useMotionValueEvent(smoothProgress, "change", (v) => {
    setScrollProgress(v);

    // Hide scroll hint after user starts scrolling
    if (v > 0.02 && showScrollHint) setShowScrollHint(false);

    const frameIndex = Math.min(
      Math.max(Math.round(v * (TOTAL_FRAMES - 1)), 0),
      TOTAL_FRAMES - 1
    );
    if (frameIndex !== currentFrameRef.current) {
      currentFrameRef.current = frameIndex;
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameIndex));
    }
  });

  /* ─── Draw first frame once loaded ─── */
  useEffect(() => {
    if (isLoaded) {
      drawFrame(0);
    }
  }, [isLoaded, drawFrame]);

  /* ─── Resize handling ─── */
  useEffect(() => {
    if (!isLoaded) return;
    const handleResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [isLoaded, drawFrame]);

  return (
    <section ref={containerRef} style={styles.container}>
      {/* ── Premium Loading Screen ── */}
      {!isLoaded && (
        <div style={styles.loader}>
          <div style={styles.loaderContent}>
            {/* Logo mark */}
            <div style={styles.loaderMark}>
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <path
                  d="M24 4L6 14v20l18 10 18-10V14L24 4z"
                  stroke={GOLD}
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M24 14l-10 6v12l10 6 10-6V20l-10-6z"
                  stroke={GOLD}
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.9"
                />
                <circle cx="24" cy="24" r="3" fill={GOLD} />
              </svg>
            </div>

            {/* Progress bar */}
            <div style={styles.progressBarTrack}>
              <div
                style={{
                  ...styles.progressBarFill,
                  width: `${loadProgress * 100}%`,
                }}
              />
            </div>

            <p style={styles.loaderText}>
              {Math.round(loadProgress * 100)}%
            </p>
          </div>
          <style>{animationKeyframes}</style>
        </div>
      )}

      {/* ── Fixed Canvas Background ── */}
      <canvas ref={canvasRef} style={styles.canvas} />

      {/* ── Cinematic Vignette Overlay ── */}
      <div style={styles.vignette} />

      {/* ── Sticky Viewport for Text Overlays ── */}
      <div style={styles.stickyWrapper}>
        {TEXT_OVERLAYS.map((overlay, i) => {
          const opacity = getOverlayOpacity(scrollProgress, overlay.progress);
          if (opacity <= 0) return null;

          const dist = scrollProgress - overlay.progress;
          const yOffset = dist * -100;

          /* ── Stats overlay ── */
          if (overlay.isStats) {
            return (
              <div
                key={i}
                style={{
                  ...styles.overlayBase,
                  opacity,
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    gap: "clamp(24px, 6vw, 72px)",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    transform: `translateY(${yOffset}px)`,
                    transition: "transform 0.1s ease-out",
                    padding: "0 clamp(20px, 4vw, 60px)",
                  }}
                >
                  {SCROLL_STATS.map((s, si) => (
                    <div key={si} style={{ textAlign: "center", minWidth: 90 }}>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "clamp(2rem, 5vw, 3.5rem)",
                          fontWeight: 800,
                          color: GOLD,
                          margin: 0,
                          letterSpacing: "-0.03em",
                          lineHeight: 1,
                          textShadow: `0 2px 30px ${GOLD}44, 0 0 60px rgba(10,22,40,0.8)`,
                        }}
                      >
                        {s.value}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: "clamp(0.6rem, 1.2vw, 0.78rem)",
                          fontWeight: 400,
                          color: "rgba(255,255,255,0.4)",
                          letterSpacing: "0.14em",
                          textTransform: "uppercase",
                          marginTop: 8,
                          textShadow: "0 2px 12px rgba(0,0,0,0.6)",
                        }}
                      >
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            );
          }

          /* ── Standard text overlay ── */
          return (
            <div
              key={i}
              style={{
                ...styles.overlayBase,
                opacity,
                justifyContent:
                  overlay.align === "left"
                    ? "flex-start"
                    : overlay.align === "right"
                    ? "flex-end"
                    : "center",
                textAlign: overlay.align,
                pointerEvents:
                  opacity > 0.5 && overlay.hasCta ? "auto" : "none",
              }}
            >
              <div
                style={{
                  ...styles.overlayTextBox,
                  alignItems:
                    overlay.align === "left"
                      ? "flex-start"
                      : overlay.align === "right"
                      ? "flex-end"
                      : "center",
                  paddingLeft:
                    overlay.align === "left"
                      ? "clamp(32px, 8vw, 140px)"
                      : undefined,
                  paddingRight:
                    overlay.align === "right"
                      ? "clamp(32px, 8vw, 140px)"
                      : undefined,
                  transform: `translateY(${yOffset}px)`,
                  transition: "transform 0.1s ease-out",
                }}
              >
                {/* Decorative line */}
                <div
                  style={{
                    width: overlay.progress === 0 ? 60 : 40,
                    height: 2,
                    background: `linear-gradient(90deg, ${GOLD}, transparent)`,
                    marginBottom: 8,
                    opacity: 0.8,
                  }}
                />

                <h2
                  style={{
                    ...styles.overlayHeading,
                    fontSize:
                      overlay.progress === 0
                        ? "clamp(2.2rem, 5.5vw, 5rem)"
                        : "clamp(1.6rem, 4.5vw, 4rem)",
                  }}
                >
                  {overlay.text.split("\n").map((line, j) => (
                    <span key={j}>
                      {line}
                      {j < overlay.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </h2>

                {overlay.subtitle && (
                  <p style={styles.subtitle}>{overlay.subtitle}</p>
                )}

                {overlay.hasCta && (
                  <button
                    style={styles.ctaButton}
                    onMouseEnter={(e) => {
                      const btn = e.currentTarget;
                      btn.style.background = GOLD_LIGHT;
                      btn.style.transform = "translateY(-2px) scale(1.03)";
                      btn.style.boxShadow = `0 8px 32px ${GOLD}66, 0 0 60px ${GOLD}33`;
                    }}
                    onMouseLeave={(e) => {
                      const btn = e.currentTarget;
                      btn.style.background = GOLD;
                      btn.style.transform = "translateY(0) scale(1)";
                      btn.style.boxShadow = `0 4px 24px ${GOLD}44, 0 0 40px ${GOLD}22`;
                    }}
                  >
                    Get Started
                    <span style={{ marginLeft: 10, fontSize: "1.1em" }}>→</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {/* ── Scroll Hint ── */}
        {isLoaded && showScrollHint && (
          <div style={styles.scrollHint}>
            <p style={styles.scrollHintText}>Scroll to explore</p>
            <div style={styles.scrollHintChevron}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                style={{ animation: "docscroll-bounce 2s ease-in-out infinite" }}
              >
                <path
                  d="M4 7l6 6 6-6"
                  stroke={GOLD}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        )}
      </div>

      <style>{animationKeyframes}</style>
    </section>
  );
}

/* ─── Styles ─── */
const styles: Record<string, React.CSSProperties> = {
  /* Loading screen */
  loader: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    background: `radial-gradient(ellipse at center, #0f1f36 0%, ${NAVY} 70%)`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  loaderContent: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "28px",
  },
  loaderMark: {
    animation: "docscroll-pulse 2s ease-in-out infinite",
    filter: `drop-shadow(0 0 20px ${GOLD}44)`,
  },
  progressBarTrack: {
    width: 200,
    height: 2,
    background: "rgba(255,255,255,0.08)",
    borderRadius: 1,
    overflow: "hidden",
  },
  progressBarFill: {
    height: "100%",
    background: `linear-gradient(90deg, ${GOLD_DIM}, ${GOLD})`,
    borderRadius: 1,
    transition: "width 0.2s ease-out",
    boxShadow: `0 0 12px ${GOLD}44`,
  },
  loaderText: {
    color: "rgba(255,255,255,0.35)",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.75rem",
    fontWeight: 400,
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    margin: 0,
  },

  /* Main container */
  container: {
    position: "relative",
    height: "320vh",
    width: "100%",
    touchAction: "pan-y",
  },

  /* Canvas — fixed full-screen background */
  canvas: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    display: "block",
    zIndex: 0,
  },

  /* Cinematic vignette */
  vignette: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: 1,
    background: `
      radial-gradient(ellipse 80% 80% at 50% 50%, transparent 30%, rgba(10,22,40,0.4) 100%),
      linear-gradient(to bottom, rgba(10,22,40,0.3) 0%, transparent 15%, transparent 85%, rgba(10,22,40,0.5) 100%)
    `,
  },

  /* Sticky viewport for text overlays */
  stickyWrapper: {
    position: "sticky",
    top: 0,
    width: "100%",
    height: "100vh",
    overflow: "hidden",
    zIndex: 2,
  },

  /* Overlay base */
  overlayBase: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    zIndex: 10,
  },

  /* Overlay text box */
  overlayTextBox: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    maxWidth: "min(88vw, 860px)",
    width: "100%",
  },

  /* Overlay heading */
  overlayHeading: {
    color: "#ffffff",
    fontFamily: "'Inter', sans-serif",
    fontWeight: 800,
    lineHeight: 1.1,
    margin: 0,
    textShadow: `
      0 2px 40px rgba(0,0,0,0.8),
      0 4px 80px rgba(10,22,40,0.9),
      0 0 120px rgba(10,22,40,0.6)
    `,
    letterSpacing: "-0.03em",
  },

  /* Subtitle */
  subtitle: {
    color: "rgba(255,255,255,0.5)",
    fontFamily: "'Inter', sans-serif",
    fontSize: "clamp(0.9rem, 2vw, 1.2rem)",
    fontWeight: 400,
    letterSpacing: "0.08em",
    textTransform: "uppercase" as const,
    margin: 0,
    textShadow: "0 2px 20px rgba(0,0,0,0.6)",
  },

  /* CTA Button */
  ctaButton: {
    background: GOLD,
    color: NAVY,
    border: "none",
    padding: "18px 48px",
    borderRadius: "60px",
    fontFamily: "'Inter', sans-serif",
    fontSize: "clamp(0.95rem, 1.8vw, 1.15rem)",
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.04em",
    transition: "all 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
    boxShadow: `0 4px 24px ${GOLD}44, 0 0 40px ${GOLD}22`,
    marginTop: 8,
    display: "inline-flex",
    alignItems: "center",
  },

  /* Scroll hint */
  scrollHint: {
    position: "absolute",
    bottom: 40,
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
    zIndex: 20,
    animation: "docscroll-fadeIn 1s ease-out 0.5s both",
  },
  scrollHintText: {
    color: "rgba(255,255,255,0.35)",
    fontFamily: "'Inter', sans-serif",
    fontSize: "0.7rem",
    fontWeight: 400,
    letterSpacing: "0.2em",
    textTransform: "uppercase" as const,
    margin: 0,
  },
  scrollHintChevron: {
    opacity: 0.5,
  },
};

/* ─── Keyframes ─── */
const animationKeyframes = `
@keyframes docscroll-pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 1;
  }
  50% {
    transform: scale(1.08);
    opacity: 0.7;
  }
}
@keyframes docscroll-bounce {
  0%, 100% {
    transform: translateY(0);
    opacity: 0.6;
  }
  50% {
    transform: translateY(6px);
    opacity: 1;
  }
}
@keyframes docscroll-fadeIn {
  from {
    opacity: 0;
    transform: translateX(-50%) translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateX(-50%) translateY(0);
  }
}
`;
