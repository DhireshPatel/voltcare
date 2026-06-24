"use client";

import { Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { categories, services } from "../data/services";
import LoadingSkeleton from "./LoadingSkeleton";
import ServiceCard from "./ServiceCard";

export default function ServicesExplorer() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(false);

  const filteredServices = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory = category === "All" || service.category === category;
      const matchesQuery =
        !normalizedQuery ||
        service.title.toLowerCase().includes(normalizedQuery) ||
        service.description.toLowerCase().includes(normalizedQuery) ||
        service.category.toLowerCase().includes(normalizedQuery);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  function handleCategoryChange(nextCategory) {
    setCategory(nextCategory);
    setIsLoading(true);
    window.setTimeout(() => setIsLoading(false), 250);
  }

  return (
    <div className="space-y-8">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-soft">
        <div className="grid gap-4 lg:grid-cols-[1fr_auto]">
          <label className="relative block">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
            <input
              className="input-field pl-12"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search services, categories, or repair types"
              type="search"
            />
          </label>
          <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            <SlidersHorizontal className="hidden text-brand-600 sm:block" size={20} />
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleCategoryChange(item)}
                className={`shrink-0 rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                  category === item
                    ? "border-brand-600 bg-brand-600 text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-brand-500 hover:text-brand-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {isLoading ? (
        <LoadingSkeleton count={6} />
      ) : filteredServices.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-dashed border-slate-300 bg-white p-12 text-center">
          <h3 className="text-xl font-bold text-slate-950">No services found</h3>
          <p className="mt-3 text-sm text-slate-600">Try another search term or switch to all categories.</p>
        </div>
      )}
    </div>
  );
}
