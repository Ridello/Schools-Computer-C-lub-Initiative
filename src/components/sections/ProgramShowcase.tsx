import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { flagshipPrograms } from '@/lib/data';
import { Reveal } from '../Reveal';

function ProgramCard({
  program,
  index,
  total,
}: {
  program: (typeof flagshipPrograms)[number];
  index: number;
  total: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const targetScale = 1 - (total - 1 - index) * 0.04;
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div
      ref={ref}
      className="sticky top-20 md:top-28"
      style={{ top: `${5 + index * 1.5}rem`, zIndex: index + 1 }}
    >
      <motion.div
        style={{ scale, transformOrigin: 'top' }}
        className="rounded-[28px] sm:rounded-[36px] border-2 border-white/15 bg-[#0E0E10] p-4 sm:p-6 md:p-8 shadow-2xl shadow-black/40"
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-baseline gap-4">
            <span className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold text-white/15">
              {program.code}
            </span>
            <div>
              <span className="font-mono-data text-xs uppercase tracking-widest text-[#3B82F6]">
                {program.category}
              </span>
              <h3 className="font-display text-xl sm:text-2xl md:text-3xl font-medium text-white">
                {program.name}
              </h3>
            </div>
          </div>
          <a
            href="#contact"
            className="glass-pill shrink-0 rounded-full border-2 border-white/20 px-4 sm:px-5 py-2 text-xs uppercase tracking-widest text-white"
          >
            Learn more
          </a>
        </div>

        <p className="mt-4 max-w-xl text-sm sm:text-base text-[#B8B8B8]">{program.description}</p>

        <div className="mt-6 flex gap-3 sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={program.images[0]}
              alt=""
              loading="lazy"
              className="h-[110px] sm:h-[150px] md:h-[190px] w-full rounded-2xl sm:rounded-[28px] object-cover"
            />
            <img
              src={program.images[1]}
              alt=""
              loading="lazy"
              className="h-[140px] sm:h-[190px] md:h-[240px] w-full rounded-2xl sm:rounded-[28px] object-cover"
            />
          </div>
          <img
            src={program.images[2]}
            alt=""
            loading="lazy"
            className="h-[254px] sm:h-[344px] md:h-[434px] w-[60%] rounded-2xl sm:rounded-[28px] object-cover"
          />
        </div>
      </motion.div>
    </div>
  );
}

export function ProgramShowcase() {
  return (
    <section id="programs" className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10 py-24 sm:py-28">
      <Reveal className="mb-12">
        <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">Flagship programs</span>
        <h2 className="font-display mt-3 max-w-xl text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
          Four programs, one club.
        </h2>
        <p className="mt-4 max-w-lg text-[#B8B8B8]">
          Scroll through what a school actually runs once it joins SCCI.
        </p>
      </Reveal>

      <div className="flex flex-col gap-10 md:gap-14">
        {flagshipPrograms.map((program, i) => (
          <ProgramCard key={program.code} program={program} index={i} total={flagshipPrograms.length} />
        ))}
      </div>
    </section>
  );
}
