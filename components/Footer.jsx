import { Globe, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import Link from "next/link";
import Logo from "./Logo";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/cart", label: "Cart" }
];

const footerServices = ["AC Installation", "Fan Repair", "Wiring Service", "MCB Installation", "Lighting Setup"];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="section-shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-slate-600">
            Premium same-day electrical services for homes, apartments, and offices with certified technicians.
          </p>
          <div className="flex gap-3">
            {[Globe, MessageCircle, Send].map((Icon, index) => (
              <a
                key={index}
                href="https://example.com"
                aria-label="Social profile"
                className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-brand-500 hover:text-brand-600"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
        <FooterColumn title="Quick Links">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="text-sm text-slate-600 transition hover:text-brand-700">
              {link.label}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title="Services">
          {footerServices.map((service) => (
            <Link key={service} href="/services" className="text-sm text-slate-600 transition hover:text-brand-700">
              {service}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title="Contact">
          <ContactLine icon={Phone} text="+91 98765 43210" />
          <ContactLine icon={Mail} text="bookings@voltcare.in" />
          <ContactLine icon={MapPin} text="Serving all major city neighborhoods" />
        </FooterColumn>
      </div>
      <div className="border-t border-slate-200 py-5 text-center text-sm text-slate-500">
        Copyright {new Date().getFullYear()} VoltCare Electric Services. All rights reserved.
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }) {
  return (
    <div className="space-y-4">
      <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">{title}</h3>
      <div className="flex flex-col gap-3">{children}</div>
    </div>
  );
}

function ContactLine({ icon: Icon, text }) {
  return (
    <div className="flex gap-3 text-sm leading-6 text-slate-600">
      <Icon className="mt-1 shrink-0 text-brand-600" size={17} />
      <span>{text}</span>
    </div>
  );
}
