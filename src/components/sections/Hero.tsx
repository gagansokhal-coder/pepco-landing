import Button from '../ui/Button';

const Hero = () => {
  return (
    <div className="pt-10 pb-16 md:pt-16 md:pb-20 bg-primary text-white border-b-3 border-black">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">
          👋 Welcome to OpenLearn NITJ!
        </h1>
        <p className="text-xl md:text-3xl max-w-3xl mx-auto mb-8 md:mb-10">
          Ready to actually build stuff and level up your tech skills at NIT Jalandhar?
        </p>
        <Button 
          href="#event-rsvp" 
          variant="secondary"
          className="text-lg md:text-xl px-4 md:px-6 py-2 md:py-3 w-full md:w-auto max-w-xs mx-auto"
        >
          RSVP for our First Workshop!
        </Button>
      </div>
    </div>
  );
};

export default Hero;