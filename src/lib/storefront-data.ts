import logoAsset from "@/assets/brand/hustler-logo-source.png";
import bioPromoAsset from "@/assets/brand/bio-yoghurt-promo.png";
import blueBandPromoAsset from "@/assets/brand/blue-band-promo.jpg";
import colgatePromoAsset from "@/assets/brand/colgate-promo.jpg";
import niveaPromoAsset from "@/assets/brand/nivea-promo.jpg";
import bioLogoAsset from "@/assets/brand/bio-logo.jpg";
import nescafeLogoAsset from "@/assets/brand/nescafe-logo.png";
import pepsodentLogoAsset from "@/assets/brand/pepsodent-logo.jpg";
import sunlightLogoAsset from "@/assets/brand/sunlight-logo.jpg";
import sunriseLogoAsset from "@/assets/brand/sunrise-logo.png";
import dettolLogoAsset from "@/assets/brand/dettol-logo.jpg";
import vimLogoAsset from "@/assets/brand/vim-logo.jpg";
import produceAsset from "@/assets/products/produce.jpg";
import greengrocerAsset from "@/assets/products/greengrocer.jpg";
import coffeeAsset from "@/assets/products/nescafe-classic.jpg";
import waterAsset from "@/assets/products/sidi-ali-water.jpg";
import riceAsset from "@/assets/products/sunrice-basmati.jpg";
import marketGroceriesAsset from "@/assets/products/market-groceries.jpg";
import freshMarketAsset from "@/assets/products/fresh-market.jpg";
import cigarProductAsset from "@/assets/products/leka-cigar.jpg";
import ilaraMilkAsset from "@/assets/products/local/ilara-milk.png";
import bioYoghurtAsset from "@/assets/products/local/bio-yoghurt.png";
import blueBand250Asset from "@/assets/products/local/blue-band-250g.png";
import sunlightSoapAsset from "@/assets/products/local/sunlight-soap.png";
import ufutaOilAsset from "@/assets/products/local/rina-oil.png";
import pampersAsset from "@/assets/products/local/pampers-diapers.png";
import hurricaneAsset from "@/assets/products/local/hurricane-toilet-cleaner.png";
import popcornAsset from "@/assets/products/local/popcorn.png";
import fantaAsset from "@/assets/products/local/fanta.png";
import pepsodent150Asset from "@/assets/products/local/pepsodent-cavity-fighter-150g.jpg";

export const logoUrl = logoAsset;

export const categories = [
  { name: "All groceries", icon: "basket" },
  { name: "Fresh food", icon: "leafy-green" },
  { name: "Food cupboard", icon: "basket" },
  { name: "Drinks", icon: "cup" },
  { name: "Personal care", icon: "hand-heart" },
  { name: "Home care", icon: "home" },
  { name: "Baby & kids", icon: "baby" },
  { name: "Cigars & spirits", icon: "glass" },
] as const;

export const deliveryLocations = ["Bamburi Fisheries", "Kiembeni"] as const;

export const categoryImages: Record<string, { src: string; alt: string }> = {
  "Fresh food": { src: produceAsset, alt: "Fresh produce on a market display" },
  "Food cupboard": { src: marketGroceriesAsset, alt: "Shelves of packaged groceries" },
  Drinks: { src: fantaAsset, alt: "Fanta Orange soft drink" },
  "Personal care": { src: pepsodent150Asset, alt: "Pepsodent Cavity Fighter toothpaste" },
  "Home care": { src: hurricaneAsset, alt: "Hurricane household cleaning product" },
  "Baby & kids": { src: pampersAsset, alt: "Nipnap baby diapers" },
  "Cigars & spirits": { src: cigarProductAsset, alt: "Leka cigar" },
};

export type ShopProduct = {
  id: string;
  name: string;
  brand: string;
  category: string;
  amount: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  img: string;
  origin?: string;
  description: string;
};

