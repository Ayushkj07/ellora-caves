import FadeInSection from "@/components/FadeInSection";
import PageLayout from "@/components/PageLayout";
import kailasaTemple from "@/assets/kailasa-temple.jpg";

const KailasaTemple = () => (
  <PageLayout>
    <section className="parallax-section relative h-[50vh] flex items-end" style={{ backgroundImage: `url(${kailasaTemple})` }}>
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-12 w-full">
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text">The Kailasa Temple</h1>
      </div>
    </section>

    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <FadeInSection>
        <p>
          The Kailasa Temple, designated as Cave 16, is without doubt the crown jewel of Ellora. Dedicated to Lord Shiva, it is the largest monolithic rock excavation in the world. The temple was commissioned by King Krishna I of the Rashtrakuta dynasty in the 8th century CE and is designed to recall Mount Kailash — the mythical abode of Shiva.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.1}>
        <p>
          The temple complex covers an area roughly twice the size of the Parthenon in Athens and stands about 30 meters high. It features elaborate carvings depicting scenes from the Ramayana, the Mahabharata, and various Shaivite legends. Every surface is adorned with intricate sculptures of deities, mythical creatures, and celestial beings.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p>
          What makes the Kailasa Temple an engineering marvel is that it was carved from the top down — artisans began at the top of the cliff and excavated downward, meaning there was no room for error. The sheer precision and scale of this achievement continues to astonish archaeologists and architects to this day.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.3}>
        <p>
          The temple includes a gateway, a nandi shrine, the main temple with a lingam, a dancing hall, and massive sculpted panels on its walls. Life-sized elephants and lions line the lower storey, appearing to support the entire structure on their backs — a breathtaking illusion carved from solid rock.
        </p>
      </FadeInSection>
    </div>
  </PageLayout>
);

export default KailasaTemple;
