import { Award, CheckCircle2, HeartHandshake, ShieldCheck, Smile, Target, Users, Zap } from "lucide-react";
import Image from "next/image";
import SectionHeading from "../../components/SectionHeading";

export const metadata = {
  title: "About",
  description:
    "Learn about VoltCare Electric Services, our mission, vision, certified team, service standards, and customer satisfaction focus."
};

const stats = [
  { value: "12K+", label: "Completed Bookings" },
  { value: "4.9/5", label: "Average Rating" },
  { value: "35+", label: "Service Areas" },
  { value: "24x7", label: "Support Access" }
];

const team = [
  {
    name: "Rahul Verma",
    role: "Senior Electrician",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Priya Nair",
    role: "Service Quality Lead",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80"
  },
  {
    name: "Imran Khan",
    role: "Power Systems Specialist",
    image: "https://images.unsplash.com/photo-1581092335878-2d9ff86ca2bf?auto=format&fit=crop&w=700&q=80"
  }
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-white py-20">
        <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-brand-600">About VoltCare</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-5xl">
              Electrical service built around safety, speed, and trust.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              VoltCare connects homes and businesses with certified electricians for everyday repairs, planned installations, and preventive maintenance. Every booking is handled with clear pricing, punctual visits, and careful workmanship.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Pill icon={ShieldCheck} text="Verified technicians" />
              <Pill icon={Award} text="Warranty-backed work" />
              <Pill icon={Zap} text="Fast dispatch" />
              <Pill icon={HeartHandshake} text="Customer-first support" />
            </div>
          </div>
          <div className="relative overflow-hidden rounded-lg shadow-lift">
            <Image
              src="https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=1200&q=85"
              alt="Electrician team reviewing electrical service tools"
              width={1200}
              height={900}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section-shell grid gap-6 md:grid-cols-2">
          <ValueBlock icon={Target} title="Mission" text="To make dependable electrical help simple to book, transparent to understand, and safe for every household and workspace." />
          <ValueBlock icon={Smile} title="Vision" text="To become the most trusted digital-first electrical service brand for modern Indian homes and businesses." />
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="A premium standard for practical electrical work"
            description="We pair trained technicians with a booking experience that respects your time, budget, and safety."
          />
          <div className="grid gap-6 md:grid-cols-3">
            {["Certified site practices", "Neat finish and cleanup", "Transparent starting prices", "Responsive scheduling", "Quality materials guidance", "Post-service support"].map((item) => (
              <div key={item} className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-5">
                <CheckCircle2 className="shrink-0 text-brand-600" size={22} />
                <span className="font-semibold text-slate-900">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-700 py-16 text-white">
        <div className="section-shell grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-lg border border-white/20 bg-white/10 p-6 backdrop-blur">
              <p className="text-4xl font-black">{stat.value}</p>
              <p className="mt-2 text-sm font-semibold text-blue-50">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section-shell">
          <SectionHeading eyebrow="Team" title="People behind the service promise" center />
          <div className="grid gap-6 md:grid-cols-3">
            {team.map((member) => (
              <article key={member.name} className="premium-card overflow-hidden">
                <div className="relative aspect-[4/3]">
                  <Image src={member.image} alt={member.name} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-bold text-slate-950">{member.name}</h3>
                  <p className="text-sm text-brand-700">{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="section-shell grid items-center gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="grid h-24 w-24 place-items-center rounded-lg bg-brand-50 text-brand-700">
            <Users size={42} />
          </div>
          <div>
            <SectionHeading
              eyebrow="Customer Satisfaction"
              title="Every booking is measured by how confident you feel afterward"
              description="We focus on punctual arrivals, accurate diagnosis, careful installations, and clear communication before, during, and after each service visit."
            />
          </div>
        </div>
      </section>
    </>
  );
}

function Pill({ icon: Icon, text }) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
      <Icon className="text-brand-600" size={20} />
      <span className="text-sm font-semibold text-slate-900">{text}</span>
    </div>
  );
}

function ValueBlock({ icon: Icon, title, text }) {
  return (
    <article className="premium-card p-8">
      <div className="grid h-14 w-14 place-items-center rounded-lg bg-brand-50 text-brand-700">
        <Icon size={26} />
      </div>
      <h2 className="mt-6 text-2xl font-black text-slate-950">{title}</h2>
      <p className="mt-4 leading-7 text-slate-600">{text}</p>
    </article>
  );
}
