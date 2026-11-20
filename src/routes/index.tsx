import { useEffect, useMemo, useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Baby,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  CookingPot,
  Heart,
  HandHeart,
  House,
  LeafyGreen,
  MapPin,
  Menu,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBasket,
  ShoppingCart,
  Store,
  UserRound,
  WalletCards,
  Wine,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import cigarPromo from "@/assets/cigar-promo.jpg";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Choice } from "@/lib/consent";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import {
  brandMarks,
  calculateSubtotal,
  calculateOrderTotal,
  categories,
  countItems,
  categoryImages,
  deliveryFee,
  deliveryLocations,
  logoUrl,
  productPrice,
  products,
  promotions,
  requiresAgeConfirmation,
  type ShopProduct,
} from "@/lib/storefront-data";

type ActiveDialog =
  "product" | "checkout" | "login" | "delivery" | "cookieSettings" | "ageGate" | "privacy" | null;
type CheckoutStep = "details" | "payment" | "done";
type PaymentMethod = "mpesa" | "card" | "delivery";
type SortOrder = "featured" | "price-low" | "price-high";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Hustler Supermarket | Groceries delivered in Mombasa" },
      {
        name: "description",
        content:
          "Shop groceries and everyday essentials from Hustler Supermarket in Mombasa. A storefront concept for Bamburi Fisheries and Kiembeni.",
      },
      { property: "og:title", content: "Hustler Supermarket | Shop Mombasa" },
      {
        property: "og:description",
        content: "Everyday groceries, fresh finds and household favourites in Mombasa.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HustlerStorefront,
});

const IconByName: Record<string, typeof ShoppingBasket> = {
  basket: ShoppingBasket,
  "leafy-green": LeafyGreen,
  cup: CookingPot,
  "hand-heart": HandHeart,
  home: House,
  baby: Baby,
  glass: Wine,
};

