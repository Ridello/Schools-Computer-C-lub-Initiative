import { useEffect, useRef, useState } from 'react';
import { useInView, motion } from 'framer-motion';
import { stats } from '@/lib/data';
import { Reveal } from '../Reveal';

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1400;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value]);

  return (
    <span ref={ref} className="font-mono-data tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

export function ImpactLedger() {
  return (
    <section className="relative border-y border-white/10 bg-[#0E0E10] py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10">
        <Reveal className="mb-10 flex items-center justify-between text-xs sm:text-sm text-[#B8B8B8]">
          <span>Impact ledger</span>
          <span className="font-mono-data">since 2007</span>
        </Reveal>

        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="bg-[#050505] p-6 sm:p-8"
            >
              <div className="text-3xl sm:text-4xl md:text-[2.6rem] font-semibold text-white">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs sm:text-sm text-[#B8B8B8]">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
