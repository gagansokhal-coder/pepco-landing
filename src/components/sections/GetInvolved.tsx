import Section from '../ui/Section';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlinePlay, HiOutlineAcademicCap, HiOutlinePresentationChartLine, HiOutlineCode, HiOutlineDesktopComputer, HiOutlineCubeTransparent } from 'react-icons/hi';

const GetInvolved = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const tracks = [
    {
      icon: <HiOutlineCode className="text-2xl" />,
      title: 'Python for AI',
      modules: 12,
      duration: '6 weeks',
      level: 'Beginner',
      gradient: 'from-brand-500 to-accent-violet',
    },
    {
      icon: <HiOutlinePresentationChartLine className="text-2xl" />,
      title: 'Deep Learning Fundamentals',
      modules: 16,
      duration: '8 weeks',
      level: 'Intermediate',
      gradient: 'from-accent-violet to-accent-fuchsia',
    },
    {
      icon: <HiOutlineDesktopComputer className="text-2xl" />,
      title: 'Computer Vision',
      modules: 10,
      duration: '5 weeks',
      level: 'Intermediate',
      gradient: 'from-accent-cyan to-brand-500',
    },
    {
      icon: <HiOutlineAcademicCap className="text-2xl" />,
      title: 'NLP & Transformers',
      modules: 14,
      duration: '7 weeks',
      level: 'Advanced',
      gradient: 'from-accent-fuchsia to-accent-rose',
    },
    {
      icon: <HiOutlineCubeTransparent className="text-2xl" />,
      title: 'Robotics Essentials',
      modules: 8,
      duration: '4 weeks',
      level: 'Beginner',
      gradient: 'from-brand-400 to-accent-cyan',
    },
    {
      icon: <HiOutlinePlay className="text-2xl" />,
      title: 'MLOps & Deployment',
      modules: 10,
      duration: '5 weeks',
      level: 'Advanced',
      gradient: 'from-accent-rose to-brand-500',
    },
  ];

  return (
    <Section
      id="tracks"
      title="Learning Tracks"
      subtitle="Structured paths designed to take you from fundamentals to mastery, one module at a time."
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {tracks.map((track, index) => (
          <motion.div
            key={track.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card p-6 group relative overflow-hidden"
          >
            {/* Background glow on hover */}
            <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${track.gradient} rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-5">
                <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${track.gradient} flex items-center justify-center text-white`}>
                  {track.icon}
                </div>
                <span className={`text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full ${track.level === 'Beginner' ? 'text-green-400 bg-green-500/10' :
                  track.level === 'Intermediate' ? 'text-amber-400 bg-amber-500/10' :
                    'text-rose-400 bg-rose-500/10'
                  }`}>
                  {track.level}
                </span>
              </div>

              <h3 className="font-heading text-lg font-bold text-surface-100 mb-3">
                {track.title}
              </h3>

              <div className="flex items-center gap-4 text-sm text-surface-400">
                <span>{track.modules} modules</span>
                <span className="w-1 h-1 rounded-full bg-surface-600" />
                <span>{track.duration}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default GetInvolved;