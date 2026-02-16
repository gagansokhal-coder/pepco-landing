import './App.css';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import WhyJoin from './components/sections/WhyJoin';
import GetInvolved from './components/sections/GetInvolved';
import Activities from './components/sections/Activities';
import RSVP from './components/sections/RSVP';
import Connect from './components/sections/Connect';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-surface-950 text-surface-100 overflow-hidden">
      <Header />

      <main className="flex-grow">
        <Hero />
        <About />
        <WhyJoin />
        <GetInvolved />
        <Activities />
        <RSVP />
        <Connect />
      </main>

      <Footer />
    </div>
  );
}

export default App;
