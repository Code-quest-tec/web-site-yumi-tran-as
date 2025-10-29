/**
 * Tipos TypeScript globais
 */

export interface Service {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar?: string;
}

export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

