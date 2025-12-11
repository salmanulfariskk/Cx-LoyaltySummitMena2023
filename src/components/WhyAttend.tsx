import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Lightbulb, Users, TrendingUp, ArrowRight } from "lucide-react";

const benefits = [
  {
    icon: Lightbulb,
    title: "Actionable Insights",
    description: "Gain knowledge from top industry leaders and experts from across the globe with real-time case studies and proven strategies.",
  },
  {
    icon: Users,
    title: "Powerful Networking",
    description: "Network with industry peers in a solution-oriented environment and discuss partnerships with leading organizations.",
  },
  {
    icon: TrendingUp,
    title: "Business ROI",
    description: "Build industry ecosystem collaboration to address latest challenges and drive measurable business outcomes.",
  },
];

export const WhyAttend = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
            Your Benefits
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Why Attend?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover what makes this summit the premier CX & Loyalty event in the MENA region
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center group"
            >
              <div className="glass-card rounded-2xl p-8 h-full hover:shadow-lg transition-all duration-300 hover:-translate-y-2">
                <div className="w-16 h-16 rounded-2xl bg-coral/10 text-coral flex items-center justify-center mx-auto mb-6 group-hover:bg-coral group-hover:text-white transition-colors duration-300">
                  <benefit.icon className="w-8 h-8" />
                </div>
                <h3 className="font-heading text-xl font-bold text-primary mb-4">
                  {benefit.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#tickets"
            className="inline-flex items-center gap-2 text-coral font-semibold group"
          >
            Register Now to Secure Your Spot
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
