import logo from './logo.svg';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Features from './components/Features';
import Pricing from './components/Pricing';
import Network from './components/Network';
import Subscribe from './components/Subscribe';
import Footer from './components/Footer';
import Testimonials from '../../Day13/figma-design/src/components/Testimonials';

function App() {
  return (
    <div className='main-container'>
     <Navbar />
     <Hero />
     <Stats />
     <Features />
     <Pricing />
     <Network />
     <Testimonials />
     <Subscribe />
     <Footer />
    </div>
  );
}

export default App;
