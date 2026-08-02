import { contact, navLinks } from '@/lib/data';

export function Footer() {
  return (
    <footer id="contact" className="border-t border-white/10 px-5 sm:px-8 md:px-10 py-14">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <div className="flex items-center gap-2 font-display font-semibold text-white">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] text-xs font-bold">
                S
              </span>
              SCCI
            </div>
            <p className="mt-3 max-w-xs text-sm text-[#B8B8B8]">
              Promoting creativity, innovation, and entrepreneurship in Nigerian primary and
              secondary schools since 2007.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-mono-data uppercase tracking-widest text-[#B8B8B8]">Links</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#B8B8B8]">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="transition-colors hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono-data uppercase tracking-widest text-[#B8B8B8]">Contact</h4>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-[#B8B8B8]">
              <li>{contact.email}</li>
              {contact.phones.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono-data uppercase tracking-widest text-[#B8B8B8]">Offices</h4>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-[#B8B8B8]">
              {contact.addresses.map((a) => (
                <li key={a.region}>
                  <span className="text-white">{a.region}:</span> {a.line}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#B8B8B8]">
          <span>&copy; 2007&ndash;{new Date().getFullYear()} Schools Computer Club Initiative.</span>
          <div className="flex gap-5">
            {contact.social.map((s) => (
              <a key={s.label} href={s.href} className="transition-colors hover:text-white">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
