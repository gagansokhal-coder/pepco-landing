import Section from '../ui/Section';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineAcademicCap, HiOutlineLightBulb, HiOutlineGlobeAlt, HiOutlineUserGroup } from 'react-icons/hi';

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const features = [
    {
      icon: <HiOutlineAcademicCap className="text-2xl" />,
      title: 'Expert-Led Lectures',
      description: 'Learn from industry professionals and researchers through carefully curated video lectures and live sessions.',
      color: 'from-brand-500 to-accent-violet',
    },
    {
      icon: <HiOutlineLightBulb className="text-2xl" />,
      title: 'Hands-On Projects',
      description: 'Apply your knowledge with real-world projects, coding exercises, and practical assignments in every module.',
      color: 'from-accent-violet to-accent-fuchsia',
    },
    {
      icon: <HiOutlineGlobeAlt className="text-2xl" />,
      title: 'Comprehensive Resources',
      description: 'Access structured study materials, cheat sheets, research papers, and reference guides across all topics.',
      color: 'from-accent-cyan to-brand-500',
    },
    {
      icon: <HiOutlineUserGroup className="text-2xl" />,
      title: 'Learning Community',
      description: 'Join dedicated channels for your year and subject. Collaborate with peers, ask questions, and grow together.',
      color: 'from-accent-fuchsia to-accent-rose',
    },
  ];

  return (
    <Section
      id="about"
      title="Why PREPCO?"
      subtitle="Everything you need to accelerate your learning journey in AI, ML, and emerging technologies."
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="glass-card p-6 md:p-8 group"
          >
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-white mb-5 group-hover:shadow-glow transition-shadow duration-300`}>
              {feature.icon}
            </div>
            <h3 className="font-heading text-xl font-bold text-surface-100 mb-3">
              {feature.title}
            </h3>
            <p className="text-surface-400 leading-relaxed">
              {feature.description}
            </p>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default About;