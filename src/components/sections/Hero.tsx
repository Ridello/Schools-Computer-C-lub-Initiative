import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { GlassButton } from '../GlassButton';
import { FloatingIcons } from '../FloatingIcons';

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 28, filter: 'blur(12px)' },
  animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
  transition: { duration: 0.9, delay, ease: [0.25, 0.1, 0.25, 1] as const },
});

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const glowY2 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section id="top" ref={sectionRef} className="relative flex min-h-screen flex-col overflow-hidden pt-28">
      {/* Backdrop: grid + pulsing gradient glows, standing in for imagery */}
      <motion.div style={{ opacity: fade }} className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />

        <motion.div
          style={{ y: glowY }}
          animate={{ opacity: [0.55, 0.85, 0.55], scale: [1, 1.08, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-[-18%] h-[640px] w-[960px] -translate-x-1/2 rounded-full bg-[#3B82F6]/25 blur-[150px]"
        />
        <motion.div
          style={{ y: glowY2 }}
          animate={{ opacity: [0.5, 0.8, 0.5], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute right-[-12%] top-[28%] h-[460px] w-[460px] rounded-full bg-[#7C3AED]/25 blur-[130px]"
        />
        <motion.div
          style={{ y: glowY }}
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute bottom-[-15%] left-[5%] h-[380px] w-[380px] rounded-full bg-[#3B82F6]/15 blur-[130px]"
        />

        <FloatingIcons />
      </motion.div>

      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 sm:px-8 md:px-10">
        <motion.div {...fadeUp(0)} className="mb-6 inline-flex w-fit items-center gap-2 rounded-full glass-pill px-4 py-1.5 text-xs text-[#B8B8B8]">
          <Sparkles size={13} className="text-[#3B82F6]" />
          18 years building Nigeria&apos;s STEM pipeline
        </motion.div>

        <motion.h1
          {...fadeUp(0.1)}
          className="font-display max-w-4xl text-[13vw] sm:text-6xl md:text-7xl lg:text-[5.2rem] font-semibold leading-[0.98] tracking-tight text-white"
        >
          Empowering the next generation of{' '}
          <span className="bg-gradient-to-r from-[#3B82F6] via-[#8B6DF0] to-[#7C3AED] bg-clip-text text-transparent">
            African innovators.
          </span>
        </motion.h1>

        <motion.p {...fadeUp(0.25)} className="mt-6 max-w-xl text-base sm:text-lg text-[#B8B8B8]">
          Schools Computer Club Initiative equips students, teachers, and schools across Nigeria
          with real coding, robotics, and AI skills — through clubs, competitions, and a growing
          innovation network.
        </motion.p>

        <motion.div {...fadeUp(0.4)} className="mt-9 flex flex-wrap items-center gap-4">
          <GlassButton href="#programs" variant="solid">
            Explore programs <ArrowRight size={15} />
          </GlassButton>
          <GlassButton href="#contact" variant="glass">
            Partner with us
          </GlassButton>
        </motion.div>
      </div>

      <motion.div {...fadeUp(0.55)} className="relative mx-auto mb-10 w-full max-w-6xl px-5 sm:px-8 md:px-10">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-white/10 pt-6 text-xs sm:text-sm text-[#B8B8B8]">
          <span className="font-mono-data text-white">100,000+</span> students reached
          <span className="hidden sm:inline">·</span>
          <span className="font-mono-data text-white">500+</span> partner schools
          <span className="hidden sm:inline">·</span>
          <span className="font-mono-data text-white">2,000+</span> teachers trained
        </div>
      </motion.div>
    </section>
  );
}
