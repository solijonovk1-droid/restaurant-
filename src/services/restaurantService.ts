import { db } from "@/lib/firebase";
import { 
  collection, 
  getDocs, 
  query, 
  where, 
  doc, 
  getDoc, 
  addDoc, 
  updateDoc 
} from "firebase/firestore";
import { Restaurant, MenuItem } from "@/types";

const RESTAURANTS_COLLECTION = "restaurants";
const MENUS_COLLECTION = "menus";
const MAIN_RESTAURANT_ID = "main-restaurant";

export const restaurantService = {
  async getMainRestaurant(): Promise<Restaurant | null> {
    try {
      // In a single-restaurant app, we usually have one fixed ID or fetch the first one
      const restaurant = await this.getRestaurantById(MAIN_RESTAURANT_ID);
      if (restaurant) return restaurant;
      
      // Fallback to first available if main-restaurant ID doesn't exist
      const all = await this.getAllRestaurants();
      return all.length > 0 ? all[0] : null;
    } catch (error) {
      console.error("Error fetching main restaurant:", error);
      return null;
    }
  },
  async getAllRestaurants(): Promise<Restaurant[]> {
    try {
      const querySnapshot = await getDocs(collection(db, RESTAURANTS_COLLECTION));
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      } as Restaurant));
    } catch (error) {
      console.error("Error fetching restaurants from Firestore:", error);
      return []; // Return empty array during build or if not configured
    }
  },

  async getRestaurantById(id: string): Promise<Restaurant | null> {
    try {
      const docRef = doc(db, RESTAURANTS_COLLECTION, id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() } as Restaurant;
      }
    } catch (error) {
      console.error("Error fetching restaurant by ID:", error);
    }
    return null;
  },

  async getMenuByRestaurantId(restaurantId: string): Promise<MenuItem[]> {
    try {
      const q = query(
        collection(db, MENUS_COLLECTION), 
        where("restaurantId", "==", restaurantId)
      );
      const querySnapshot = await getDocs(q);
      return querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      } as MenuItem));
    } catch (error) {
      console.error("Error fetching menus:", error);
      return [];
    }
  },

  async searchRestaurants(searchTerm: string): Promise<Restaurant[]> {
    try {
      const restaurants = await this.getAllRestaurants();
      return restaurants.filter(r => 
        r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        r.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
      );
    } catch (error) {
      console.error("Error searching restaurants:", error);
      return [];
    }
  }
};
