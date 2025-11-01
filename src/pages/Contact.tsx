import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Mail } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const Contact = () => {
  const faqs = [
    {
      question: 'Quels sont les délais de livraison ?',
      answer: 'Nous livrons en France métropolitaine sous 3 à 5 jours ouvrés. La livraison est gratuite à partir de 50€ d\'achat.',
    },
    {
      question: 'Puis-je retourner ma commande ?',
      answer: 'Oui, vous disposez de 30 jours pour retourner votre commande gratuitement si elle ne vous convient pas. Le produit doit être dans son état d\'origine.',
    },
    {
      question: 'Les lunch boxes passent-elles au lave-vaisselle ?',
      answer: 'Oui, tous nos modèles passent au lave-vaisselle (sauf les couvercles en bambou qui se lavent à la main). Nous recommandons un lavage à basse température pour prolonger leur durée de vie.',
    },
    {
      question: 'Les lunch boxes sont-elles vraiment étanches ?',
      answer: 'Absolument ! Nos lunch boxes sont conçues avec un système de fermeture hermétique qui garantit une étanchéité à 100%. Vous pouvez les transporter sans risque de fuite.',
    },
    {
      question: 'Proposez-vous une garantie ?',
      answer: 'Oui, tous nos produits bénéficient d\'une garantie de 2 ans contre les défauts de fabrication.',
    },
    {
      question: 'Les matériaux sont-ils sans danger pour la santé ?',
      answer: 'Tous nos produits sont certifiés sans BPA, sans phtalates et fabriqués avec des matériaux de qualité alimentaire. Votre santé est notre priorité.',
    },
  ];

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-heading font-bold mb-6 animate-fade-in">
            Contact & FAQ
          </h1>
          
          <p className="text-xl text-muted-foreground mb-12 animate-slide-up">
            Une question ? Nous sommes là pour vous aider.
          </p>

          <div className="mb-16 p-8 bg-primary/5 rounded-lg text-center animate-scale-in">
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-heading font-bold mb-3">Contactez-nous</h2>
            <p className="text-muted-foreground mb-4">
              Notre équipe vous répond sous 24h
            </p>
            <a
              href="mailto:contact@my-lunchbox.com"
              className="text-primary font-semibold hover:underline"
            >
              contact@my-lunchbox.com
            </a>
          </div>

          <div className="mb-8">
            <h2 className="text-3xl font-heading font-bold mb-8">Questions fréquentes</h2>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border rounded-lg px-6 bg-card"
                >
                  <AccordionTrigger className="text-left hover:no-underline">
                    <span className="font-semibold">{faq.question}</span>
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>

          <div className="bg-secondary/30 p-8 rounded-lg">
            <h3 className="text-xl font-heading font-bold mb-4">Informations pratiques</h3>
            <div className="space-y-3 text-sm">
              <p>
                <span className="font-semibold">Livraison :</span> Gratuite à partir de 50€ d'achat
              </p>
              <p>
                <span className="font-semibold">Retours :</span> Gratuits sous 30 jours
              </p>
              <p>
                <span className="font-semibold">Paiement :</span> Carte bancaire, PayPal
              </p>
              <p>
                <span className="font-semibold">Garantie :</span> 2 ans sur tous nos produits
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
