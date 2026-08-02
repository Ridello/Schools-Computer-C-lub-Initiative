import { GlassButton } from '../GlassButton';
import { Reveal } from '../Reveal';

export function CTA() {
  return (
    <section className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-white/10 px-6 sm:px-12 py-16 sm:py-20 text-center my-4 sm:my-8">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-[#3B82F6]/15 via-[#050505] to-[#7C3AED]/15" />
      <Reveal>
        <h2 className="font-display mx-auto max-w-2xl text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
          Bring a computer club to your school.
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[#B8B8B8]">
          Schools, sponsors, and mentors — there&apos;s a track for you in the next SCCI cohort.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <GlassButton href="#contact" variant="solid">
            Talk to the team
          </GlassButton>
          <GlassButton href="#partners" variant="glass">
            See our partners
          </GlassButton>
        </div>
      </Reveal>
    </section>
  );
}
