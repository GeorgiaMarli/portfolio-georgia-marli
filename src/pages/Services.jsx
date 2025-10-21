import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoMeta from '../components/SeoMeta';
import ServiceCard from '../components/ServiceCard';
import { FaPaintBrush, FaBullseye, FaRocket } from 'react-icons/fa';

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

// Mapeia os ícones baseados no texto do JSON
const iconMap = {
  Brush: FaPaintBrush,
  Target: FaBullseye,
  Rocket: FaRocket,
};

const Services = () => {
  const { t } = useTranslation();
  const services = t('services.cards', { returnObjects: true });

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      className="container mx-auto max-w-6xl px-4 py-16"
    >
      <SeoMeta titleKey="seo.services_title" descriptionKey="seo.services_description" />
      
      <div className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl">{t('services.title')}</h1>
        <p className="mt-4 text-lg text-brand-text/80 md:text-xl">{t('services.subtitle')}</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <ServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            Icon={iconMap[service.icon] || FaPaintBrush}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default Services;