function HustlerStorefront() {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [selectedProduct, setSelectedProduct] = useState<ShopProduct | null>(null);
  const [ageGateProduct, setAgeGateProduct] = useState<ShopProduct | null>(null);
  const [ageConfirmed, setAgeConfirmed] = useState(false);
  const [ageVerified, setAgeVerified] = useState(false);
  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All groceries");
  const [sortOrder, setSortOrder] = useState<SortOrder>("featured");
  const [slide, setSlide] = useState(0);
  const [deliveryLocation, setDeliveryLocation] = useState<string>(deliveryLocations[0]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>("details");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("mpesa");
  const [checkoutError, setCheckoutError] = useState("");
  const [signInMessage, setSignInMessage] = useState("");
  const [cookieBanner, setCookieBanner] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState<Choice>("denied");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [deliveryWindow, setDeliveryWindow] = useState("As soon as possible");
  const cookieBannerRef = useRef<HTMLDivElement>(null);

  const cartProducts = useMemo(
    () => products.filter((product) => (quantities[product.id] ?? 0) > 0),
    [quantities],
  );
  const cartCount = countItems(quantities);
  const subtotal = calculateSubtotal(cartProducts, quantities);
  const total = calculateOrderTotal(subtotal);
  const activePromotion = promotions[slide];
  const filteredProducts = useMemo(() => {
    const search = query.trim().toLocaleLowerCase();
    const matchingProducts = products.filter((product) => {
      const categoryMatches =
        activeCategory === "All groceries" || product.category === activeCategory;
      const searchMatches =
        !search ||
        `${product.name} ${product.brand} ${product.category}`.toLocaleLowerCase().includes(search);
      return categoryMatches && searchMatches;
    });
    if (sortOrder === "price-low") return [...matchingProducts].sort((a, b) => a.price - b.price);
    if (sortOrder === "price-high") return [...matchingProducts].sort((a, b) => b.price - a.price);
    return matchingProducts;
  }, [activeCategory, query, sortOrder]);

  useEffect(() => {
    let mounted = true;
    const checkForBanner = async () => {
      const show = await needsAnswer(["analytics"]);
      if (mounted && show) setCookieBanner(true);
    };
    void checkForBanner();
    const removeListener = onConsentChange(() => {
      setAnalyticsChoice(readChoice("analytics") ?? "denied");
      setCookieBanner(false);
    });
    setAnalyticsChoice(readChoice("analytics") ?? "denied");
    return () => {
      mounted = false;
      removeListener();
    };
  }, []);

  useEffect(() => {
    if (cookieBanner) cookieBannerRef.current?.focus();
  }, [cookieBanner]);

  const addItem = (product: ShopProduct, count = 1) => {
    if (requiresAgeConfirmation(product, ageVerified)) {
      setAgeGateProduct(product);
      setAgeConfirmed(false);
      setActiveDialog("ageGate");
      return;
    }
    setQuantities((current) => ({ ...current, [product.id]: (current[product.id] ?? 0) + count }));
  };

  const setItemCount = (product: ShopProduct, count: number) => {
    setQuantities((current) => {
      const next = { ...current };
      if (count < 1) delete next[product.id];
      else next[product.id] = count;
      return next;
    });
  };

  const openProduct = (product: ShopProduct) => {
    if (requiresAgeConfirmation(product, ageVerified)) {
      setAgeGateProduct(product);
      setAgeConfirmed(false);
      setActiveDialog("ageGate");
      return;
    }
    setSelectedProduct(product);
    setActiveDialog("product");
  };

  const openCheckout = () => {
    if (cartCount === 0) return;
    setCheckoutStep("details");
    setCheckoutError("");
    setCartOpen(false);
    setActiveDialog("checkout");
  };

  const saveCookieChoice = (choice: Choice) => {
    saveChoices({ analytics: choice });
    setAnalyticsChoice(choice);
    setCookieBanner(false);
    setActiveDialog(null);
  };

  const continueToPayment = () => {
    if (!contactName.trim() || !contactPhone.trim() || !deliveryAddress.trim()) {
      setCheckoutError("Add your name, phone number and delivery address to continue.");
      return;
    }
    setCheckoutError("");
    setCheckoutStep("payment");
  };

  const chooseCategory = (name: string) => {
    setActiveCategory(name);
    setMobileMenuOpen(false);
    requestAnimationFrame(() => {
      document
        .getElementById("shop-products")
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rotation = window.setInterval(() => {
      setSlide((current) => (current + 1) % promotions.length);
    }, 6000);
    return () => window.clearInterval(rotation);
  }, []);

  return (
    <main className="storefront-shell">
      <div className="store-utility">
        <div className="store-page-width utility-row">
          <p>
            <Clock3 aria-hidden="true" /> Your neighbourhood shop, just a tap away
          </p>
          <div className="utility-links">
            <span>
              <MapPin aria-hidden="true" /> Mombasa, Kenya
            </span>
            <button type="button" onClick={() => setActiveDialog("delivery")}>
              Delivery information
            </button>
          </div>
        </div>
      </div>

      <header className="store-header">
        <div className="store-page-width header-main">
          <a className="brand-lockup" href="#top" aria-label="Hustler Supermarket home">
            <span className="brand-logo-wrap">
              <img src={logoUrl} alt="Hustler Supermarket cart logo" />
            </span>
            <span className="brand-name">
              <strong>Hustler</strong>
              <small>SUPERMARKET</small>
            </span>
          </a>

          <SearchInput
            query={query}
            onChange={(value) => {
              setQuery(value);
              if (activeCategory !== "All groceries") setActiveCategory("All groceries");
            }}
          />

          <div className="header-actions">
            <Button
              variant="ghost"
              className="delivery-pick"
              onClick={() => setActiveDialog("delivery")}
            >
              <MapPin aria-hidden="true" />
              <span>
                <small>Deliver to</small>
                <strong>{deliveryLocation}</strong>
              </span>
              <ChevronDown aria-hidden="true" />
            </Button>
            <Button
              variant="ghost"
              className="account-action"
              onClick={() => setActiveDialog("login")}
            >
              <UserRound aria-hidden="true" />
              <span>Sign in</span>
            </Button>
            <Button
              variant="default"
              className="cart-action"
              onClick={() => setCartOpen(true)}
              aria-label={`Open cart, ${cartCount} items`}
            >
              <ShoppingBasket aria-hidden="true" />
              <span>Cart</span>
              <b>{cartCount}</b>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu-toggle"
              aria-label="Open menu"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
        <div className="store-page-width search-mobile-row">
          <SearchInput
            query={query}
            onChange={(value) => {
              setQuery(value);
              if (activeCategory !== "All groceries") setActiveCategory("All groceries");
            }}
          />
        </div>
        <nav
          className={`store-page-width category-navigation ${mobileMenuOpen ? "is-open" : ""}`}
          aria-label="Shop departments"
        >
          <Button
            variant="default"
            className="all-categories"
            onClick={() => chooseCategory("All groceries")}
          >
            <ShoppingBasket aria-hidden="true" /> All departments
          </Button>
          {categories.slice(1).map((category) => {
            const Icon = IconByName[category.icon] ?? ShoppingBasket;
            return (
              <Button
                key={category.name}
                variant="ghost"
                className={
                  activeCategory === category.name
                    ? "category-link category-active"
                    : "category-link"
                }
                onClick={() => chooseCategory(category.name)}
              >
                <Icon aria-hidden="true" />
                {category.name}
              </Button>
            );
          })}
        </nav>
      </header>

      <div className="store-page-width storefront-content" id="top">
        <div className="store-crumb">
          <span>Shop online</span>
          <ChevronRight aria-hidden="true" />
          <span>Mombasa</span>
        </div>

        {activePromotion && (
          <section className="featured-promo" aria-label={`${activePromotion.name} promotion`}>
            <img
              key={activePromotion.name}
              src={activePromotion.src}
              alt={activePromotion.alt}
              fetchPriority="high"
            />
          </section>
        )}

        <div className="store-promises" aria-label="Store details">
          <button type="button" onClick={() => setActiveDialog("delivery")}>
            <span className="promise-icon">
              <MapPin />
            </span>
            <span>
              <strong>Neighbourhood delivery</strong>
              <small>Bamburi Fisheries or Kiembeni</small>
            </span>
            <ChevronRight />
          </button>
          <div>
            <span className="promise-icon">
              <ShoppingBasket />
            </span>
            <span>
              <strong>Everyday essentials</strong>
              <small>Pick up where you left off</small>
            </span>
          </div>
          <div>
            <span className="promise-icon">
              <ShieldCheck />
            </span>
            <span>
              <strong>Easy, familiar checkout</strong>
              <small>Choose how you’d like to pay</small>
            </span>
          </div>
        </div>

        <section className="shop-by-category" aria-labelledby="categories-heading">
          <div className="section-heading category-heading">
            <div>
              <span className="eyebrow">Find your aisle</span>
              <h2 id="categories-heading">Shop by category</h2>
            </div>
            <Button
              variant="link"
              className="view-all-link"
              onClick={() => chooseCategory("All groceries")}
            >
              All groceries <ArrowRight aria-hidden="true" />
            </Button>
          </div>
          <div className="category-tiles">
            {categories.slice(1).map((category) => {
              const image = categoryImages[category.name];
              return (
                <button
                  className="category-tile"
                  key={category.name}
                  type="button"
                  onClick={() => chooseCategory(category.name)}
                >
                  <img
                    src={image?.src ?? logoUrl}
                    alt={image?.alt ?? category.name}
                    loading="lazy"
                  />
                  <span className="category-tile-shade" aria-hidden="true" />
                  <strong>{category.name}</strong>
                  <ChevronRight aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </section>

        <section className="product-shelf popular-shelf" aria-labelledby="popular-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Everyday favourites</span>
              <h2 id="popular-title">Popular in your basket</h2>
            </div>
            <div className="shelf-arrows">
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll products left"
                onClick={() =>
                  document
                    .getElementById("popular-products")
                    ?.scrollBy({ left: -360, behavior: "smooth" })
                }
              >
                <ChevronLeft />
              </Button>
              <Button
                variant="outline"
                size="icon"
                aria-label="Scroll products right"
                onClick={() =>
                  document
                    .getElementById("popular-products")
                    ?.scrollBy({ left: 360, behavior: "smooth" })
                }
              >
                <ChevronRight />
              </Button>
            </div>
          </div>
          <div className="product-rail" id="popular-products">
            {products
              .filter((product) => product.category !== "Cigars & spirits")
              .slice(0, 8)
              .map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={quantities[product.id] ?? 0}
                  onOpen={openProduct}
                  onAdd={addItem}
                  onQuantity={setItemCount}
                />
              ))}
          </div>
        </section>

        <section className="brand-shelf" aria-labelledby="brand-title">
          <div className="section-heading brand-heading">
            <div>
              <span className="eyebrow">Names you know</span>
              <h2 id="brand-title">Shop by brand</h2>
            </div>
          </div>
          <div className="brand-list">
            {brandMarks.map((brand) => (
              <button
                className="brand-mark"
                type="button"
                key={brand.name}
                onClick={() => {
                  setQuery(brand.name);
                  setActiveCategory("All groceries");
                }}
                aria-label={`Search ${brand.name}`}
              >
                <img loading="lazy" src={brand.src} alt={brand.name} />
              </button>
            ))}
          </div>
        </section>

        {activeCategory === "All groceries" && !query && (
          <div className="category-product-shelves" aria-label="Shop every department">
            {categories.slice(1).map((category) => {
              const image = categoryImages[category.name];
              const categoryProducts = products
                .filter((product) => product.category === category.name)
                .slice(0, 4);
              return (
                <section
                  className="category-product-shelf"
                  key={category.name}
                  aria-labelledby={`shelf-${category.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}
                >
                  <div className="category-feature">
                    <img
                      src={image?.src ?? logoUrl}
                      alt={image?.alt ?? category.name}
                      loading="lazy"
                    />
                    <span className="category-feature-shade" aria-hidden="true" />
                    <div className="category-feature-copy">
                      <span className="eyebrow">Shop the aisle</span>
                      <h2 id={`shelf-${category.name.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`}>
                        {category.name}
                      </h2>
                      <Button
                        variant="secondary"
                        className="category-view-more"
                        onClick={() => chooseCategory(category.name)}
                      >
                        View more <ArrowRight aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                  <div className="category-product-rail">
                    {categoryProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        product={product}
                        quantity={quantities[product.id] ?? 0}
                        onOpen={openProduct}
                        onAdd={addItem}
                        onQuantity={setItemCount}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}

        <section
          className={`product-shelf ${query || activeCategory !== "All groceries" ? "product-list-active" : "product-list-idle"}`}
          id="shop-products"
          aria-labelledby="shop-title"
        >
          <div className="section-heading product-list-heading">
            <div>
              <span className="eyebrow">A little of everything</span>
              <h2 id="shop-title">
                {query
                  ? `Results for “${query}”`
                  : activeCategory === "All groceries"
                    ? "Fresh finds & cupboard staples"
                    : activeCategory}
              </h2>
            </div>
            <label className="sort-select">
              <span>Sort</span>
              <select
                aria-label="Sort products"
                value={sortOrder}
                onChange={(event) => setSortOrder(event.target.value as SortOrder)}
              >
                <option value="featured">Featured</option>
                <option value="price-low">Price: low to high</option>
                <option value="price-high">Price: high to low</option>
              </select>
              <ChevronDown aria-hidden="true" />
            </label>
          </div>
          {filteredProducts.length ? (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantity={quantities[product.id] ?? 0}
                  onOpen={openProduct}
                  onAdd={addItem}
                  onQuantity={setItemCount}
                />
              ))}
            </div>
          ) : (
            <div className="empty-products">
              <Search />
              <h3>Nothing found just yet</h3>
              <p>Try another search or browse all groceries.</p>
              <Button
                variant="default"
                onClick={() => {
                  setQuery("");
                  setActiveCategory("All groceries");
                }}
              >
                Browse all groceries
              </Button>
            </div>
          )}
        </section>

        <section className="cigar-promo" aria-label="Cigars and spirits">
          <CigarBanner onShop={() => chooseCategory("Cigars & spirits")} />
        </section>

        <section className="campaign-grid" aria-label="More in store">
          {promotions.slice(1).map((promo) => (
            <button
              type="button"
              className={`campaign-tile ${promo.className}`}
              key={promo.name}
              onClick={() => {
                setQuery("");
                setActiveCategory("All groceries");
                document.getElementById("shop-products")?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              <img loading="lazy" src={promo.src} alt={promo.alt} />
            </button>
          ))}
        </section>
      </div>

      <footer className="store-footer">
        <div className="store-page-width footer-main">
          <div className="footer-brand">
            <a className="brand-lockup brand-lockup-footer" href="#top">
              <span className="brand-logo-wrap">
                <img src={logoUrl} alt="" />
              </span>
              <span className="brand-name">
                <strong>Hustler</strong>
                <small>SUPERMARKET</small>
              </span>
            </a>
            <p>Your neighbourhood shop in Mombasa.</p>
          </div>
          <div className="footer-column">
            <strong>Shop</strong>
            <button type="button" onClick={() => chooseCategory("Fresh food")}>
              Fresh food
            </button>
            <button type="button" onClick={() => chooseCategory("Food cupboard")}>
              Food cupboard
            </button>
            <button type="button" onClick={() => chooseCategory("Personal care")}>
              Personal care
            </button>
          </div>
          <div className="footer-column">
            <strong>Need a hand?</strong>
            <button type="button" onClick={() => setActiveDialog("delivery")}>
              Delivery information
            </button>
            <button type="button" onClick={() => setActiveDialog("login")}>
              Sign in
            </button>
            <button type="button" onClick={() => setActiveDialog("delivery")}>
              Our stores
            </button>
          </div>
          <div className="footer-column">
            <strong>Account</strong>
            <button type="button" onClick={() => setCartOpen(true)}>
              Your basket
            </button>
            <button type="button" onClick={() => setActiveDialog("cookieSettings")}>
              Cookie settings
            </button>
            <button type="button" onClick={() => setActiveDialog("privacy")}>
              Privacy notice
            </button>
          </div>
        </div>
        <div className="store-page-width footer-bottom">
          <span>© Hustler Supermarket</span>
          <span>Storefront design preview</span>
          <span>Prices and checkout are for demonstration</span>
        </div>
      </footer>

      <div className="mobile-bottom-nav" aria-label="Quick navigation">
        <Button
          variant="ghost"
          className="mobile-nav-active"
          onClick={() => {
            setActiveCategory("All groceries");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <Store />
          <span>Shop</span>
        </Button>
        <Button variant="ghost" onClick={() => setMobileMenuOpen((open) => !open)}>
          <Menu />
          <span>Categories</span>
        </Button>
        <Button variant="ghost" onClick={() => setActiveDialog("login")}>
          <UserRound />
          <span>Account</span>
        </Button>
        <Button variant="ghost" onClick={() => setCartOpen(true)}>
          <ShoppingCart />
          <span>Basket{cartCount > 0 ? ` · ${cartCount}` : ""}</span>
        </Button>
      </div>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="cart-sheet-content">
          <div className="sheet-heading-row">
            <div>
              <SheetTitle>
                Your basket <span className="cart-count-pill">{cartCount}</span>
              </SheetTitle>
              <SheetDescription>Items picked for your shop</SheetDescription>
            </div>
          </div>
          {cartProducts.length ? (
            <>
              <div className="cart-lines">
                {cartProducts.map((product) => (
                  <CartLine
                    key={product.id}
                    product={product}
                    quantity={quantities[product.id] ?? 0}
                    onQuantity={setItemCount}
                  />
                ))}
              </div>
              <OrderSummary subtotal={subtotal} fee={deliveryFee} total={total} />
              <div className="cart-location">
                <MapPin />
                <span>
                  <small>Deliver to</small>
                  <strong>{deliveryLocation}</strong>
                </span>
                <Button
                  variant="link"
                  onClick={() => {
                    setCartOpen(false);
                    setActiveDialog("delivery");
                  }}
                >
                  Change
                </Button>
              </div>
              <Button variant="default" className="full-action" onClick={openCheckout}>
                Continue to checkout <ArrowRight />
              </Button>
              <p className="preview-price-note">Demonstration prices and delivery fee</p>
            </>
          ) : (
            <div className="empty-cart">
              <span>
                <ShoppingBasket />
              </span>
              <h3>Your basket is empty</h3>
              <p>Find something good for the week.</p>
              <Button
                variant="default"
                onClick={() => {
                  setCartOpen(false);
                  document
                    .getElementById("popular-products")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                Shop popular picks
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>

      <Dialog
        open={activeDialog !== null}
        onOpenChange={(open) => {
          if (!open) setActiveDialog(null);
        }}
      >
        {activeDialog === "ageGate" && ageGateProduct && (
          <DialogContent className="form-dialog age-gate-dialog">
            <DialogTitle className="sr-only">Age confirmation required</DialogTitle>
            <DialogDescription className="sr-only">
              Confirm that you are at least 18 to continue
            </DialogDescription>
            <div className="dialog-kicker">
              <span>
                <ShieldCheck />
              </span>
              <small>AGE-RESTRICTED ITEM</small>
            </div>
            <h2>Are you 18 or older?</h2>
            <p>{ageGateProduct.name} is only available to adults.</p>
            <label className="age-confirm-option">
              <Checkbox
                checked={ageConfirmed}
                onCheckedChange={(checked) => setAgeConfirmed(checked === true)}
              />
              <strong>I confirm I am at least 18</strong>
            </label>
            <Button
              variant="default"
              className="full-action"
              disabled={!ageConfirmed}
              onClick={() => {
                setAgeVerified(true);
                setSelectedProduct(ageGateProduct);
                setAgeGateProduct(null);
                setAgeConfirmed(false);
                setActiveDialog("product");
              }}
            >
              Continue to product <ArrowRight />
            </Button>
          </DialogContent>
        )}
        {activeDialog === "product" && selectedProduct && (
          <DialogContent className="product-dialog">
            <DialogTitle className="sr-only">{selectedProduct.name}</DialogTitle>
            <DialogDescription className="sr-only">
              Product details and add to basket
            </DialogDescription>
            <ProductDetail
              product={selectedProduct}
              quantity={quantities[selectedProduct.id] ?? 0}
              onAdd={addItem}
              onQuantity={setItemCount}
              onClose={() => setActiveDialog(null)}
              onChangeDelivery={() => setActiveDialog("delivery")}
              location={deliveryLocation}
            />
          </DialogContent>
        )}
        {activeDialog === "checkout" && (
          <DialogContent className="checkout-dialog">
            <DialogTitle className="sr-only">Checkout preview</DialogTitle>
            <DialogDescription className="sr-only">
              Checkout design for your basket
            </DialogDescription>
            <CheckoutFlow
              step={checkoutStep}
              name={contactName}
              phone={contactPhone}
              address={deliveryAddress}
              location={deliveryLocation}
              windowChoice={deliveryWindow}
              payment={paymentMethod}
              error={checkoutError}
              subtotal={subtotal}
              total={total}
              products={cartProducts}
              quantities={quantities}
              onName={setContactName}
              onPhone={setContactPhone}
              onAddress={setDeliveryAddress}
              onLocation={setDeliveryLocation}
              onWindow={setDeliveryWindow}
              onPayment={setPaymentMethod}
              onContinue={continueToPayment}
              onPlacePreview={() => setCheckoutStep("done")}
              onBack={() => setCheckoutStep("details")}
              onClose={() => setActiveDialog(null)}
            />
          </DialogContent>
        )}
        {activeDialog === "login" && (
          <DialogContent className="form-dialog">
            <DialogTitle className="sr-only">Sign in to Hustler Supermarket</DialogTitle>
            <DialogDescription className="sr-only">Sign-in screen preview</DialogDescription>
            <div className="dialog-kicker">
              <span>
                <UserRound />
              </span>
              <small>YOUR HUSTLER ACCOUNT</small>
            </div>
            <h2>Welcome back</h2>
            <p>Sign in to save your basket and make checkout quicker.</p>
            <label className="field-label">
              Mobile number
              <Input placeholder="+254 7xx xxx xxx" autoComplete="tel" />
            </label>
            <Button
              variant="default"
              className="full-action"
              onClick={() =>
                setSignInMessage("Sign-in is a design preview. No account or code is sent.")
              }
            >
              Continue with phone <ArrowRight />
            </Button>
            {signInMessage && (
              <p className="inline-message" role="status">
                {signInMessage}
              </p>
            )}
            <p className="sign-in-note">
              Your sign-in screen, ready for connection to your system.
            </p>
          </DialogContent>
        )}
        {activeDialog === "delivery" && (
          <DialogContent className="delivery-dialog">
            <DialogTitle className="sr-only">Choose a Hustler store for delivery</DialogTitle>
            <DialogDescription className="sr-only">
              Choose the store location for your shopping basket
            </DialogDescription>
            <div className="dialog-kicker">
              <span>
                <MapPin />
              </span>
              <small>YOUR NEIGHBOURHOOD SHOP</small>
            </div>
            <h2>Choose your store</h2>
            <p>Pick the Hustler branch you want to shop from.</p>
            <div className="store-location-list">
              {deliveryLocations.map((location) => (
                <button
                  type="button"
                  className={
                    location === deliveryLocation
                      ? "store-location-option selected"
                      : "store-location-option"
                  }
                  key={location}
                  onClick={() => setDeliveryLocation(location)}
                >
                  <span className="store-pin">
                    <Store />
                  </span>
                  <span>
                    <strong>{location}</strong>
                    <small>Mombasa, Kenya</small>
                  </span>
                  {location === deliveryLocation ? (
                    <span className="selected-check">
                      <Check />
                    </span>
                  ) : (
                    <ChevronRight />
                  )}
                </button>
              ))}
            </div>
            <div className="delivery-preview-note">
              <Clock3 />
              <p>Delivery coverage, fee and timing are shown here as a design preview.</p>
            </div>
            <Button variant="default" className="full-action" onClick={() => setActiveDialog(null)}>
              Continue shopping <ArrowRight />
            </Button>
          </DialogContent>
        )}
        {activeDialog === "cookieSettings" && (
          <DialogContent className="cookie-settings-dialog">
            <DialogTitle className="sr-only">Cookie settings</DialogTitle>
            <DialogDescription className="sr-only">
              Manage analytics cookie settings
            </DialogDescription>
            <div className="dialog-kicker">
              <span>
                <ShieldCheck />
              </span>
              <small>YOUR PRIVACY</small>
            </div>
            <h2>Cookie settings</h2>
            <p>We count visits without cookies. If you accept, we also measure clicks.</p>
            <div className="cookie-setting-row">
              <span>
                <strong>Necessary</strong>
                <small>Needed for the shop to work</small>
              </span>
              <strong className="always-on-label">Always on</strong>
            </div>
            <CookieAnalyticsSetting choice={analyticsChoice} onChange={setAnalyticsChoice} />
            <Button
              variant="default"
              className="full-action"
              onClick={() => saveCookieChoice(analyticsChoice)}
            >
              Save settings
            </Button>
            <Button
              variant="link"
              className="privacy-information-link"
              onClick={() => setActiveDialog("privacy")}
            >
              Privacy information
            </Button>
          </DialogContent>
        )}
        {activeDialog === "privacy" && (
          <DialogContent className="form-dialog">
            <DialogTitle className="sr-only">Privacy information</DialogTitle>
            <DialogDescription className="sr-only">
              Information about measurement on the Hustler Supermarket preview
            </DialogDescription>
            <div className="dialog-kicker">
              <span>
                <ShieldCheck />
              </span>
              <small>YOUR PRIVACY</small>
            </div>
            <h2>Privacy information</h2>
            <p>
              Hustler Supermarket counts page visits without cookies. Optional click measurement
              follows your analytics choice where consent is requested. This storefront preview does
              not submit demo checkout or sign-in details.
            </p>
            <Button
              variant="default"
              className="full-action"
              onClick={() => {
                setAnalyticsChoice(readChoice("analytics") ?? "denied");
                setActiveDialog("cookieSettings");
              }}
            >
              Cookie settings <ArrowRight />
            </Button>
          </DialogContent>
        )}
      </Dialog>

      {cookieBanner && (
        <section
          className="cookie-banner"
          aria-label="Privacy choices"
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-title"
          tabIndex={-1}
          ref={cookieBannerRef}
        >
          <div className="cookie-copy">
            <span className="cookie-lock">
              <ShieldCheck />
            </span>
            <div>
              <h2 id="cookie-title">Your privacy, your choice</h2>
              <p>
                We count visits without cookies. If you accept, we also measure clicks.{" "}
                <button type="button" onClick={() => setActiveDialog("privacy")}>
                  Privacy information
                </button>
              </p>
            </div>
          </div>
          <div className="cookie-actions">
            <Button variant="outline" onClick={() => saveCookieChoice("denied")}>
              Reject all
            </Button>
            <Button variant="default" onClick={() => saveCookieChoice("granted")}>
              Accept all
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setAnalyticsChoice(readChoice("analytics") ?? "denied");
                setActiveDialog("cookieSettings");
              }}
            >
              Cookie settings
            </Button>
          </div>
        </section>
      )}
    </main>
  );
}

function CookieAnalyticsSetting({
  choice,
  onChange,
}: {
  choice: Choice;
  onChange: (choice: Choice) => void;
}) {
  const hasPrivacySignal =
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
  return (
    <>
      <div className="cookie-setting-row">
        <span>
          <strong>Analytics, provided by Lovable</strong>
          <small>Helps us understand which parts of the shop are useful</small>
        </span>
        <Switch
          checked={choice === "granted" && !hasPrivacySignal}
          aria-label="Allow analytics"
          disabled={hasPrivacySignal}
          onCheckedChange={(checked) => onChange(checked ? "granted" : "denied")}
        />
      </div>
      {hasPrivacySignal && (
        <p className="inline-message">
          Your browser’s privacy signal applies. Analytics stays off.
        </p>
      )}
    </>
  );
}

function SearchInput({ query, onChange }: { query: string; onChange: (value: string) => void }) {
  return (
    <label className="search-box" role="search">
      <Search aria-hidden="true" />
      <Input
        aria-label="Search groceries"
        placeholder="Search for groceries, brands and more"
        value={query}
        onChange={(event) => onChange(event.target.value)}
      />
      {query && (
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="search-clear"
          aria-label="Clear search"
          onClick={() => onChange("")}
        >
          <X />
        </Button>
      )}
    </label>
  );
}

function ProductCard({
  product,
  quantity,
  onOpen,
  onAdd,
  onQuantity,
}: {
  product: ShopProduct;
  quantity: number;
  onOpen: (product: ShopProduct) => void;
  onAdd: (product: ShopProduct, count?: number) => void;
  onQuantity: (product: ShopProduct, count: number) => void;
}) {
  return (
    <article className="product-card">
      <div className="product-card-image">
        {product.badge && <span className="product-badge">{product.badge}</span>}
        <Button variant="ghost" className="save-product" aria-label={`Save ${product.name}`}>
          <Heart />
        </Button>
        <Button
          variant="ghost"
          className="product-image-button"
          onClick={() => onOpen(product)}
          aria-label={`View ${product.name}`}
        >
          <img loading="lazy" src={product.img} alt={product.name} />
        </Button>
      </div>
      <Button variant="ghost" className="product-name-button" onClick={() => onOpen(product)}>
        <span className="product-brand-name">{product.brand}</span>
        <strong>{product.name}</strong>
        <span className="product-amount">{product.amount}</span>
      </Button>
      <div className="product-price-row">
        <strong>{productPrice(product.price)}</strong>
        {product.oldPrice && <del>{productPrice(product.oldPrice)}</del>}
      </div>
      {quantity > 0 ? (
        <QuantityControl
          quantity={quantity}
          onDecrement={() => onQuantity(product, quantity - 1)}
          onIncrement={() => onAdd(product)}
          className="product-quantity"
        />
      ) : (
        <Button variant="outline" className="add-product-button" onClick={() => onAdd(product)}>
          <Plus />
          <span>Add to basket</span>
        </Button>
      )}
    </article>
  );
}

function QuantityControl({
  quantity,
  onDecrement,
  onIncrement,
  className = "",
}: {
  quantity: number;
  onDecrement: () => void;
  onIncrement: () => void;
  className?: string;
}) {
  return (
    <div className={`quantity-control ${className}`} aria-label={`Quantity ${quantity}`}>
      <Button variant="ghost" size="icon" aria-label="Remove one" onClick={onDecrement}>
        <Minus />
      </Button>
      <strong>{quantity}</strong>
      <Button variant="ghost" size="icon" aria-label="Add one" onClick={onIncrement}>
        <Plus />
      </Button>
    </div>
  );
}

function CartLine({
  product,
  quantity,
  onQuantity,
}: {
  product: ShopProduct;
  quantity: number;
  onQuantity: (product: ShopProduct, count: number) => void;
}) {
  return (
    <div className="cart-line">
      <div className="cart-line-image">
        <img src={product.img} alt="" />
      </div>
      <div className="cart-line-details">
        <strong>{product.name}</strong>
        <small>{product.amount}</small>
        <b>{productPrice(product.price)}</b>
        <QuantityControl
          quantity={quantity}
          onDecrement={() => onQuantity(product, quantity - 1)}
          onIncrement={() => onQuantity(product, quantity + 1)}
          className="cart-line-quantity"
        />
      </div>
      <strong className="cart-line-total">{productPrice(product.price * quantity)}</strong>
    </div>
  );
}

function OrderSummary({ subtotal, fee, total }: { subtotal: number; fee: number; total: number }) {
  return (
    <div className="order-summary">
      <div>
        <span>Subtotal</span>
        <strong>{productPrice(subtotal)}</strong>
      </div>
      <div>
        <span>
          Delivery fee <small>Preview</small>
        </span>
        <strong>{productPrice(fee)}</strong>
      </div>
      <div className="summary-total">
        <span>Total</span>
        <strong>{productPrice(total)}</strong>
      </div>
    </div>
  );
}

function ProductDetail({
  product,
  quantity,
  onAdd,
  onQuantity,
  onClose,
  onChangeDelivery,
  location,
}: {
  product: ShopProduct;
  quantity: number;
  onAdd: (product: ShopProduct) => void;
  onQuantity: (product: ShopProduct, count: number) => void;
  onClose: () => void;
  onChangeDelivery: () => void;
  location: string;
}) {
  return (
    <div className="product-detail-layout">
      <div className="detail-image">
        <img src={product.img} alt={product.name} />
      </div>
      <div className="detail-copy">
        <span className="detail-brand">{product.brand}</span>
        <h2>{product.name}</h2>
        <span className="detail-size">{product.amount}</span>
        <div className="detail-price">
          {productPrice(product.price)}
          {product.oldPrice && <del>{productPrice(product.oldPrice)}</del>}
        </div>
        {product.origin && (
          <span className="detail-tag">
            <Check /> {product.origin}
          </span>
        )}
        <p className="detail-description">{product.description}</p>
        <div className="detail-delivery">
          <MapPin />
          <span>
            <strong>Shopping from {location}</strong>
            <small>Change your store at any time</small>
          </span>
          <Button variant="link" onClick={onChangeDelivery}>
            Change
          </Button>
        </div>
        <div className="detail-actions">
          {quantity > 0 && (
            <QuantityControl
              quantity={quantity}
              onDecrement={() => onQuantity(product, quantity - 1)}
              onIncrement={() => onQuantity(product, quantity + 1)}
            />
          )}
          <Button variant="default" className="full-action" onClick={() => onAdd(product)}>
            <ShoppingBasket /> {quantity > 0 ? "Add another" : "Add to basket"}
          </Button>
        </div>
        <div className="detail-assurance">
          <PackageCheck />
          <span>Part of your Mombasa shop</span>
        </div>
      </div>
    </div>
  );
}

function CheckoutFlow({
  step,
  name,
  phone,
  address,
  location,
  windowChoice,
  payment,
  error,
  subtotal,
  total,
  products: items,
  quantities,
  onName,
  onPhone,
  onAddress,
  onLocation,
  onWindow,
  onPayment,
  onContinue,
  onPlacePreview,
  onBack,
  onClose,
}: {
  step: CheckoutStep;
  name: string;
  phone: string;
  address: string;
  location: string;
  windowChoice: string;
  payment: PaymentMethod;
  error: string;
  subtotal: number;
  total: number;
  products: ShopProduct[];
  quantities: Record<string, number>;
  onName: (value: string) => void;
  onPhone: (value: string) => void;
  onAddress: (value: string) => void;
  onLocation: (value: string) => void;
  onWindow: (value: string) => void;
  onPayment: (value: PaymentMethod) => void;
  onContinue: () => void;
  onPlacePreview: () => void;
  onBack: () => void;
  onClose: () => void;
}) {
  const stepNumber = step === "details" ? 1 : step === "payment" ? 2 : 3;
  return (
    <div className="checkout-flow">
      <div className="checkout-topline">
        <Button
          variant="ghost"
          size="icon"
          aria-label={step === "payment" ? "Back to delivery details" : "Close checkout"}
          onClick={step === "payment" ? onBack : onClose}
        >
          {step === "payment" ? <ArrowLeft /> : <X />}
        </Button>
        <span>SECURE CHECKOUT PREVIEW</span>
        <ShieldCheck />
      </div>
      {step !== "done" && (
        <div className="checkout-progress">
          <span>
            <i style={{ width: `${stepNumber * 50}%` }} />
          </span>
          <small>Step {stepNumber} of 2</small>
        </div>
      )}
      {step === "details" && (
        <div className="checkout-step">
          <div className="checkout-heading">
            <span className="eyebrow">DELIVERY DETAILS</span>
            <h2>Where should we bring it?</h2>
            <p>Your details help the team get your order to the right door.</p>
          </div>
          <div className="checkout-layout">
            <div className="checkout-form">
              <h3>Contact details</h3>
              <label className="field-label">
                Full name
                <input
                  autoComplete="name"
                  placeholder="Your name"
                  value={name}
                  onChange={(event) => onName(event.target.value)}
                />
              </label>
              <label className="field-label">
                Mobile number
                <input
                  type="tel"
                  autoComplete="tel"
                  placeholder="+254 7xx xxx xxx"
                  value={phone}
                  onChange={(event) => onPhone(event.target.value)}
                />
              </label>
              <h3>Delivery address</h3>
              <div className="field-grid">
                <label className="field-label">
                  Choose store
                  <select value={location} onChange={(event) => onLocation(event.target.value)}>
                    {deliveryLocations.map((store) => (
                      <option key={store} value={store}>
                        {store}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="field-label">
                  Delivery time
                  <select value={windowChoice} onChange={(event) => onWindow(event.target.value)}>
                    <option>As soon as possible</option>
                    <option>Choose a later time</option>
                  </select>
                </label>
              </div>
              <label className="field-label">
                Estate, street or landmark
                <input
                  autoComplete="street-address"
                  placeholder="House, street or nearby landmark"
                  value={address}
                  onChange={(event) => onAddress(event.target.value)}
                />
              </label>
              <label className="field-label">
                Delivery note <span className="optional-label">Optional</span>
                <input placeholder="Anything the rider should know?" />
              </label>
              {error && (
                <p className="checkout-error" role="alert">
                  {error}
                </p>
              )}
              <Button variant="default" className="full-action checkout-next" onClick={onContinue}>
                Continue to payment <ArrowRight />
              </Button>
              <div className="checkout-footnote">
                <ShieldCheck /> Your information stays with your shop.
              </div>
            </div>
            <CheckoutOrderSummary
              items={items}
              quantities={quantities}
              subtotal={subtotal}
              total={total}
            />
          </div>
        </div>
      )}
      {step === "payment" && (
        <div className="checkout-step">
          <div className="checkout-heading">
            <span className="eyebrow">PAYMENT</span>
            <h2>How would you like to pay?</h2>
            <p>Choose a payment option for this preview.</p>
          </div>
          <div className="checkout-layout">
            <div className="checkout-form payment-form">
              <h3>Payment method</h3>
              <PaymentOption
                selected={payment === "mpesa"}
                title="M-Pesa"
                detail="Pay by mobile money"
                icon="mpesa"
                onClick={() => onPayment("mpesa")}
              />
              <PaymentOption
                selected={payment === "card"}
                title="Card"
                detail="Visa or Mastercard"
                icon="card"
                onClick={() => onPayment("card")}
              />
              <PaymentOption
                selected={payment === "delivery"}
                title="Pay on delivery"
                detail="Pay when your shopping arrives"
                icon="delivery"
                onClick={() => onPayment("delivery")}
              />
              <div className="review-delivery">
                <MapPin />
                <span>
                  <small>Delivering to</small>
                  <strong>
                    {name} · {location}
                  </strong>
                  <small>
                    {address} · {phone}
                  </small>
                </span>
              </div>
              <Button
                variant="default"
                className="full-action checkout-next"
                onClick={onPlacePreview}
              >
                Review preview order <ArrowRight />
              </Button>
              <p className="checkout-footnote">
                <ShieldCheck /> No payment will be taken in this design preview.
              </p>
            </div>
            <CheckoutOrderSummary
              items={items}
              quantities={quantities}
              subtotal={subtotal}
              total={total}
            />
          </div>
        </div>
      )}
      {step === "done" && (
        <div className="checkout-done">
          <span className="success-mark">
            <Check />
          </span>
          <span className="eyebrow">PREVIEW COMPLETE</span>
          <h2>That’s your checkout flow.</h2>
          <p>
            No order was placed and no payment was taken. Your final order confirmation will connect
            here.
          </p>
          <div className="confirmation-recap">
            <span>
              <MapPin />
            </span>
            <div>
              <small>Delivery to</small>
              <strong>{location}</strong>
              <small>{address}</small>
            </div>
            <b>{productPrice(total)}</b>
          </div>
          <Button variant="default" className="full-action" onClick={onClose}>
            Back to the shop <ArrowRight />
          </Button>
        </div>
      )}
    </div>
  );
}

function CheckoutOrderSummary({
  items,
  quantities,
  subtotal,
  total,
}: {
  items: ShopProduct[];
  quantities: Record<string, number>;
  subtotal: number;
  total: number;
}) {
  return (
    <aside className="checkout-order-summary">
      <h3>
        Your basket <span>{countItems(quantities)} items</span>
      </h3>
      <div className="checkout-mini-lines">
        {items.map((product) => {
          const quantity = quantities[product.id] ?? 0;
          return (
            <div key={product.id} className="checkout-mini-line">
              <span className="checkout-mini-image">
                <img src={product.img} alt="" />
                <i>{quantity}</i>
              </span>
              <div>
                <strong>{product.name}</strong>
                <small>{product.amount}</small>
              </div>
              <b>{productPrice(product.price * quantity)}</b>
            </div>
          );
        })}
      </div>
      <div className="checkout-summary-row">
        <span>Subtotal</span>
        <strong>{productPrice(subtotal)}</strong>
      </div>
      <div className="checkout-summary-row">
        <span>
          Delivery <small>Preview</small>
        </span>
        <strong>{productPrice(deliveryFee)}</strong>
      </div>
      <div className="checkout-summary-row checkout-total">
        <span>Total</span>
        <strong>{productPrice(total)}</strong>
      </div>
      <p>Demonstration prices and delivery fee.</p>
    </aside>
  );
}

function PaymentOption({
  selected,
  title,
  detail,
  icon,
  onClick,
}: {
  selected: boolean;
  title: string;
  detail: string;
  icon: PaymentMethod;
  onClick: () => void;
}) {
  const Icon = icon === "mpesa" ? WalletCards : icon === "card" ? WalletCards : PackageCheck;
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className={`payment-option ${selected ? "payment-selected" : ""}`}
      onClick={onClick}
    >
      <span className={`payment-option-icon payment-icon-${icon}`}>
        <Icon />
      </span>
      <span>
        <strong>{title}</strong>
        <small>{detail}</small>
      </span>
      <i>{selected && <span />}</i>
    </button>
  );
}

function CigarBanner({ onShop }: { onShop: () => void }) {
  return (
    <div className="cigar-banner">
      <img src={cigarPromo} alt="Cigars and a drink against the Mombasa coastline at dusk" />
      <div className="cigar-banner-copy">
        <span className="eyebrow">A considered selection</span>
        <h2>
          Something for the
          <br />
          slower evenings.
        </h2>
        <p>Cigars & spirits</p>
        <Button variant="outline" onClick={onShop}>
          Explore the collection <ArrowRight />
        </Button>
        <small>18+ only · Availability shown in store</small>
      </div>
      <span className="cigar-disclaimer">18+ only</span>
    </div>
  );
}
