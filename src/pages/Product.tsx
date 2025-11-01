import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { ArrowLeft, Check } from 'lucide-react';

const Product = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addItem } = useCart();
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');

  if (!product) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12 text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link to="/shop">
            <Button>Retour à la boutique</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addItem({
      id: `${product.id}-${selectedColor}`,
      name: product.name,
      price: product.price,
      image: product.image,
      color: selectedColor,
    });
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <Link to="/shop" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Retour à la boutique
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div className="animate-scale-in">
            <div className="aspect-square rounded-lg overflow-hidden bg-secondary/20">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="animate-fade-in">
            <h1 className="text-4xl font-heading font-bold mb-4">{product.name}</h1>
            <p className="text-3xl font-bold text-primary mb-6">
              {product.price.toFixed(2)}€
            </p>
            
            <p className="text-muted-foreground mb-6">{product.description}</p>

            <div className="mb-6">
              <h3 className="font-semibold mb-3">Couleur disponible :</h3>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`relative px-4 py-2 rounded-lg border-2 transition-all ${
                      selectedColor === color
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/50'
                    }`}
                  >
                    {color}
                    {selectedColor === color && (
                      <Check className="absolute top-1 right-1 w-4 h-4 text-primary" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <Button size="lg" className="w-full mb-8" onClick={handleAddToCart}>
              Ajouter au panier
            </Button>

            <div className="space-y-4 p-6 bg-secondary/30 rounded-lg">
              <h3 className="font-heading font-semibold text-lg">Caractéristiques :</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4 border-t space-y-2">
                <p className="text-sm">
                  <span className="font-semibold">Matériaux :</span> {product.material}
                </p>
                <p className="text-sm">
                  <span className="font-semibold">Capacité :</span> {product.capacity}
                </p>
              </div>
            </div>
          </div>
        </div>

        {relatedProducts.length > 0 && (
          <section>
            <h2 className="text-3xl font-heading font-bold mb-8">Vous aimerez aussi...</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Product;
