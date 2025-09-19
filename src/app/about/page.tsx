"use client";

import { motion } from "framer-motion";

const committeeMembers = [
  { name: "M. Murtaza Kasu", role: "Asst. Commander" },
  { name: "Najmuddin Niwali wala", role: "International Admin" },
  { name: "M. Dawood Bharuch wala", role: "International Admin" },
];

export default function AboutPage() {
  return (
    <section className="w-full text-center text-white py-12 px-4">
      {/* About Section */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-bold mb-4"
      >
        About Burhani Guards International
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="max-w-3xl mx-auto mb-12 text-lg leading-relaxed"
      >
        Burhani Guards International (BGI) was established by His Holliness Dr.
        Sayedna Mohammed Burhanuddin with the vision of serving humanity,
        upholding discipline, and supporting community welfare. Since its
        inception, BGI has grown into a global organization of dedicated
        volunteers committed to service, unity, and compassion.
      </motion.p>

      {/* Committee Members */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.6 }}
        className="text-3xl font-bold mb-8"
      >
        Our Committee Members
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {committeeMembers.map((member, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 * i, duration: 0.6 }}
            className="flex flex-col items-center bg-white/10 text-white rounded-xl shadow-lg backdrop-blur-md p-6 hover:-translate-y-2 transition-transform"
          >
            <div className="w-28 h-28 flex items-center justify-center rounded-full border-4 border-green-500 text-2xl font-bold mb-4">
              {member.name.charAt(0)}
            </div>
            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="text-sm opacity-80">{member.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
