import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const NotFound = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-24 text-center"
    >
      <h1 className="mb-4 text-9xl font-bold text-brand-primary">404</h1>
      <h2 className="mb-4 text-3xl font-bold">Página Não Encontrada</h2>
      <p className="mb-8 text-lg text-brand-text/80">
        Oops! A página que você está procurando não existe.
      </p>
      <Link
        to="/"
        className="rounded-xl bg-brand-primary px-6 py-3 font-bold text-white shadow-lg transition-transform duration-300 ease-in-out hover:scale-105"
      >
        Voltar para o Início
      </Link>
    </motion.div>
  );
};

export default NotFound;