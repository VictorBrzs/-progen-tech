import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contato() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'progen.techs@gmail.com',
      href: 'mailto:progen.techs@gmail.com',
    },
    {
      icon: Phone,
      label: 'WhatsApp',
      value: '(13) 92003-2533',
      href: 'https://wa.me/5513920032533',
    },
    {
      icon: MapPin,
      label: 'Localização',
      value: 'Praia Grande, SP',
      href: 'https://wa.me/5513920032533',
    },
  ];

  return (
    <section id="contato" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-[#B8860B] font-medium tracking-wider text-sm uppercase">
              Vamos conversar
            </span>
            <h2 className="text-4xl sm:text-5xl font-display font-semibold text-[#1A1A1A] mt-4 mb-6">
              Pronto para começar?
            </h2>
            <div className="decorative-line mb-8" />
            <p className="text-[#6B6B6B] text-lg leading-relaxed mb-10">
              Entre em contato e vamos discutir como podemos transformar sua 
              presença digital. Orçamento sem compromisso e resposta rápida.
            </p>

            {/* Contact Info */}
            <div className="space-y-6 mb-10">
              {contactInfo.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="flex items-center gap-4 group"
                >
                  <div className="w-12 h-12 bg-[#B8860B]/10 rounded-xl flex items-center justify-center group-hover:bg-[#B8860B] transition-colors duration-300">
                    <item.icon className="w-5 h-5 text-[#B8860B] group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <div className="text-sm text-[#9A9A9A]">{item.label}</div>
                    <div className="text-[#1A1A1A] font-medium">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* CTA */}
            <a
              href="https://wa.me/5513920032533"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold inline-flex items-center gap-3 px-8 py-4 rounded-full font-medium text-lg gold-glow-hover transition-shadow"
            >
              <Send size={20} />
              Chamar no WhatsApp
            </a>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            className="card-premium rounded-3xl p-8 sm:p-10 gold-glow"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-display font-semibold text-[#1A1A1A] mb-6">
              Solicite seu orçamento
            </h3>
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Nome
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 bg-white border border-[#B8860B]/20 rounded-xl focus:outline-none focus:border-[#B8860B] transition-colors"
                    placeholder="Seu nome"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 bg-white border border-[#B8860B]/20 rounded-xl focus:outline-none focus:border-[#B8860B] transition-colors"
                    placeholder="seu@email.com"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                  Telefone
                </label>
                <input
                  type="tel"
                  className="w-full px-4 py-3 bg-white border border-[#B8860B]/20 rounded-xl focus:outline-none focus:border-[#B8860B] transition-colors"
                  placeholder="(00) 00000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                  Tipo de Projeto
                </label>
                <select className="w-full px-4 py-3 bg-white border border-[#B8860B]/20 rounded-xl focus:outline-none focus:border-[#B8860B] transition-colors">
                  <option>Selecione uma opção</option>
                  <option>Site Institucional</option>
                  <option>Cardápio Digital</option>
                  <option>Landing Page</option>
                  <option>E-commerce</option>
                  <option>Outro</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-[#1A1A1A] mb-2">
                  Mensagem
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-[#B8860B]/20 rounded-xl focus:outline-none focus:border-[#B8860B] transition-colors resize-none"
                  placeholder="Conte mais sobre seu projeto..."
                />
              </div>
              <button
                type="submit"
                className="btn-gold w-full py-4 rounded-xl font-medium text-lg flex items-center justify-center gap-2"
              >
                Enviar Mensagem
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
