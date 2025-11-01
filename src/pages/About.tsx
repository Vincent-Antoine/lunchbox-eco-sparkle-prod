import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import lifestyleImage from '@/assets/about-lifestyle.jpg';
import { Leaf, Heart, Package } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 animate-fade-in">
            À propos de My-Lunchbox
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 animate-slide-up">
            Chez My-Lunchbox, nous pensons que chaque repas mérite un écrin durable et élégant.
          </p>

          <div className="mb-16 rounded-lg overflow-hidden animate-scale-in">
            <img
              src={lifestyleImage}
              alt="Lifestyle My-Lunchbox"
              className="w-full h-[400px] object-cover"
            />
          </div>

          <div className="prose prose-lg max-w-none mb-16">
            <h2 className="text-3xl font-heading font-bold mb-4">Notre histoire</h2>
            <p className="text-muted-foreground mb-6">
              Fondée en 2020, My-Lunchbox est née d'une conviction simple : il est possible de concilier praticité, esthétique et respect de l'environnement. Lassés des contenants alimentaires jetables et des lunch boxes sans âme, nous avons décidé de créer une alternative qui change vraiment la donne.
            </p>
            <p className="text-muted-foreground mb-6">
              Chaque produit est pensé pour durer, conçu avec des matériaux nobles et éco-responsables. Notre équipe travaille avec passion pour vous offrir des lunch boxes qui vous accompagnent au quotidien, au bureau, en pique-nique ou en voyage.
            </p>
          </div>

          <h2 className="text-3xl font-heading font-bold mb-8 text-center">Nos valeurs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center p-6 rounded-lg bg-secondary/30">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">Durabilité</h3>
              <p className="text-sm text-muted-foreground">
                Nous utilisons uniquement des matériaux recyclables et durables pour préserver notre planète.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-secondary/30">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">Passion</h3>
              <p className="text-sm text-muted-foreground">
                Chaque détail est pensé avec soin pour vous offrir la meilleure expérience possible.
              </p>
            </div>

            <div className="text-center p-6 rounded-lg bg-secondary/30">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Package className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-3">Minimalisme</h3>
              <p className="text-sm text-muted-foreground">
                Des designs épurés et intemporels qui s'adaptent à tous les styles de vie.
              </p>
            </div>
          </div>

          <div className="bg-primary/5 p-8 rounded-lg text-center">
            <h2 className="text-2xl font-heading font-bold mb-4">Notre engagement</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pour chaque lunch box vendue, nous reversons 1% de nos bénéfices à des associations environnementales. Ensemble, faisons la différence pour notre planète.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
