import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { Atom, BookOpen, Boxes, Code2, Cpu, GraduationCap, Hexagon, Lightbulb, Orbit, Rocket } from 'lucide-react';

interface FloatingIcon {
  Icon: LucideIcon;
  top: string;
  left: string;
  size?: number;
  duration?: number;
  delay?: number;
  hideOnMobile?: boolean;
}

const defaultIcons: FloatingIcon[] = [
  { Icon: Code2, top: '12%', left: '7%', duration: 6, size: 20 },
  { Icon: GraduationCap, top: '30%', left: '16%', duration: 6.8, delay: 0.4, hideOnMobile: true },
  { Icon: Hexagon, top: '58%', left: '6%', duration: 7, delay: 0.6 },
  { Icon: Atom, top: '78%', left: '20%', duration: 6.3, delay: 1, hideOnMobile: true },
  { Icon: Cpu, top: '16%', left: '84%', duration: 6.4, size: 20 },
  { Icon: BookOpen, top: '38%', left: '92%', duration: 7.2, delay: 0.3, hideOnMobile: true },
  { Icon: Boxes, top: '60%', left: '88%', duration: 6.6, delay: 0.8 },
  { Icon: Lightbulb, top: '80%', left: '78%', duration: 6.9, delay: 1.1, hideOnMobile: true },
  { Icon: Orbit, top: '48%', left: '50%', duration: 8, delay: 1.4, hideOnMobile: true },
  { Icon: Rocket, top: '8%', left: '46%', duration: 7.4, delay: 0.5, hideOnMobile: true },
];

/** Ambient floating glass-orb icons. Purely decorative — aria-hidden. */
export function FloatingIcons({ icons = defaultIcons }: { icons?: FloatingIcon[] }) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {icons.map(({ Icon, top, left, size = 20, duration = 6, delay = 0, hideOnMobile }, i) => (
        <motion.div
          key={i}
          className={`glass-pill absolute flex items-center justify-center rounded-2xl ${hideOnMobile ? 'hidden sm:flex' : ''}`}
          style={{ top, left, width: size * 2.2, height: size * 2.2 }}
          animate={{ y: [0, -14, 0], rotate: [0, 4, 0] }}
          transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#7C3AED]/20" />
          <Icon size={size} className="relative text-white/80" strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}
