import { Reveal } from '../Reveal';

export function Testimonial() {
  return (
    <section className="mx-auto max-w-4xl px-5 sm:px-8 md:px-10 py-24 sm:py-28 text-center">
      <Reveal>
        <p className="font-display text-2xl sm:text-3xl md:text-4xl font-medium leading-snug tracking-tight text-white">
          &ldquo;Alone we can do so little; together we can do so much.&rdquo;
        </p>
        <p className="mt-5 text-sm text-[#B8B8B8]">
          Helen Keller — the line SCCI has built 18 years of school partnerships around.
        </p>
      </Reveal>
    </section>
  );
}
