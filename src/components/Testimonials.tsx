import { Star } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const testimonials = [
  {
    name: 'Marie L.',
    rating: 5,
    text: "J'adore ma lunch box ! Elle est super pratique et vraiment élégante. Je la recommande vivement.",
  },
  {
    name: 'Thomas D.',
    rating: 5,
    text: 'Design moderne et qualité au rendez-vous. Parfaite pour mes repas au bureau.',
  },
  {
    name: 'Sophie M.',
    rating: 5,
    text: 'Enfin une lunch box qui allie esthétique et écologie. Je suis conquise !',
  },
];

const Testimonials = () => {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-muted-foreground">
            Plus de 5000 clients satisfaits
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="flex mb-3">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-4">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-sm">{testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
