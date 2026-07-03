import { useMemo, useState } from "react";
import { Search, LayoutGrid, List } from "lucide-react";
import Seo from "@/components/Seo";
import SectionTitle from "@/components/SectionTitle";
import ProductCard from "@/components/ProductCard";
import { sweets, hots, crafts } from "@/utils/loadImages";
import { prasadamNames } from "@/data/site";
import type { Item } from "@/utils/loadImages";

type Group = { id: string; label: string; items: Item[] };

const prasadam: Item[] = prasadamNames.map((name, i) => ({
  id: `prasadam-${i}`,
  src: sweets[i % Math.max(sweets.length, 1)]?.src ?? "",
  name,
  file: `prasadam-${i}`,
}));

const groups: Group[] = [
  { id: "sweets", label: "Sweets", items: sweets },
  { id: "hots", label: "Hot Items", items: hots },
  { id: "crafts", label: "Crafts & Gifting", items: crafts },
  { id: "prasadam", label: "Prasadam", items: prasadam },
];

type View = "grid" | "list";

export default function AllItems() {
  const [query, setQuery] = useState("");
  const [activeId, setActiveId] = useState<string>("all");
  const [view, setView] = useState<View>("grid");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const base = activeId === "all" ? groups : groups.filter((g) => g.id === activeId);
    return base
      .map((g) => ({
        ...g,
        items: q ? g.items.filter((it) => it.name.toLowerCase().includes(q)) : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [query, activeId]);

  return (
    <>
      <Seo
        title="All Items"
        description="Browse the complete catalogue — sweets, hot snacks, prasadam and bespoke gifting from Tapeswaram Vari Sweet Estate."
        path="/all-items"
      />

      <section className="bg-golden-tint py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <SectionTitle
            as="h1"
            eyebrow="Complete Menu"
            title="All Our Items"
            description="Everything we make — beautifully grouped, searchable and ready to order."
          />
        </div>
      </section>

      <section className="bg-cream py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 lg:px-10">
          <div className="flex flex-col gap-4 rounded-2xl border border-gold/30 bg-offwhite p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <label className="flex flex-1 items-center gap-3 rounded-full border border-gold/30 bg-cream px-4 py-2">
              <Search size={18} className="text-maroon" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search items…"
                className="w-full bg-transparent text-sm text-ink placeholder:text-ink/40 focus:outline-none"
                aria-label="Search items"
              />
            </label>

            <div className="flex items-center gap-2 overflow-x-auto">
              {[{ id: "all", label: "All" }, ...groups.map((g) => ({ id: g.id, label: g.label }))].map(
                (t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveId(t.id)}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                      activeId === t.id
                        ? "bg-maroon text-cream"
                        : "border border-gold/40 bg-cream text-ink/70 hover:text-maroon"
                    }`}
                  >
                    {t.label}
                  </button>
                ),
              )}
            </div>

            <div className="flex items-center gap-1 rounded-full border border-gold/30 bg-cream p-1">
              <button
                type="button"
                onClick={() => setView("grid")}
                aria-label="Grid view"
                aria-pressed={view === "grid"}
                className={`rounded-full p-2 ${view === "grid" ? "bg-maroon text-cream" : "text-ink/60"}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                type="button"
                onClick={() => setView("list")}
                aria-label="List view"
                aria-pressed={view === "list"}
                className={`rounded-full p-2 ${view === "list" ? "bg-maroon text-cream" : "text-ink/60"}`}
              >
                <List size={16} />
              </button>
            </div>
          </div>

          <div className="mt-12 space-y-16">
            {filtered.length === 0 && (
              <p className="text-center text-ink/60">No items match “{query}”.</p>
            )}
            {filtered.map((g) => (
              <div key={g.id}>
                <h3 className="font-serif text-2xl font-semibold text-maroon">
                  {g.label}
                  <span className="ml-3 text-sm font-normal text-ink/50">
                    {g.items.length} items
                  </span>
                </h3>
                <div className="mt-3 h-px w-16 bg-gold" />
                {view === "grid" ? (
                  <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
                    {g.items.map((item) => (
                      <ProductCard key={item.id} item={item} />
                    ))}
                  </div>
                ) : (
                  <ul className="mt-8 divide-y divide-gold/20 overflow-hidden rounded-2xl border border-gold/25 bg-cream">
                    {g.items.map((item) => (
                      <li key={item.id} className="flex items-center gap-4 p-3 sm:p-4">
                        <img
                          src={item.src}
                          alt={item.name}
                          width={80}
                          height={80}
                          loading="lazy"
                          className="h-16 w-16 flex-none rounded-lg object-cover sm:h-20 sm:w-20"
                        />
                        <p className="font-serif text-base font-medium text-maroon sm:text-lg">
                          {item.name}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
