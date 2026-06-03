import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./ui/button";

const SLIDES = [
  {
    eyebrow: "Mega Eid Sale",
    title: "Up to 60% OFF on Electronics",
    body: "Smartphones, laptops, headphones — top brands at their lowest prices of 2026.",
    cta: "Shop Electronics",
    href: "/category/electronics" as const,
    image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=1600&h=700&fit=crop&auto=format&q=80",
    accent: "from-[#0c2340] to-[#1a4a6e]",
  },
  {
    eyebrow: "Fashion Week",
    title: "Khaadi, Sapphire & more — Up to 40% off",
    body: "Premium lawn, embroidered suits and ready-to-wear from Pakistan's top labels.",
    cta: "Explore Fashion",
    href: "/category/fashion" as const,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&h=700&fit=crop&auto=format&q=80",
    accent: "from-[#c2956b] to-[#8b6f5e]",
  },
  {
    eyebrow: "Cool your home",
    title: "Inverter ACs starting Rs 159,999",
    body: "Free installation across Karachi, Lahore & Islamabad.",
    cta: "Shop Appliances",
    href: "/category/appliances" as const,
    image: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1600&h=700&fit=crop&auto=format&q=80",
    accent: "from-[#1e1e5a] to-[#4f46e5]",
  },
];

export function HeroCarousel() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);
  const s = SLIDES[i];
  return (
    <section className="relative isolate overflow-hidden">
      <div className="relative h-[260px] w-full sm:h-[360px] md:h-[460px] lg:h-[520px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <img src={s.image} alt="" className="h-full w-full object-cover" />
            <div className={`absolute inset-0 bg-gradient-to-r ${s.accent} opacity-80 mix-blend-multiply`} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          </motion.div>
        </AnimatePresence>

        <div className="relative mx-auto flex h-full max-w-screen-2xl flex-col justify-end px-5 pb-10 text-white sm:justify-center sm:pb-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45 }}
              className="max-w-2xl"
            >
              <div className="mb-3 inline-block rounded-full bg-brand-amber px-3 py-1 text-xs font-bold uppercase tracking-wider text-foreground">
                {s.eyebrow}
              </div>
              <h1 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl lg:text-6xl">
                {s.title}
              </h1>
              <p className="mt-3 max-w-lg text-sm text-white/90 sm:text-base">{s.body}</p>
              <Button asChild size="lg" className="mt-5 bg-brand-amber text-foreground hover:bg-brand-amber-hover">
                <Link to={s.href}>{s.cta}</Link>
              </Button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* nav */}
        <button onClick={() => setI((x) => (x - 1 + SLIDES.length) % SLIDES.length)} className="absolute left-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40 sm:block" aria-label="Previous">
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button onClick={() => setI((x) => (x + 1) % SLIDES.length)} className="absolute right-2 top-1/2 hidden -translate-y-1/2 rounded-full bg-white/20 p-2 text-white backdrop-blur transition hover:bg-white/40 sm:block" aria-label="Next">
          <ChevronRight className="h-5 w-5" />
        </button>

        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
          {SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === i ? "w-8 bg-brand-amber" : "w-4 bg-white/60"}`}
              aria-label={`Slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
