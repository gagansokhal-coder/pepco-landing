import Section from '../ui/Section';
import { FaDiscord, FaGithub, FaGlobe, FaBlog, FaProjectDiagram } from 'react-icons/fa';

const Connect = () => {
  const discordInviteLink = import.meta.env.VITE_DISCORD_INVITE_LINK || "YOUR_DISCORD_INVITE_LINK";
  const githubOrgLink = import.meta.env.VITE_GITHUB_ORG_LINK || "YOUR_GITHUB_ORG_LINK";
  
  const connectLinks = [
    {
      icon: <FaDiscord className="text-3xl" />,
      title: "Discord",
      description: "Join our community chat for announcements, help, and discussions.",
      link: discordInviteLink,
      primary: true
    },
    {
      icon: <FaGithub className="text-3xl" />,
      title: "GitHub",
      description: "Check out our code repositories and contribute to projects.",
      link: githubOrgLink,
      primary: false
    },
    {
      icon: <FaGlobe className="text-3xl" />,
      title: "Website",
      description: "You're here already! Bookmark us for updates.",
      link: "#",
      primary: false
    },
    {
      icon: <FaBlog className="text-3xl" />,
      title: "Blog",
      description: "Coming Soon! Tutorials, project stories, and community updates.",
      link: "#",
      disabled: true,
      primary: false
    },
    {
      icon: <FaProjectDiagram className="text-3xl" />,
      title: "Project Showcase",
      description: "Coming Soon! See what our community is building.",
      link: "#",
      disabled: true,
      primary: false
    }
  ];

  return (
    <Section id="connect" title="Connect With Us">
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {connectLinks.map((item, index) => (
          <a 
            key={index}
            href={item.disabled ? undefined : item.link}
            className={`
              border-3 border-black p-6 
              ${item.primary ? 'bg-primary text-white' : 'bg-white'} 
              shadow-brutal flex flex-col items-center text-center
              ${!item.disabled ? 'transition hover:-translate-y-1 cursor-pointer' : 'opacity-70 cursor-not-allowed'}
            `}
            onClick={item.disabled ? (e) => e.preventDefault() : undefined}
          >
            <div className="mb-4">
              {item.icon}
            </div>
            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
            <p className="text-lg">{item.description}</p>
            {item.disabled && (
              <span className="mt-2 px-3 py-1 bg-black text-white text-sm font-bold">
                Coming Soon
              </span>
            )}
          </a>
        ))}
      </div>
    </Section>
  );
};

export default Connect; 