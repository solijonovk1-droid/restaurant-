export interface Restaurant {
  id: string;
  name: string;
  description: string;
  image: string;
  gallery: string[];
  cuisine: string;
  rating: number;
  priceLevel: 1 | 2 | 3 | 4; // $ to $$$$
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  openNow: boolean;
  distance?: number;
  email: string;
  phone: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

export interface Booking {
  id: string;
  userId: string;
  restaurantId: string;
  date: string;
  time: string;
  guests: number;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  createdAt: any;
}

export interface Order {
  id: string;
  userId: string;
  restaurantId: string;
  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];
  total: number;
  type: 'dine-in' | 'delivery' | 'pickup';
  status: 'processing' | 'preparing' | 'on-way' | 'delivered' | 'cancelled';
  createdAt: any;
}

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL?: string;
  role: 'user' | 'admin';
  favorites: string[]; // Restaurant IDs
}
