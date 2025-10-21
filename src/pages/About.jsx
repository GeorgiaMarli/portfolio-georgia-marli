import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import SeoMeta from '../components/SeoMeta';

// Ícones (sem alteração aqui)
import {
  SiReact,
  SiNodedotjs,
  SiJavascript,
  SiPython,
  SiMongodb,
  SiHtml5,
  SiCss3,
  SiTailwindcss,
  SiAndroid,
  SiGit,
} from 'react-icons/si';
import { FaJava, FaDatabase } from 'react-icons/fa';

// Mapeamento de componentes de ícone (sem alteração aqui)
const iconComponents = {
  react: SiReact,
  node: SiNodedotjs,
  javascript: SiJavascript,
  java: FaJava,
  python: SiPython,
  sql: FaDatabase,
  mongodb: SiMongodb,
  html: SiHtml5,
  css: SiCss3,
  tailwind: SiTailwindcss,
  android: SiAndroid,
  git: SiGit,
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 },
};

const About = () => {
  const { t } = useTranslation();
  const skills = t('about.skills', { returnObjects: true });

  const pastelColors = [
    'text-brand-primary',
    'text-brand-accent-dark',
    'text-brand-accent-light',
    'text-brand-secondary',
  ];

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      className="container mx-auto max-w-4xl px-4 py-16"
    >
      <SeoMeta titleKey="seo.about_title" descriptionKey="seo.about_description" />

      <h1 className="mb-8 text-center text-4xl md:text-5xl">{t('about.title')}</h1>

      {/* [MUDANÇA AQUI] - Renderizando a imagem */}
      <motion.div
        className="mb-12 flex justify-center"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        <img
          src="/assets/images/georgia-marli-perfil.jpg"
          alt={t('about.title')}
          className="h-64 w-64 rounded-full object-cover shadow-lg md:h-80 md:w-80"
          loading="lazy"
        />
      </motion.div>

      <div className="space-y-6 text-lg leading-relaxed text-brand-text/90">
        <p>{t('about.intro')}</p>

        <h2 className="pt-4 text-3xl font-bold text-brand-primary">
          {t('about.journey_title')}
        </h2>
        <p>{t('about.journey_text')}</p>

        <h2 className="pt-4 text-3xl font-bold text-brand-primary">
          {t('about.skills_title')}
        </h2>

        <div className="grid grid-cols-3 gap-6 pt-4 text-center sm:grid-cols-4 md:grid-cols-6">
          {skills.map((skill, index) => {
            const IconComponent = iconComponents[skill.key] || FaDatabase;
            const colorClass = pastelColors[index % pastelColors.length];

            return (
              <motion.div
                key={skill.key}
                className="flex flex-col items-center rounded-2xl bg-white p-4 shadow-lg"
                title={skill.name}
                whileHover={{ y: -8, scale: 1.05 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <IconComponent className={`text-5xl ${colorClass}`} />

                <span className="mt-3 text-sm font-medium text-brand-text">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

export default About;