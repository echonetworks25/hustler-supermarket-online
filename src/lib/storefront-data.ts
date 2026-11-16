import logoAsset from "@/assets/brand/hustler-logo-source.png.asset.json";
import bioPromoAsset from "@/assets/brand/bio-yoghurt-promo.jpg.asset.json";
import blueBandPromoAsset from "@/assets/brand/blue-band-promo.jpg.asset.json";
import colgatePromoAsset from "@/assets/brand/colgate-promo.jpg.asset.json";
import niveaPromoAsset from "@/assets/brand/nivea-promo.jpg.asset.json";
import bioLogoAsset from "@/assets/brand/bio-logo.jpg.asset.json";
import nescafeLogoAsset from "@/assets/brand/nescafe-logo.png.asset.json";
import pepsodentLogoAsset from "@/assets/brand/pepsodent-logo.jpg.asset.json";
import sunlightLogoAsset from "@/assets/brand/sunlight-logo.jpg.asset.json";
import sunriseLogoAsset from "@/assets/brand/sunrise-logo.png.asset.json";
import dettolLogoAsset from "@/assets/brand/dettol-logo.jpg.asset.json";
import vimLogoAsset from "@/assets/brand/vim-logo.jpg.asset.json";
import produceAsset from "@/assets/products/produce.jpg.asset.json";
import greengrocerAsset from "@/assets/products/greengrocer.jpg.asset.json";
import coffeeAsset from "@/assets/products/nescafe-classic.jpg.asset.json";
import waterAsset from "@/assets/products/sidi-ali-water.jpg.asset.json";
import riceAsset from "@/assets/products/sunrice-basmati.jpg.asset.json";
import freshMarketAsset from "@/assets/products/fresh-market.jpg.asset.json";
import cigarProductAsset from "@/assets/products/leka-cigar.jpg.asset.json";
import ilaraMilkAsset from "@/assets/products/local/ilara-milk.png.asset.json";
import bioYoghurtAsset from "@/assets/products/local/bio-yoghurt.png.asset.json";
import blueBand250Asset from "@/assets/products/local/blue-band-250g.png.asset.json";
import sunlightSoapAsset from "@/assets/products/local/sunlight-soap.png.asset.json";
import ufutaOilAsset from "@/assets/products/local/rina-oil.png.asset.json";
import pampersAsset from "@/assets/products/local/pampers-diapers.png.asset.json";
import hurricaneAsset from "@/assets/products/local/hurricane-toilet-cleaner.png.asset.json";
import popcornAsset from "@/assets/products/local/popcorn.png.asset.json";
import fantaAsset from "@/assets/products/local/fanta.png.asset.json";
import pepsodent150Asset from "@/assets/products/local/pepsodent-cavity-fighter-150g.jpg.asset.json";

function assetUrl(asset: { url?: string }): string {
  return asset.url ?? "";
}

export const logoUrl = assetUrl(logoAsset);

export const categories = [
  { name: "All groceries", icon: "basket" },
  { name: "Fresh food", icon: "leaf" },
  { name: "Food cupboard", icon: "basket" },
  { name: "Drinks", icon: "cup" },
  { name: "Personal care", icon: "sparkles" },
  { name: "Home care", icon: "home" },
  { name: "Baby & kids", icon: "baby" },
  { name: "Cigars & spirits", icon: "glass" },
] as const;

