import { ReactNode } from 'react';

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
  bgColor?: 'white' | 'light' | 'primary';
}

const Section = ({ id, title, children, bgColor = 'white' }: SectionProps) => {
  const bgColorClasses = {
    white: 'bg-white',
    light: 'bg-lightGray',
    primary: 'bg-primary text-white',
  };

  return (
    <section id={id} className={`py-16 border-b-3 border-black ${bgColorClasses[bgColor]}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-8 inline-block pb-2 border-b-3 border-black">
          {title}
        </h2>
        <div>
          {children}
        </div>
      </div>
    </section>
  );
};

export default Section; 