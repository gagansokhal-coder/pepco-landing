import Section from '../ui/Section';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineBookOpen, HiOutlineDocumentText, HiOutlineBeaker, HiOutlineCog, HiOutlineChip } from 'react-icons/hi';

const WhyJoin = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const resources = [
    {
      icon: <HiOutlineChip className="text-3xl" />,
      title: 'Artificial Intelligence',
      description: 'Deep learning, neural networks, NLP, computer vision — comprehensive study packs with notes, assignments, and code.',
      tag: 'Popular',
    },
    {
      icon: <HiOutlineCog className="text-3xl" />,
      title: 'Machine Learning',
      description: 'Supervised & unsupervised learning, model evaluation, feature engineering — from fundamentals to advanced topics.',
      tag: 'Trending',
    },
    {
      icon: <HiOutlineBeaker className="text-3xl" />,
      title: 'Robotics & IoT',
      description: 'Sensor integration, control systems, autonomous navigation, and hands-on hardware projects.',
      tag: 'New',
    },
    {
      icon: <HiOutlineBookOpen className="text-3xl" />,
      title: 'Data Science',
      description: 'Statistics, data wrangling, visualization, and real-world analysis projects using Python and R.',
      tag: 'Essential',
    },
    {
      icon: <HiOutlineDocumentText className="text-3xl" />,
      title: 'Research Papers',
      description: 'Curated collections of landmark papers with simplified breakdowns and discussion notes.',
      tag: 'Advanced',
    },
  ];

  return (
    <Section
      id="resources"
      title="Study Materials"
      subtitle="Premium study resources and structured materials across cutting-edge domains."
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((resource, index) => (
          <motion.div
            key={resource.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card p-6 relative group overflow-hidden"
          >
            {/* Gradient accent top */}
            <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Tag */}
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-brand-400 bg-brand-500/10 px-3 py-1 rounded-full mb-4">
              {resource.tag}
            </span>

            <div className="text-brand-400 mb-4 group-hover:text-accent-cyan transition-colors duration-300">
              {resource.icon}
            </div>

            <h3 className="font-heading text-lg font-bold text-surface-100 mb-2">
              {resource.title}
            </h3>
            <p className="text-surface-400 text-sm leading-relaxed">
              {resource.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default WhyJoin;