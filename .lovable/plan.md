# Hustler Supermarket storefront

## What will be built
- Replace the template screen with a mobile-first online supermarket storefront inspired by the supplied Naivas references, branded as Hustler Supermarket in Atlantic Steel.
- Use the provided brand and promotional artwork in the shop, with real product imagery for a curated set of sample products and a new cigar promotion image.
- Make shopping interactive: category browsing and search, rich product details, cart quantities, and a complete visual checkout journey.
- Add in-place login, delivery information for Bamburi Fisheries and Kiembeni, and a cookie banner with settings.
- Keep all content and actions as a UI-only concept. No CRM, inventory, order processing, database, or authentication connection.

## Design direction
- Follow the reference shop's compact retail header, prominent search, category navigation, promotional rails, and product-first layout while replacing orange with the requested Atlantic Steel blue.
- Avoid heavy card outlines and long explanatory copy. Use the supplied Hustler logo and crisp branded icons, with layouts designed for phones first.

## Technical details
- Build the experience in the existing TanStack Start app, keeping the main shop at `/` and using local UI state for product, cart, checkout, login, delivery, and cookie-setting views.
- Keep styles in the existing semantic design system; place only requested brand/media assets in the project and retain reference imagery as inspiration rather than shop content.
- Add focused interaction coverage for the UI-only shopping journey and give the storefront its own page metadata and favicon.