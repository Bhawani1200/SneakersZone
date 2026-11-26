import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDownRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { slides } from "./slidesData";

const MotionDiv = motion.div;
const MotionImg = motion.img;

const Banner = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const activeSlide = slides[currentSlide];

  useEffect(() => {
    if (isPaused) return undefined;

    const timer = setInterval(() => {
      setCurrentSlide((previous) => (previous + 1) % slides.length);
    }, 10000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const showNextSlide = () => {
    setCurrentSlide((previous) => (previous + 1) % slides.length);
  };

  const showPreviousSlide = () => {
    setCurrentSlide((previous) => (previous - 1 + slides.length) % slides.length);
  };

  return (
    <section
      aria-label="Featured collections"
      aria-roledescription="carousel"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false);
        }
      }}
      className="relative isolate h-[min(760px,82svh)] min-h-[590px] max-h-[760px] overflow-hidden bg-neutral-950 text-white"
    >
      <AnimatePresence mode="wait">
        <MotionDiv
          key={activeSlide.id}
          role="group"
          aria-roledescription="slide"
          aria-label={`${currentSlide + 1} of ${slides.length}: ${activeSlide.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <MotionImg
            src={activeSlide.img}
            alt=""
            aria-hidden="true"
            initial={{ scale: 1.04 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6.5, ease: "linear" }}
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/15" />
        </MotionDiv>
      </AnimatePresence>

      <div className="relative z-10 mx-auto flex h-full w-full max-w-[1920px] flex-col justify-between px-5 py-8 sm:px-10 sm:py-10 lg:px-20 lg:py-14">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-[0.28em] text-white/80 sm:text-sm">
            Chaubisedhaka Store
          </span>
          <span className="hidden text-xs font-medium uppercase tracking-[0.24em] text-white/70 sm:block">
            Style, made yours
          </span>
        </div>

        <div className="flex w-full flex-1 items-center py-10 sm:py-12">
          <AnimatePresence mode="wait">
            <MotionDiv
              key={activeSlide.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="max-w-3xl"
            >
              <p className="mb-5 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.24em] text-amber-200 sm:text-sm">
                <span className="h-px w-8 bg-amber-200" />
                {activeSlide.eyebrow}
              </p>
              <h1 className="max-w-3xl font-serif text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl">
                {activeSlide.title}
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-white/80 sm:mt-7 sm:text-lg sm:leading-8">
                {activeSlide.subtitle}
              </p>
              <Link
                to={activeSlide.link}
                className="mt-8 inline-flex min-h-14 items-center gap-6 rounded-full bg-white px-7 py-4 text-sm font-semibold text-neutral-950 transition duration-300 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:mt-10 sm:px-8"
              >
                {activeSlide.cta}
                <ArrowDownRight aria-hidden="true" size={18} />
              </Link>
            </MotionDiv>
          </AnimatePresence>
        </div>

        <div className="flex items-end justify-between gap-6 border-t border-white/25 pt-5 sm:pt-6">
          <div className="flex items-center gap-5 sm:gap-8">
            <p className="min-w-[58px] font-serif text-2xl tabular-nums sm:text-3xl">
              <span>{String(currentSlide + 1).padStart(2, "0")}</span>
              <span className="mx-1 text-white/45">/</span>
              <span className="text-white/55">
                {String(slides.length).padStart(2, "0")}
              </span>
            </p>
            <div className="flex items-center gap-2" aria-label="Choose a slide">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}: ${slide.title}`}
                  aria-current={index === currentSlide ? "true" : undefined}
                  className="group flex h-8 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span
                    className={`h-1 rounded-full transition-all duration-300 ${
                      index === currentSlide
                        ? "w-10 bg-amber-200 sm:w-14"
                        : "w-5 bg-white/45 group-hover:bg-white/80"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={showPreviousSlide}
              aria-label="Previous slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12"
            >
              <ChevronLeft aria-hidden="true" size={20} />
            </button>
            <button
              type="button"
              onClick={showNextSlide}
              aria-label="Next slide"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 text-white transition hover:border-white hover:bg-white hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-12 sm:w-12"
            >
              <ChevronRight aria-hidden="true" size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
