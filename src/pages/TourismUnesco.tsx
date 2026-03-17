import FadeInSection from "@/components/FadeInSection";
import PageLayout from "@/components/PageLayout";
import elloraExterior from "@/assets/ellora-exterior.jpg";

const TourismUnesco = () => (
  <PageLayout>
    <section className="parallax-section relative h-[50vh] flex items-end" style={{ backgroundImage: `url(${elloraExterior})` }}>
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-12 w-full">
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text">Tourism & UNESCO Status</h1>
      </div>
    </section>

    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <FadeInSection>
        <p>
          Ellora was designated a UNESCO World Heritage Site in 1983, recognized as "an outstanding example of the phenomenon of religious tolerance that is characteristic of ancient India." The site attracts over two million visitors annually from around the globe.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.1}>
        <p>
          The caves are open year-round, though the best time to visit is between October and March when the weather is cool and pleasant. The nearest city, Aurangabad, serves as a gateway to both Ellora and the equally famous Ajanta Caves.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p>
          Visitors can explore the caves via well-maintained pathways. Guided tours are available in multiple languages. A small museum near the entrance displays artifacts and provides historical context. The site also hosts the annual Ellora Festival of classical music and dance.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.3}>
        <p>
          Efforts to preserve Ellora include controlling water seepage, limiting foot traffic in fragile areas, and using non-invasive restoration techniques. The Indian government, in collaboration with UNESCO, continues to invest in conservation to ensure this extraordinary heritage remains intact for centuries to come.
        </p>
      </FadeInSection>
    </div>
  </PageLayout>
);

export default TourismUnesco;
