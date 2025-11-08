
import { motion } from 'framer-motion';

const skills = ['HTML', 'CSS', 'Tailwind', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Redux', 'Shopify UI', 'Figma'];

export default function Skills() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 bold-text"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Skills
      </motion.h2>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={skill}
            className="p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-800 font-medium">{skill}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}