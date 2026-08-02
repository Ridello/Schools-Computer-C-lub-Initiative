import { ArrowUpRight, CalendarDays } from 'lucide-react';
import { events } from '@/lib/data';
import { Reveal } from '../Reveal';

export function Events() {
  return (
    <section id="events" className="border-y border-white/10 bg-[#0E0E10] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 md:px-10">
        <Reveal className="mb-10">
          <span className="text-xs font-mono-data uppercase tracking-widest text-[#3B82F6]">Events</span>
          <h2 className="font-display mt-3 text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-white">
            On the calendar.
          </h2>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {events.map((event, i) => (
            <Reveal key={event.title} delay={i * 0.1}>
              <a
                href={event.cta?.href ?? '#contact'}
                className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#050505] p-6 sm:p-8 transition-colors hover:border-white/25"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#B8B8B8]">
                    <CalendarDays size={14} />
                    {event.year} &middot; {event.tag}
                  </div>
                  <h3 className="font-display mt-4 text-xl font-medium text-white">{event.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">{event.description}</p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-[#3B82F6] transition-transform group-hover:translate-x-1">
                  {event.cta?.label ?? 'Get in touch'} <ArrowUpRight size={15} />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
