import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const logos = [
  { name: "Emirates", logo: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Emirates_logo.svg" },
  { name: "Careem", logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/e3/Careem_logo.svg/960px-Careem_logo.svg.png" },
  { name: "Noon", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Noon_Website_Logo.svg/1200px-Noon_Website_Logo.svg.png" },
  { name: "Majid Al Futtaim", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Majid_Al_Futtaim_logo.svg/1200px-Majid_Al_Futtaim_logo.svg.png" },
  { name: "Talabat", logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Talabat_logo.svg/1280px-Talabat_logo.svg.png" },
  { name: "ENBD", logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaHU-JmSXETI_UYpXrtiKO8fLNqADkAGCTUA&s" },
]


export const ClientLogos = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="py-16 bg-muted/30 overflow-hidden" ref={ref}>
      <div className="container-custom mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h3 className="font-heading text-xl font-semibold text-primary mb-2">
            Trusted by Industry Leaders
          </h3>
          <p className="text-muted-foreground text-sm">
            Past attendees & sponsors include top brands from across MENA
          </p>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-muted/30 to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-muted/30 to-transparent z-10" />
        
        <motion.div
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
          className="flex items-center gap-16"
        >
          {[...logos, ...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo.name}-${index}`}
              className="flex-shrink-0 h-12 w-32 flex items-center justify-center grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={logo.logo}
                alt={logo.name}
                className="h-full w-full object-contain"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
