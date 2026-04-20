import { motion } from 'framer-motion';
import { Award, Clock, Headphones, TrendingUp } from 'lucide-react';

export default function Diferenciais() {
  const differentials = [
    {
      icon: Award,
      title: 'Qualidade Premium',
      description: 'Cada projeto é tratado com excelência e atenção aos mínimos detalhes.',
      stat: '100%',
      statLabel: 'Satisfação',
    },
    {
      icon: Clock,
      title: 'Entrega Rápida',
      description: 'Prazos cumpridos com rigor. Seu site pronto no tempo combinado.',
      stat: '7 dias',
      statLabel: 'Média de entrega',
    },
    {
      icon: Headphones,
      title: 'Suporte Dedicado',
      description: 'Atendimento personalizado mesmo após a entrega do projeto.',
      stat: '24/7',
      statLabel: 'Disponibilidade',
    },
    {
      icon: TrendingUp,
      title: 'Resultados Reais',
      description: 'Sites otimizados para converter visitantes em clientes.',
      stat: '+40%',
      statLabel: 'Média de conversão',
    },
  ];

  return (
    <section className="py-24 bg-[#1A1A1A] text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#B8860B]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[#D4AF37] font-medium tracking-wider text-sm uppercase">
            Por que nos escolher
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-semibold mt-4 mb-6">
            Nossos Diferenciais
          </h2>
          <div className="decorative-line-center" />
        </motion.div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {differentials.map((item, index) => (
            <motion.div
              key={item.title}
              className="text-center p-6"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-[#B8860B]/20 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <item.icon className="w-8 h-8 text-[#D4AF37]" />
              </div>

              {/* Stat */}
              <div className="text-4xl font-display font-bold text-gold-gradient mb-1">
                {item.stat}
              </div>
              <div className="text-sm text-[#9A9A9A] mb-4">{item.statLabel}</div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
              <p className="text-[#9A9A9A] text-sm leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
