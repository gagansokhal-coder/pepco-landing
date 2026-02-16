import { ReactNode, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  showDivider?: boolean;
}

const Section = ({ id, title, subtitle, children, className = '', showDivider = true }: SectionProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <>
      <section
        id={id}
        ref={ref}
        className={`py-20 md:py-28 relative ${className}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="mb-12 md:mb-16"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold gradient-text inline-block mb-4">
              {title}
            </h2>
            {subtitle && (
              <p className="text-surface-400 text-lg md:text-xl max-w-2xl">
                {subtitle}
              </p>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </div>
      </section>
      {showDivider && <div className="section-divider mx-auto max-w-5xl" />}
    </>
  );
};

export default Section;