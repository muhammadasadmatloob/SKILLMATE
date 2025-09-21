import Hero from './components/hero/hero';
import Navbar from './components/navbar/nav';
import Feature from './components/feature/feature';
import About from './components/about/about';
import Contact from './components/contact/contact';
import Footer from './components/footer/footer';

function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Feature />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
