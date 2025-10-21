import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

const ContactForm = () => {
  const { t } = useTranslation();
  const [status, setStatus] = useState('');

  // INSTRUÇÃO: Substitua 'SEU-ID-FORM-AQUI' pelo seu ID do Formspree
  const formspreeEndpoint = 'https://formspree.io/f/xnngylqb';

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);

    try {
      const response = await fetch(formspreeEndpoint, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus(t('contact.form.success'));
        form.reset();
      } else {
        setStatus(t('contact.form.error'));
      }
    } catch (error) {
      setStatus(t('contact.form.error'));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {status && (
        <div
          className={`mb-4 rounded-lg p-3 text-center ${
            status === t('contact.form.success')
              ? 'bg-brand-accent-light text-green-800'
              : 'bg-red-200 text-red-800'
          }`}
          role="alert"
        >
          {status}
        </div>
      )}

      <div className="mb-4">
        <label htmlFor="name" className="mb-2 block font-medium text-brand-text/90">
          {t('contact.form.name')}
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          aria-required="true"
          className="w-full rounded-lg border border-brand-accent-dark/30 p-3 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
        />
      </div>

      <div className="mb-4">
        <label htmlFor="email" className="mb-2 block font-medium text-brand-text/90">
          {t('contact.form.email')}
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          aria-required="true"
          className="w-full rounded-lg border border-brand-accent-dark/30 p-3 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
        />
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="mb-2 block font-medium text-brand-text/90">
          {t('contact.form.message')}
        </label>
        <textarea
          id="message"
          name="message"
          rows="5"
          required
          aria-required="true"
          className="w-full rounded-lg border border-brand-accent-dark/30 p-3 focus:border-brand-primary focus:outline-none focus:ring-2 focus:ring-brand-primary/50"
        ></textarea>
      </div>

      <motion.button
        type="submit"
        className="w-full rounded-xl bg-brand-primary px-8 py-4 text-lg font-bold text-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        {t('contact.form.send')}
      </motion.button>
    </form>
  );
};

export default ContactForm;