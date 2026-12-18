import { Mail, MapPin, Phone } from "lucide-react";
import { services, socials } from "../data/content";
import { Logo } from "./Logo";

const companyLinks = [
  { label: "Why choose us", href: "#why-us" },
  { label: "Our team", href: "#team" },
  { label: "How we work", href: "#process" },
  { label: "Client stories", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-[#03040b]">
      <div
        className="pointer-events-none absolute -top-32 left-1/3 h-64 w-[30rem] rounded-full bg-blue-600/[0.06] blur-[100px]"
        aria-hidden="true"
      />

      <div className="container-x relative py-14 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_0.95fr_0.8fr_1.15fr] lg:gap-8">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
              We design, build and secure digital products that help ambitious businesses turn
              ideas into lasting success.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`AtoZ Tech Mantra on ${social.label}`}
                    className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:text-cyan-300"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">Services</h3>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.title}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">Company</h3>
            <ul className="mt-5 space-y-3">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors duration-200 hover:text-cyan-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold tracking-wide text-white">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm text-slate-400">
              <li>
                <a
                  href="mailto:hello@atoztechmantra.com"
                  className="flex items-start gap-2.5 transition-colors duration-200 hover:text-cyan-300"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span className="break-all">hello@atoztechmantra.com</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+919876543210"
                  className="flex items-start gap-2.5 transition-colors duration-200 hover:text-cyan-300"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                  <span>+91 98765 43210</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
                <span>Remote-first · Serving clients worldwide</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-center text-xs text-slate-500 sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} AtoZ Tech Mantra. All rights reserved.</p>
          <p>Turning ideas into digital solutions.</p>
        </div>
      </div>
    </footer>
  );
}
