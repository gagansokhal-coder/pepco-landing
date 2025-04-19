import Section from '../ui/Section';
import { FaLaptopCode, FaGithub, FaNetworkWired, FaRegLightbulb, FaRegStar } from 'react-icons/fa';

const WhyJoin = () => {
  const reasons = [
    {
      icon: <FaLaptopCode className="text-4xl text-primary" />,
      title: "Skill Up",
      description: "Learn practical skills through hands-on projects and workshops that you won't get from lectures alone."
    },
    {
      icon: <FaRegStar className="text-4xl text-primary" />,
      title: "Build Portfolio",
      description: "Create impressive projects that demonstrate your abilities to future employers or grad schools."
    },
    {
      icon: <FaGithub className="text-4xl text-primary" />,
      title: "Master Open Source",
      description: "Learn how to navigate, contribute to, and leverage open source projects - a key skill for tech careers."
    },
    {
      icon: <FaNetworkWired className="text-4xl text-primary" />,
      title: "Connect",
      description: "Meet like-minded peers, experienced seniors, and industry professionals who share your interests."
    },
    {
      icon: <FaRegLightbulb className="text-4xl text-primary" />,
      title: "Make Your Mark",
      description: "Work on projects that matter and can have real impact at NITJ and beyond."
    }
  ];

  return (
    <Section id="why-join-us" title="Why Join Us?" bgColor="light">
      <div className="relative mb-12">
        <div className="bg-primary text-white border-3 border-black p-6 shadow-brutal transform -rotate-1 md:rotate-0 md:hover:-rotate-1 transition-transform">
          <p className="text-xl md:text-2xl font-bold text-center">
            Five awesome reasons to be part of OpenLearn NITJ
          </p>
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason, index) => (
          <div 
            key={index} 
            className={`border-3 border-black p-6 bg-white shadow-brutal transition-all hover:shadow-brutal-lg relative
              ${index % 2 === 0 ? 'transform rotate-1 hover:-rotate-1' : 'transform -rotate-1 hover:rotate-1'}`}
          >
            <div className="absolute -top-3 -right-3 bg-primary text-white border-2 border-black px-3 py-1 shadow-brutal transform rotate-3">
              <span className="font-bold">#{index + 1}</span>
            </div>
            
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 bg-lightGray p-4 border-2 border-black rounded-full transform transition-transform hover:scale-110">
                {reason.icon}
              </div>
              <h3 className="text-2xl font-bold mb-3 border-b-3 border-primary pb-2 inline-block">{reason.title}</h3>
              <p className="text-lg">{reason.description}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default WhyJoin;