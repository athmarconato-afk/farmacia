import { Mail, Phone, MapPin, Globe, Share2, Users } from 'lucide-react';

/**
 * Componente Footer - Rodapé com informações legais
 *
 * Características:
 * - Informações de contato (email, telefone, endereço)
 * - Links de redes sociais
 * - Links legais (Privacidade, Termos, Cookies)
 * - Copyright e branding
 * - Grid responsivo (mobile → desktop)
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Empresa',
      links: [
        { label: 'Sobre Nós', href: '#' },
        { label: 'Carreira', href: '#' },
        { label: 'Blog', href: '#' },
      ],
    },
    {
      title: 'Suporte',
      links: [
        { label: 'Central de Ajuda', href: '#' },
        { label: 'Contato', href: '#' },
        { label: 'Rastreamento', href: '#' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacidade', href: '#' },
        { label: 'Termos de Serviço', href: '#' },
        { label: 'Cookies', href: '#' },
      ],
    },
  ];

  const socialLinks = [
    { icon: Globe, label: 'Website', href: '#' },
    { icon: Share2, label: 'Compartilhar', href: '#' },
    { icon: Users, label: 'Comunidade', href: '#' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Seção Principal */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Informações da Empresa */}
          <div className="col-span-1">
            <h3 className="text-xl font-bold text-red-500 mb-4 flex items-center gap-2">
              <span>💊</span>
              Farmácia Digital
            </h3>
            <p className="text-slate-300 text-sm mb-4">
              Sua farmácia digital de confiança. Medicamentos de qualidade com entrega rápida e segura.
            </p>
            {/* Redes Sociais */}
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={`Visite nosso ${label}`}
                  className="p-2 bg-slate-800 rounded-lg hover:bg-red-600 transition-all duration-200 focus:ring-2 focus:ring-red-500"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Links de Navegação */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="font-semibold text-white mb-4">{section.title}</h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-slate-300 hover:text-red-500 transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contato */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contato</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:athmarconato@gmail.com"
                  className="text-slate-300 hover:text-red-500 transition-colors duration-200 text-sm"
                >
                  athmarconato@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <a
                  href="tel:+5518991073283"
                  className="text-slate-300 hover:text-red-500 transition-colors duration-200 text-sm"
                >
                  +55 (18) 99107-3283
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-red-500 flex-shrink-0 mt-0.5" />
                <span className="text-slate-300 text-sm">
                  São Paulo, SP - Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700"></div>

        {/* Copyright */}
        <div className="py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-400 text-sm">
            &copy; {currentYear} Farmácia Digital. Todos os direitos reservados.
          </p>
          <p className="text-slate-400 text-sm">
            Desenvolvido com <span className="text-red-500">❤️</span> para sua saúde
          </p>
        </div>
      </div>
    </footer>
  );
}
