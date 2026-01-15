export interface IPro {
  productId: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  status: 'Available' | 'Out of Stock';
}
