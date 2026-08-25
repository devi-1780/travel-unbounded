import Hero from '@/components/Hero';
import DestinationsSection from '@/components/DestinationsSection';
import WhyChooseUs from '@/components/WhyChooseUs';
import { getDestinationsByCategory } from '@/data/destinations';

export const metadata = {
  title: 'Home',
  description:
    'Discover handpicked India and international travel packages designed around real experiences, from Kerala backwaters to Kenyan safaris.',
};

export default function HomePage() {
  const indiaDestinations = getDestinationsByCategory('india');
  const internationalDestinations = getDestinationsByCategory('international');

  return (
    <>
      <Hero />
      <DestinationsSection
        title="India Destinations"
        subtitle="Handpicked journeys across the country, from backwaters to mountains."
        destinations={indiaDestinations}
      />
      <DestinationsSection
        title="International Destinations"
        subtitle="Beyond borders — safaris, coastlines, and landscapes that stay with you."
        destinations={internationalDestinations}
      />
      <WhyChooseUs />
    </>
  );
}
