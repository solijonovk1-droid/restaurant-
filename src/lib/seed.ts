import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

const uzbRestaurants = [
  {
    name: "Rayhon Milliy Taomlar",
    description: "Toshkentdagi eng mashhur milliy taomlar tarmog'i. Mazali palov va shashliklar.",
    cuisine: "O'zbek Milliy",
    rating: 4.8,
    priceLevel: 2,
    address: "Toshkent shahri, Lutfiy ko'chasi",
    location: { lat: 41.2995, lng: 69.2401 },
    image: "https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "rayhon@milliy.uz",
    phone: "+998 71 200 00 00"
  },
  {
    name: "O'rta Osiyo Palov Markazi",
    description: "Markaziy Osiyodagi eng yirik osh markazi. Har kuni besh xil palov turi tayyorlanadi.",
    cuisine: "O'zbek Milliy",
    rating: 4.9,
    priceLevel: 1,
    address: "Bodomzor, Toshkent",
    location: { lat: 41.3364, lng: 69.2827 },
    image: "https://images.unsplash.com/photo-1512058560366-cd2429555614?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "osh@markazi.uz",
    phone: "+998 71 150 00 00"
  },
  {
    name: "April Verdant Restaurant",
    description: "Premium toifadagi Yevropa va O'zbek taomlari restorani.",
    cuisine: "Yevropa / Mix",
    rating: 4.7,
    priceLevel: 4,
    address: "Toshkent, Mirzo Ulug'bek tumani",
    location: { lat: 41.3314, lng: 69.3127 },
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "info@april.uz",
    phone: "+998 71 147 03 33"
  },
  {
    name: "EVOS",
    description: "O'zbekistondagi eng mashhur fast-food tarmog'i. Lavash va burgerlar.",
    cuisine: "Fast Food",
    rating: 4.5,
    priceLevel: 1,
    address: "Toshkent, Shayxontohur tumani",
    location: { lat: 41.3111, lng: 69.2797 },
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "contact@evos.uz",
    phone: "+998 71 203 12 12"
  },
  {
    name: "Les Ailes",
    description: "Mazali tovuq mahsulotlari va tezkor xizmat.",
    cuisine: "Fast Food",
    rating: 4.6,
    priceLevel: 1,
    address: "Toshkent, Chilonzor tumani",
    location: { lat: 41.2858, lng: 69.2045 },
    image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "info@lesailes.uz",
    phone: "+998 71 200 42 42"
  },
  {
    name: "Bon! Cafe",
    description: "Fransuzcha uslubdagi kofexona va qandolatxonalar tarmog'i.",
    cuisine: "Kofexona / Shirinliklar",
    rating: 4.7,
    priceLevel: 2,
    address: "Toshkent, Chimkent ko'chasi",
    location: { lat: 41.2991, lng: 69.2731 },
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "bon@cafe.uz",
    phone: "+998 71 150 18 33"
  },
  {
    name: "Socials Cafe",
    description: "Zamonaviy dizayn va mazali kofe. Yoshlar uchun eng qulay joy.",
    cuisine: "Kofexona / Modern",
    rating: 4.8,
    priceLevel: 3,
    address: "Toshkent, Taras Shevchenko ko'chasi",
    location: { lat: 41.3015, lng: 69.2751 },
    image: "https://images.unsplash.com/photo-1559925393-8be0ec41b44d?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "hello@socials.uz",
    phone: "+998 99 123 45 67"
  },
  {
    name: "Steam Bar",
    description: "Steyklar va barlar orasida eng mashhur manzillardan biri.",
    cuisine: "Bar / Steakhouse",
    rating: 4.7,
    priceLevel: 4,
    address: "Toshkent, Amir Temur ko'chasi",
    location: { lat: 41.3155, lng: 69.2831 },
    image: "https://images.unsplash.com/photo-1550966842-2d93e25b18fe?auto=format&fit=crop&q=80&w=800",
    gallery: [],
    openNow: true,
    email: "steam@bar.uz",
    phone: "+998 93 123 45 67"
  }
];

export const seedRestaurants = async () => {
    console.log("Ma'lumotlar bazasiga o'zbek restoranlarini qo'shish boshlandi...");
    try {
        const restaurantsCol = collection(db, "restaurants");
        for (const res of uzbRestaurants) {
            await addDoc(restaurantsCol, res);
            console.log(`Qo'shildi: ${res.name}`);
        }
        console.log("Muvaffaqiyatli yakunlandi!");
    } catch (error) {
        console.error("Xatolik:", error);
    }
};
