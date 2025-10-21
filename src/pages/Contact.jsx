import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoMeta from '../components/SeoMeta';
import ContactForm from '../components/ContactForm';
import { FaWhatsapp } from 'react-icons/fa';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const Contact = () => {
  const { t } = useTranslation();
  const whatsappNumber = '5511949947233';
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Olá, Georgia! Vi seu portfólio e gostaria de conversar.')}`;


  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      className="container mx-auto max-w-4xl px-4 py-16"
    >
      <SeoMeta titleKey="seo.contact_title" descriptionKey="seo.contact_description" />

      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl">{t('contact.title')}</h1>
        <p className="mt-4 text-lg text-brand-text/80 md:text-xl">{t('contact.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* Formulário */}
        <div className="rounded-2xl border border-brand-primary/20 bg-white p-8 shadow-lg">
          <ContactForm />
        </div>

        {/* Info Alternativa (WhatsApp) */}
        <div className="flex flex-col items-center justify-center rounded-2xl bg-brand-accent-light/50 p-8 text-center">
          <h3 className="mb-4 text-2xl font-bold">{t('contact.form.whatsapp_label')}</h3>
          <p className="mb-6 text-brand-text/80">
            (11) 94994-7233
          </p>
          <motion.a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 rounded-xl bg-green-500 px-6 py-3 font-bold text-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
            whileHover={{ scale: 1.05 }}
          >
            <FaWhatsapp className="text-2xl" />
            Chamar no WhatsApp
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
};

export default Contact;