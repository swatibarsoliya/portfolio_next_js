import { motion } from "framer-motion";

export default function Hero() {
  return (
   <section className="flex flex-col items-center justify-center min-h-screen px-6 text-center gradient-bg">
      <motion.h1
        className="text-6xl md:text-8xl font-bold text-gray-900 mb-4 bold-text"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Swati Barsoliya
      </motion.h1>
      <motion.p
        className="text-2xl md:text-3xl text-gray-700 mb-6"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        UI / Front-End Developer
      </motion.p>
      <motion.p
        className="text-lg md:text-xl text-gray-600 max-w-2xl"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        I design and code fast, user-focused web interfaces.
      </motion.p>
      <motion.div
        className="mt-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <button className="px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors duration-300">
          View My Work
        </button>
      </motion.div>
      </section>
  );
}

