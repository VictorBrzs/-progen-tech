import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

export default function Portfolio() {
  const projects = [
    {
      title: 'Brisa do Mar',
      category: 'Cardápio Digital',
      description: 'Site real publicado para restaurante, com cardápio digital otimizado para celular e navegação simples.',
      image: 'https://image.thum.io/get/width/1200/https://brisa-do-mar.vercel.app/',
      url: 'https://brisa-do-mar.vercel.app/',
      tags: ['React', 'Tailwind', 'QR Code'],
    },
    {
      title: 'Maré Cheia',
      category: 'Cardápio Digital',
      description: 'Projeto real com foco em experiência mobile, leitura clara dos produtos e fácil atualização.',
      image: 'https://image.thum.io/get/width/1200/https://mare-cheia.vercel.app/',
      url: 'https://mare-cheia.vercel.app/',
      tags: ['React', 'Tailwind', 'Mobile First'],
    },
  ];

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#B8860B] font-medium tracking-wider text-sm uppercase">
            Nosso trabalho
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-semibold text-[#1A1A1A] mt-4 mb-6">
            Projetos Recentes
          </h2>
          <div className="decorative-line-center" />
          <p className="text-[#6B6B6B] max-w-2xl mx-auto mt-6 text-lg">
            Conheça alguns dos projetos que desenvolvemos com dedicação e 
            excelência para nossos clientes.
          </p>
        </motion.div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              className="portfolio-card group bg-[#F9F6F0] rounded-2xl overflow-hidden elegant-border"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute top-4 right-4 w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:bg-[#B8860B] hover:text-white"
                >
                  <ExternalLink size={18} />
                </a>
              </div>

              {/* Content */}
              <div className="p-6">
                <span className="text-xs font-medium text-[#B8860B] uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-[#1A1A1A] mt-2 mb-3">
                  {project.title}
                </h3>
                <p className="text-[#6B6B6B] text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 bg-[#B8860B]/10 text-[#B8860B] rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <a
            href="https://wa.me/5513920032533"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-full font-medium"
          >
            Quero um projeto como este
            <ExternalLink size={18} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
