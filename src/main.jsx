import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const products = [
  {
    id: "monstera",
    name: "Monstera Deliciosa",
    category: "Air Purifying Plants",
    price: 28,
    description: "A bold tropical statement plant with iconic split leaves.",
    care: "Bright indirect light",
    illustration: "split",
    accent: "#1f8f57"
  },
  {
    id: "snake-plant",
    name: "Snake Plant",
    category: "Air Purifying Plants",
    price: 18,
    description: "Hardy, architectural leaves that tolerate low-light corners.",
    care: "Water sparingly",
    illustration: "spike",
    accent: "#597c38"
  },
  {
    id: "peace-lily",
    name: "Peace Lily",
    category: "Air Purifying Plants",
    price: 24,
    description: "Glossy foliage with elegant white blooms for calm spaces.",
    care: "Keep soil lightly moist",
    illustration: "bloom",
    accent: "#2f765f"
  },
  {
    id: "zz-plant",
    name: "ZZ Plant",
    category: "Low Maintenance Plants",
    price: 20,
    description: "A glossy, dependable desk plant that thrives on neglect.",
    care: "Low to medium light",
    illustration: "oval",
    accent: "#356b3e"
  },
  {
    id: "pothos",
    name: "Golden Pothos",
    category: "Low Maintenance Plants",
    price: 16,
    description: "Trailing vines with golden streaks, perfect for shelves.",
    care: "Trim vines monthly",
    illustration: "trail",
    accent: "#7ca53c"
  },
  {
    id: "jade",
    name: "Jade Plant",
    category: "Low Maintenance Plants",
    price: 15,
    description: "A compact succulent with charming coin-shaped leaves.",
    care: "Sunny window",
    illustration: "succulent",
    accent: "#6e9a62"
  },
  {
    id: "anthurium",
    name: "Red Anthurium",
    category: "Flowering Plants",
    price: 26,
    description: "Bright red heart-shaped blooms that add a premium accent.",
    care: "Humidity friendly",
    illustration: "heart",
    accent: "#c84436"
  },
  {
    id: "orchid",
    name: "Moon Orchid",
    category: "Flowering Plants",
    price: 32,
    description: "A sophisticated flowering plant for gifting and decor.",
    care: "Filtered light",
    illustration: "orchid",
    accent: "#d58fa7"
  },
  {
    id: "lavender",
    name: "Indoor Lavender",
    category: "Flowering Plants",
    price: 22,
    description: "Fragrant purple blossoms that brighten sunny rooms.",
    care: "Needs bright sun",
    illustration: "lavender",
    accent: "#8a6fb5"
  }
];

const categories = [...new Set(products.map((product) => product.category))];

function App() {
  const [page, setPage] = useState("home");
  const [cart, setCart] = useState({});

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, quantity) => sum + quantity, 0),
    [cart]
  );

  const cartItems = useMemo(
    () =>
      products
        .filter((product) => cart[product.id])
        .map((product) => ({
          ...product,
          quantity: cart[product.id],
          lineTotal: cart[product.id] * product.price
        })),
    [cart]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems]
  );

  function goTo(nextPage) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(productId) {
    setCart((currentCart) => ({
      ...currentCart,
      [productId]: (currentCart[productId] || 0) + 1
    }));
  }

  function decreaseQuantity(productId) {
    setCart((currentCart) => {
      const nextQuantity = (currentCart[productId] || 0) - 1;
      const nextCart = { ...currentCart };

      if (nextQuantity <= 0) {
        delete nextCart[productId];
      } else {
        nextCart[productId] = nextQuantity;
      }

      return nextCart;
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) => {
      const nextCart = { ...currentCart };
      delete nextCart[productId];
      return nextCart;
    });
  }

  return (
    <div className="app-shell">
      {page !== "home" && (
        <Header cartCount={cartCount} currentPage={page} onNavigate={goTo} />
      )}

      <main>
        {page === "home" && <LandingPage onStart={() => goTo("shop")} />}
        {page === "shop" && (
          <ProductListing
            cart={cart}
            onAddToCart={addToCart}
            onViewCart={() => goTo("cart")}
          />
        )}
        {page === "cart" && (
          <CartPage
            cartCount={cartCount}
            cartItems={cartItems}
            cartTotal={cartTotal}
            onIncrease={addToCart}
            onDecrease={decreaseQuantity}
            onDelete={removeFromCart}
            onContinueShopping={() => goTo("shop")}
          />
        )}
      </main>
    </div>
  );
}

