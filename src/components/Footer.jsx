import { useTranslation } from 'react-i18next';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const { t } = useTranslation();
  const whatsappNumber = '5511949947233'; // Seu número
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/GeorgiaMarli', label: 'GitHub' },
    { icon: FaLinkedin, href: 'https://www.linkedin.com/in/georgia-marli-concei%C3%A7%C3%A3o-silva-324874214/', label: 'LinkedIn' },
    { icon: FaWhatsapp, href: whatsappLink, label: 'WhatsApp' },
  ];

  return (
    <footer className="mt-16 border-t border-brand-primary/20 bg-brand-background">
      <div className="container mx-auto max-w-6xl p-6 text-center">
        <div className="mb-4 flex justify-center space-x-6">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.label}
              className="text-3xl text-brand-text/70 transition-colors hover:text-brand-primary"
            >
              <link.icon />
            </a>
          ))}
        </div>
        <p className="text-sm text-brand-text/80">{t('footer.text')}</p>
      </div>
    </footer>
  );
};

export default Footer;