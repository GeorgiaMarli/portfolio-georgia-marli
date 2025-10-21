import { motion } from 'framer-motion';

const ServiceCard = ({ Icon, title, description }) => {
  return (
    <motion.div
      className="rounded-2xl border border-brand-primary/20 bg-white p-8 shadow-lg"
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      <div className="mb-4">
        <Icon className="text-5xl text-brand-primary" />
      </div>
      <h3 className="mb-3 text-2xl font-bold">{title}</h3>
      <p className="text-brand-text/80">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;