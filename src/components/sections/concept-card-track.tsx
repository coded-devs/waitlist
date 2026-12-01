"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";

const concepts = [
  {
    title: "Connect.",
    description:
      "Share what matters to you, meet people with similar interests and join conversations.",
    cardClassName: "bg-espresso text-bianca",
    titleClassName: "text-saffron",
    descriptionClassName: "text-bianca/85",
    markerClassName: "bg-saffron",
    holeClassName: "border-espresso",
  },
  {
    title: "Discover.",
    description: "Explore relevant content, interesting creators, products and new ideas.",
    cardClassName: "bg-saffron text-espresso",
    titleClassName: "text-espresso",
    descriptionClassName: "text-espresso/80",
    markerClassName: "bg-espresso",
    holeClassName: "border-saffron",
  },
  {
    title: "Earn.",
    description:
      "Turn your creativity into income through opportunities to work with brands and businesses.",
    cardClassName: "bg-berry text-bianca",
    titleClassName: "text-bianca",
    descriptionClassName: "text-bianca/85",
    markerClassName: "bg-bianca",
    holeClassName: "border-berry",
  },
  {
    title: "Grow.",
    description: "Showcase your products, reach more customers and turn attention into sales.",
    cardClassName: "border border-espresso/10 bg-bianca text-espresso",
    titleClassName: "text-espresso",
    descriptionClassName: "text-mocha",
    markerClassName: "bg-berry",
    holeClassName: "border-bianca",
  },
];

const stickyTop = 92;

export function ConceptCardTrack({ children }: { children: ReactNode }) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const stickyPanelRef = useRef<HTMLDivElement>(null);
  const cardViewportRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLOListElement>(null);
  const travelDistanceRef = useRef(0);
  const previousTrackX = useRef(0);
  const resetSwingTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [travelDistance, setTravelDistance] = useState(0);
  const [stickyHeight, setStickyHeight] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: scrollAreaRef,
    offset: [`start ${stickyTop}px`, `end ${stickyTop + stickyHeight}px`],
  });
  const trackX = useMotionValue(0);
  const swingTarget = useMotionValue(0);
  const swing = useSpring(swingTarget, {
    stiffness: 160,
    damping: 22,
    mass: 0.7,
  });

  useLayoutEffect(() => {
    const stickyPanel = stickyPanelRef.current;
    const cardViewport = cardViewportRef.current;
    const cards = cardsRef.current;
    if (!stickyPanel || !cardViewport || !cards) return;

    const measureTravel = () => {
      const nextDistance = Math.max(0, Math.ceil(cards.scrollWidth - cardViewport.clientWidth));
      const nextStickyHeight = stickyPanel.clientHeight;

      if (nextStickyHeight !== stickyHeight) setStickyHeight(nextStickyHeight);
      if (nextDistance === travelDistanceRef.current) return;

      travelDistanceRef.current = nextDistance;
      setTravelDistance(nextDistance);
      trackX.set(-scrollYProgress.get() * nextDistance);
    };

    measureTravel();
    const resizeObserver = new ResizeObserver(measureTravel);
    resizeObserver.observe(stickyPanel);
    resizeObserver.observe(cardViewport);
    resizeObserver.observe(cards);

    return () => resizeObserver.disconnect();
  }, [scrollYProgress, stickyHeight, trackX]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    trackX.set(-latest * travelDistanceRef.current);
  });

  useMotionValueEvent(trackX, "change", (latest) => {
    const scrollDelta = latest - previousTrackX.current;
    previousTrackX.current = latest;

    if (Math.abs(scrollDelta) < 0.5) return;

    const swingAngle = Math.max(-6, Math.min(6, scrollDelta * 0.12));
    swingTarget.set(swingAngle);

    if (resetSwingTimer.current) clearTimeout(resetSwingTimer.current);
    resetSwingTimer.current = setTimeout(() => swingTarget.set(0), 140);
  });

  useEffect(
    () => () => {
      if (resetSwingTimer.current) clearTimeout(resetSwingTimer.current);
    },
    [],
  );

  return (
    <div
      ref={scrollAreaRef}
      className="relative mt-10 sm:mt-14"
      style={
        {
          height:
            stickyHeight === 0
              ? `calc(100svh + ${stickyTop}px)`
              : `${stickyTop + stickyHeight + travelDistance}px`,
          "--concept-anchor-y": "clamp(44px, 4.4vw, 72px)",
          "--concept-lean-room": "clamp(24px, 2.4vw, 40px)",
        } as CSSProperties
      }
    >
      <div
        ref={stickyPanelRef}
        className="sticky top-[5.75rem] w-full"
        role="region"
        aria-label="Meet Twizrr banner and Connect, Discover, Earn and Grow cards. Scroll down to view each card."
      >
        <div className="mb-6 sm:mb-8">{children}</div>

        <div ref={cardViewportRef} className="overflow-hidden">
          <motion.ol
            ref={cardsRef}
            className="mt-[var(--concept-lean-room)] flex w-max gap-5 sm:gap-6"
            style={{ x: trackX }}
          >
            {concepts.map((concept) => (
              <li key={concept.title} className="w-[min(78vw,22rem)] shrink-0">
                <motion.article
                  className={`relative flex min-h-72 flex-col rounded-3xl px-5 pt-[calc(var(--concept-anchor-y)+3.5rem)] pb-6 shadow-lg sm:px-6 ${concept.cardClassName}`}
                  style={{
                    rotate: prefersReducedMotion ? 0 : swing,
                    transformOrigin: "50% var(--concept-anchor-y)",
                  }}
                >
                  <span
                    className={`absolute top-[calc(var(--concept-anchor-y)-1.5rem)] left-1/2 z-20 flex size-12 -translate-x-1/2 items-center justify-center rounded-xl shadow-md ${concept.markerClassName}`}
                    aria-hidden="true"
                  >
                    <span
                      className={`bg-bianca relative size-3 rounded-full border ${concept.holeClassName}`}
                    />
                  </span>

                  <h3 className={`font-display text-2xl font-bold ${concept.titleClassName}`}>
                    {concept.title}
                  </h3>
                  <p
                    className={`mt-4 text-sm leading-relaxed sm:text-base ${concept.descriptionClassName}`}
                  >
                    {concept.description}
                  </p>
                </motion.article>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </div>
  );
}
