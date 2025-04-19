import Section from '../ui/Section';
import Button from '../ui/Button';
import { FaDiscord, FaGithub } from 'react-icons/fa';

const GetInvolved = () => {
  const discordInviteLink = import.meta.env.VITE_DISCORD_INVITE_LINK || "YOUR_DISCORD_INVITE_LINK";
  const githubOrgLink = import.meta.env.VITE_GITHUB_ORG_LINK || "YOUR_GITHUB_ORG_LINK";

  const steps = [
    {
      number: 1,
      title: "Join Our Discord Community",
      description: "This is where all the action happens - get help, share ideas, and stay updated on events."
    },
    {
      number: 2,
      title: "Attend an Event or Workshop",
      description: "The best way to get a feel for what we do. Check the Events section for upcoming opportunities."
    },
    {
      number: 3,
      title: "Find a Project That Interests You",
      description: "Browse our GitHub repositories or ask in Discord about current projects. Start small, with issues tagged 'good first issue'."
    },
    {
      number: 4,
      title: "Share Your Ideas & Skills",
      description: "Propose a lightning talk, suggest a project, or offer to help with someone else's work."
    }
  ];

  return (
    <Section id="how-to-jump-in" title="How to Jump In">
      <div className="mb-8 relative">
        <div className="bg-primary text-white border-3 border-black p-6 shadow-brutal transform rotate-1 md:rotate-0 md:hover:rotate-1 transition-transform">
          <p className="text-xl md:text-2xl font-bold text-center">
            Four simple steps to becoming part of the OpenLearn community
          </p>
        </div>
      </div>
      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="space-y-6">
            {steps.map((step) => (
              <div key={step.number} className="flex items-start">
                <div className="flex-shrink-0 mr-4">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary text-white font-bold text-2xl border-3 border-black">
                    {step.number}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                  <p className="text-lg">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <div className="border-3 border-black p-6 bg-lightGray shadow-brutal">
            <h3 className="text-2xl font-bold mb-6 text-center">Join Our Community Now!</h3>
            
            <div className="flex flex-col gap-4">
              <Button 
                href={discordInviteLink} 
                className="flex items-center justify-center gap-2"
              >
                <FaDiscord className="text-2xl" /> Join us on Discord!
              </Button>
              
              <Button 
                href={githubOrgLink}
                variant="secondary"
                className="flex items-center justify-center gap-2"
              >
                <FaGithub className="text-2xl" /> Check our GitHub
              </Button>
              
              <div className="mt-6 p-4 border-3 border-primary bg-white">
                <h4 className="font-bold text-xl mb-2">Got Something to Share?</h4>
                <p className="mb-4">
                  We love lightning talks! If you've learned something cool or want to showcase a project,
                  let us know in Discord and we'll schedule a quick 5-10 minute slot at our next meetup.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default GetInvolved;