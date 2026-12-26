import {useEffect, useRef, useState, type MouseEvent} from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import {siteConfig} from '../config/siteConfig';
import {useLanguage} from '../context/LanguageContext';

const BAR_HEIGHTS = [0.28, 0.36, 0.33, 0.45, 0.54, 0.5, 0.66, 0.74, 0.7, 0.86, 0.96];

export function BookEditorialVisual() {
  const {t} = useLanguage();
  const shouldReduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activePhase, setActivePhase] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const phases = t.howItWorks.steps;
  const phaseCount = phases.length || 4;

  useEffect(() => {
    if (shouldReduceMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActivePhase((prev) => (prev + 1) % phaseCount);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [phaseCount, shouldReduceMotion, isPaused]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {stiffness: 120, damping: 20, mass: 0.5});
  const smoothY = useSpring(mouseY, {stiffness: 120, damping: 20, mass: 0.5});

  const bookRotateY = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);
  const bookRotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const backdropShiftX = useTransform(smoothX, [-0.5, 0.5], [10, -10]);
  const backdropShiftY = useTransform(smoothY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    setIsPaused(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  const currentPhase = phases[activePhase] ?? phases[0];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      className="figma-card-dark relative flex h-full min-h-[430px] sm:min-h-[490px] w-full flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
    >
      {/* Ambient animated champagne and midnight glows */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-75 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(214, 178, 96, 0.28) 0%, transparent 70%)',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1, 1.15, 1],
                opacity: [0.6, 0.85, 0.6],
                x: [0, -18, 0],
                y: [0, 14, 0],
              }
        }
        transition={{duration: 9, repeat: Infinity, ease: 'easeInOut'}}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full opacity-80 blur-2xl"
        style={{
          background: 'radial-gradient(circle, rgba(197, 155, 67, 0.26) 0%, transparent 72%)',
        }}
        animate={
          shouldReduceMotion
            ? undefined
            : {
                scale: [1.05, 0.95, 1.05],
                x: [0, 20, 0],
                y: [0, -12, 0],
              }
        }
        transition={{duration: 11, repeat: Infinity, ease: 'easeInOut'}}
      />

      {/* Fine drafting grid & slowly rotating orbital rings */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          x: shouldReduceMotion ? 0 : backdropShiftX,
          y: shouldReduceMotion ? 0 : backdropShiftY,
          backgroundImage:
            'linear-gradient(to right, rgba(214, 178, 96, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(214, 178, 96, 0.22) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />

      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[43%] h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#D6B260]/20 sm:h-80 sm:w-80"
        animate={shouldReduceMotion ? undefined : {rotate: 360}}
        transition={{duration: 54, repeat: Infinity, ease: 'linear'}}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[43%] h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#D6B260]/12 sm:h-60 sm:w-60"
        animate={shouldReduceMotion ? undefined : {rotate: -360}}
        transition={{duration: 38, repeat: Infinity, ease: 'linear'}}
      />

      {/* Top quiet unboxed editorial bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#FBF9F5]/10 pb-3.5 text-xs">
        <div className="flex items-center gap-2 text-[#FBF9F5]/80">
          <span className="font-medium text-[#D6B260]">{siteConfig.brand.name}</span>
          <span aria-hidden="true" className="text-[#FBF9F5]/30">
            ·
          </span>
          <span className="truncate">Amazon KDP · Goodreads</span>
        </div>
        <span className="font-medium text-[#D6B260] tabular-nums">
          {String(activePhase + 1).padStart(2, '0')} / {String(phaseCount).padStart(2, '0')}
        </span>
      </div>

      {/* Center motion stage: rising sales curve + levitating 3-book cascade */}
      <div
        className="relative z-10 my-5 flex flex-1 items-center justify-center"
        style={{perspective: 1000}}
      >
        {/* Background animated momentum bars + ascending trajectory curve */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 flex h-36 flex-col justify-end"
        >
          <div className="flex h-24 items-end gap-1.5 px-2 opacity-40 sm:gap-2">
            {BAR_HEIGHTS.map((ratio, idx) => (
              <motion.div
                key={idx}
                className="h-full flex-1 origin-bottom rounded-t-sm"
                style={{
                  backgroundColor:
                    idx >= 8 ? 'rgba(214, 178, 96, 0.55)' : 'rgba(251, 249, 245, 0.14)',
                }}
                initial={{scaleY: ratio}}
                animate={
                  shouldReduceMotion
                    ? {scaleY: ratio}
                    : {scaleY: [ratio * 0.78, ratio, ratio * 0.86, ratio]}
                }
                transition={{
                  duration: 4.2,
                  delay: idx * 0.16,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            ))}
          </div>

          <svg
            viewBox="0 0 340 110"
            className="absolute inset-x-0 bottom-0 h-28 w-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="luxeCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(214, 178, 96, 0.2)" />
                <stop offset="55%" stopColor="rgba(214, 178, 96, 0.75)" />
                <stop offset="100%" stopColor="#D6B260" />
              </linearGradient>
            </defs>

            <motion.path
              d="M 12 96 C 85 88, 138 74, 195 52 C 245 33, 285 22, 328 12"
              stroke="url(#luxeCurveGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{pathLength: shouldReduceMotion ? 1 : 0.15, opacity: 0.65}}
              animate={
                shouldReduceMotion
                  ? {pathLength: 1, opacity: 0.9}
                  : {
                      pathLength: [0.15, 1, 1, 0.15],
                      opacity: [0.45, 1, 0.9, 0.45],
                    }
              }
              transition={{
                duration: 6.4,
                times: [0, 0.55, 0.85, 1],
                repeat: Infinity,
                ease: [0.16, 1, 0.3, 1],
              }}
            />

            <motion.circle
              cx="328"
              cy="12"
              r="4"
              fill="#D6B260"
              animate={
                shouldReduceMotion
                  ? {opacity: 0.9}
                  : {scale: [0.85, 1.35, 0.85], opacity: [0.5, 1, 0.5]}
              }
              transition={{duration: 2.8, repeat: Infinity, ease: 'easeInOut'}}
            />
          </svg>
        </div>

        {/* 3-Volume Floating Hardcover Composition */}
        <motion.div
          aria-hidden="true"
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX: bookRotateX,
                  rotateY: bookRotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          className="relative flex items-center justify-center py-4"
        >
          {/* Left companion volume */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {y: [4, -5, 4], rotate: [-8, -6, -8]}
            }
            transition={{duration: 6.2, repeat: Infinity, ease: 'easeInOut'}}
            className="absolute -left-10 sm:-left-14 top-6 h-44 w-32 sm:h-48 sm:w-36 rounded-r-xl rounded-l-sm border border-[#FBF9F5]/25 bg-gradient-to-br from-[#FBF9F5] to-[#E7DFD1] p-4 shadow-xl"
          >
            <div className="h-full border border-[#0B1222]/15 p-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-1 w-8 bg-[#9C7625]/70" />
                <div className="h-1 w-12 bg-[#0B1222]/25" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-16 rounded-full bg-[#0B1222]/70" />
                <div className="h-1 w-10 rounded-full bg-[#9C7625]/60" />
              </div>
            </div>
          </motion.div>

          {/* Right companion volume */}
          <motion.div
            animate={
              shouldReduceMotion
                ? undefined
                : {y: [-4, 6, -4], rotate: [8, 10, 8]}
            }
            transition={{duration: 5.8, repeat: Infinity, ease: 'easeInOut'}}
            className="absolute -right-10 sm:-right-14 top-8 h-44 w-32 sm:h-48 sm:w-36 rounded-r-xl rounded-l-sm border border-[#D6B260]/35 bg-gradient-to-br from-[#203152] to-[#070C17] p-4 shadow-xl"
          >
            <div className="h-full border border-[#D6B260]/25 p-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-1 w-7 bg-[#D6B260]/70" />
                <div className="h-1 w-11 bg-[#FBF9F5]/25" />
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-14 rounded-full bg-[#FBF9F5]/65" />
                <div className="h-1 w-9 rounded-full bg-[#D6B260]/55" />
              </div>
            </div>
          </motion.div>

          {/* Center Primary Luxury Hardcover */}
          <motion.div
            animate={shouldReduceMotion ? undefined : {y: [0, -9, 0]}}
            transition={{duration: 5.2, repeat: Infinity, ease: 'easeInOut'}}
            className="relative z-10 w-44 sm:w-48 aspect-[3/4] overflow-hidden rounded-r-xl rounded-l-sm border border-[#D6B260]/55 bg-gradient-to-br from-[#142038] via-[#0B1222] to-[#070C17] p-5 shadow-[0_24px_48px_-14px_rgba(0,0,0,0.65)]"
          >
            {/* Moving champagne foil sheen sweep */}
            {!shouldReduceMotion && (
              <motion.div
                className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-[#D6B260]/22 to-transparent"
                animate={{x: ['-120%', '360%']}}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 3.4,
                  ease: 'easeInOut',
                }}
              />
            )}

            {/* Spine crease */}
            <div className="absolute inset-y-0 left-3 w-px bg-[#D6B260]/35" />

            {/* Gold foil frame */}
            <div className="relative flex h-full flex-col justify-between border border-[#D6B260]/35 p-3.5">
              <div className="space-y-1.5">
                <div className="h-1 w-8 bg-[#D6B260]" />
                <div className="h-1 w-14 bg-[#D6B260]/45" />
              </div>

              <div className="my-auto flex flex-col items-center text-center">
                <svg
                  viewBox="0 0 64 64"
                  className="mb-3 h-11 w-11 text-[#D6B260]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 16c6-3 14-3 20 1 6-4 14-4 20-1v32c-6-3-14-3-20 1-6-4-14-4-20-1V16z" />
                  <path d="M32 17v32" />
                  <circle cx="32" cy="10" r="2.2" fill="currentColor" />
                </svg>
                <div className="h-1.5 w-20 rounded-full bg-[#FBF9F5]/80" />
                <div className="mt-2 h-1 w-12 rounded-full bg-[#D6B260]/65" />
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="h-1 w-10 bg-[#FBF9F5]/35" />
                <div className="h-2 w-2 rotate-45 border border-[#D6B260]/75" />
              </div>
            </div>

            {/* Swaying gold bookmark ribbon */}
            <motion.div
              animate={shouldReduceMotion ? undefined : {rotate: [-2.5, 2.5, -2.5]}}
              transition={{duration: 4.4, repeat: Infinity, ease: 'easeInOut'}}
              className="absolute -bottom-2.5 right-6 h-6 w-3 origin-top bg-[#C59B43] shadow-sm [clip-path:polygon(0_0,100%_0,100%_100%,50%_72%,0_100%)]"
            />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom interactive cycling campaign stage */}
      <div className="relative z-10 border-t border-[#FBF9F5]/12 pt-4">
        <div className="min-h-[68px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePhase}
              initial={{opacity: 0, y: 6}}
              animate={{opacity: 1, y: 0}}
              exit={{opacity: 0, y: -6}}
              transition={{duration: 0.24, ease: [0.16, 1, 0.3, 1]}}
            >
              <p className="font-serif text-lg font-medium text-[#FBF9F5]">
                {String(activePhase + 1).padStart(2, '0')}. {currentPhase?.title}
              </p>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#FBF9F5]/70 sm:text-sm">
                {currentPhase?.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Phase selector bars with subtle progress indicator */}
        <div className="mt-4 grid grid-cols-4 gap-2" role="tablist" aria-label="Campaign stages">
          {phases.map((phase, idx) => {
            const isActive = idx === activePhase;
            return (
              <button
                key={phase.title}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={phase.title}
                onClick={() => setActivePhase(idx)}
                className="group relative flex h-8 flex-col justify-center text-start focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B260]"
              >
                <span
                  className={`text-[11px] font-medium tabular-nums transition-colors ${
                    isActive ? 'text-[#D6B260]' : 'text-[#FBF9F5]/45 group-hover:text-[#FBF9F5]/80'
                  }`}
                >
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span className="relative mt-1.5 block h-0.5 w-full overflow-hidden rounded-full bg-[#FBF9F5]/15">
                  {isActive && (
                    <motion.span
                      key={`bar-${activePhase}-${isPaused}`}
                      className="block h-full w-full origin-left rtl:origin-right bg-[#D6B260]"
                      initial={{scaleX: shouldReduceMotion || isPaused ? 1 : 0}}
                      animate={{scaleX: 1}}
                      transition={{
                        duration: shouldReduceMotion || isPaused ? 0 : 3.6,
                        ease: 'linear',
                      }}
                    />
                  )}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
