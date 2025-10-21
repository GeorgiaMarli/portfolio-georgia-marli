import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

// OBS: A URL base deve ser configurada nas variáveis de ambiente
const BASE_URL = import.meta.env.VITE_APP_BASE_URL || 'https://seusite.com';

const SeoMeta = ({ titleKey, descriptionKey }) => {
  const { t, i18n } = useTranslation();
  
  const title = t(titleKey);
  const description = t(descriptionKey);
  const currentLang = i18n.language || 'pt';

  // Atualiza o lang do HTML dinamicamente
  document.documentElement.lang = currentLang;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      
      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={`${BASE_URL}/og-image.png`} />
      <meta property="og:url" content={BASE_URL} />
      <meta property="og:locale" content={currentLang === 'pt' ? 'pt_BR' : 'en_US'} />
      
      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={`${BASE_URL}/og-image.png`} />
    </Helmet>
  );
};

export default SeoMeta;