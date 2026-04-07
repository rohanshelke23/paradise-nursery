# Paradise Nursery

A polished React shopping-cart project for a plant nursery assignment. The app includes a landing page, product listing page, grouped plant cards, add-to-cart behavior, a live cart counter, item totals, cart quantity controls, delete buttons, checkout message, and continue-shopping navigation.

## Features checklist

- Landing page with company name, description, and **Get Started** button.
- Product listing page with 9 unique plants across 3 categories.
- Each plant card includes a thumbnail illustration, plant name, price, category, care note, and **Add to Cart** button.
- Cart icon shows the total number of selected plants.
- **Add to Cart** increments the cart and disables that plant's listing button after selection.
- Shopping cart page shows total plant quantity and total order cost.
- Each cart item shows thumbnail, name, unit price, quantity, and item total.
- Increase, decrease, and delete controls update quantities and totals immediately.
- **Checkout** displays a "Coming Soon" message.
- **Continue Shopping** returns to the product listing page.
- Responsive layout for desktop, tablet, and mobile screens.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173/`.

## Build for submission

```bash
npm run build
```

The production build will be created in the `dist/` folder.

## Suggested peer-review note

This project was built as a React single-page app. Please test the landing page, product listing page, cart counter, disabled add-to-cart buttons, quantity increment/decrement, delete button, checkout alert, and continue-shopping button.
