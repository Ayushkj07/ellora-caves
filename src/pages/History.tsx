import FadeInSection from "@/components/FadeInSection";
import PageLayout from "@/components/PageLayout";
import elloraPillars from "@/assets/ellora-pillars.jpg";

const History = () => (
  <PageLayout>
    <section className="parallax-section relative h-[50vh] flex items-end" style={{ backgroundImage: `url(${elloraPillars})` }}>
      <div className="absolute inset-0 bg-background/70" />
      <div className="relative z-10 max-w-3xl mx-auto px-6 pb-12 w-full">
        <h1 className="font-display text-4xl md:text-6xl font-bold gradient-text">History and Construction</h1>
      </div>
    </section>

    <div className="max-w-3xl mx-auto px-6 py-16 space-y-6">
      <FadeInSection>
        <p>
          The construction of the Ellora Caves spanned roughly five centuries, from the 6th to the 11th century CE. The Buddhist caves are generally considered the oldest, dating to the period between 600–800 CE, followed by the Hindu caves (600–900 CE), and finally the Jain caves (800–1000 CE).
        </p>
      </FadeInSection>
      <FadeInSection delay={0.1}>
        <p>
          The caves were patronized by several dynasties, most notably the Rashtrakuta dynasty, which was responsible for the awe-inspiring Kailasa Temple (Cave 16). The Yadava dynasty and the Chalukya dynasty also contributed to the site's development over the centuries.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.2}>
        <p>
          Unlike constructed buildings, these caves were created through a subtractive process — artisans carved downward and inward into the volcanic basalt rock, removing approximately 200,000 tonnes of stone from Cave 16 alone. This extraordinary feat of engineering required generations of skilled craftsmen working with simple hand tools.
        </p>
      </FadeInSection>
      <FadeInSection delay={0.3}>
        <p>
          The construction techniques evolved over time. Early Buddhist caves were relatively simple prayer halls, while later Hindu caves displayed increasingly ambitious architectural programs. The Jain caves, carved last, showed a refined elegance that reflected centuries of accumulated expertise.
        </p>
      </FadeInSection>
    </div>
  </PageLayout>
);

export default History;
