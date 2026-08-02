import { partners } from '@/lib/data';
import { Reveal } from '../Reveal';

export function Partners() {
  const loop = [...partners, ...partners];

  return (
    <section id="partners" className="overflow-hidden py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10">
        <Reveal className="mb-10 text-center">
          <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">Partners</span>
          <h2 className="font-display mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-white">
            Trusted by a decade of collaborators.
          </h2>
        </Reveal>
      </div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-[#050505] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-[#050505] to-transparent" />
        <div className="flex w-max animate-[marquee_32s_linear_infinite] gap-10">
          {loop.map((name, i) => (
            <span key={`${name}-${i}`} className="whitespace-nowrap text-lg sm:text-xl font-display text-[#B8B8B8]/70">
              {name}
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
      `}</style>
    </section>
  );
}