export const deliveryLocations = ["Bamburi Fisheries", "Kiembeni"] as const;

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
    img: assetUrl(cigarProductAsset),
    description: "A sample cigar listing for the Cigars & spirits section.",
  },
  {
    id: "ilara-milk",
    name: "Ilara Fresh Whole Milk",
    brand: "Ilara",
    category: "Drinks",
    amount: "500 ml",
    price: 74,
    img: assetUrl(ilaraMilkAsset),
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
    img: assetUrl(blueBand250Asset),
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
    img: assetUrl(bioYoghurtAsset),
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
    img: assetUrl(riceAsset),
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
    img: assetUrl(coffeeAsset),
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
    img: assetUrl(waterAsset),
    description: "Still drinking water for the home or on the go.",
  },
  {
    id: "sunlight-long-bar-soap",
    name: "Sunlight Long Bar Soap",
    brand: "Sunlight",
    category: "Personal care",
    amount: "700 g",
    price: 145,
    img: assetUrl(sunlightSoapAsset),
    description: "A multipurpose long bar soap for everyday laundry.",
  },
  {
    id: "pepsodent-toothpaste",
    name: "Pepsodent Cavity Fighter",
    brand: "Pepsodent",
    category: "Personal care",
    amount: "150 g",
    price: 220,
    img: assetUrl(pepsodent150Asset),
    description: "Daily toothpaste for a fresh, clean feeling.",
  },
  {
    id: "fresh-produce-selection",
    name: "Market Fresh Produce",
    brand: "Market fresh",
    category: "Fresh food",
    amount: "Seasonal selection",
    price: 180,
    img: assetUrl(produceAsset),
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
    img: assetUrl(greengrocerAsset),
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
    img: assetUrl(freshMarketAsset),
    description: "A colourful bowl made with fresh market ingredients.",
  },
  {
    id: "ufuta-cooking-oil",
    name: "Ufuta Cooking Oil",
    brand: "Ufuta",
    category: "Food cupboard",
    amount: "2 L",
    price: 590,
    img: assetUrl(ufutaOilAsset),
    description: "Everyday cooking oil for home meals.",
  },
  {
    id: "fanta-orange",
    name: "Fanta Orange Soda",
    brand: "Fanta",
    category: "Drinks",
    amount: "2 L",
    price: 160,
    img: assetUrl(fantaAsset),
    description: "A chilled orange soft drink for sharing.",
  },
  {
    id: "pampers-diapers",
    name: "Nipnap Baby Diapers, Large",
    brand: "Nipnap",
    category: "Baby & kids",
    amount: "40 pieces",
    price: 950,
    img: assetUrl(pampersAsset),
    description: "Everyday baby diapers with a soft, absorbent fit.",
  },
  {
    id: "hurricane-toilet-cleaner",
    name: "Hurricane Pine Toilet Cleaner",
    brand: "Hurricane",
    category: "Home care",
    amount: "500 ml",
    price: 220,
    img: assetUrl(hurricaneAsset),
    description: "Pine-scented toilet cleaner for the home.",
  },
  {
    id: "floydiez-popcorn",
    name: "Floydeez Caramel Popcorn",
    brand: "Floydeez",
    category: "Food cupboard",
    amount: "60 g",
    price: 100,
    img: assetUrl(popcornAsset),
    description: "Caramel popcorn for a quick sweet snack.",
  },
];

export const promotions = [
  {
    name: "Bio yoghurt",
    src: assetUrl(bioPromoAsset),
    className: "promo-bio",
    alt: "Bio yoghurt promotional artwork",
  },
  {
    name: "Blue Band",
    src: assetUrl(blueBandPromoAsset),
    className: "promo-blueband",
    alt: "Blue Band promotional artwork",
  },
  {
    name: "Care at home",
    src: assetUrl(niveaPromoAsset),
    className: "promo-care",
    alt: "Care at home promotional artwork",
  },
  {
    name: "Colgate",
    src: assetUrl(colgatePromoAsset),
    className: "promo-colgate",
    alt: "Colgate promotional artwork",
  },
];

export const brandMarks = [
  { name: "Bio", src: assetUrl(bioLogoAsset) },
  { name: "Nescafé", src: assetUrl(nescafeLogoAsset) },
  { name: "Pepsodent", src: assetUrl(pepsodentLogoAsset) },
  { name: "Sunlight", src: assetUrl(sunlightLogoAsset) },
  { name: "Sunrice", src: assetUrl(sunriseLogoAsset) },
  { name: "Dettol", src: assetUrl(dettolLogoAsset) },
  { name: "Vim", src: assetUrl(vimLogoAsset) },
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
