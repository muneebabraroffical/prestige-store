import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/data/seed";

export function MegaMenu({ onPick }: { onPick?: () => void }) {
  return (
    <div className="border-b bg-card text-card-foreground shadow-xl">
      <div className="mx-auto grid max-w-screen-2xl grid-cols-2 gap-6 px-5 py-6 md:grid-cols-4 lg:grid-cols-5">
        {CATEGORIES.map((c) => (
          <Link
            key={c.id}
            to="/category/$slug"
            params={{ slug: c.slug }}
            onClick={onPick}
            className="group flex items-center gap-3 rounded-lg p-2 transition hover:bg-muted"
          >
            <div className="grid h-12 w-12 place-items-center rounded-lg bg-muted text-2xl transition group-hover:scale-110">
              {c.icon}
            </div>
            <div>
              <div className="font-semibold leading-tight">{c.name}</div>
              <div className="text-xs text-brand-link">Shop now →</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
