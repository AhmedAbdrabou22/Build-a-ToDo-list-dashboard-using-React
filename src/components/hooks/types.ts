export  interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  thumbnail: string;
    discountPercentage: number;
}

export default interface ProductsResponse {
  products: Product[];
}
