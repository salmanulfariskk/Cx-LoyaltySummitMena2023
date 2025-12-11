import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Clock, User, Tag } from "lucide-react";

const schedule = {
  day1: {
    title: "Day 1 - November 1st",
    sessions: [
      { time: "09:00", title: "Registration & Welcome Coffee", speaker: "", tag: "Networking" },
      { time: "09:30", title: "Opening Keynote: The Future of CX in MENA", speaker: "Sarah Al-Hassan", tag: "Keynote" },
      { time: "10:30", title: "Panel: Transforming Customer Journeys", speaker: "Multiple Speakers", tag: "Panel" },
      { time: "11:30", title: "Coffee Break & Networking", speaker: "", tag: "Break" },
      { time: "12:00", title: "Case Study: Building Loyalty Programs that Work", speaker: "Michael Chen", tag: "Case Study" },
      { time: "13:00", title: "Lunch & Networking", speaker: "", tag: "Break" },
      { time: "14:30", title: "Workshop: CX Metrics that Matter", speaker: "Ahmed Hassan", tag: "Workshop" },
      { time: "16:00", title: "Panel: Voice of the Customer", speaker: "Multiple Speakers", tag: "Panel" },
      { time: "17:00", title: "Day 1 Closing Remarks", speaker: "", tag: "Closing" },
    ],
  },
  day2: {
    title: "Day 2 - November 2nd",
    sessions: [
      { time: "09:00", title: "Welcome Back Coffee", speaker: "", tag: "Networking" },
      { time: "09:30", title: "Keynote: Digital Transformation & CX", speaker: "Fatima Al-Rashid", tag: "Keynote" },
      { time: "10:30", title: "Panel: Employee Experience Drives CX", speaker: "Multiple Speakers", tag: "Panel" },
      { time: "11:30", title: "Coffee Break & Networking", speaker: "", tag: "Break" },
      { time: "12:00", title: "Workshop: Gamification Strategies", speaker: "Lisa Wong", tag: "Workshop" },
      { time: "13:00", title: "Lunch & Networking", speaker: "", tag: "Break" },
      { time: "14:30", title: "Case Study: Multi-Channel Excellence", speaker: "Omar Khalil", tag: "Case Study" },
      { time: "15:30", title: "Panel: Future of Loyalty Programs", speaker: "Multiple Speakers", tag: "Panel" },
      { time: "16:30", title: "Closing Keynote & Awards", speaker: "", tag: "Closing" },
    ],
  },
};

const tagColors: Record<string, string> = {
  Keynote: "bg-coral/10 text-coral",
  Panel: "bg-navy/10 text-navy",
  "Case Study": "bg-gold/20 text-foreground",
  Workshop: "bg-emerald-100 text-emerald-800",
  Break: "bg-muted text-muted-foreground",
  Networking: "bg-muted text-muted-foreground",
  Closing: "bg-primary/10 text-primary",
};

export const Schedule = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeDay, setActiveDay] = useState<"day1" | "day2">("day1");

  return (
    <section className="section-padding bg-muted/30" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-coral font-semibold text-sm uppercase tracking-wider mb-4">
            Event Schedule
          </span>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary mb-4">
            Two Days of Insights
          </h2>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1 bg-muted rounded-xl">
            {(["day1", "day2"] as const).map((day) => (
              <button
                key={day}
                onClick={() => setActiveDay(day)}
                className={`relative px-6 py-3 rounded-lg font-medium transition-colors duration-300 ${
                  activeDay === day ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {activeDay === day && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-coral rounded-lg"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{schedule[day].title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Schedule Content */}
        <motion.div
          key={activeDay}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="max-w-4xl mx-auto"
        >
          <div className="space-y-3">
            {schedule[activeDay].sessions.map((session, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="glass-card rounded-xl p-4 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex items-center gap-3 sm:w-24 flex-shrink-0">
                    <Clock className="w-4 h-4 text-coral" />
                    <span className="font-medium text-primary">{session.time}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground">{session.title}</h4>
                    {session.speaker && (
                      <div className="flex items-center gap-2 mt-1 text-sm text-muted-foreground">
                        <User className="w-3 h-3" />
                        <span>{session.speaker}</span>
                      </div>
                    )}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${tagColors[session.tag]}`}>
                    {session.tag}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
