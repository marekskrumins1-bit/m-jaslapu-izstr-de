import { navLinks, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-12">
        <div>
          <p className="font-heading text-xl font-semibold tracking-tight">
            {siteConfig.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
            {siteConfig.description}
          </p>
        </div>

        <div>
          <p className="text-sm font-medium text-white/90">Navigācija</p>
          <ul className="mt-3 space-y-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm text-white/65 transition-colors hover:text-white focus-ring rounded-sm"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-medium text-white/90">Kontakti</p>
          <ul className="mt-3 space-y-2 text-sm text-white/65">
            <li>
              <a
                href={siteConfig.emailHref}
                className="transition-colors hover:text-white focus-ring rounded-sm"
              >
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a
                href={siteConfig.phoneHref}
                className="transition-colors hover:text-white focus-ring rounded-sm"
              >
                {siteConfig.phone}
              </a>
            </li>
            <li>
              {siteConfig.address.locality}, {siteConfig.address.country}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-5 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
          <p>
            © {year} {siteConfig.name}. Visas tiesības aizsargātas.
          </p>
          <a href="#kontakti" className="hover:text-white/70 focus-ring rounded-sm">
            Privātuma politika
          </a>
        </div>
      </div>
    </footer>
  );
}
