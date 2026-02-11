import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  name: string;
  petName: string;
  petType: string;
  content: string;
  rating: number;
  image: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  image: string;
  crmv: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
