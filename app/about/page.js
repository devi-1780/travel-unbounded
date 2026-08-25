import Image from 'next/image';
import WhyChooseUs from '@/components/WhyChooseUs';

export const metadata = {
  title: 'About Us',
  description:
    "Travel Unbounded was born from a simple belief — that the best journeys aren't sold from a catalogue. Learn our story and where to find us.",
};

const offices = [
  {
    name: 'Bengaluru — Headquarters',
    lines: ['541, 7th Main Rd, HAL 2nd Stage', 'Indiranagar, Bengaluru – 560008', 'India'],
  },
  {
    name: 'Kochi — Kerala Office',
    lines: ['LR Towers, S Janatha Road', 'Palavivatton, Kochi – 682025', 'India'],
  },
  {
    name: 'Nairobi — Kenya Office',
    lines: ['Westpark Towers, Muthithi Road', 'Nairobi, P.O. Box 6950', 'Postal Code 00100, Kenya'],
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative h-64 w-full overflow-hidden sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1500835556837-99ac94a94552?auto=format&fit=crop&w=1600&q=80"
          alt="Team on a safari trail"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 flex items-center justify-center bg-forest/50">
          <h1 className="font-serif text-3xl font-bold text-white sm:text-4xl">Our Story</h1>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <p className="text-lg font-medium text-forest">India&apos;s Most Trusted Experiential Travel Experts</p>
        <p className="mt-4 leading-relaxed text-ink/80">
          Travel Unbounded was born from a simple belief — that the best journeys aren&apos;t sold from a
          catalogue. They&apos;re built around the people taking them.
        </p>
        <p className="mt-4 leading-relaxed text-ink/80">
          Headquartered in Bangalore with offices in Kerala and Nairobi, we design trips that blend
          comfort, culture, and raw nature. Every destination, resort, and activity we recommend has been
          personally experienced by our team.
        </p>
        <p className="mt-4 leading-relaxed text-ink/80">
          From spotting the Big Five at dawn in the Masai Mara to cruising Ha Long Bay at sunset — we go
          where real stories are written, and we bring you along.
        </p>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-serif text-3xl font-bold text-forest">Where to Find Us</h2>
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {offices.map((office) => (
              <div key={office.name} className="rounded-xl bg-sand p-6">
                <h3 className="font-semibold text-forest">{office.name}</h3>
                <div className="mt-2 space-y-0.5 text-sm text-ink/70">
                  {office.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
    </>
  );
}
