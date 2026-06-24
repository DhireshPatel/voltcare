"use client";

import { CalendarClock, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { formatCurrency } from "../utils/pricing";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  address: "",
  city: "",
  pincode: "",
  preferredDate: "",
  preferredTime: "",
  notes: ""
};

export default function CartClient() {
  const { items, totals, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, hasHydrated } = useCart();
  const [form, setForm] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (items.length === 0) {
      toast.error("Please add a service before submitting");
      return;
    }
    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setForm(initialForm);
      clearCart();
      toast.success("Booking Submitted Successfully");
    }, 800);
  }

  if (!hasHydrated) {
    return (
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="skeleton h-96 rounded-lg" />
        <div className="skeleton h-96 rounded-lg" />
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
      <div className="space-y-6">
        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <div className="mb-5 flex items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-950">Cart Items</h2>
            <span className="rounded-lg bg-brand-50 px-3 py-1 text-sm font-bold text-brand-700">
              {totals.serviceCount} selected
            </span>
          </div>
          {items.length === 0 ? (
            <EmptyCart />
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <article key={item.id} className="grid gap-4 rounded-lg border border-slate-200 p-4 sm:grid-cols-[120px_1fr]">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-slate-100">
                    <Image src={item.image} alt={item.title} fill sizes="120px" className="object-cover" />
                  </div>
                  <div className="flex flex-col gap-4">
                    <div className="flex flex-col justify-between gap-3 sm:flex-row">
                      <div>
                        <p className="text-xs font-bold uppercase tracking-wide text-brand-600">{item.category}</p>
                        <h3 className="mt-1 text-lg font-bold text-slate-950">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{formatCurrency(item.price)} per service</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-rose-200 text-rose-600 transition hover:bg-rose-50"
                        aria-label={`Remove ${item.title}`}
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          className="grid h-11 w-11 place-items-center text-slate-700 hover:text-brand-700"
                          aria-label={`Decrease ${item.title} quantity`}
                        >
                          <Minus size={17} />
                        </button>
                        <span className="grid h-11 min-w-12 place-items-center border-x border-slate-200 bg-white px-4 text-sm font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          className="grid h-11 w-11 place-items-center text-slate-700 hover:text-brand-700"
                          aria-label={`Increase ${item.title} quantity`}
                        >
                          <Plus size={17} />
                        </button>
                      </div>
                      <p className="text-lg font-black text-slate-950">{formatCurrency(item.price * item.quantity)}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
          <h2 className="text-xl font-black text-slate-950">Price Calculation</h2>
          <div className="mt-5 space-y-3 text-sm">
            <PriceRow label="Subtotal" value={formatCurrency(totals.subtotal)} />
            <PriceRow label="Discount" value={formatCurrency(totals.discount)} accent={totals.discount > 0} />
            <div className="border-t border-slate-200 pt-4">
              <PriceRow label="Final Total" value={formatCurrency(totals.total)} strong />
            </div>
          </div>
          <p className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
            Add 3 or more total services to unlock an automatic 10% discount on your booking.
          </p>
        </section>
      </div>

      <section className="h-fit rounded-lg border border-slate-200 bg-white p-5 shadow-soft">
        <div className="mb-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-lg bg-brand-50 text-brand-700">
            <CalendarClock size={22} />
          </div>
          <div>
            <h2 className="text-xl font-black text-slate-950">Booking Form</h2>
            <p className="text-sm text-slate-600">Customer information and visit preference</p>
          </div>
        </div>
        <form className="space-y-5" onSubmit={handleSubmit}>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full Name" name="fullName" value={form.fullName} onChange={updateField} required />
            <Field label="Phone Number" name="phone" value={form.phone} onChange={updateField} type="tel" required />
            <Field label="Email" name="email" value={form.email} onChange={updateField} type="email" required />
            <Field label="City" name="city" value={form.city} onChange={updateField} required />
            <Field label="Pincode" name="pincode" value={form.pincode} onChange={updateField} inputMode="numeric" required />
            <Field label="Preferred Date" name="preferredDate" value={form.preferredDate} onChange={updateField} type="date" required />
            <Field label="Preferred Time" name="preferredTime" value={form.preferredTime} onChange={updateField} type="time" required />
          </div>
          <Field label="Address" name="address" value={form.address} onChange={updateField} required />
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-900">Additional Notes</span>
            <textarea
              className="input-field min-h-28 resize-y"
              name="notes"
              value={form.notes}
              onChange={updateField}
              placeholder="Mention access notes, issue details, or urgent timing needs"
            />
          </label>

          <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-bold text-slate-950">Booking Summary</h3>
            <div className="mt-4 space-y-3">
              {items.length === 0 ? (
                <p className="text-sm text-slate-600">No services selected yet.</p>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-4 text-sm">
                    <span className="text-slate-700">
                      {item.title} x {item.quantity}
                    </span>
                    <span className="font-bold text-slate-950">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))
              )}
            </div>
            <div className="mt-4 border-t border-slate-200 pt-4">
              <PriceRow label="Final Amount" value={formatCurrency(totals.total)} strong />
            </div>
          </div>

          <button type="submit" className="button-primary w-full" disabled={isSubmitting}>
            {isSubmitting ? "Submitting..." : "Submit Booking"}
          </button>
        </form>
      </section>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-10 text-center">
      <div className="mx-auto grid h-16 w-16 place-items-center rounded-lg bg-white text-brand-700 shadow-sm">
        <ShoppingBag size={28} />
      </div>
      <h3 className="mt-5 text-xl font-black text-slate-950">Your cart is empty</h3>
      <p className="mt-3 text-sm leading-6 text-slate-600">Add electrician services to build your booking summary.</p>
      <Link href="/services" className="button-primary mt-6">
        Browse Services
      </Link>
    </div>
  );
}

function PriceRow({ label, value, strong = false, accent = false }) {
  return (
    <div className={`flex items-center justify-between gap-4 ${strong ? "text-lg font-black" : "font-semibold"}`}>
      <span className="text-slate-700">{label}</span>
      <span className={accent ? "text-emerald-600" : "text-slate-950"}>{value}</span>
    </div>
  );
}

function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-slate-900">{label}</span>
      <input className="input-field" placeholder={label} {...props} />
    </label>
  );
}
