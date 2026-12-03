import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { ChevronLeft, ChevronRight, Flame, Loader2 } from "lucide-react";
import LaunchCard from "../shared/LaunchCard";
import api from "../../api/api";

const DealsOfTheDay = () => {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 34,
    seconds: 56,
  });

  const scrollRef = useRef(null);
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOfferProducts = async () => {
      setIsLoading(true);
      try {
        const { data } = await api.get(
          "/user/public/products?pageNumber=0&pageSize=100&sortBy=productId&sortOrder=desc&minPrice=0&maxPrice=999999",
        );

        const formattedProducts = (data.content || [])
          .filter((product) => {
            const sections = Array.isArray(product.sections)
              ? product.sections.map((sec) =>
                  typeof sec === "object" ? sec.id : sec,
                )
              : typeof product.sections === "string"
                ? product.sections.split(",").map((s) => s.trim())
                : [];
            return sections.includes("offer");
          })
          .map((product) => ({
            ...product,
            productId: product.productId || product.id,
            image: product.image
              ? product.image.startsWith("http")
                ? product.image
                : `http://localhost:8080/images/${product.image}`
              : "/placeholder-product.png",
          }));

        setProducts(formattedProducts);
      } catch (error) {
        console.error("Failed to fetch offer products", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOfferProducts();
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;

        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 23;
          minutes = 59;
          seconds = 59;
        }

        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = scrollRef.current.offsetWidth;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const dealsProducts = products;

  return (
    <section
      id="offer-section"
      className="relative isolate overflow-hidden bg-[#0c0a08] py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-56 left-1/2 h-[34rem] w-[56rem] -translate-x-1/2 rounded-full bg-amber-500/[0.12] blur-[120px]" />
        <div className="absolute -bottom-72 -right-32 h-[32rem] w-[32rem] rounded-full bg-orange-700/[0.10] blur-[120px]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,10,8,0.12)_0%,#0c0a08_82%)]" />
      </div>

      <div className="mx-auto w-full max-w-[1920px] px-4 sm:px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center sm:mb-16"
        >
          <div className="mb-8 flex flex-col items-center justify-center gap-6 sm:mb-10">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-amber-200/20 bg-white/[0.04] px-4 py-2 backdrop-blur-sm">
              <Flame className="h-4 w-4 text-amber-400" />
              <span className="text-[10px] font-bold uppercase tracking-[0.24em] text-amber-100/80 sm:text-xs">
                The daily edit <span className="mx-1.5 text-amber-400/60">/</span> Limited time
              </span>
            </div>
            <h2 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-[-0.065em] text-white sm:text-7xl md:text-8xl">
              Deals of the{" "}
              <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                day.
              </span>
            </h2>
            <p className="max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
              Exceptional finds, special prices. Make your move before today's
              edit is gone.
            </p>
          </div>

          <div
            className="flex items-center justify-center gap-2.5 sm:gap-4"
            role="group"
            aria-label="Time remaining"
          >
            {[
              ["Hours", timeLeft.hours],
              ["Minutes", timeLeft.minutes],
              ["Seconds", timeLeft.seconds],
            ].map(([label, value], index) => (
              <div key={label} className="flex items-center gap-2.5 sm:gap-4">
                <div className="min-w-[4.5rem] rounded-xl border border-white/10 bg-white/[0.045] px-3 py-3 shadow-[0_12px_40px_rgba(0,0,0,0.2)] backdrop-blur-md sm:min-w-[6.5rem] sm:rounded-2xl sm:px-6 sm:py-4">
                  <div className="font-mono text-3xl font-semibold tabular-nums tracking-tight text-amber-300 sm:text-5xl">
                    {String(value).padStart(2, "0")}
                  </div>
                  <div className="mt-1 text-[9px] font-semibold uppercase tracking-[0.18em] text-zinc-500 sm:text-[10px]">
                    {label}
                  </div>
                </div>
                {index < 2 && (
                  <span className="pb-4 text-xl font-light text-amber-400/60 sm:text-2xl">
                    :
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        <div className="relative group">
          <button
            onClick={() => scroll("left")}
            aria-label="Scroll deals left"
            className="absolute -left-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-900/90 text-white shadow-xl backdrop-blur transition hover:scale-105 hover:bg-zinc-800 group-hover:opacity-100 lg:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll("right")}
            aria-label="Scroll deals right"
            className="absolute -right-5 top-1/2 z-20 hidden h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/10 bg-zinc-900/90 text-white shadow-xl backdrop-blur transition hover:scale-105 hover:bg-zinc-800 group-hover:opacity-100 lg:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center gap-4 py-20 min-h-[300px]">
              <Loader2 className="h-9 w-9 animate-spin text-amber-400" />
              <p className="animate-pulse text-sm font-medium tracking-wide text-zinc-400">
                Fetching Daily Deals...
              </p>
            </div>
          ) : dealsProducts.length > 0 ? (
            <div
              ref={scrollRef}
              className="flex overflow-x-auto scrollbar-hide scroll-smooth pb-8 -mx-2 sm:-mx-3"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {dealsProducts.map((product) => (
                <div
                  key={product.productId}
                  className="flex-shrink-0 w-full sm:w-1/2 lg:w-1/4 px-2 sm:px-3 pt-6"
                >
                  <LaunchCard {...product} tag="Limited Deal" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/[0.025] py-20">
              <Flame className="mb-4 h-12 w-12 text-amber-400/50" />
              <p className="text-lg font-medium text-zinc-400">
                No active deals at the moment
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default DealsOfTheDay;
