import { Navbar } from '../components/landing/Navbar';
import { Hero } from '../components/landing/Hero';
import { FeaturedProducts } from '../components/landing/FeaturedProducts';
import { Categories } from '../components/landing/Categories';
import { WhyChooseUs } from '../components/landing/WhyChooseUs';
import { Footer } from '../components/landing/Footer';
import './LandingPage.css';

// LandingPage assembles all landing sections in order.
// It receives `cart` from App.jsx so Navbar can show the cart count.
export function LandingPage({ cart }) {
  return (
    <div className="landing-page">
      <Navbar cart={cart} />
      <main>
        <Hero />
        <FeaturedProducts />
        <Categories />
        <WhyChooseUs />
      </main>
      <Footer />
    </div>
  );
}
