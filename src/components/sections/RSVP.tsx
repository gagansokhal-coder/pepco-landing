import { useState } from 'react';
import Section from '../ui/Section';
import DragDrop from '../rsvp/DragDrop';
import RSVPForm from '../rsvp/RSVPForm';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { HiOutlineCalendar, HiOutlineLocationMarker, HiOutlineInformationCircle, HiOutlineDesktopComputer } from 'react-icons/hi';

const RSVP = () => {
  const [showForm, setShowForm] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleDragComplete = () => {
    setShowForm(true);
  };

  const eventDetails = [
    {
      icon: <HiOutlineCalendar className="text-xl" />,
      label: 'Date & Time',
      value: 'April 25, 2025 • 4:00-6:00 PM',
    },
    {
      icon: <HiOutlineLocationMarker className="text-xl" />,
      label: 'Location',
      value: 'Virtual Session — Link sent after RSVP',
    },
    {
      icon: <HiOutlineInformationCircle className="text-xl" />,
      label: 'About',
      value: 'Explore AI/ML mathematics — from linear algebra to optimization. Build hands-on models during the session.',
    },
    {
      icon: <HiOutlineDesktopComputer className="text-xl" />,
      label: 'Prerequisites',
      value: 'Basic Python knowledge. No advanced math needed — we start from scratch. Bring your curiosity!',
    },
  ];

  return (
    <Section
      id="events"
      title="Upcoming Workshop"
      subtitle="Interactive sessions with hands-on exercises and real-time mentoring."
    >
      <div ref={ref} className="max-w-4xl mx-auto">
        {/* Event Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="glass-card p-6 md:p-8 mb-8 relative overflow-hidden"
        >
          {/* Limited badge */}
          <div className="absolute top-4 right-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent-cyan bg-accent-cyan/10 px-3 py-1 rounded-full border border-accent-cyan/20">
              Limited Spots
            </span>
          </div>

          <h3 className="font-heading text-2xl font-bold text-surface-100 mb-2">
            Mathematics for AI & ML
          </h3>
          <p className="text-brand-400 font-medium mb-8">PREPCO × GDSC Collaboration</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {eventDetails.map((detail) => (
              <div key={detail.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center text-brand-400 flex-shrink-0 mt-0.5">
                  {detail.icon}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-surface-300 mb-1">{detail.label}</h4>
                  <p className="text-sm text-surface-400 leading-relaxed">{detail.value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* RSVP Form or Drag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {!showForm ? (
            <div className="glass-card p-6 md:p-8 text-center">
              <h3 className="font-heading text-xl font-bold text-surface-100 mb-2">
                Secure Your Spot
              </h3>
              <p className="text-surface-400 mb-8">
                Complete the quick interaction below to unlock the registration form.
              </p>
              <DragDrop onComplete={handleDragComplete} />
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
              className="glass-card p-6 md:p-8"
            >
              <h3 className="font-heading text-xl font-bold text-surface-100 mb-6">
                Complete Registration
              </h3>
              <RSVPForm />
            </motion.div>
          )}
        </motion.div>
      </div>
    </Section>
  );
};

export default RSVP;