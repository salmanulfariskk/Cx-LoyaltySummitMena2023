import { motion } from "framer-motion";
import { MapPin, Calendar, Users, Mic2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CountdownTimer } from "./CountdownTimer";

export const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6 }
    },
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-hero-gradient">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-coral rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-coral-light rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/10 rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-white/10 rounded-full" />
      </div>

      <div className="container-custom relative z-10 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-white"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6"
            >
              <Sparkles className="w-4 h-4 text-coral-light" />
              <span className="text-sm font-medium">2nd Annual Summit</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="font-heading text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              CX & Loyalty
              <span className="block text-coral-light">Summit MENA</span>
              <span className="block text-3xl md:text-4xl lg:text-5xl mt-2 font-normal">2023</span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-white/80 mb-8 max-w-xl leading-relaxed"
            >
              Driving revenue & building relations through CX transformation & increased brand loyalty
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 mb-8"
            >
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-coral-light" />
                <span className="font-medium">1-2 November 2023</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-coral-light" />
                <span className="font-medium">Dubai, UAE</span>
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-4 mb-10"
            >
              <Button variant="hero" size="xl">
                Register Now
              </Button>
              <Button variant="heroOutline" size="xl">
                View Agenda
              </Button>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-8 text-sm"
            >
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-coral-light" />
                <span>500+ Attendees</span>
              </div>
              <div className="flex items-center gap-2">
                <Mic2 className="w-5 h-5 text-coral-light" />
                <span>40+ Speakers</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, x: 50 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="relative"
          >
            {/* Countdown Timer */}
            <div className="glass-card rounded-2xl p-8 border border-white/20 bg-white/5 backdrop-blur-xl">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-coral/20 text-coral-light text-sm font-medium mb-6"
              >
                <span className="w-2 h-2 rounded-full bg-coral animate-pulse" />
                Event Countdown
              </motion.div>
              
              <CountdownTimer targetDate="2023-11-01T09:00:00" />
              
              {/* New Speaker Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2, type: "spring" }}
                className="mt-8 p-4 rounded-xl bg-coral/10 border border-coral/30"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-coral flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-coral-light font-semibold">New Speaker Announced!</p>
                    <p className="text-white/70 text-sm">Industry leaders joining the stage</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Floating Elements */}
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-10 w-24 h-24 bg-coral/20 rounded-full blur-2xl"
            />
            <motion.div
              animate={{ y: [0, 15, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-10 -left-10 w-32 h-32 bg-coral-light/20 rounded-full blur-2xl"
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="hsl(210, 40%, 98%)"
          />
        </svg>
      </div>
    </section>
  );
};
