
export interface DemoCard {
  id: string;
  title: string;
  profession: string;
  description: string;
  imageUrl: string;
  features: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export enum Profession {
  PLOMBIER = 'Plombier',
  ELECTRICIEN = 'Électricien',
  PEINTRE = 'Peintre',
  CARRELEUR = 'Carreleur',
  SERRURIER = 'Serrurier',
  PLAQUISTE = 'Plaquiste',
  AUTRE = 'Autre'
}
