import { motion } from 'framer-motion';
// import { Button } from '@/components/ui/button'; 

export default function Contact() {
  return (
    <section className="py-20 px-6 max-w-4xl mx-auto text-center">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 bold-text"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Get In Touch
      </motion.h2>
      <motion.p
        className="text-lg text-gray-700 mb-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Let's build something amazing together.
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        viewport={{ once: true }}
      >
        {/* <Button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors duration-300">
          Contact Me
        </Button> */}
      </motion.div>
    </section>
  );
}
