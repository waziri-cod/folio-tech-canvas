import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projects = [
  {
    title: 'Modern Dashboard UI',
    description: 'A comprehensive analytics dashboard with real-time data visualization and customizable widgets.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5a66526-cd45-4698-96ad-959b134d33d0/project-1-1e3217e4-1771491325003.webp',
    tags: ['React', 'TypeScript', 'Tailwind', 'Chart.js'],
    live: 'https://demo.example.com',
    github: 'https://github.com/example/dashboard',
  },
  {
    title: 'Fitness Tracker App',
    description: 'Mobile-first application for tracking daily workouts, nutrition, and personal health goals.',
    image: 'https://storage.googleapis.com/dala-prod-public-storage/generated-images/b5a66526-cd45-4698-96ad-959b134d33d0/project-2-93d52420-1771491325607.webp',
    tags: ['React Native', 'Firebase', 'Framer Motion'],
    live: 'https://fitness.example.com',
    github: 'https://github.com/example/fitness-app',
  },
  {
    title: 'E-commerce Platform',
    description: 'A fully functional online store with product filtering, cart management, and secure checkout.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&q=80&w=1000',
    tags: ['Next.js', 'Stripe', 'Supabase', 'Tailwind'],
    live: 'https://shop.example.com',
    github: 'https://github.com/example/shop',
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary">Selected Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
          <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-lg">
            A showcase of my technical projects where I've applied my skills to solve practical problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-card rounded-2xl border shadow-sm overflow-hidden flex flex-col group transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{project.title}</h3>
                <p className="text-muted-foreground mb-6 text-sm leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6 mt-auto">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-muted text-xs font-semibold rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition-all"
                  >
                    <ExternalLink size={16} /> Live Demo
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 border rounded-lg hover:bg-muted transition-colors"
                  >
                    <Github size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}