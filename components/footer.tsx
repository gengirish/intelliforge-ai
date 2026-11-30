import Link from "next/link";
import {
  Zap,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Linkedin,
  Github,
  Youtube,
  Twitter,
} from "lucide-react";
import { siteConfig, navLinks } from "@/lib/constants";

const socialLinks = [
  { icon: Linkedin, href: siteConfig.social.linkedin, label: "LinkedIn" },
  { icon: Github, href: siteConfig.social.github, label: "GitHub" },
  { icon: Youtube, href: siteConfig.social.youtube, label: "YouTube" },
  { icon: Twitter, href: siteConfig.social.twitter, label: "Twitter" },
];

export function Footer() {
  return (
    <footer className="border-t border-border bg-navy-light">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo to-violet">
                <Zap className="h-5 w-5 text-on-accent" />
              </div>
              <span className="text-lg font-bold text-heading">
                Intelli<span className="text-cyan">Forge</span> AI
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-muted">
              {siteConfig.description}
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface text-muted transition-colors hover:bg-indigo/20 hover:text-indigo"
                    aria-label={social.label}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-body">
              Navigation
            </h3>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted transition-colors hover:text-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/ai-audit"
                  className="text-sm font-medium text-cyan transition-colors hover:text-cyan-light"
                >
                  Free AI Audit
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-body">
              Services
            </h3>
            <ul className="space-y-3">
              {[
                "AI Foundations & Training",
                "Workflow Automation",
                "AI Creative Studio",
                "Agent Development",
                "App Development",
              ].map((service) => (
                <li key={service}>
                  <Link
                    href="/services"
                    className="text-sm text-muted transition-colors hover:text-cyan"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-body">
              Contact
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-sm text-muted transition-colors hover:text-cyan"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <a
                  href={`tel:${siteConfig.phoneE164}`}
                  className="text-sm text-muted transition-colors hover:text-cyan"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                <a
                  href={siteConfig.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-muted transition-colors hover:text-cyan"
                >
                  {siteConfig.address}
                </a>
              </li>
            </ul>
            <div className="mt-6">
              <a
                href="https://bharataimission.org/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan/30 bg-cyan/10 px-3 py-1.5 text-xs font-medium text-cyan transition-colors hover:bg-cyan/20"
              >
                Aligned with Bharat AI Mission
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-border pt-8 text-center">
          <p className="text-sm text-subtle">
            &copy; {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p className="mt-1 text-sm text-subtle">{siteConfig.locality}</p>
          <p className="mt-2 text-sm text-subtle">
            Founded by {siteConfig.founder}.
          </p>
          <p className="mt-4 flex items-center justify-center gap-4 text-sm">
            <Link
              href="/privacy"
              className="text-muted transition-colors hover:text-cyan"
            >
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-subtle">
              ·
            </span>
            <Link
              href="/terms"
              className="text-muted transition-colors hover:text-cyan"
            >
              Terms of Service
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
