import productGreen from '@/assets/product-green.jpg';
import productBeige from '@/assets/product-beige.jpg';
import productGray from '@/assets/product-gray.jpg';
import productBlue from '@/assets/product-blue.jpg';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  features: string[];
  colors: string[];
  material: string;
  capacity: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Lunch Box Classic',
    price: 34.90,
    image: productGreen,
    description: 'Notre modèle phare, élégant et pratique. Parfait pour tous vos repas quotidiens.',
    features: [
      'Étanche et hermétique',
      'Passe au micro-ondes',
      'Matériaux 100% recyclables',
      'Capacité 1L',
    ],
    colors: ['Vert sauge', 'Beige', 'Gris', 'Bleu'],
    material: 'Plastique sans BPA + Bambou',
    capacity: '1L',
  },
  {
    id: '2',
    name: 'Lunch Box Premium',
    price: 44.90,
    image: productBeige,
    description: 'Version premium avec double compartiment. Idéale pour séparer vos plats.',
    features: [
      'Double compartiment',
      'Couverts inclus',
      'Étanche à 100%',
      'Capacité 1.5L',
    ],
    colors: ['Beige', 'Gris', 'Vert sauge'],
    material: 'Acier inoxydable + Bambou',
    capacity: '1.5L',
  },
  {
    id: '3',
    name: 'Lunch Box Compact',
    price: 29.90,
    image: productGray,
    description: 'Format compact pour les petites faims. Légère et facile à transporter.',
    features: [
      'Ultra-légère',
      'Parfaite pour snacks',
      'Design minimaliste',
      'Capacité 0.7L',
    ],
    colors: ['Gris', 'Beige', 'Bleu'],
    material: 'Plastique sans BPA',
    capacity: '0.7L',
  },
  {
    id: '4',
    name: 'Lunch Box Kids',
    price: 27.90,
    image: productBlue,
    description: 'Spécialement conçue pour les enfants. Ludique, solide et pratique.',
    features: [
      'Adaptée aux enfants',
      'Fermeture facile',
      'Couleurs joyeuses',
      'Capacité 0.8L',
    ],
    colors: ['Bleu', 'Vert sauge', 'Beige'],
    material: 'Plastique sans BPA',
    capacity: '0.8L',
  },
];
