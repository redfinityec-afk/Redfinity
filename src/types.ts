export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  features?: string[];
  type: 'chip' | 'portability' | 'plan' | 'internet';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  avatar: string;
}

export interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  image: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}
