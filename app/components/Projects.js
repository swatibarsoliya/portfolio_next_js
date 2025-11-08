import { motion } from 'framer-motion';
import Image from 'next/image';

const projects = [
  {
    title: 'E-Commerce UI Theme Redesign',
    description: 'Redesigned a Shopify storefront UI to improve conversion and customer flow.',
    tech: 'HTML, CSS, JS, Shopify Liquid',
    image: '/images/project1.jpg', // Add your image
    live: '#', // Optional
    github: '#' // Optional
  },
  {
    title: 'Portfolio Website',
    description: 'A personal portfolio showcasing my UI/Frontend work and design thinking.',
    tech: 'React, Tailwind',
    image: '/images/project2.jpg', // Add your image
    github: '#' // Optional
  }
];

export default function Projects() {
  return (
    <section className="py-20 px-6 max-w-6xl mx-auto">
      <motion.h2
        className="text-4xl md:text-5xl font-bold text-gray-900 mb-12 bold-text"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
          >
            <Image src={project.image} alt={project.title} width={500} height={300} className="w-full h-48 object-cover" />
            <div className="p-6">
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>
              <p className="text-gray-700 mb-4">{project.description}</p>
              <p className="text-sm text-gray-500 mb-4">Tech: {project.tech}</p>
              <div className="flex space-x-4">
                {project.live && <a href={project.live} className="text-blue-600 hover:underline">Live</a>}
                {project.github && <a href={project.github} className="text-blue-600 hover:underline">GitHub</a>}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