function Header({ cartCount, currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <button className="brand" type="button" onClick={() => onNavigate("home")}>
        <span className="brand-mark" aria-hidden="true">
          PN
        </span>
        <span>
          <strong>Paradise Nursery</strong>
          <small>Indoor plant studio</small>
        </span>
      </button>

      <nav className="header-nav" aria-label="Primary navigation">
        <button
          className={currentPage === "shop" ? "active" : ""}
          type="button"
          onClick={() => onNavigate("shop")}
        >
          Products
        </button>
        <button
          className={`cart-link ${currentPage === "cart" ? "active" : ""}`}
          type="button"
          onClick={() => onNavigate("cart")}
          aria-label={`Shopping cart with ${cartCount} items`}
        >
          <CartIcon />
          <span aria-hidden="true">Cart</span>
          <span className="cart-badge">{cartCount}</span>
        </button>
      </nav>
    </header>
  );
}

function CartIcon() {
  return (
    <svg
      className="cart-icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M7 6h14l-2 8H9L7 6Zm0 0L6.3 3H3m7 16.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Zm9 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}

function LandingPage({ onStart }) {
  return (
    <section className="landing-page">
      <div className="hero-card">
        <p className="eyebrow">Fresh plants, calm homes</p>
        <h1>Paradise Nursery</h1>
        <p className="hero-copy">
          We curate resilient indoor plants for students, busy professionals,
          and plant lovers who want a greener room without complicated care.
          Every plant is selected for beauty, air quality, and everyday
          survivability.
        </p>
        <div className="hero-actions">
          <button className="primary-button" type="button" onClick={onStart}>
            Get Started
          </button>
          <span>Shop 9 premium plants across 3 categories</span>
        </div>
      </div>

      <div className="hero-visual" aria-hidden="true">
        <PlantIllustration type="split" accent="#1f8f57" />
        <div className="floating-note note-one">Air purifying</div>
        <div className="floating-note note-two">Low care</div>
      </div>
    </section>
  );
}

function ProductListing({ cart, onAddToCart, onViewCart }) {
  return (
    <section className="page-section shop-page">
      <div className="section-heading">
        <p className="eyebrow">Product listing</p>
        <h2>Choose your next green roommate</h2>
        <p>
          Browse by category, add plants to the cart, and review your total
          before checkout.
        </p>
      </div>

      {categories.map((category) => (
        <section className="category-section" key={category}>
          <div className="category-title">
            <h3>{category}</h3>
            <span>
              {products.filter((product) => product.category === category).length}{" "}
              plants
            </span>
          </div>

          <div className="product-grid">
            {products
              .filter((product) => product.category === category)
              .map((product) => {
                const isAdded = Boolean(cart[product.id]);

                return (
                  <article className="product-card" key={product.id}>
                    <div className="product-image">
                      <PlantIllustration
                        type={product.illustration}
                        accent={product.accent}
                      />
                    </div>
                    <div className="product-content">
                      <p className="product-category">{product.category}</p>
                      <h4>{product.name}</h4>
                      <p>{product.description}</p>
                      <div className="product-meta">
                        <strong>${product.price}</strong>
                        <span>{product.care}</span>
                      </div>
                      <button
                        className={isAdded ? "added-button" : "secondary-button"}
                        type="button"
                        disabled={isAdded}
                        onClick={() => onAddToCart(product.id)}
                      >
                        {isAdded ? "Added to Cart" : "Add to Cart"}
                      </button>
                    </div>
                  </article>
                );
              })}
          </div>
        </section>
      ))}

      <div className="shop-footer">
        <button className="primary-button" type="button" onClick={onViewCart}>
          View Cart
        </button>
      </div>
    </section>
  );
}

function CartPage({
  cartCount,
  cartItems,
  cartTotal,
  onIncrease,
  onDecrease,
  onDelete,
  onContinueShopping
}) {
  return (
    <section className="page-section cart-page">
      <div className="section-heading">
        <p className="eyebrow">Shopping cart</p>
        <h2>Your plant order</h2>
        <p>
          Total plants: <strong>{cartCount}</strong> | Total cost:{" "}
          <strong>${cartTotal}</strong>
        </p>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <h3>Your cart is waiting for some greenery.</h3>
          <p>Add a plant from the product listing page to begin your order.</p>
          <button
            className="primary-button"
            type="button"
            onClick={onContinueShopping}
          >
            Continue Shopping
          </button>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <div className="cart-thumb">
                  <PlantIllustration type={item.illustration} accent={item.accent} />
                </div>
                <div className="cart-item-info">
                  <p className="product-category">{item.category}</p>
                  <h3>{item.name}</h3>
                  <p>Unit price: ${item.price}</p>
                  <p className="line-total">Item total: ${item.lineTotal}</p>
                </div>
                <div className="quantity-controls" aria-label={`${item.name} quantity`}>
                  <button
                    type="button"
                    onClick={() => onDecrease(item.id)}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    onClick={() => onIncrease(item.id)}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>
                <button
                  className="delete-button"
                  type="button"
                  onClick={() => onDelete(item.id)}
                >
                  Delete
                </button>
              </article>
            ))}
          </div>

          <aside className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Total items</span>
              <strong>{cartCount}</strong>
            </div>
            <div className="summary-row">
              <span>Total cost</span>
              <strong>${cartTotal}</strong>
            </div>
            <button
              className="primary-button"
              type="button"
              onClick={() => alert("Coming Soon! Checkout will be available shortly.")}
            >
              Checkout
            </button>
            <button
              className="text-button"
              type="button"
              onClick={onContinueShopping}
            >
              Continue Shopping
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

function PlantIllustration({ type, accent }) {
  const leaf = accent || "#2f765f";

  return (
    <svg viewBox="0 0 220 220" role="img" aria-label="Plant illustration">
      <defs>
        <linearGradient id={`pot-${type}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#e8a45e" />
          <stop offset="100%" stopColor="#ba6b3e" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="196" rx="58" ry="10" fill="#000" opacity="0.12" />
      <path d="M65 135h90l-12 58H77L65 135Z" fill={`url(#pot-${type})`} />
      <rect x="59" y="126" width="102" height="20" rx="8" fill="#d98a52" />
      <path d="M110 130c-3-34-1-65 5-91" stroke="#36573e" strokeWidth="8" />
      {renderLeaves(type, leaf)}
    </svg>
  );
}

function renderLeaves(type, leaf) {
  const common = { fill: leaf, opacity: 0.96 };

  if (type === "spike") {
    return (
      <g>
        <path d="M107 124C76 90 74 52 96 18c23 32 26 74 11 106Z" {...common} />
        <path d="M122 127c-8-42 4-76 38-98 10 38-4 76-38 98Z" fill="#6d8d3f" />
        <path d="M92 133c-29-22-41-55-29-87 25 20 38 53 29 87Z" fill="#476f3b" />
      </g>
    );
  }

  if (type === "bloom") {
    return (
      <g>
        <ellipse cx="80" cy="83" rx="22" ry="48" transform="rotate(-35 80 83)" {...common} />
        <ellipse cx="138" cy="84" rx="22" ry="48" transform="rotate(35 138 84)" fill="#3d8c6a" />
        <path d="M113 83c21-22 43-24 57-6-20 14-40 21-57 6Z" fill="#f4f1df" />
      </g>
    );
  }

  if (type === "oval") {
    return (
      <g>
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <ellipse
            key={index}
            cx={78 + index * 13}
            cy={80 + (index % 2) * 18}
            rx="18"
            ry="30"
            transform={`rotate(${index % 2 === 0 ? -38 : 38} ${78 + index * 13} ${80 + (index % 2) * 18})`}
            fill={index % 2 === 0 ? leaf : "#4f8b55"}
          />
        ))}
      </g>
    );
  }

  if (type === "trail") {
    return (
      <g>
        <path d="M111 126c-28-15-57-20-86-14" stroke="#356b3e" strokeWidth="7" fill="none" />
        <path d="M114 124c27-21 55-31 83-31" stroke="#356b3e" strokeWidth="7" fill="none" />
        <ellipse cx="54" cy="106" rx="20" ry="28" transform="rotate(-64 54 106)" {...common} />
        <ellipse cx="86" cy="112" rx="17" ry="24" transform="rotate(-42 86 112)" fill="#8ab34e" />
        <ellipse cx="154" cy="94" rx="19" ry="27" transform="rotate(50 154 94)" {...common} />
        <ellipse cx="184" cy="92" rx="16" ry="23" transform="rotate(65 184 92)" fill="#8ab34e" />
      </g>
    );
  }

  if (type === "succulent") {
    return (
      <g>
        {[0, 45, 90, 135, 180, 225, 270, 315].map((rotation) => (
          <ellipse
            key={rotation}
            cx="110"
            cy="102"
            rx="18"
            ry="46"
            transform={`rotate(${rotation} 110 102)`}
            fill={rotation % 90 === 0 ? leaf : "#81a875"}
          />
        ))}
      </g>
    );
  }

  if (type === "heart") {
    return (
      <g>
        <ellipse cx="82" cy="92" rx="20" ry="46" transform="rotate(-42 82 92)" fill="#3f8655" />
        <path d="M133 91c-29-26-13-62 17-50 23 9 22 48-17 75-39-27-40-66-17-75 30-12 46 24 17 50Z" fill={leaf} />
      </g>
    );
  }

  if (type === "orchid") {
    return (
      <g>
        <ellipse cx="95" cy="82" rx="24" ry="38" transform="rotate(-20 95 82)" fill="#e8b7c8" />
        <ellipse cx="128" cy="82" rx="24" ry="38" transform="rotate(20 128 82)" fill="#d98faf" />
        <ellipse cx="111" cy="61" rx="23" ry="29" fill="#f0d3df" />
        <circle cx="111" cy="91" r="12" fill="#ba5e83" />
      </g>
    );
  }

  if (type === "lavender") {
    return (
      <g>
        {[76, 93, 110, 127, 144].map((x, index) => (
          <g key={x}>
            <path d={`M${x} 130c${index - 2} -31 ${index * 3 - 5} -59 0 -86`} stroke="#577746" strokeWidth="5" fill="none" />
            <circle cx={x - 5} cy={62} r="7" fill={leaf} />
            <circle cx={x + 4} cy={75} r="7" fill="#a083c8" />
            <circle cx={x - 4} cy={88} r="7" fill={leaf} />
            <circle cx={x + 5} cy={101} r="7" fill="#a083c8" />
          </g>
        ))}
      </g>
    );
  }

  return (
    <g>
      <ellipse cx="78" cy="88" rx="30" ry="58" transform="rotate(-35 78 88)" {...common} />
      <ellipse cx="142" cy="89" rx="30" ry="58" transform="rotate(35 142 89)" fill="#47a06d" />
      <ellipse cx="110" cy="66" rx="28" ry="58" fill="#2d8f63" />
      <path d="M99 58c8 12 17 17 33 14M94 85c12 9 23 12 41 7" stroke="#d9f0df" strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

createRoot(document.getElementById("root")).render(<App />);
