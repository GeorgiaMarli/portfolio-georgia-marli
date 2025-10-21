import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// Placeholder para ilustração. Substitua por um SVG ou PNG em public/assets/images/
const HeroIllustration = () => (
  <img 
    src="/assets/images/hero-illustration.svg" 
    alt="Ilustração lúdica de um laptop com ideias criativas flutuando para fora da tela"
    className="h-64 w-64 md:h-96 md:w-96"
    width="400"
    height="400"
    loading="lazy" // Lazy load
  />
);

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100 } },
};

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="container mx-auto max-w-6xl overflow-hidden px-4 py-16 md:py-24">
      <motion.div
        className="grid grid-cols-1 items-center gap-12 md:grid-cols-2"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Coluna de Texto */}
        <motion.div className="text-center md:text-left">
          <motion.p variants={item} className="mb-2 text-lg font-medium text-brand-primary">
            {t('hero.greeting')}
          </motion.p>
          <motion.h1 variants={item} className="mb-4 text-4xl leading-tight text-brand-text md:text-5xl lg:text-6xl">
            {t('hero.title')}
          </motion.h1>
          <motion.p variants={item} className="mb-8 text-lg text-brand-text/80 md:text-xl">
            {t('hero.subtitle')}
          </motion.p>
          <motion.div variants={item}>
            <Link
              to="/contato"
              className="inline-block rounded-xl bg-brand-primary px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
            >
              {t('hero.cta')}
            </Link>
          </motion.div>
        </motion.div>

        {/* Coluna de Ilustração */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: 'spring', duration: 0.8 }}
        >
          <HeroIllustration />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;