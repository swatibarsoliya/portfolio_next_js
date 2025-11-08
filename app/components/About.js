import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 bold-text"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>
      <motion.p
        className="text-lg text-gray-700 leading-relaxed"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        I am a Front-End Developer specializing in creating smooth, accessible, and visually engaging web experiences. I transform ideas into interactive, modern, and performance-driven interfaces using React and Tailwind.
      </motion.p>
    </section>
  );
}
