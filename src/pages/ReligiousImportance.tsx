import FadeInSection from "@/components/FadeInSection";
import PageLayout from "@/components/PageLayout";
import elloraBuddhist from "@/assets/ellora-buddhist.jpg";

const ReligiousImportance = () => (
  <PageLayout>
    <section className="parallax-section relative h-[50vh] flex items-end" style={{ backgroundImage: `url(${elloraBuddhist})` }}>
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-12 w-full">
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text">Religious Importance</h1>
      </div>
    </section>

    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <FadeInSection>
        <p>
          Ellora is a profound symbol of India's long tradition of religious pluralism. The Buddhist caves feature serene monasteries (viharas) and prayer halls (chaityas) adorned with sculptures of the Buddha and Bodhisattvas. These spaces were designed for meditation, study, and communal worship by monastic communities.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.1}>
        <p>
          The Hindu caves are the most dramatic, dominated by dynamic sculptures celebrating the cosmic power of Shiva, Vishnu, and other deities. The artistic energy in these caves captures the exuberance and philosophical depth of Hindu mythology.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p>
          The Jain caves, though smaller and more austere, reflect the Jain ideals of renunciation and non-attachment. They feature meticulously detailed carvings of Jain Tirthankaras and intricate ceiling paintings that showcase a remarkable level of artistic refinement.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.3}>
        <p>
          The coexistence of three faiths at a single site is a powerful testament to the spirit of tolerance and mutual respect that defined this era of Indian history. Pilgrims and scholars from all three traditions would have visited, worshipped, and exchanged ideas in close proximity.
        </p>
      </FadeInSection>
    </div>
  </PageLayout>
);

export default ReligiousImportance;
