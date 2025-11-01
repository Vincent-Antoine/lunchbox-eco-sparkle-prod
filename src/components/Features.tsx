import { Leaf, Lock, Package, Recycle } from 'lucide-react';

const features = [
  {
    icon: Leaf,
    title: 'Éco-responsable',
    description: 'Matériaux durables et recyclables pour préserver notre planète.',
  },
  {
    icon: Lock,
    title: '100% Étanche',
    description: 'Système de fermeture hermétique pour éviter les fuites.',
  },
  {
    icon: Package,
    title: 'Design Pratique',
    description: 'Compartiments modulables adaptés à tous vos besoins.',
  },
  {
    icon: Recycle,
    title: 'Sans BPA',
    description: 'Matériaux sains et non toxiques pour votre santé.',
  },
];

const Features = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Pourquoi choisir My-Lunchbox ?
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Nos lunch boxes sont conçues pour vous accompagner au quotidien avec style et responsabilité.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card p-6 rounded-lg border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-heading font-semibold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
