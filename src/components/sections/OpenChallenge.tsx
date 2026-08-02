import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { challenge } from '@/lib/data';
import { Reveal } from '../Reveal';

export function OpenChallenge() {
  return (
    <section className="relative overflow-hidden bg-[#C81E2B] px-5 sm:px-8 md:px-10 py-20 sm:py-28 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Reveal>
            <span className="text-xs font-mono-data uppercase tracking-widest text-white/70">
              Student showcase
            </span>
            <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">
              {challenge.title}
            </h2>
            <p className="mt-4 max-w-md text-white/80">{challenge.description}</p>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#C81E2B] transition-transform hover:-translate-y-0.5"
            >
              Bring it to your school <ArrowRight size={15} />
            </a>
          </Reveal>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {challenge.categories.map((cat, i) => (
              <motion.span
                key={cat}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs sm:text-sm backdrop-blur-sm"
              >
                {cat}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
