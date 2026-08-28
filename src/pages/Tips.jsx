import { useMemo, useState } from "react";
import { Search, Clock, ArrowRight } from "lucide-react";
import PageHeader from "../components/ui/PageHeader";
import Card from "../components/ui/Card";
import { mockTips, tipCategories } from "../data/tips";

export default function Tips() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const featured = mockTips.find((t) => t.featured);

  const filtered = useMemo(() => {
    return mockTips.filter((t) => {
      const matchesCategory = activeCategory === "All" || t.category === activeCategory;
      const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch && t.id !== featured?.id;
    });
  }, [search, activeCategory, featured]);

  const recommended = mockTips.filter((t) => t.id !== featured?.id).slice(0, 3);

  return (
    <div>
      <PageHeader title="Financial Tips" subtitle="Short, practical reads — no jargon, no fluff." />

      {featured && (
        <Card className="mb-6 bg-ink text-white border-none relative overflow-hidden">
          <span className="inline-block text-xs font-medium text-emerald-light bg-white/10 px-2.5 py-1 rounded-full mb-3">
            Featured
          </span>
          <h2 className="font-display text-xl sm:text-2xl font-semibold max-w-lg mb-2">{featured.title}</h2>
          <p className="text-white/70 text-sm max-w-lg mb-4">{featured.excerpt}</p>
          <div className="flex items-center gap-4 text-xs text-white/50">
            <span className="flex items-center gap-1">
              <Clock size={12} /> {featured.readTime} read
            </span>
            <span>{featured.category}</span>
          </div>
        </Card>
      )}

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-faint" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tips..."
            className="w-full pl-10 pr-3.5 py-2 rounded-lg border border-line bg-surface text-sm focus:border-emerald outline-none transition-colors"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...tipCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors ${
                activeCategory === cat
                  ? "bg-emerald text-white"
                  : "bg-surface border border-line text-ink-soft hover:border-emerald hover:text-emerald"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {filtered.map((t) => (
          <Card key={t.id} className="hover:shadow-card hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group">
            <span className="text-xs font-medium text-emerald-deep bg-emerald-mist px-2.5 py-1 rounded-full">
              {t.category}
            </span>
            <h3 className="font-semibold text-ink mt-3 mb-1.5 leading-snug">{t.title}</h3>
            <p className="text-sm text-ink-soft leading-relaxed mb-4">{t.excerpt}</p>
            <div className="flex items-center justify-between text-xs text-ink-faint">
              <span className="flex items-center gap-1">
                <Clock size={12} /> {t.readTime} read
              </span>
              <ArrowRight size={14} className="text-ink-faint group-hover:text-emerald group-hover:translate-x-0.5 transition-all" />
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-ink-soft text-sm col-span-full py-8 text-center">No tips match your search.</p>
        )}
      </div>

      <div>
        <h2 className="font-semibold text-lg mb-4">Recommended for you</h2>
        <div className="grid sm:grid-cols-3 gap-4">
          {recommended.map((t) => (
            <Card key={t.id} className="hover:shadow-card transition-shadow duration-200 cursor-pointer">
              <p className="text-xs text-ink-faint mb-1.5">{t.category}</p>
              <h3 className="font-medium text-sm text-ink leading-snug">{t.title}</h3>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
