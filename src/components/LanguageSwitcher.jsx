import { useTranslation } from 'react-i18next';

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng; // Atualiza o lang da tag <html>
  };

  const currentLang = i18n.language || 'pt';

  return (
    <div className="flex space-x-2">
      <button
        onClick={() => changeLanguage('pt')}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          currentLang.startsWith('pt')
            ? 'bg-brand-primary text-white'
            : 'bg-brand-accent-dark/30 text-brand-text/70 hover:bg-brand-accent-dark/50'
        }`}
        aria-pressed={currentLang.startsWith('pt')}
      >
        PT
      </button>
      <button
        onClick={() => changeLanguage('en')}
        className={`rounded-full px-3 py-1 text-sm font-medium transition-all ${
          currentLang.startsWith('en')
            ? 'bg-brand-primary text-white'
            : 'bg-brand-accent-dark/30 text-brand-text/70 hover:bg-brand-accent-dark/50'
        }`}
        aria-pressed={currentLang.startsWith('en')}
      >
        EN
      </button>
    </div>
  );
};

export default LanguageSwitcher;