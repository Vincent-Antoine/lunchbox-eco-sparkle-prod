import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import Testimonials from '@/components/Testimonials';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';

const Index = () => {
  const bestSellers = products.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main>
        <Hero />
        
        <Features />

        <section className="py-20">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12 animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Nos best-sellers
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                Découvrez les modèles préférés de nos clients
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-8">
              {bestSellers.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            <div className="text-center">
              <Link to="/shop">
                <Button size="lg" variant="outline">
                  Voir toute la collection
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <Testimonials />

        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center">
            <div className="max-w-2xl mx-auto animate-fade-in">
              <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
                Prêt à améliorer vos pauses déjeuner ?
              </h2>
              <p className="text-muted-foreground mb-8">
                Rejoignez des milliers de personnes qui ont fait le choix d'une pause repas plus durable et élégante.
              </p>
              <Link to="/shop">
                <Button size="lg">
                  Découvrir la boutique
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
