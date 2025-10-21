import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import SeoMeta from '../components/SeoMeta';
import Services from './Services'; // Reutilizando a seção de serviços

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const pageTransition = {
  type: 'tween',
  ease: 'anticipate',
  duration: 0.5,
};

const Home = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
    >
      <SeoMeta titleKey="seo.home_title" descriptionKey="seo.home_description" />
      
      {/* Hero Section */}
      <Hero />

      {/* Seção de Serviços (Reutilizada) */}
      <div className="mt-16 md:mt-24">
        <Services />
      </div>

      {/* Outras seções (Ex: CTA, Depoimentos) podem ser adicionadas aqui */}

    </motion.div>
  );
};

export default Home;