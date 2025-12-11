import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronDown, Hash } from "lucide-react";

const topics = [
  {
    id: 1,
    title: "Customer Experience Transformation",
    description: "Top tips to successfully spearhead CX transformation internally",
    category: "Corporate Culture",
  },
  {
    id: 2,
    title: "Brand Loyalty & Advocacy",
    description: "Transform loyal customers into brand advocates through community building",
    category: "Loyalty",
  },
  {
    id: 3,
    title: "Hyper Personalization",
    description: "Delivering the 'Unattainable' CX dream through hyper-personalized experiences",
    category: "Digital",
  },
  {
    id: 4,
    title: "Customer Retention Strategies",
    description: "Unveiling how exceptional brands retain customers and build lasting loyalty",
    category: "Retention",
  },
  {
    id: 5,
    title: "CX & Operational Excellence",
    description: "Simultaneously improve customer experience and operational efficiency",
    category: "Operations",
  },
  {
    id: 6,
    title: "Marketing Automation",
    description: "Using Data, CRM, and automation to drive friction-free experiences",
    category: "Technology",
  },
  {
    id: 7,
    title: "Multi-Channel Excellence",
    description: "Strategies to deliver world-class CX across multiple channels",
    category: "Multichannel",
  },
  {
    id: 8,
    title: "Gamification & Loyalty",
    description: "Driving customer loyalty and revenue through gamification strategies",
    category: "Engagement",
  },
];

export const TopicHighlights = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [expandedId, setExpandedId] = useState<number | null>(null);

  return (
    <section id="topics" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
            Agenda Highlights
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Key Topics & Sessions
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Deep dive into the most pressing CX challenges and emerging solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-4">
          {topics.map((topic, index) => (
            <motion.div
              key={topic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="group"
            >
              <motion.button
                onClick={() => setExpandedId(expandedId === topic.id ? null : topic.id)}
                className="w-full glass-card rounded-xl p-5 text-left hover:shadow-lg transition-all duration-300"
                whileHover={{ scale: 1.01 }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-coral/10 text-coral flex items-center justify-center flex-shrink-0 font-heading font-bold">
                    {String(topic.id).padStart(2, "0")}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <span className="inline-block px-2 py-0.5 rounded-full bg-primary/5 text-xs font-medium text-muted-foreground mb-2">
                          {topic.category}
                        </span>
                        <h3 className="font-heading text-lg font-semibold text-primary group-hover:text-coral transition-colors">
                          {topic.title}
                        </h3>
                      </div>
                      <motion.div
                        animate={{ rotate: expandedId === topic.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="text-muted-foreground"
                      >
                        <ChevronDown className="w-5 h-5" />
                      </motion.div>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {expandedId === topic.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="text-muted-foreground mt-4 pl-14">
                        {topic.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
