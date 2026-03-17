import { motion } from "framer-motion";
import FadeInSection from "./FadeInSection";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const events: TimelineEvent[] = [
  { year: "600 CE", title: "Buddhist Caves Begin", description: "The earliest Buddhist monasteries and prayer halls are carved into the basalt cliffs." },
  { year: "700 CE", title: "Hindu Caves Flourish", description: "Dramatic Hindu temples with sculptures of Shiva, Vishnu, and other deities take shape." },
  { year: "757 CE", title: "Kailasa Temple Commissioned", description: "King Krishna I of the Rashtrakuta dynasty commissions the monumental Cave 16." },
  { year: "800 CE", title: "Jain Caves Carved", description: "Austere yet beautifully detailed Jain caves with Tirthankara carvings are completed." },
  { year: "1000 CE", title: "Construction Concludes", description: "Five centuries of continuous artistic achievement spanning three faiths comes to an end." },
  { year: "1983", title: "UNESCO Heritage Status", description: "Ellora is recognized as a UNESCO World Heritage Site for its outstanding cultural significance." },
];

const InteractiveTimeline = () => (
  <div className="relative">
    {/* Center line */}
    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

    <div className="space-y-12">
      {events.map((event, i) => (
        <FadeInSection key={i} delay={i * 0.08}>
          <div className={`relative flex items-start gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
            {/* Content */}
            <div className={`flex-1 pl-12 md:pl-0 ${i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}>
              <motion.div
                className="glass rounded-xl p-5 inline-block text-left transition-all duration-300 hover:shadow-[0_0_20px_hsl(35,70%,55%,0.1)]"
                whileHover={{ y: -4 }}
              >
                <span className="text-primary font-display text-lg font-bold">{event.year}</span>
                <h3 className="font-display text-xl font-bold text-foreground mt-1">{event.title}</h3>
                <p className="text-muted-foreground text-sm mt-2">{event.description}</p>
              </motion.div>
            </div>

            {/* Dot */}
            <div className="absolute left-4 md:left-1/2 top-5 md:-translate-x-1/2 z-10">
              <motion.div
                className="w-3 h-3 rounded-full bg-primary ring-4 ring-background"
                whileInView={{ scale: [0, 1.3, 1] }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              />
            </div>

            {/* Spacer for alternating layout */}
            <div className="hidden md:block flex-1" />
          </div>
        </FadeInSection>
      ))}
    </div>
  </div>
);

export default InteractiveTimeline;
