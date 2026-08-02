import { motion } from 'framer-motion';
import { gallery } from '@/lib/data';
import { Reveal } from '../Reveal';

export function Gallery() {
  return (
    <section id="gallery" className="overflow-hidden mx-auto max-w-6xl px-5 sm:px-8 md:px-10 py-24 sm:py-28">
      <Reveal className="mb-10">
        <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">Gallery</span>
        <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
          Moments from the clubs.
        </h2>
      </Reveal>

      <div className="columns-2 sm:columns-3 gap-3 sm:gap-4 [column-fill:_balance]">
        {gallery.map((item, i) => {
          const driftX = i % 2 === 0 ? [0, 10, 0, -10, 0] : [0, -10, 0, 10, 0];
          const driftY = [0, -8, 0, 8, 0];
          return (
            <motion.figure
              key={item.image}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              className="mb-3 sm:mb-4 break-inside-avoid"
            >
              <motion.div
                animate={{ x: driftX, y: driftY }}
                transition={{ duration: 9 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <img
                  src={item.image}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.caption}
                </figcaption>
              </motion.div>
            </motion.figure>
          );
        })}
      </div>
    </section>
  );
}
