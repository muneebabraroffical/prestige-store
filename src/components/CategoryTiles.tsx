import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/data/seed";
import { motion } from "framer-motion";

export function CategoryTiles() {
  return (
    <section className="mx-auto max-w-screen-2xl px-3 py-8 sm:px-5">
      <h2 className="mb-4 text-xl font-bold sm:text-2xl">Shop by Category</h2>
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-10">
        {CATEGORIES.map((c, i) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: i * 0.03 }}
          >
            <Link
              to="/category/$slug"
              params={{ slug: c.slug }}
              className="group flex flex-col items-center gap-2 rounded-xl border bg-card p-3 text-center transition hover:border-brand-amber hover:shadow-lg"
            >
              <div className="grid h-14 w-14 place-items-center rounded-full bg-muted text-3xl transition group-hover:scale-110 sm:h-16 sm:w-16">
                {c.icon}
              </div>
              <div className="text-xs font-medium leading-tight sm:text-sm">{c.name}</div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
