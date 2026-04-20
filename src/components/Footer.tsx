export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1A1A] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <svg viewBox="0 0 60 50" className="w-10 h-9">
                <path
                  d="M15 20 L30 33 L45 20"
                  stroke="#D4AF37"
                  strokeWidth="2.5"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M12 23 L30 38 L48 23"
                  stroke="#D4AF37"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
                <line
                  x1="30"
                  y1="15"
                  x2="30"
                  y2="22"
                  stroke="#D4AF37"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
              <span className="text-xl font-light text-gold-gradient tracking-wide">
                progen tech
              </span>
            </div>
            <p className="text-[#9A9A9A] leading-relaxed max-w-md">
              Desenvolvimento de sites e cardápios digitais premium. 
              Transformamos sua presença digital com design exclusivo e 
              tecnologia de ponta.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Navegação</h4>
            <ul className="space-y-3">
              {['Início', 'Serviços', 'Portfólio', 'Processo', 'Contato'].map((item) => (
                <li key={item}>
                  <a
                    href={`#${item.toLowerCase()}`}
                    className="text-[#9A9A9A] hover:text-[#D4AF37] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Serviços</h4>
            <ul className="space-y-3">
              {[
                'Sites Institucionais',
                'Cardápios Digitais',
                'Landing Pages',
                'E-commerce',
              ].map((item) => (
                <li key={item}>
                  <span className="text-[#9A9A9A]">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="section-divider mb-8" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#9A9A9A] text-sm">
            © {currentYear} Progen Tech. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#9A9A9A] hover:text-[#D4AF37] transition-colors text-sm">
              Termos de Uso
            </a>
            <a href="#" className="text-[#9A9A9A] hover:text-[#D4AF37] transition-colors text-sm">
              Privacidade
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
