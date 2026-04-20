import { motion } from 'framer-motion';
import { Monitor, Utensils, Smartphone, Palette, Zap, Shield } from 'lucide-react';

export default function Servicos() {
  const services = [
    {
      icon: Monitor,
      title: 'Sites Institucionais',
      description: 'Presença digital profissional que transmite credibilidade e atrai clientes.',
      features: ['Design personalizado', 'Otimizado para SEO', 'Responsivo'],
    },
    {
      icon: Utensils,
      title: 'Cardápios Digitais',
      description: 'Cardápios interativos com QR Code para restaurantes e delivery.',
      features: ['QR Code exclusivo', 'Atualização fácil', 'Fotos dos pratos'],
    },
    {
      icon: Smartphone,
      title: 'Landing Pages',
      description: 'Páginas de alta conversão para campanhas e lançamentos.',
      features: ['Foco em conversão', 'Integrações', 'Analytics'],
    },
    {
      icon: Palette,
      title: 'Design UI/UX',
      description: 'Interfaces modernas e intuitivas que encantam usuários.',
      features: ['Wireframes', 'Protótipos', 'Design System'],
    },
    {
      icon: Zap,
      title: 'Otimização',
      description: 'Sites rápidos que carregam em segundos e rankeiam melhor.',
      features: ['Performance', 'Core Web Vitals', 'Cache'],
    },
    {
      icon: Shield,
      title: 'Manutenção',
      description: 'Suporte contínuo para manter seu site sempre atualizado.',
      features: ['Updates', 'Backup', 'Segurança'],
    },
  ];

  return (
    <section id="servicos" className="py-24 bg-[#F9F6F0]">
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
            O que fazemos
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-semibold text-[#1A1A1A] mt-4 mb-6">
            Nossos Serviços
          </h2>
          <div className="decorative-line-center" />
          <p className="text-[#6B6B6B] max-w-2xl mx-auto mt-6 text-lg">
            Soluções completas em desenvolvimento web para elevar seu negócio 
            ao próximo nível digital.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              className="service-card p-8 rounded-2xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="w-14 h-14 bg-[#B8860B]/10 rounded-xl flex items-center justify-center mb-6">
                <service.icon className="w-7 h-7 text-[#B8860B]" />
              </div>
              <h3 className="text-xl font-semibold text-[#1A1A1A] mb-3">
                {service.title}
              </h3>
              <p className="text-[#6B6B6B] mb-6 leading-relaxed">
                {service.description}
              </p>
              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[#1A1A1A]"
                  >
                    <div className="w-1.5 h-1.5 bg-[#B8860B] rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
