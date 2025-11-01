import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';

const Shop = () => {
  const [filter, setFilter] = useState<string>('all');

  const colors = ['all', 'Vert sauge', 'Beige', 'Gris', 'Bleu'];

  const filteredProducts = filter === 'all'
    ? products
    : products.filter(p => p.colors.includes(filter));

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 animate-fade-in">
          <h1 className="text-4xl font-heading font-bold mb-4">Notre collection</h1>
          <p className="text-muted-foreground text-lg">
            Trouvez la lunch box parfaite pour votre quotidien
          </p>
        </div>

        <div className="mb-8 flex flex-wrap gap-2 animate-slide-up">
          {colors.map(color => (
            <Button
              key={color}
              variant={filter === color ? 'default' : 'outline'}
              onClick={() => setFilter(color)}
              className="capitalize"
            >
              {color === 'all' ? 'Tous' : color}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Aucun produit trouvé pour ce filtre.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Shop;
