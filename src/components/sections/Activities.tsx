import Section from '../ui/Section';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineVideoCamera, HiOutlineStar, HiOutlineClock, HiOutlineUsers } from 'react-icons/hi';

const Activities = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const lectures = [
    {
      title: 'Introduction to Neural Networks',
      instructor: 'Prof. Sharma',
      duration: '2h 15m',
      rating: '4.9',
      viewers: '1.2K',
      tag: 'Featured',
      gradient: 'from-brand-500 to-accent-violet',
    },
    {
      title: 'Reinforcement Learning Masterclass',
      instructor: 'Dr. Patel',
      duration: '3h 40m',
      rating: '4.8',
      viewers: '890',
      tag: 'New',
      gradient: 'from-accent-violet to-accent-fuchsia',
    },
    {
      title: 'Robotics Control Systems',
      instructor: 'Prof. Kumar',
      duration: '1h 50m',
      rating: '4.7',
      viewers: '640',
      tag: 'Live',
      gradient: 'from-accent-cyan to-brand-500',
    },
    {
      title: 'Transformer Architecture Deep Dive',
      instructor: 'Dr. Gupta',
      duration: '2h 30m',
      rating: '4.9',
      viewers: '1.5K',
      tag: 'Popular',
      gradient: 'from-accent-fuchsia to-accent-rose',
    },
    {
      title: 'GANs: From Theory to Practice',
      instructor: 'Prof. Reddy',
      duration: '2h 10m',
      rating: '4.6',
      viewers: '520',
      tag: 'Hands-on',
      gradient: 'from-brand-400 to-accent-cyan',
    },
    {
      title: 'MLOps Pipeline with Kubernetes',
      instructor: 'Dr. Singh',
      duration: '1h 45m',
      rating: '4.8',
      viewers: '780',
      tag: 'Advanced',
      gradient: 'from-accent-rose to-brand-500',
    },
  ];

  return (
    <Section
      id="lectures"
      title="Featured Lectures"
      subtitle="Dive into our most popular lectures taught by industry experts and leading researchers."
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {lectures.map((lecture, index) => (
          <motion.div
            key={lecture.title}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="glass-card overflow-hidden group cursor-pointer"
          >
            {/* Thumbnail placeholder with gradient */}
            <div className={`h-40 bg-gradient-to-br ${lecture.gradient} relative flex items-center justify-center`}>
              <HiOutlineVideoCamera className="text-5xl text-white/60 group-hover:text-white/90 transition-colors duration-300" />
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                  <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
                </div>
              </div>
              {/* Tag */}
              <span className="absolute top-3 right-3 text-xs font-semibold uppercase tracking-wider text-white bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
                {lecture.tag}
              </span>
            </div>

            <div className="p-5">
              <h3 className="font-heading text-base font-bold text-surface-100 mb-1 line-clamp-2 group-hover:text-brand-300 transition-colors duration-300">
                {lecture.title}
              </h3>
              <p className="text-sm text-surface-400 mb-4">{lecture.instructor}</p>

              <div className="flex items-center gap-4 text-xs text-surface-500">
                <span className="flex items-center gap-1">
                  <HiOutlineStar className="text-amber-400" />
                  {lecture.rating}
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineClock />
                  {lecture.duration}
                </span>
                <span className="flex items-center gap-1">
                  <HiOutlineUsers />
                  {lecture.viewers}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
};

export default Activities;