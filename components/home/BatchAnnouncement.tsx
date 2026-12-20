import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import { WhatsAppIcon } from "../ui/Icons";
import { nextBatch } from "@/lib/content";
import { whatsappLink } from "@/lib/site";

/**
 * Bold "Now enrolling" band shown right under the Home hero.
 * Content comes from `nextBatch` in lib/content.ts, so updating the batch there updates this too.
 */
export default function BatchAnnouncement() {
  const filled = Math.round(((nextBatch.seatsTotal - nextBatch.seatsLeft) / nextBatch.seatsTotal) * 100);
  const msg = `Hi Tiger's Physical Academy, I want to join the ${nextBatch.name} batch starting ${nextBatch.starts}.`;

  return (
    <section id="next-batch" className="relative scroll-mt-20 overflow-hidden border-y border-gold/40 bg-olive-deep" aria-label="Next batch announcement">
      <div className="absolute inset-0 grid-lines opacity-60" />
      <div className="absolute inset-y-0 left-0 w-1.5 bg-gold-bright" />
      <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
        <Reveal y={24}>
          <p className="label flex items-center gap-2 text-[0.68rem] text-gold-bright">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-gold-bright" /> Admissions open · New batch
          </p>
          <h2 className="mt-4 text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.9] text-cream">
            {nextBatch.name}
          </h2>
          <p className="mt-3 font-display text-[clamp(1.25rem,3vw,2rem)] uppercase text-gold-grad">Starts {nextBatch.starts}</p>
          <dl className="mt-6 flex flex-wrap gap-x-10 gap-y-4 border-t border-gold/20 pt-5">
            <div>
              <dt className="label text-[0.55rem] text-cream/50">Timing</dt>
              <dd className="mt-1 text-sm text-cream/85">{nextBatch.timing}</dd>
            </div>
            <div className="min-w-[180px]">
              <dt className="label text-[0.55rem] text-cream/50">Seats</dt>
              <dd className="mt-1 text-sm text-cream/85">
                Only <span className="font-display text-gold-bright">{nextBatch.seatsLeft}</span> of {nextBatch.seatsTotal} left
              </dd>
              <div className="mt-2 h-1 bg-ink/60">
                <div className="h-full bg-gold-bright" style={{ width: `${filled}%` }} />
              </div>
            </div>
          </dl>
        </Reveal>
        <Reveal y={24} delay={0.15} className="flex flex-col gap-3 sm:flex-row lg:flex-col">
          <Button href="/contact" size="lg" full>Reserve Your Seat</Button>
          <Button href={whatsappLink(msg)} external variant="ghost" size="lg" arrow={false} full icon={<WhatsAppIcon className="h-5 w-5" />}>
            Ask on WhatsApp
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
