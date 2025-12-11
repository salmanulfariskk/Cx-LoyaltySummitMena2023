import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, TrendingUp, Users, Target, Lightbulb, Heart, BadgeCheck, LineChart } from "lucide-react";

const personas = [
  {
    icon: Briefcase,
    title: "CXOs & VPs",
    pain: "Looking for strategic CX transformation insights",
    tags: ["Strategy", "Leadership"],
  },
  {
    icon: TrendingUp,
    title: "Chief Marketing Officers",
    pain: "Seeking innovative loyalty program ideas",
    tags: ["Marketing", "Brand"],
  },
  {
    icon: Users,
    title: "Heads of Customer Experience",
    pain: "Need best practices for CX excellence",
    tags: ["CX", "UX"],
  },
  {
    icon: LineChart,
    title: "Customer Insights Leaders",
    pain: "Want data-driven decision frameworks",
    tags: ["Analytics", "Data"],
  },
  {
    icon: Lightbulb,
    title: "Digital Transformation Heads",
    pain: "Exploring automation opportunities",
    tags: ["Digital", "Tech"],
  },
  {
    icon: Heart,
    title: "Loyalty Program Managers",
    pain: "Maximizing customer retention strategies",
    tags: ["Loyalty", "Retention"],
  },
];

export const WhoYouMeet = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-muted/30" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
            Networking Opportunities
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Who You'll Meet
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Connect with senior decision-makers from leading organizations across MENA
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {personas.map((persona, index) => (
            <motion.div
              key={persona.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, rotateY: 5 }}
              whileTap={{ scale: 0.98 }}
              className="glass-card rounded-2xl p-6 cursor-pointer group perspective-1000"
            >
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-xl bg-coral/10 text-coral flex items-center justify-center flex-shrink-0 group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                  <persona.icon className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-lg font-semibold text-primary mb-2 group-hover:text-coral transition-colors">
                    {persona.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">{persona.pain}</p>
                  <div className="flex flex-wrap gap-2">
                    {persona.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/5 text-xs font-medium text-primary"
                      >
                        <BadgeCheck className="w-3 h-3" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
