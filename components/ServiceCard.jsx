"use client";

import { Clock, Plus, Star } from "lucide-react";
import Image from "next/image";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/pricing";

export default function ServiceCard({ service, compact = false }) {
  const { addToCart } = useCart();

  return (
    <article className="premium-card flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-200">
        <Image
          src={service.image}
          alt={service.title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 100vw"
          className="object-cover transition duration-500 hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-brand-600">{service.category}</p>
            <h3 className="mt-1 text-lg font-bold text-slate-950">{service.title}</h3>
          </div>
          <span className="rounded-lg bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">
            {formatCurrency(service.price)}
          </span>
        </div>
        <p className="flex-1 text-sm leading-6 text-slate-600">
          {compact ? service.description : service.longDescription}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 text-sm text-slate-600">
          <span className="inline-flex items-center gap-1.5">
            <Star size={16} className="fill-amber-400 text-amber-400" /> {service.rating}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock size={16} className="text-brand-600" /> {service.duration}
          </span>
        </div>
        <button type="button" onClick={() => addToCart(service)} className="button-primary mt-5 w-full">
          <Plus size={18} />
          {compact ? "Book Now" : "Add To Cart"}
        </button>
      </div>
    </article>
  );
}
