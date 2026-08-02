import { motion } from 'framer-motion';
import { services } from '@/lib/data';
import { Reveal } from '../Reveal';

export function Services() {
  return (
    <section
      id="services"
      className="relative rounded-t-[32px] sm:rounded-t-[48px] md:rounded-t-[60px] rounded-b-[32px] sm:rounded-b-[48px] md:rounded-b-[60px] bg-white px-5 sm:px-8 md:px-10 py-20 sm:py-28 md:py-32 text-[#0C0C0C]"
    >
      <Reveal className="mb-14 sm:mb-20 text-center">
        <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">What we deliver</span>
        <h2 className="font-display mt-3 text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
          Services
        </h2>
      </Reveal>

      <div className="mx-auto max-w-4xl">
        {services.map((service, i) => (
          <motion.div
            key={service.number}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: i * 0.08 }}
            className="flex items-start gap-4 sm:gap-8 border-t border-black/10 py-7 sm:py-9 first:border-t-0"
          >
            <span className="font-display shrink-0 text-4xl sm:text-6xl md:text-7xl font-black text-[#0C0C0C]">
              {service.number}
            </span>
            <div>
              <h3 className="font-medium uppercase tracking-wide text-base sm:text-xl md:text-2xl">
                {service.name}
              </h3>
              <p className="mt-2 max-w-xl text-sm sm:text-base leading-relaxed text-[#0C0C0C]/60">
                {service.description}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
