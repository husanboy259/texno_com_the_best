export interface Product {
  id: number;
  name: string;
  price: number;
  description: string;
  image_url: string;
  created_at: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
}

export interface Session {
  user: User;
  // Add other session properties as needed
}