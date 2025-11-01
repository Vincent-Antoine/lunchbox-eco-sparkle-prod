import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/button';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

const Cart = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  const handleCheckout = () => {
    toast.success('Redirection vers le paiement sécurisé...');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-3xl font-heading font-bold mb-4">Votre panier est vide</h1>
            <p className="text-muted-foreground mb-8">
              Découvrez notre collection de lunch boxes éco-responsables
            </p>
            <Link to="/shop">
              <Button size="lg">Découvrir la boutique</Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <Link to="/shop" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground mb-8">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Continuer mes achats
        </Link>

        <h1 className="text-4xl font-heading font-bold mb-8">Mon panier</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div
                key={item.id}
                className="flex gap-4 p-4 border rounded-lg bg-card hover:shadow-md transition-shadow"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-24 object-cover rounded-lg bg-secondary/20"
                />
                
                <div className="flex-1">
                  <h3 className="font-heading font-semibold mb-1">{item.name}</h3>
                  {item.color && (
                    <p className="text-sm text-muted-foreground mb-2">Couleur : {item.color}</p>
                  )}
                  <p className="text-lg font-bold text-primary">{item.price.toFixed(2)}€</p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeItem(item.id)}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>

                  <div className="flex items-center gap-2 border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="h-8 w-8"
                    >
                      <Minus className="w-4 h-4" />
                    </Button>
                    <span className="w-8 text-center font-semibold">{item.quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="h-8 w-8"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-1">
            <div className="border rounded-lg p-6 bg-card sticky top-20">
              <h2 className="text-xl font-heading font-bold mb-4">Récapitulatif</h2>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="font-semibold">{totalPrice.toFixed(2)}€</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className="font-semibold">
                    {totalPrice >= 50 ? 'Gratuite' : '4.90€'}
                  </span>
                </div>
                <div className="border-t pt-3 flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">
                    {(totalPrice + (totalPrice >= 50 ? 0 : 4.90)).toFixed(2)}€
                  </span>
                </div>
              </div>

              {totalPrice < 50 && (
                <p className="text-xs text-muted-foreground mb-4 p-3 bg-secondary/30 rounded">
                  Ajoutez {(50 - totalPrice).toFixed(2)}€ pour profiter de la livraison gratuite !
                </p>
              )}

              <Button className="w-full" size="lg" onClick={handleCheckout}>
                Passer la commande
              </Button>

              <div className="mt-6 space-y-2 text-xs text-muted-foreground">
                <p>✓ Paiement 100% sécurisé</p>
                <p>✓ Retours gratuits 30 jours</p>
                <p>✓ Garantie 2 ans</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Cart;
