export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  link: string;
  category: 'brinquedos' | 'regulacao' | 'educativos' | 'vestuario' | 'desenvolvimento';
  affiliate: 'Shopee' | 'Mercado Livre' | 'Amazon' | 'Magazine Luiza';
}
