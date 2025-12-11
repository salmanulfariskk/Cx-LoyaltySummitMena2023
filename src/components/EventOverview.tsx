import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Users, Lightbulb, TrendingUp, ArrowRight } from "lucide-react";

const themes = [
  {
    icon: Target,
    title: "Customer Experience",
    description: "Transform your CX strategy for the digital age",
  },
  {
    icon: Users,
    title: "Employee Experience",
    description: "Link EX and CX for organizational success",
  },
  {
    icon: Lightbulb,
    title: "Loyalty Programs",
    description: "Build lasting customer relationships",
  },
  {
    icon: TrendingUp,
    title: "Digital Automation",
    description: "Leverage technology for seamless experiences",
  },
];

export const EventOverview = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="section-padding bg-muted/30" ref={ref}>
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
              About The Summit
            </span>
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-6 leading-tight">
              The Premier CX & Loyalty Event in MENA
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
              A strong customer experience, employee experience and customer loyalty program management 
              are the hallmark of many of the world's most successful brands. The 2nd Annual CX & Loyalty 
              Summit MENA 2023 shifts focus on innovative approaches that the world's leading organizations 
              are deploying to manage customer interactions and maximize customer value.
            </p>

            <ul className="space-y-4 mb-8">
              {[
                "Interactive keynote sessions & expert-led panels",
                "Live case studies from industry leaders",
                "Networking with 500+ senior professionals",
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-2 h-2 rounded-full bg-coral" />
                  <span className="text-foreground">{item}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href="#topics"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="inline-flex items-center gap-2 text-coral font-semibold group"
            >
              Learn More About the Event
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </motion.a>
          </motion.div>

          {/* Right Content - Theme Cards */}
          <div className="grid grid-cols-2 gap-4">
            {themes.map((theme, index) => (
              <motion.div
                key={theme.title}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.5,
                  delay: 0.2 + index * 0.1,
                  type: "spring",
                }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-card rounded-2xl p-6 group cursor-pointer"
              >
                <div className="w-12 h-12 rounded-xl bg-coral/10 text-coral flex items-center justify-center mb-4 group-hover:bg-coral group-hover:text-accent-foreground transition-colors duration-300">
                  <theme.icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading text-lg font-semibold text-primary mb-2">
                  {theme.title}
                </h3>
                <p className="text-sm text-muted-foreground">{theme.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
