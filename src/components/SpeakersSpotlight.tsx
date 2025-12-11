import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Linkedin, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

const keynoteSpeakers = [
  {
    name: "Sarah Al-Hassan",
    role: "Chief Customer Officer",
    company: "Emirates Group",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Michael Chen",
    role: "VP of Customer Experience",
    company: "Careem Technologies",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Fatima Al-Rashid",
    role: "Head of Loyalty Programs",
    company: "Etisalat",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=face",
  },
];

const speakers = [
  {
    name: "Ahmed Hassan",
    role: "Director of CX",
    company: "Al Futtaim Group",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Lisa Wong",
    role: "VP Marketing",
    company: "Noon.com",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Omar Khalil",
    role: "Head of Digital",
    company: "Majid Al Futtaim",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Priya Sharma",
    role: "Customer Insights Lead",
    company: "du Telecom",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "James Mitchell",
    role: "CX Strategy Director",
    company: "Marriott MENA",
    image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop&crop=face",
  },
  {
    name: "Noor Al-Sayed",
    role: "Head of Brand Loyalty",
    company: "Chalhoub Group",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=face",
  },
];

export const SpeakersSpotlight = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % keynoteSpeakers.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + keynoteSpeakers.length) % keynoteSpeakers.length);
  };

  return (
    <section id="speakers" className="section-padding bg-background" ref={ref}>
      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
            Meet Our Experts
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            World-Class Speakers
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn from industry leaders who are transforming customer experience across the globe
          </p>
        </motion.div>

        {/* Keynote Carousel */}
        <div className="relative mb-16">
          <div className="overflow-hidden rounded-2xl">
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => {
                if (info.offset.x < -50) nextSlide();
                if (info.offset.x > 50) prevSlide();
              }}
              className="flex cursor-grab active:cursor-grabbing"
              animate={{ x: `-${currentSlide * 100}%` }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {keynoteSpeakers.map((speaker, index) => (
                <motion.div
                  key={speaker.name}
                  className="min-w-full"
                >
                  <div className="bg-hero-gradient rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
                    <div className="text-primary-foreground">
                      <span className="text-coral-light font-medium mb-2 block">Keynote Speaker</span>
                      <h3 className="font-heading text-3xl md:text-4xl font-bold mb-2">{speaker.name}</h3>
                      <p className="text-xl mb-1">{speaker.role}</p>
                      <p className="text-primary-foreground/70 mb-6">{speaker.company}</p>
                      <div className="flex gap-3">
                        <button className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                          <Linkedin className="w-5 h-5" />
                        </button>
                        <button className="p-2 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 transition-colors">
                          <Twitter className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                    <div className="relative">
                      <img
                        src={speaker.image}
                        alt={speaker.name}
                        className="w-64 h-64 md:w-80 md:h-80 rounded-2xl object-cover mx-auto shadow-2xl"
                      />
                      <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-coral/30 rounded-full blur-2xl" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Carousel Controls */}
          <div className="flex justify-center gap-4 mt-6">
            <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full">
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              {keynoteSpeakers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentSlide ? "bg-coral" : "bg-muted-foreground/30"
                  }`}
                />
              ))}
            </div>
            <Button variant="outline" size="icon" onClick={nextSlide} className="rounded-full">
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Speaker Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {speakers.map((speaker, index) => (
            <motion.div
              key={speaker.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * index }}
              whileHover={{ y: -5 }}
              className="glass-card rounded-2xl p-6 text-center group"
            >
              <div className="relative mb-4 inline-block">
                <img
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover mx-auto group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 rounded-full border-2 border-coral/0 group-hover:border-coral/50 transition-colors duration-300" />
              </div>
              <h4 className="font-heading text-lg font-semibold text-primary mb-1">{speaker.name}</h4>
              <p className="text-sm text-muted-foreground mb-1">{speaker.role}</p>
              <p className="text-xs text-coral font-medium">{speaker.company}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
