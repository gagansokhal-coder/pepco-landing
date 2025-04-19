import Section from '../ui/Section';
import { FaLaptopCode, FaUsers, FaGithub, FaUserFriends, FaTools, FaHandsHelping, FaCode, FaUserPlus } from 'react-icons/fa';

const About = () => {
  return (
    <Section id="whats-openlearn-about" title="What's OpenLearn About?">
      <div className="flex flex-col space-y-10">
        {/* Eye-catching intro */}
        <div className="bg-primary text-white border-3 border-black p-6 md:p-8 shadow-brutal-lg transform hover:rotate-1 transition-transform">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">We Build Cool Stuff Together!</h3>
          <p className="text-xl">
            OpenLearn NITJ is a community where students learn by actually building projects together. 
            We're focused on practical, hands-on learning experiences rather than just theoretical knowledge.
          </p>
        </div>
        
        {/* Mission with icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border-3 border-black p-6 shadow-brutal transform hover:-rotate-1 transition-transform">
            <h3 className="text-2xl font-bold mb-6 pb-2 border-b-3 border-black inline-block">Our Mission</h3>
            <p className="text-lg mb-6">
              Our mission is to foster a collaborative environment where students can:
            </p>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="bg-primary text-white p-2 mr-4 border-2 border-black">
                  <FaLaptopCode className="text-xl" />
                </div>
                <div>
                  <span className="font-bold">Build Real Projects</span> — Work on meaningful projects that solve real problems
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-primary text-white p-2 mr-4 border-2 border-black">
                  <FaUsers className="text-xl" />
                </div>
                <div>
                  <span className="font-bold">Learn Together</span> — Share knowledge and learn from peers
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-primary text-white p-2 mr-4 border-2 border-black">
                  <FaGithub className="text-xl" />
                </div>
                <div>
                  <span className="font-bold">Contribute to Open Source</span> — Contribute to and learn from the open source community
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-primary text-white p-2 mr-4 border-2 border-black">
                  <FaUserFriends className="text-xl" />
                </div>
                <div>
                  <span className="font-bold">Develop In-Demand Skills</span> — Develop skills that are in demand in the industry
                </div>
              </li>
            </ul>
          </div>
          
          {/* Core values - enhanced version */}
          <div className="relative border-3 border-black p-6 bg-white shadow-brutal transform hover:rotate-1 transition-transform">
            {/* Styled badge */}
            <div className="absolute -top-4 -right-4 bg-primary text-white border-3 border-black px-4 py-1 shadow-brutal transform rotate-6 z-10">
              <span className="font-bold">Core Values</span>
            </div>
            
            <h3 className="text-2xl font-bold mb-6 pb-2 border-b-3 border-black inline-block">What We Believe</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border-3 border-black bg-lightGray p-4 transform hover:-translate-y-1 hover:shadow-brutal transition-all">
                <div className="flex items-center mb-2">
                  <div className="bg-primary text-white p-2 mr-3 border-2 border-black">
                    <FaTools className="text-xl" />
                  </div>
                  <h4 className="font-bold text-xl">Learning by Doing</h4>
                </div>
                <p>We believe the best way to learn is by working on real projects.</p>
              </div>
              
              <div className="border-3 border-black bg-lightGray p-4 transform hover:-translate-y-1 hover:shadow-brutal transition-all">
                <div className="flex items-center mb-2">
                  <div className="bg-primary text-white p-2 mr-3 border-2 border-black">
                    <FaHandsHelping className="text-xl" />
                  </div>
                  <h4 className="font-bold text-xl">Collaboration</h4>
                </div>
                <p>Great things happen when we work together and share knowledge.</p>
              </div>
              
              <div className="border-3 border-black bg-lightGray p-4 transform hover:-translate-y-1 hover:shadow-brutal transition-all">
                <div className="flex items-center mb-2">
                  <div className="bg-primary text-white p-2 mr-3 border-2 border-black">
                    <FaCode className="text-xl" />
                  </div>
                  <h4 className="font-bold text-xl">Open Source</h4>
                </div>
                <p>We contribute to and learn from the open source community.</p>
              </div>
              
              <div className="border-3 border-black bg-lightGray p-4 transform hover:-translate-y-1 hover:shadow-brutal transition-all">
                <div className="flex items-center mb-2">
                  <div className="bg-primary text-white p-2 mr-3 border-2 border-black">
                    <FaUserPlus className="text-xl" />
                  </div>
                  <h4 className="font-bold text-xl">Inclusivity</h4>
                </div>
                <p>Everyone is welcome, regardless of skill level or background.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;