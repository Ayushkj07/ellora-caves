import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowDown } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import FadeInSection from "@/components/FadeInSection";
import ImageSlider from "@/components/ImageSlider";
import Card3D from "@/components/Card3D";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import ImageGallery from "@/components/ImageGallery";
import LoadingScreen from "@/components/LoadingScreen";

import kailasaTemple from "@/assets/kailasa-temple.jpg";
import elloraAerial from "@/assets/ellora-aerial.jpg";
import elloraBuddhist from "@/assets/ellora-buddhist.jpg";
import elloraHindu from "@/assets/ellora-hindu.jpg";
import elloraJain from "@/assets/ellora-jain.jpg";
import elloraPillars from "@/assets/ellora-pillars.jpg";
import elloraExterior from "@/assets/ellora-exterior.jpg";

const sliderImages = [
  { src: kailasaTemple, alt: "Kailasa Temple", caption: "The magnificent Kailasa Temple — Cave 16" },
  { src: elloraAerial, alt: "Aerial view", caption: "The sprawling Ellora complex from above" },
  { src: elloraExterior, alt: "Exterior at dusk", caption: "Ellora's rock face bathed in twilight" },
  { src: elloraPillars, alt: "Carved pillars", caption: "Intricate pillar carvings inside the caves" },
];

const sections = [
  { title: "Overview", description: "Discover the remarkable complex of 34 rock-cut caves.", image: elloraAerial, link: "/overview" },
  { title: "History & Construction", description: "Five centuries of artistic and engineering achievement.", image: elloraPillars, link: "/history" },
  { title: "Kailasa Temple", description: "The largest monolithic rock excavation in the world.", image: kailasaTemple, link: "/kailasa-temple" },
  { title: "Religious Importance", description: "Hindu, Buddhist, and Jain traditions in harmony.", image: elloraBuddhist, link: "/religious-importance" },
  { title: "Tourism & UNESCO", description: "A UNESCO World Heritage Site since 1983.", image: elloraExterior, link: "/tourism-unesco" },
];

const galleryImages = [
  { src: kailasaTemple, alt: "Kailasa Temple" },
  { src: elloraBuddhist, alt: "Buddhist Cave" },
  { src: elloraHindu, alt: "Hindu Sculptures" },
  { src: elloraJain, alt: "Jain Cave" },
  { src: elloraPillars, alt: "Carved Pillars" },
  { src: elloraExterior, alt: "Exterior View" },
];

