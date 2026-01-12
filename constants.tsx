
import React from 'react';
import { DemoCard, FAQItem, Profession } from './types';

export const ROUTES = {
  HOME: '/',
  PRICING: '/offre-et-tarifs',
  EXAMPLES: '/exemples',
  EXAMPLE_DETAIL: '/exemples/:id',
  FAQ: '/faq',
  CONTACT: '/contact',
  LEGAL: '/mentions-legales',
  CONFIRMATION: '/confirmation'
};

export const CONTACT_INFO = {
  PHONE: '06 63 18 19 57',
  EMAIL: 'contact@artisans-bordeaux.web',
  ZONE: 'Bordeaux & Métropole (Mérignac, Pessac, Talence, Bègles, Cenon, Gradignan, Lormont...)'
};

export const DEMOS: DemoCard[] = [
  {
    id: 'plombier',
    title: 'Site Vitrine Plombier',
    profession: Profession.PLOMBIER,
    description: 'Structure optimisée pour les dépannages urgents et la prise de rendez-vous rapide.',
    imageUrl: 'https://images.unsplash.com/photo-1581244277943-fe4a9c777189?auto=format&fit=crop&q=80&w=800',
    features: ['Bouton d\'appel direct', 'Formulaire d\'urgence', 'Liste des zones d\'intervention']
  },
  {
    id: 'electricien',
    title: 'Expert Électricité Bordeaux',
    profession: Profession.ELECTRICIEN,
    description: 'Design pro rassurant pour les rénovations complètes et mises aux normes.',
    imageUrl: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&q=80&w=800',
    features: ['Galerie réalisations', 'Avis Google intégrés', 'Grille tarifaire claire']
  },
  {
    id: 'carreleur',
    title: 'Artisan Carreleur Girondin',
    profession: Profession.CARRELEUR,
    description: 'Mise en avant du savoir-faire technique et des matériaux de qualité.',
    imageUrl: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&q=80&w=800',
    features: ['Type de poses', 'Catalogue matériaux', 'Prise de contact rapide']
  },
  {
    id: 'serrurier',
    title: 'Serrurerie Bordeaux Centre',
    profession: Profession.SERRURIER,
    description: 'Vitesse de chargement maximale pour les dépannages en urgence sur mobile.',
    imageUrl: 'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&q=80&w=800',
    features: ['Sticky Call Now', 'Temps d\'intervention affiché', 'Tarif transparent']
  },
  {
    id: 'plaquiste',
    title: 'Placo & Isolation Mérignac',
    profession: Profession.PLAQUISTE,
    description: 'Argumentaire sur l\'économie d\'énergie et le confort thermique.',
    imageUrl: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=800',
    features: ['Certifications RGE', 'Simulateur contact', 'Étapes de chantier']
  }
];

export const MAIN_FAQ: FAQItem[] = [
  {
    question: "C’est vraiment livré en 48h ?",
    answer: "Oui. Dès que vous remplissez le formulaire, nous lançons la conception. Vous recevez un lien de prévisualisation sous 2 jours ouvrés."
  },
  {
    question: "Et si je n’aime pas le résultat ?",
    answer: "Vous ne payez rien. Les 400€ de mise en place ne sont facturés que si vous validez le site et souhaitez le mettre en ligne officiellement."
  },
  {
    question: "Je dois fournir quoi ?",
    answer: "Vos coordonnées, votre logo (si vous en avez un), 2-3 photos de vos chantiers et une liste de vos services. On s'occupe de rédiger les textes."
  },
  {
    question: "Pourquoi payer après validation ?",
    answer: "Nous avons confiance en notre méthode. Si le site ne vous apporte pas satisfaction, nous ne voulons pas de votre argent. C'est une relation de confiance."
  },
  {
    question: "Combien de retours sont inclus ?",
    answer: "Nous incluons 2 itérations légères après la première version (ajustement de texte, changement de photo, couleurs) pour que le site soit parfait."
  },
  {
    question: "Qui possède le nom de domaine ?",
    answer: "Le nom de domaine vous appartient. Nous gérons l'aspect technique pour vous, mais vous restez propriétaire légal de votre adresse web."
  },
  {
    question: "Comment fonctionne la résiliation ?",
    answer: "L'abonnement de 100€/mois est sans engagement longue durée après les 3 premiers mois. Vous pouvez arrêter quand vous voulez."
  },
  {
    question: "Je suis hors Bordeaux ?",
    answer: "Nous nous focalisons sur Bordeaux et sa métropole car nous connaissons le marché local et ses spécificités SEO. Pour d'autres zones, contactez-nous."
  },
  {
    question: "Est-ce que vous gérez ma fiche Google Business Profile ?",
    answer: "Nous vous conseillons sur son optimisation pour qu'elle pointe vers votre nouveau site, car c'est la clé des appels locaux."
  },
  {
    question: "Qu'est-ce qui se passe pour le paiement ?",
    answer: "Une fois le site validé, vous recevez une facture de 400€. Dès règlement, le site est mis en ligne sur votre nom de domaine."
  }
];
