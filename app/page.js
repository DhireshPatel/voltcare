import {
  BadgeCheck,
  CalendarCheck,
  CheckCircle2,
  Clock3,
  Headphones,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Star,
  Wrench,
  Zap
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { homeServices } from "../data/services";

const workflow = [
  "Choose Service",
  "Add to Cart",
  "Submit Booking",
  "Technician Visit",
  "Work Completion",
  "Payment"
];

const reasons = [
  { icon: BadgeCheck, title: "Certified Electricians", text: "Verified technicians trained for residential and commercial service calls." },
  { icon: Clock3, title: "Same Day Service", text: "Fast appointment slots for urgent repairs and planned installations." },
  { icon: IndianRupee, title: "Affordable Pricing", text: "Clear starting prices with fair estimates before the work begins." },
  { icon: Headphones, title: "24x7 Support", text: "Friendly assistance for emergency needs, reschedules, and booking queries." },
  { icon: ShieldCheck, title: "Service Warranty", text: "Warranty-backed workmanship for dependable peace of mind." },
  { icon: Zap, title: "Fast Response", text: "Smart dispatching so the right technician reaches you quickly." }
];

const testimonials = [
  {
    name: "Riya Sharma",
    role: "Homeowner",
    text: "The technician fixed our switch board and checked the wiring neatly. Pricing was clear and the visit was on time."
  },
  {
    name: "Arjun Mehta",
    role: "Cafe Owner",
    text: "VoltCare handled our lighting and backup setup before opening week. Professional, tidy, and genuinely reliable."
  },
  {
    name: "Neha Kapoor",
    role: "Apartment Resident",
    text: "Booked AC wiring and fan installation together. The cart discount was a nice touch and the whole flow felt simple."
  }
];

const faqs = [
  {
    question: "Can I book multiple electrical services in one visit?",
    answer: "Yes. Add each service to the cart, choose quantities, and submit one booking request with your preferred slot."
  },
  {
    question: "How does the 10% discount work?",
    answer: "When your cart has three or more total services, the website automatically applies a 10% discount to the subtotal."
  },
  {
    question: "Do prices include materials?",
    answer: "Displayed prices are starting labor rates. If parts are required, the technician shares the cost before installation or repair."
  },
  {
    question: "Do you offer emergency electrical help?",
    answer: "Yes. Use the booking form and mention urgency in notes, or contact support for the fastest available technician."
  }
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[calc(100vh-80px)] overflow-hidden bg-slate-950">
        <Image
          src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?auto=format&fit=crop&w=1800&q=85"
          alt="Professional electrician repairing a residential electrical panel"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-brand-900/20" />
        <div className="section-shell relative flex min-h-[calc(100vh-80px)] items-center py-20">
          <div className="max-w-3xl animate-fade-up text-white">
            <span className="inline-flex items-center gap-2 rounded-lg bg-white/12 px-4 py-2 text-sm font-semibold ring-1 ring-white/20 backdrop-blur">
              <Sparkles size={16} /> Same-day certified electrical help
            </span>
            <h1 className="mt-6 text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">
              Professional Electrical Services at Your Doorstep
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-blue-50">
              Book trusted electricians for AC work, fan repairs, wiring, lighting, power backup, inspections, and complete home maintenance.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link href="/services" className="button-primary">
                <CalendarCheck size={18} /> Book Service
              </Link>
              <Link href="#services-preview" className="button-secondary border-white/40 bg-white/95">
                <Wrench size={18} /> View Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="services-preview" className="bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Popular Services"
            title="Book reliable electrical support in minutes"
            description="Browse high-demand home and office electrical services with transparent starting prices and fast technician dispatch."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((service) => (
              <ServiceCard key={service.id} service={service} compact />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Process"
            title="A simple booking workflow"
            description="From selecting the service to work completion, every step is designed to keep scheduling clear and stress-free."
            center
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
            {workflow.map((step, index) => (
              <div key={step} className="rounded-lg border border-slate-200 bg-slate-50 p-5 text-center">
                <div className="mx-auto grid h-12 w-12 place-items-center rounded-lg bg-brand-600 text-lg font-black text-white">
                  {index + 1}
                </div>
                <h3 className="mt-4 text-sm font-bold text-slate-950">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="Premium service without the premium confusion"
            description="Skilled technicians, responsive support, and warranty-backed service for everyday electrical needs."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ icon: Icon, title, text }) => (
              <div key={title} className="premium-card p-6">
                <div className="grid h-12 w-12 place-items-center rounded-lg bg-brand-50 text-brand-700">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-slate-950">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Testimonials"
            title="Trusted by busy homes and growing businesses"
            center
          />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((review) => (
              <article key={review.name} className="premium-card p-6">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} size={18} className="fill-current" />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-600">
                  <span aria-hidden="true">&ldquo;</span>
                  {review.text}
                  <span aria-hidden="true">&rdquo;</span>
                </p>
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <h3 className="font-bold text-slate-950">{review.name}</h3>
                  <p className="text-sm text-brand-700">{review.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="FAQ" title="Common booking questions" center />
          <div className="mx-auto grid max-w-4xl gap-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="cursor-pointer text-base font-bold text-slate-950">{faq.question}</summary>
                <p className="mt-3 text-sm leading-6 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-700 py-16 text-white">
        <div className="section-shell flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-blue-100">Book Your Service Today</p>
            <h2 className="mt-2 text-3xl font-black tracking-tight">Need an electrician at your doorstep?</h2>
          </div>
          <Link href="/services" className="button-secondary border-white bg-white text-brand-700 hover:text-brand-900">
            <CheckCircle2 size={18} /> Choose Services
          </Link>
        </div>
      </section>
    </>
  );
}