const Index = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <>
      <LoadingScreen />
      <PageLayout>
        {/* ===== HERO SECTION ===== */}
        <section ref={heroRef} className="relative h-screen overflow-hidden flex items-center justify-center -mt-16">
          {/* Parallax background */}
          <motion.div className="absolute inset-0" style={{ y: heroY }}>
            <img src={kailasaTemple} alt="" className="w-full h-[120%] object-cover" />
            <div className="absolute inset-0 bg-background/60" />
            <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
          </motion.div>

          {/* Hero content */}
          <motion.div className="relative z-10 text-center px-4" style={{ opacity: heroOpacity }}>
            <motion.p
              className="text-sm font-body uppercase tracking-[0.4em] text-primary/80 mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.4, duration: 0.8 }}
            >
              UNESCO World Heritage Site
            </motion.p>
            <motion.h1
              className="font-display text-6xl md:text-8xl lg:text-9xl font-bold gradient-text leading-[0.9] mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.6, duration: 1 }}
            >
              Ellora<br />Caves
            </motion.h1>
            <motion.p
              className="font-body text-muted-foreground max-w-lg mx-auto text-base md:text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3, duration: 0.8 }}
            >
              Where Hindu, Buddhist, and Jain temples stand carved in stone, side by side — a testament to religious harmony.
            </motion.p>

            {/* Scroll indicator */}
            <motion.div
              className="mt-12"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 3.4, duration: 0.6 }}
            >
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown className="mx-auto text-primary/60" size={24} />
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        {/* ===== IMAGE SLIDER ===== */}
        <section className="max-w-5xl mx-auto px-4 py-20">
          <FadeInSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">
              <span className="gradient-text">Glimpses of Eternity</span>
            </h2>
            <p className="text-muted-foreground text-center mb-10">Explore the caves through stunning visuals</p>
          </FadeInSection>
          <FadeInSection delay={0.15}>
            <ImageSlider images={sliderImages} />
          </FadeInSection>
        </section>

        {/* ===== PARALLAX QUOTE ===== */}
        <section
          className="parallax-section relative py-32 flex items-center justify-center"
          style={{ backgroundImage: `url(${elloraHindu})` }}
        >
          <div className="absolute inset-0 bg-background/80" />
          <FadeInSection className="relative z-10 text-center px-6 max-w-3xl mx-auto">
            <blockquote className="font-display text-2xl md:text-4xl font-bold text-foreground leading-relaxed italic">
              "An outstanding example of the phenomenon of religious tolerance that is characteristic of ancient India."
            </blockquote>
            <p className="text-primary mt-6 text-sm tracking-widest uppercase">— UNESCO Citation, 1983</p>
          </FadeInSection>
        </section>

        {/* ===== 3D HOVER CARDS ===== */}
        <section className="max-w-5xl mx-auto px-4 py-20">
          <FadeInSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">
              <span className="gradient-text">Explore the Caves</span>
            </h2>
            <p className="text-muted-foreground text-center mb-12">Dive deep into each chapter of Ellora's story</p>
          </FadeInSection>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {sections.map((s, i) => (
              <Card3D key={s.link} title={s.title} description={s.description} image={s.image} link={s.link} index={i} />
            ))}
          </div>
        </section>

        {/* ===== INTERACTIVE TIMELINE ===== */}
        <section className="max-w-4xl mx-auto px-4 py-20">
          <FadeInSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">
              <span className="gradient-text">Through the Ages</span>
            </h2>
            <p className="text-muted-foreground text-center mb-16">A journey across five centuries of creation</p>
          </FadeInSection>
          <InteractiveTimeline />
        </section>

        {/* ===== IMAGE GALLERY ===== */}
        <section className="max-w-5xl mx-auto px-4 py-20">
          <FadeInSection>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-center mb-2">
              <span className="gradient-text">Gallery</span>
            </h2>
            <p className="text-muted-foreground text-center mb-12">Click any image to view in full</p>
          </FadeInSection>
          <FadeInSection delay={0.15}>
            <ImageGallery images={galleryImages} />
          </FadeInSection>
        </section>

        {/* ===== FACTS ===== */}
        <section className="max-w-3xl mx-auto px-6 pb-24">
          <FadeInSection>
            <div className="glass rounded-xl p-8">
              <h2 className="font-display text-3xl font-bold gradient-text mb-6">Interesting Facts</h2>
              <ul className="space-y-4">
                {[
                  "The Kailasa Temple required the removal of an estimated 200,000 tonnes of rock — carved entirely from the top down.",
                  "Ellora contains temples of three religions — Hindu, Buddhist, and Jain — built side by side over five centuries.",
                  "It is one of the largest rock-cut monastery-temple cave complexes in the entire world.",
                  "The caves were designated a UNESCO World Heritage Site in 1983.",
                  "Some cave walls still retain traces of ancient paint pigments, suggesting the interiors were once vibrantly colored.",
                  "The site spans approximately 2 kilometers along the basalt escarpment of the Charanandri Hills.",
                ].map((fact, i) => (
                  <motion.li
                    key={i}
                    className="flex items-start gap-3"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                  >
                    <span className="mt-2 h-2 w-2 rounded-full bg-primary shrink-0" style={{ animation: "pulse-glow 3s infinite", animationDelay: `${i * 0.3}s` }} />
                    <span className="text-secondary-foreground">{fact}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </FadeInSection>
        </section>
      </PageLayout>
    </>
  );
};

export default Index;
