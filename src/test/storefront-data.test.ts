import { describe, expect, it } from "vitest";

import {
  calculateSubtotal,
  calculateOrderTotal,
  brandMarks,
  categories,
  categoryImages,
  countItems,
  deliveryFee,
  deliveryLocations,
  logoUrl,
  products,
  promotions,
  requiresAgeConfirmation,
} from "@/lib/storefront-data";

describe("Hustler storefront shopping rules", () => {
  it("requires age confirmation before a cigar can be browsed or added", () => {
    const cigar = products.find((product) => product.category === "Cigars & spirits");
    const grocery = products.find((product) => product.category !== "Cigars & spirits");

    if (!cigar || !grocery)
      throw new Error("The sample assortment must include cigars and groceries.");
    expect(requiresAgeConfirmation(cigar, false)).toBe(true);
    expect(requiresAgeConfirmation(cigar, true)).toBe(false);
    expect(requiresAgeConfirmation(grocery, false)).toBe(false);
  });

  it("offers the two Mombasa branches named for this storefront", () => {
    expect(deliveryLocations).toEqual(["Bamburi Fisheries", "Kiembeni"]);
  });

  it("uses local image files for the logo, products, promotions and category tiles", () => {
    const imagePaths = [
      logoUrl,
      ...products.map((product) => product.img),
      ...promotions.map((promotion) => promotion.src),
      ...brandMarks.map((brand) => brand.src),
      ...Object.values(categoryImages).map((image) => image.src),
    ];

    expect(Object.keys(categoryImages)).toEqual(categories.slice(1).map(({ name }) => name));
    expect(imagePaths.length).toBeGreaterThan(0);
    expect(imagePaths.every((path) => path.length > 0 && !/^https?:\/\//i.test(path))).toBe(true);
  });

  it("calculates the displayed basket subtotal and item count", () => {
    const milk = products.find((product) => product.id === "ilara-milk");
    const spread = products.find((product) => product.id === "blue-band-original");
    if (!milk || !spread)
      throw new Error("The sample assortment must include milk and Blue Band spread.");
    const items = [milk, spread];
    const quantities = { "ilara-milk": 2, "blue-band-original": 1 };

    expect(calculateSubtotal(items, quantities)).toBe(323);
    expect(countItems(quantities)).toBe(3);
    expect(deliveryFee).toBe(150);
    expect(calculateOrderTotal(323)).toBe(473);
    expect(calculateOrderTotal(0)).toBe(0);
  });
});
