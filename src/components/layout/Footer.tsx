const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="border-t-3 border-black py-6 bg-white">
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg">
          © {currentYear} OpenLearn NITJ. Let's build something awesome together!
        </p>
      </div>
    </footer>
  );
};

export default Footer; 