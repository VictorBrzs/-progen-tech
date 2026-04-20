import { motion } from 'framer-motion';
import { MessageSquare, PenTool, Code, Rocket } from 'lucide-react';

export default function Processo() {
  const steps = [
    {
      icon: MessageSquare,
      number: '01',
      title: 'Briefing',
      description: 'Entendemos seu negócio, objetivos e público-alvo para criar a solução perfeita.',
    },
    {
      icon: PenTool,
      number: '02',
      title: 'Design',
      description: 'Criamos layouts exclusivos que refletem a identidade da sua marca.',
    },
    {
      icon: Code,
      number: '03',
      title: 'Desenvolvimento',
      description: 'Codificamos com as melhores práticas e tecnologias modernas.',
    },
    {
      icon: Rocket,
      number: '04',
      title: 'Lançamento',
      description: 'Publicamos seu site e oferecemos suporte para garantir o sucesso.',
    },
  ];

  return (
    <section id="processo" className="py-24 bg-[#F9F6F0]">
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
            Como trabalhamos
          </span>
          <h2 className="text-4xl sm:text-5xl font-display font-semibold text-[#1A1A1A] mt-4 mb-6">
            Nosso Processo
          </h2>
          <div className="decorative-line-center" />
          <p className="text-[#6B6B6B] max-w-2xl mx-auto mt-6 text-lg">
            Um fluxo de trabalho estruturado que garante qualidade, 
            prazo e transparência em cada etapa.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative">
          {/* Connection line */}
          <div className="hidden lg:block absolute top-24 left-1/4 right-1/4 h-0.5 bg-gradient-to-r from-[#B8860B]/20 via-[#B8860B]/40 to-[#B8860B]/20" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                className="relative"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
              >
                {/* Number badge */}
                <div className="w-16 h-16 bg-gradient-to-br from-[#B8860B] to-[#D4AF37] rounded-2xl flex items-center justify-center mb-6 mx-auto gold-glow">
                  <span className="text-2xl font-bold text-white">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-4 mx-auto elegant-border shadow-lg">
                  <step.icon className="w-6 h-6 text-[#B8860B]" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-[#1A1A1A] text-center mb-3">
                  {step.title}
                </h3>
                <p className="text-[#6B6B6B] text-center text-sm leading-relaxed">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
