import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const industries = [
  "Retail & E-Commerce",
  "Telecommunication",
  "BFSI",
  "Travel & Tourism",
  "Aviation",
  "FMCG & CPG",
  "Hospitality",
  "Technology",
];

export const IndustryFilters = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selected, setSelected] = useState<string[]>(["Retail & E-Commerce"]);

  const toggleIndustry = (industry: string) => {
    setSelected((prev) =>
      prev.includes(industry)
        ? prev.filter((i) => i !== industry)
        : [...prev, industry]
    );
  };

  return (
    <section className="py-12 bg-background" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <h3 className="font-heading text-xl font-semibold text-primary mb-2">
            Target Industries
          </h3>
          <p className="text-muted-foreground text-sm">
            Professionals from these sectors will benefit most
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {industries.map((industry, index) => (
            <motion.button
              key={industry}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.3, delay: 0.1 + index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => toggleIndustry(industry)}
              className={`px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                selected.includes(industry)
                  ? "bg-coral text-white shadow-coral"
                  : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
            >
              {industry}
            </motion.button>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
