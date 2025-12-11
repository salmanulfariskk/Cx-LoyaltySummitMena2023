import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Check, Star, Crown, Sparkles, Download, Mail, Phone } from "lucide-react";

const packages = [
  {
    name: "Bronze",
    icon: Sparkles,
    price: "Contact Us",
    features: [
      "Logo on event materials",
      "2 delegate passes",
      "Exhibition space (3x3m)",
      "Social media mentions",
    ],
  },
  {
    name: "Silver",
    icon: Star,
    price: "Contact Us",
    features: [
      "All Bronze benefits",
      "5 delegate passes",
      "Exhibition space (4x4m)",
      "Panel speaking slot",
      "Lead list access",
    ],
    popular: true,
  },
  {
    name: "Gold",
    icon: Crown,
    price: "Contact Us",
    features: [
      "All Silver benefits",
      "10 delegate passes",
      "Premium exhibition space",
      "Keynote speaking slot",
      "VIP networking dinner",
      "Exclusive branding rights",
    ],
  },
];

export const Sponsorship = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="sponsors" className="section-padding bg-hero-gradient text-white" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coral-light font-semibold text-sm uppercase tracking-wider mb-4">
            Partnership Opportunities
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Become a Sponsor
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            Position your brand in front of key decision-makers across MENA's leading organizations
          </p>
        </motion.div>

        {/* Sponsor Packages */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                pkg.popular
                  ? "bg-white text-foreground shadow-2xl scale-105 border-4 border-coral"
                  : "bg-white/10 backdrop-blur-sm border border-white/20"
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-coral text-white text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  pkg.popular ? "bg-coral/10 text-coral" : "bg-white/10 text-coral-light"
                }`}>
                  <pkg.icon className="w-6 h-6" />
                </div>
                <h3 className={`font-heading text-2xl font-bold ${
                  pkg.popular ? "text-primary" : "text-white"
                }`}>
                  {pkg.name}
                </h3>
              </div>
              <p className={`text-2xl font-bold mb-6 ${
                pkg.popular ? "text-coral" : "text-coral-light"
              }`}>
                {pkg.price}
              </p>
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      pkg.popular ? "text-coral" : "text-coral-light"
                    }`} />
                    <span className={pkg.popular ? "text-muted-foreground" : "text-white/80"}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
              <Button
                variant={pkg.popular ? "coral" : "heroOutline"}
                className="w-full"
                size="lg"
              >
                Get Started
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Contact Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="glass-card rounded-2xl p-8 bg-white/5 border border-white/20 text-center"
        >
          <h3 className="font-heading text-2xl font-bold mb-4">
            Interested in Sponsoring?
          </h3>
          <p className="text-white/70 mb-6 max-w-xl mx-auto">
            To find out more about ROI-driven sponsorship and exhibition opportunities, contact us now.
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <a
              href="tel:+919876543210"
              className="inline-flex items-center gap-2 text-coral-light hover:text-coral transition-colors"
            >
              <Phone className="w-4 h-4" />
              +91 98765 43210
            </a>
            <a
              href="mailto:sponsor@cxloyaltymena.com"
              className="inline-flex items-center gap-2 text-coral-light hover:text-coral transition-colors"
            >
              <Mail className="w-4 h-4" />
              sponsor@cxloyaltymena.com
            </a>
          </div>
          <Button variant="coral" size="lg">
            <Download className="w-4 h-4 mr-2" />
            Download Sponsor Pack
          </Button>
        </motion.div>
      </div>
    </section>
  );
};
