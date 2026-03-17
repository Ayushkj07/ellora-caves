import FadeInSection from "@/components/FadeInSection";
import PageLayout from "@/components/PageLayout";
import elloraAerial from "@/assets/ellora-aerial.jpg";

const Overview = () => (
  <PageLayout>
    {/* Parallax hero */}
    <section className="parallax-section relative h-[50vh] flex items-end" style={{ backgroundImage: `url(${elloraAerial})` }}>
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-12 w-full">
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text">Overview of Ellora Caves</h1>
      </div>
    </section>

    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <FadeInSection>
        <p>
          The Ellora Caves are a remarkable complex of 34 rock-cut caves located in the Aurangabad district of Maharashtra, India. Carved from the basaltic cliffs of the Charanandri Hills, these caves represent one of the largest rock-cut monastery-temple complexes in the world. The site spans approximately 2 kilometers and showcases an extraordinary blend of religious art and architecture.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.1}>
        <p>
          What makes Ellora truly unique is that it houses temples and monasteries belonging to three different religions — Hinduism, Buddhism, and Jainism — all existing in harmonious proximity. This coexistence is a powerful symbol of the religious tolerance that prevailed in ancient India.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p>
          The caves are numbered 1 through 34. Caves 1–12 are Buddhist, Caves 13–29 are Hindu, and Caves 30–34 are Jain. Each group reflects the distinct artistic sensibilities and spiritual philosophies of its faith, yet together they form a unified cultural masterpiece.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.3}>
        <p>
          Located near the ancient trade routes, Ellora served as an important center for commerce and spirituality. The caves not only functioned as places of worship but also as monasteries where monks lived, studied, and practiced their faith.
        </p>
      </FadeInSection>
    </div>
  </PageLayout>
);

export default Overview;
