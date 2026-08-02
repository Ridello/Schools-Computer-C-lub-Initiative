import { GraduationCap, Rocket, Users2 } from 'lucide-react';
import { Reveal } from '../Reveal';

const points = [
  {
    icon: Rocket,
    title: 'Project-first, not slide-first',
    body: 'Students leave with something that runs — a robot, a game, an animation — not just a certificate of attendance.',
  },
  {
    icon: Users2,
    title: 'Teachers are trained, not sidelined',
    body: 'Every rollout trains the school\u2019s own teachers, so the club keeps running long after the program visit ends.',
  },
  {
    icon: GraduationCap,
    title: 'A ladder, not a one-off workshop',
    body: 'Clubs feed into competitions, competitions feed into the Innovation Center, and the Center feeds into mentorship.',
  },
];

export function WhyScci() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10 py-24 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <Reveal>
          <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">Why SCCI</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            Built by educators who kept iterating for 18 years.
          </h2>
          <p className="mt-4 text-[#B8B8B8]">
            SCCI didn&apos;t start as a platform — it started as a computer club. Every program
            below exists because a real classroom needed it first.
          </p>
        </Reveal>

        <div className="flex flex-col gap-6">
          {points.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.1}>
              <div className="flex gap-4 border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#3B82F6]">
                  <point.icon size={18} />
                </div>
                <div>
                  <h3 className="font-medium text-white">{point.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#B8B8B8]">{point.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
