import Section from '../ui/Section';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FaDiscord, FaGithub, FaYoutube } from 'react-icons/fa';
import { HiOutlineChat, HiOutlineBookOpen } from 'react-icons/hi';
import Button from '../ui/Button';

const Connect = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const channels = [
    {
      icon: <FaDiscord className="text-2xl" />,
      title: 'Discord Community',
      description: 'Join 1K+ learners. Get help, share projects, and connect with mentors in real-time.',
      link: '#',
      color: 'hover:border-[#5865F2]/50 hover:shadow-[0_0_20px_rgba(88,101,242,0.2)]',
      iconColor: 'text-[#5865F2]',
      primary: true,
    },
    {
      icon: <FaYoutube className="text-2xl" />,
      title: 'Video Lectures',
      description: 'Watch our complete lecture library on YouTube — free, structured, and always available.',
      link: '#',
      color: 'hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.2)]',
      iconColor: 'text-red-500',
    },
    {
      icon: <FaGithub className="text-2xl" />,
      title: 'GitHub Resources',
      description: 'Clone repositories with code samples, notebooks, and project starters for every track.',
      link: '#',
      color: 'hover:border-surface-400/50 hover:shadow-[0_0_20px_rgba(148,163,184,0.15)]',
      iconColor: 'text-surface-300',
    },
    {
      icon: <HiOutlineChat className="text-2xl" />,
      title: '1st Year Channel',
      description: 'Dedicated space for freshers — intro resources, doubt solving, and senior mentorship.',
      link: '#',
      color: 'hover:border-green-500/50 hover:shadow-[0_0_20px_rgba(34,197,94,0.2)]',
      iconColor: 'text-green-400',
    },
    {
      icon: <HiOutlineBookOpen className="text-2xl" />,
      title: 'Study Groups',
      description: 'Join topic-specific study groups with weekly targets, discussions, and collaborative learning.',
      link: '#',
      color: 'hover:border-amber-500/50 hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]',
      iconColor: 'text-amber-400',
      soon: true,
    },
  ];

  return (
    <Section
      id="community"
      title="Join the Community"
      subtitle="Connect with fellow learners, access resources, and accelerate your growth."
      showDivider={false}
    >
      <div ref={ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {channels.map((channel, index) => (
          <motion.a
            key={channel.title}
            href={channel.link}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`glass-card p-6 group block transition-all duration-400 ${channel.color} ${channel.soon ? 'opacity-60 pointer-events-none' : ''}`}
          >
            <div className={`${channel.iconColor} mb-4 transition-transform duration-300 group-hover:scale-110 inline-block`}>
              {channel.icon}
            </div>
            <h3 className="font-heading text-lg font-bold text-surface-100 mb-2">
              {channel.title}
            </h3>
            <p className="text-sm text-surface-400 leading-relaxed">
              {channel.description}
            </p>
            {channel.soon && (
              <span className="inline-block mt-3 text-xs font-semibold uppercase tracking-wider text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full">
                Coming Soon
              </span>
            )}
          </motion.a>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="text-center"
      >
        <div className="glass-card inline-block p-8 max-w-lg mx-auto">
          <h3 className="font-heading text-xl font-bold text-surface-100 mb-3">
            Ready to Start Learning?
          </h3>
          <p className="text-surface-400 mb-6 text-sm">
            Join our Discord community and get instant access to all channels, resources, and mentorship.
          </p>
          <Button href="#" size="lg">
            Join PREPCO Now
          </Button>
        </div>
      </motion.div>
    </Section>
  );
};

export default Connect;