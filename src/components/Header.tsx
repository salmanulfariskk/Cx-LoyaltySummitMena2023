import { useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Speakers", href: "#speakers" },
  { label: "Topics", href: "#topics" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Tickets", href: "#tickets" },
];

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  
  const headerShadow = useTransform(
    scrollYProgress,
    [0, 0.05],
    ["0 0 0 transparent", "0 4px 20px rgba(0,0,0,0.08)"]
  );

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleRegister = () => {
    scrollToSection('#tickets');
  };

  const handleAgenda = () => {
    scrollToSection('#schedule');
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        style={{ boxShadow: headerShadow }}
        className="fixed top-0 left-0 right-0 z-50 bg-background"
      >
        <div className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="flex-shrink-0"
            >
              <img src={logo} alt="CX & Loyalty Summit MENA 2023" className="h-12 md:h-14 w-auto" />
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navItems.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`text-sm font-medium transition-colors duration-300 relative group ${
                    isScrolled ? "text-foreground" : "text-primary"
                  }`}
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-coral transition-all duration-300 group-hover:w-full" />
                </motion.a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden lg:flex items-center gap-4"
            >
              <Button variant="outline" size="default" onClick={handleAgenda}>
                Agenda
              </Button>
              <Button variant="coral" size="default" onClick={handleRegister}>
                Register Now
              </Button>
            </motion.div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-primary"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Scroll Progress Bar */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-1 bg-coral-gradient origin-left"
        />
      </motion.header>

      {/* Mobile Menu */}
      <motion.div
        initial={false}
        animate={isOpen ? { x: 0 } : { x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className="fixed inset-y-0 right-0 w-full max-w-sm bg-card z-40 lg:hidden shadow-2xl"
      >
        <div className="flex flex-col p-8 pt-24 gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-medium text-foreground hover:text-coral transition-colors"
            >
              {item.label}
            </a>
          ))}
          <div className="flex flex-col gap-3 mt-4">
            <Button variant="outline" size="lg" className="w-full" onClick={() => { handleAgenda(); setIsOpen(false); }}>
              Agenda
            </Button>
            <Button variant="coral" size="lg" className="w-full" onClick={() => { handleRegister(); setIsOpen(false); }}>
              Register Now
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Overlay */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-30 lg:hidden"
        />
      )}
    </>
  );
};