export const products: ShopProduct[] = [
  {
    id: "leka-cigar",
    name: "Leka Cigar",
    brand: "Leka",
    category: "Cigars & spirits",
    amount: "Each",
    price: 180,
    badge: "18+ only",
    img: cigarProductAsset,
    description: "A sample cigar listing for the Cigars & spirits section.",
  },
  {
    id: "ilara-milk",
    name: "Ilara Fresh Whole Milk",
    brand: "Ilara",
    category: "Drinks",
    amount: "500 ml",
    price: 74,
    img: ilaraMilkAsset,
    origin: "Made in Kenya",
    description: "Fresh whole milk in a handy 500 ml pouch.",
  },
  {
    id: "blue-band-original",
    name: "Blue Band Original",
    brand: "Blue Band",
    category: "Food cupboard",
    amount: "250 g",
    price: 175,
    oldPrice: 199,
    badge: "Save KES 24",
    img: blueBand250Asset,
    origin: "Easy spread",
    description: "A familiar family favourite for breakfast, baking and snacks.",
  },
  {
    id: "bio-strawberry-yoghurt",
    name: "Bio Strawberry Yoghurt",
    brand: "Bio",
    category: "Fresh food",
    amount: "150 ml",
    price: 135,
    img: bioYoghurtAsset,
    origin: "Keep refrigerated",
    description: "A small, creamy strawberry yoghurt for an easy snack.",
  },
  {
    id: "pearl-basmati-rice",
    name: "Sunrice Basmati Rice",
    brand: "Sunrice",
    category: "Food cupboard",
    amount: "2 kg",
    price: 649,
    img: riceAsset,
    origin: "Aromatic basmati",
    description: "Long-grain basmati rice for everyday meals and special suppers.",
  },
  {
    id: "nescafe-classic",
    name: "Nescafé Classic Coffee",
    brand: "Nescafé",
    category: "Drinks",
    amount: "100 g",
    price: 590,
    oldPrice: 650,
    badge: "Popular",
    img: coffeeAsset,
    origin: "Instant coffee",
    description: "A bold, familiar coffee, ready in a cup.",
  },
  {
    id: "sidi-ali-water",
    name: "Sidi Ali Drinking Water",
    brand: "Sidi Ali",
    category: "Drinks",
    amount: "1.5 L",
    price: 95,
    img: waterAsset,
    description: "Still drinking water for the home or on the go.",
  },
  {
    id: "sunlight-long-bar-soap",
    name: "Sunlight Long Bar Soap",
    brand: "Sunlight",
    category: "Personal care",
    amount: "700 g",
    price: 145,
    img: sunlightSoapAsset,
    description: "A multipurpose long bar soap for everyday laundry.",
  },
  {
    id: "pepsodent-toothpaste",
    name: "Pepsodent Cavity Fighter",
    brand: "Pepsodent",
    category: "Personal care",
    amount: "150 g",
    price: 220,
    img: pepsodent150Asset,
    description: "Daily toothpaste for a fresh, clean feeling.",
  },
  {
    id: "fresh-produce-selection",
    name: "Market Fresh Produce",
    brand: "Market fresh",
    category: "Fresh food",
    amount: "Seasonal selection",
    price: 180,
    img: produceAsset,
    origin: "Fresh produce",
    description: "A colourful selection of fresh fruit and vegetables.",
  },
  {
    id: "fresh-vegetables",
    name: "Fresh Market Vegetables",
    brand: "Market fresh",
    category: "Fresh food",
    amount: "Fresh ingredients",
    price: 240,
    img: greengrocerAsset,
    origin: "Fresh produce",
    description: "A fresh market selection for the kitchen.",
  },
  {
    id: "market-fresh-bowl",
    name: "Fresh Market Bowl",
    brand: "Market fresh",
    category: "Fresh food",
    amount: "Ready to serve",
    price: 60,
    img: freshMarketAsset,
    description: "A colourful bowl made with fresh market ingredients.",
  },
  {
    id: "ufuta-cooking-oil",
    name: "Ufuta Cooking Oil",
    brand: "Ufuta",
    category: "Food cupboard",
    amount: "2 L",
    price: 590,
    img: ufutaOilAsset,
    description: "Everyday cooking oil for home meals.",
  },
  {
    id: "fanta-orange",
    name: "Fanta Orange Soda",
    brand: "Fanta",
    category: "Drinks",
    amount: "2 L",
    price: 160,
    img: fantaAsset,
    description: "A chilled orange soft drink for sharing.",
  },
  {
    id: "pampers-diapers",
    name: "Nipnap Baby Diapers, Large",
    brand: "Nipnap",
    category: "Baby & kids",
    amount: "40 pieces",
    price: 950,
    img: pampersAsset,
    description: "Everyday baby diapers with a soft, absorbent fit.",
  },
  {
    id: "hurricane-toilet-cleaner",
    name: "Hurricane Pine Toilet Cleaner",
    brand: "Hurricane",
    category: "Home care",
    amount: "500 ml",
    price: 220,
    img: hurricaneAsset,
    description: "Pine-scented toilet cleaner for the home.",
  },
  {
    id: "floydiez-popcorn",
    name: "Floydeez Caramel Popcorn",
    brand: "Floydeez",
    category: "Food cupboard",
    amount: "60 g",
    price: 100,
    img: popcornAsset,
    description: "Caramel popcorn for a quick sweet snack.",
  },
];

export const promotions = [
  {
    name: "Bio yoghurt",
    src: bioPromoAsset,
    className: "promo-bio",
    alt: "Bio yoghurt promotional artwork",
  },
  {
    name: "Blue Band",
    src: blueBandPromoAsset,
    className: "promo-blueband",
    alt: "Blue Band promotional artwork",
  },
  {
    name: "Care at home",
    src: niveaPromoAsset,
    className: "promo-care",
    alt: "Care at home promotional artwork",
  },
  {
    name: "Colgate",
    src: colgatePromoAsset,
    className: "promo-colgate",
    alt: "Colgate promotional artwork",
  },
];

export const brandMarks = [
  { name: "Bio", src: bioLogoAsset },
  { name: "Nescafé", src: nescafeLogoAsset },
  { name: "Pepsodent", src: pepsodentLogoAsset },
  { name: "Sunlight", src: sunlightLogoAsset },
  { name: "Sunrice", src: sunriseLogoAsset },
  { name: "Dettol", src: dettolLogoAsset },
  { name: "Vim", src: vimLogoAsset },
];

export const productPrice = (price: number) => `KES ${price.toLocaleString("en-KE")}`;
export const deliveryFee = 150;

export function calculateOrderTotal(subtotal: number, fee = deliveryFee) {
  return subtotal + (subtotal > 0 ? fee : 0);
}

export function calculateSubtotal(items: ShopProduct[], quantities: Record<string, number>) {
  return items.reduce((sum, item) => sum + item.price * (quantities[item.id] ?? 0), 0);
}

export function countItems(quantities: Record<string, number>) {
  return Object.values(quantities).reduce((total, quantity) => total + quantity, 0);
}

export function requiresAgeConfirmation(product: ShopProduct, ageVerified: boolean) {
  return product.category === "Cigars & spirits" && !ageVerified;
}
