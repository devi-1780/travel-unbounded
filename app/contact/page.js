import BookingForm from '@/components/BookingForm';
import { getDestinationById } from '@/data/destinations';

export const metadata = {
  title: 'Plan Your Trip',
  description:
    'Send us your travel enquiry and one of our experts will get back to you within 24 hours.',
};

export default function ContactPage({ searchParams }) {
  const destinationId = searchParams?.destination;
  const destination = destinationId ? getDestinationById(destinationId) : null;

  return (
    <section className="mx-auto max-w-2xl px-5 py-14">
      <div className="mb-8 text-center">
        <h1 className="font-serif text-3xl font-bold text-forest">Plan Your Trip</h1>
        <p className="mt-2 text-ink/60">
          {destination
            ? `Tell us a bit about your trip to ${destination.name} and we'll take it from there.`
            : "Tell us a bit about your dream trip and we'll take it from there."}
        </p>
      </div>

      <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-forest/5 sm:p-8">
        <BookingForm destinationInterest={destination?.name} />
      </div>
    </section>
  );
}
