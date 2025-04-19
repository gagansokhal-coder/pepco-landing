import Section from '../ui/Section';
import { FaTools, FaCalendarAlt, FaUserFriends, FaBolt, FaRocket, FaPen } from 'react-icons/fa';

const Activities = () => {
  const activities = [
    {
      title: "Workshops",
      description: "Hands-on sessions covering various tech topics, from web development to AI/ML.",
      label: "Recurring",
      icon: <FaTools className="text-3xl" />
    },
    {
      title: "Events",
      description: "Hackathons, coding competitions, and tech talks from industry professionals.",
      label: "Seasonal",
      icon: <FaCalendarAlt className="text-3xl" />
    },
    {
      title: "Cohorts",
      description: "Structured multi-week learning groups focused on specific technologies or projects.",
      label: "Limited Spots",
      icon: <FaUserFriends className="text-3xl" />
    },
    {
      title: "Lightning Talks",
      description: "Quick 5-10 minute presentations from members on cool tech topics or projects.",
      label: "Open to All",
      icon: <FaBolt className="text-3xl" />
    },
    {
      title: "Project Showcase",
      description: "Opportunities to demo your work, get feedback, and celebrate achievements.",
      label: "Coming Soon",
      icon: <FaRocket className="text-3xl" />
    },
    {
      title: "Community Blog",
      description: "Share learning resources, tutorials, and insights with the wider community.",
      label: "Coming Soon",
      icon: <FaPen className="text-3xl" />
    },
  ];

  return (
    <Section id="what-we-do" title="What We Do: Our Activities" bgColor="light">
      <div className="bg-primary text-white border-3 border-black p-6 shadow-brutal transform rotate-1 md:rotate-0 md:hover:rotate-1 transition-transform mb-10">
        <p className="text-xl md:text-2xl font-bold text-center">
          Six exciting ways to learn and grow with OpenLearn NITJ
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {activities.map((activity, index) => (
          <div 
            key={index} 
            className={`border-3 border-black bg-white shadow-brutal relative
              transform transition-all hover:shadow-brutal-lg hover:-translate-y-1
              ${index % 2 === 0 
                ? 'rotate-1 md:rotate-0 md:hover:-rotate-1' 
                : '-rotate-1 md:rotate-0 md:hover:rotate-1'}`}
          >
            <div className="absolute -top-4 -right-4 z-10">
              <div className="bg-primary text-white border-3 border-black px-4 py-1 shadow-brutal transform rotate-6">
                <span className="font-bold">{activity.label}</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className="bg-lightGray p-3 mr-4 border-3 border-black">
                  {activity.icon}
                </div>
                <h3 className="text-2xl font-bold">{activity.title}</h3>
              </div>
              
              <p className="text-lg border-t-3 border-black pt-3">{activity.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="text-center mt-12 border-3 border-black p-5 bg-white shadow-brutal inline-block mx-auto transform -rotate-1 hover:rotate-1 transition-transform">
        <p className="text-lg font-bold">
          For specific dates and details of upcoming activities, check our Discord server or subscribe to our newsletter.
        </p>
      </div>
    </Section>
  );
};

export default Activities;