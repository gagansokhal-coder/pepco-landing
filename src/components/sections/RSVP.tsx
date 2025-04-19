import { useState } from 'react';
import Section from '../ui/Section';
import DragDrop from '../rsvp/DragDrop';
import RSVPForm from '../rsvp/RSVPForm';
import { FaCalendarAlt, FaMapMarkerAlt, FaInfoCircle, FaLaptopCode } from 'react-icons/fa';

const RSVP = () => {
  const [showForm, setShowForm] = useState(false);

  const handleDragComplete = () => {
    setShowForm(true);
  };

  return (
    <Section id="event-rsvp" title="Workshop: Math for AI/ML">
      <div className="mb-8 relative">
        <div className="bg-primary text-white border-3 border-black p-6 shadow-brutal transform hover:rotate-1 transition-transform">
          <p className="text-xl md:text-2xl font-bold text-center">
            GANIT x GDSC AI/ML Collaboration
          </p>
        </div>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <div className="mb-10">
          <div className="border-3 border-black p-6 bg-white shadow-brutal-lg transform hover:-rotate-1 transition-transform relative">
            {/* Badge element */}
            <div className="absolute -top-4 -right-4 bg-primary text-white border-3 border-black px-4 py-1 shadow-brutal transform rotate-6 z-10">
              <span className="font-bold">Limited Spots!</span>
            </div>
            
            <h3 className="text-2xl font-bold mb-6 pb-2 border-b-3 border-black inline-block">Event Details</h3>
            
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold text-xl border-3 border-black">
                    <FaCalendarAlt />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Date & Time</h4>
                  <p className="text-lg">April 25, 2025 • 4:00-6:00 PM</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold text-xl border-3 border-black">
                    <FaMapMarkerAlt />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Location</h4>
                  <p className="text-lg">Lecture Hall 3, Computer Science Building</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold text-xl border-3 border-black">
                    <FaInfoCircle />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">About</h4>
                  <p className="text-lg">Learn foundational mathematics needed for AI/ML, apply the concepts to real algorithms, and build a small project. Suitable for beginners and intermediate learners alike.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold text-xl border-3 border-black">
                    <FaLaptopCode />
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">Prerequisites</h4>
                  <p className="text-lg">Basic programming knowledge. No advanced math required - that's what we're here to learn! Please bring your laptop.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {!showForm ? (
          <div className="border-3 border-black p-6 bg-lightGray shadow-brutal transform hover:rotate-1 transition-transform">
            <h3 className="text-2xl font-bold mb-4 text-center">RSVP for this Workshop</h3>
            
            <div className="text-center mb-8">
              <p className="text-lg">
                Interested in attending this workshop? Drag the slider below to register.
              </p>
            </div>
            
            <div className="text-center">
              <DragDrop onComplete={handleDragComplete} />
              <p className="mt-4 text-primary font-bold">
                Unlock the registration form by completing the drag action!
              </p>
            </div>
          </div>
        ) : (
          <div className="animation-fade-in border-3 border-black p-6 bg-white shadow-brutal">
            <h3 className="text-2xl font-bold mb-4 pb-2 border-b-3 border-black inline-block">Register Now</h3>
            <RSVPForm />
          </div>
        )}
      </div>
    </Section>
  );
};

export default RSVP;