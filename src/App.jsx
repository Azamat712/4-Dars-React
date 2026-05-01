import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import SpecialDishes from './components/SpecialDishes';
import Testimonials from './components/Testimonials';
import Services from './components/Services';

function App() {
  return (
    <div className="min-h-screen bg-[#FCFCFC] font-sans">
      <Navbar />
      <Hero />
      <Categories />
      <SpecialDishes />
      <Testimonials />
      <Services />
    </div>
  );
}

export default App;