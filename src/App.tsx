import { useMemo, useRef, useState } from "react";

type Screen =
  | "home"
  | "shop"
  | "detail"
  | "cart"
  | "vouchers"
  | "checkout"
  | "confirmed"
  | "orders"
  | "orderDetail"
  | "custom"
  | "profile"
  | "login"
  | "register"
  | "forgot"
  | "about"
  | "notifications"
  | "future";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  status: "READY STOCK" | "PRE-ORDER";
  tone: string;
  crop: string;
};

type CartItem = {
  product: Product;
  qty: number;
};

const products: Product[] = [
  {
    id: 1,
    name: "PresUniv Varsity Jacket",
    price: 489000,
    category: "Apparel",
    status: "READY STOCK",
    tone: "Navy / Cream",
    crop: "jacket",
  },
  {
    id: 2,
    name: "Essential Crest Tee",
    price: 159000,
    category: "Apparel",
    status: "READY STOCK",
    tone: "Ivory",
    crop: "tee",
  },
  {
    id: 3,
    name: "Heritage Thermal Tumbler",
    price: 189000,
    category: "Drinkware",
    status: "READY STOCK",
    tone: "Midnight Navy",
    crop: "tumbler",
  },
  {
    id: 4,
    name: "Classic Campus Cap",
    price: 139000,
    category: "Accessories",
    status: "PRE-ORDER",
    tone: "Stone",
    crop: "cap",
  },
  {
    id: 5,
    name: "PresUnivers Notebook Set",
    price: 79000,
    category: "Academic",
    status: "READY STOCK",
    tone: "Navy / Red",
    crop: "notebook",
  },
  {
    id: 6,
    name: "Founders Edition Hoodie",
    price: 349000,
    category: "Apparel",
    status: "PRE-ORDER",
    tone: "Navy",
    crop: "hoodie",
  },
];

const formatIDR = (value: number) => `Rp${value.toLocaleString("id-ID")}`;

const iconPaths: Record<string, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.8 12 3l9 7.8" />
      <path d="M5.5 9.5V21h13V9.5M9 21v-6h6v6" />
    </>
  ),
  shop: (
    <>
      <path d="M4 8h16l-1 13H5L4 8Z" />
      <path d="M8 8a4 4 0 0 1 8 0" />
    </>
  ),
  custom: (
    <>
      <path d="M4 20h4L19 9l-4-4L4 16v4Z" />
      <path d="m13.5 6.5 4 4M4 12 2.5 9.5 5 7l2.5 1.5" />
    </>
  ),
  orders: (
    <>
      <path d="M6 3h12v18H6z" />
      <path d="M9 7h6M9 11h6M9 15h4" />
    </>
  ),
  profile: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4" />
    </>
  ),
  cart: (
    <>
      <path d="M3 4h2l2.2 10h9.8l2-7H6" />
      <circle cx="9" cy="19" r="1" />
      <circle cx="17" cy="19" r="1" />
    </>
  ),
  bell: (
    <>
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
      <path d="M10 21h4" />
    </>
  ),
  arrow: <path d="m9 18 6-6-6-6" />,
  back: <path d="m15 18-6-6 6-6" />,
  heart: (
    <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
  ),
  tune: (
    <>
      <path d="M4 6h16M7 12h10M10 18h4" />
      <circle cx="9" cy="6" r="1.5" />
      <circle cx="15" cy="12" r="1.5" />
      <circle cx="12" cy="18" r="1.5" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 7h18v4a2 2 0 0 0 0 4v4H3v-4a2 2 0 0 0 0-4V7Z" />
      <path d="M12 9v2M12 13v2M12 17v1" />
    </>
  ),
  truck: (
    <>
      <path d="M3 6h11v11H3zM14 10h4l3 3v4h-7z" />
      <circle cx="7" cy="19" r="2" />
      <circle cx="18" cy="19" r="2" />
    </>
  ),
  check: <path d="m5 12 4 4L19 6" />,
  upload: (
    <>
      <path d="M12 16V4M7 9l5-5 5 5" />
      <path d="M4 16v4h16v-4" />
    </>
  ),
  camera: (
    <>
      <path d="M4 7h4l2-3h4l2 3h4v13H4z" />
      <circle cx="12" cy="13" r="4" />
    </>
  ),
  help: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9a2.7 2.7 0 1 1 3.2 2.7c-.7.2-.7 1.3-.7 1.3M12 17h.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v6M12 7h.01" />
    </>
  ),
  logout: (
    <>
      <path d="M10 4H4v16h6M14 8l4 4-4 4M8 12h10" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20a7 7 0 0 1 14 0" />
    </>
  ),
  eye: (
    <>
      <path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12Z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  minus: <path d="M5 12h14" />,
  plus: <path d="M12 5v14M5 12h14" />,
  map: (
    <>
      <path d="M12 22s7-7 7-13a7 7 0 1 0-14 0c0 6 7 13 7 13Z" />
      <circle cx="12" cy="9" r="2" />
    </>
  ),
};

function Icon({ name, size = 22, fill = "none" }: { name: string; size?: number; fill?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {iconPaths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="logo-lockup">
      <div className={`logo-mark ${light ? "light" : ""}`}>
        <span>P</span>
      </div>
      <div className={light ? "text-white" : "text-navy"}>
        <strong>PresUniv</strong>
        <small>STORE</small>
      </div>
    </div>
  );
}

function TopBar({
  title,
  onBack,
  cartCount = 0,
  onCart,
}: {
  title?: string;
  onBack?: () => void;
  cartCount?: number;
  onCart?: () => void;
}) {
  return (
    <header className="topbar">
      {onBack ? (
        <button className="icon-button" onClick={onBack} aria-label="Go back">
          <Icon name="back" />
        </button>
      ) : (
        <Logo />
      )}
      {title && <h1>{title}</h1>}
      <button className="icon-button" onClick={onCart} aria-label="Shopping cart">
        <Icon name="cart" />
        {cartCount > 0 && <span className="badge">{cartCount}</span>}
      </button>
    </header>
  );
}

function BottomNav({ active, navigate }: { active: Screen; navigate: (s: Screen) => void }) {
  const nav = [
    ["home", "Home"],
    ["shop", "Shop"],
    ["custom", "Custom"],
    ["orders", "Orders"],
    ["profile", "Profile"],
  ] as const;
  return (
    <nav className="bottom-nav">
      {nav.map(([id, label]) => (
        <button key={id} className={active === id ? "active" : ""} onClick={() => navigate(id)}>
          <span className="nav-icon">
            <Icon name={id} size={21} />
          </span>
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}

function ProductImage({ crop, className = "" }: { crop: string; className?: string }) {
  return (
    <div
      className={`product-image crop-${crop} ${className}`}
      role="img"
      aria-label="University merchandise product"
    />
  );
}

function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  return (
    <article className="product-card" onClick={() => onSelect(product)}>
      <div className="product-photo-wrap">
        <ProductImage crop={product.crop} />
        <button className="heart" onClick={(e) => e.stopPropagation()} aria-label="Add to wishlist">
          <Icon name="heart" size={17} />
        </button>
        <span className={`stock-tag ${product.status === "PRE-ORDER" ? "pre" : ""}`}>
          {product.status}
        </span>
      </div>
      <div className="product-card-copy">
        <h3>{product.name}</h3>
        <p>{product.tone}</p>
        <strong>{formatIDR(product.price)}</strong>
      </div>
    </article>
  );
}

function SectionHead({
  title,
  action,
  onAction,
}: {
  title: string;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <div className="section-head">
      <h2>{title}</h2>
      {action && (
        <button onClick={onAction}>
          {action} <Icon name="arrow" size={15} />
        </button>
      )}
    </div>
  );
}

function Home({
  navigate,
  selectProduct,
  cartCount,
  unreadCount,
}: {
  navigate: (s: Screen) => void;
  selectProduct: (p: Product) => void;
  cartCount: number;
  unreadCount: number;
}) {
  const shortcuts = [
    ["shop", "Shop"],
    ["spark", "New Arrivals"],
    ["award", "Best Sellers"],
    ["clock", "Pre-Order"],
    ["custom", "Custom Merch"],
    ["orders", "My Orders"],
    ["ticket", "Promotions"],
    ["book", "Academic"],
  ];
  return (
    <div className="screen with-nav">
      <div className="home-header">
        <div className="home-brand-row">
          <Logo light />
          <div className="header-actions">
            <button
              className="icon-button glass"
              onClick={() => navigate("notifications")}
              aria-label="Notifications"
            >
              <Icon name="bell" size={20} />
              {unreadCount > 0 && <span className="badge notification-badge">{unreadCount}</span>}
            </button>
            <button className="icon-button glass" onClick={() => navigate("cart")}>
              <Icon name="cart" size={20} />
              {cartCount > 0 && <span className="badge">{cartCount}</span>}
            </button>
          </div>
        </div>
        <p className="eyebrow">GOOD MORNING</p>
        <h1>Hi, PresUnivers!</h1>
        <button className="searchbar" onClick={() => navigate("shop")}>
          <Icon name="search" size={19} />
          <span>Search official merchandise</span>
        </button>
      </div>
      <main className="content home-content">
        <section className="hero w-[385px] h-[200px]">
          <img src="/assets/presuniv-hero.png" alt="PresUniv merchandise collection" />
          <div className="hero-shade h-[260px]" />
          <div className="hero-copy">
            <span>NEW SEMESTER · 2025</span>
            <h2>
              Wear your
              <br />
              university pride.
            </h2>
            <button onClick={() => navigate("shop")}>
              Explore collection <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="pager">
            <i />
            <i className="current" />
            <i />
          </div>
        </section>

        <section className="voucher-teaser" onClick={() => navigate("vouchers")}>
          <div className="voucher-icon">
            <Icon name="ticket" />
          </div>
          <div>
            <small>STUDENT SPECIAL</small>
            <h3>10% off your next order</h3>
            <p>Min. spend Rp200.000 · Prototype offer</p>
          </div>
          <Icon name="arrow" size={18} />
        </section>

        <section>
          <SectionHead title="Explore services" />
          <div className="shortcut-grid">
            {shortcuts.map(([name, label], index) => (
              <button
                key={label}
                onClick={() => {
                  if (index === 4) navigate("custom");
                  else if (index === 5) navigate("orders");
                  else if (index === 6) navigate("vouchers");
                  else navigate("shop");
                }}
              >
                <span>
                  <ServiceIcon index={index} />
                </span>
                <small>{label}</small>
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionHead
            title="Shop by category"
            action="See all"
            onAction={() => navigate("shop")}
          />
          <div className="category-row">
            {[
              ["Apparel", "jacket"],
              ["Accessories", "cap"],
              ["Drinkware", "tumbler"],
              ["Academic", "notebook"],
            ].map(([label, crop]) => (
              <button key={label} onClick={() => navigate("shop")}>
                <ProductImage crop={crop} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <SectionHead title="New arrivals" action="View all" onAction={() => navigate("shop")} />
          <div className="horizontal-products">
            {products.slice(0, 4).map((p) => (
              <ProductCard key={p.id} product={p} onSelect={selectProduct} />
            ))}
          </div>
        </section>

        <section className="preorder-feature" onClick={() => selectProduct(products[5])}>
          <ProductImage crop="hoodie" />
          <div>
            <span>LIMITED PRE-ORDER</span>
            <h2>
              Founders Edition
              <br />
              Hoodie
            </h2>
            <p>Orders close 30 Aug 2025</p>
            <strong>{formatIDR(349000)}</strong>
          </div>
        </section>
        <p className="prototype-note">
          Promotions and availability shown are illustrative for this prototype.
        </p>
      </main>
    </div>
  );
}

function ServiceIcon({ index }: { index: number }) {
  const shapes = [
    <>
      <path d="M5 8h14l-1 11H6L5 8Z" />
      <path d="M9 8a3 3 0 0 1 6 0" />
    </>,
    <>
      <path d="m12 3 2.2 5.2 5.8.5-4.4 3.8 1.3 5.7-4.9-3-4.9 3 1.3-5.7L4 8.7l5.8-.5L12 3Z" />
    </>,
    <>
      <path d="M7 4h10v4a5 5 0 0 1-10 0V4ZM7 6H4v2a4 4 0 0 0 4 4M17 6h3v2a4 4 0 0 1-4 4M12 13v5M8 20h8" />
    </>,
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M12 7v5l3 2" />
    </>,
    iconPaths.custom,
    iconPaths.orders,
    iconPaths.ticket,
    <>
      <path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Z" />
      <path d="M8 17h11M9 8h6M9 12h6" />
    </>,
  ];
  return (
    <svg
      width="25"
      height="25"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {shapes[index]}
    </svg>
  );
}

function Shop({
  navigate,
  selectProduct,
  cartCount,
}: {
  navigate: (s: Screen) => void;
  selectProduct: (p: Product) => void;
  cartCount: number;
}) {
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Popular");
  const shown = useMemo(
    () =>
      products
        .filter((p) => category === "All" || p.category === category)
        .filter((p) => status === "All" || p.status === status)
        .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) =>
          sort === "Price: Low" ? a.price - b.price : sort === "Newest" ? b.id - a.id : a.id - b.id,
        ),
    [category, status, query, sort],
  );
  return (
    <div className="screen with-nav">
      <TopBar title="Shop" cartCount={cartCount} onCart={() => navigate("cart")} />
      <main className="content shop-content">
        <label className="searchbar light">
          <Icon name="search" size={19} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search merchandise"
          />
        </label>
        <div className="chip-scroll">
          {["All", "Apparel", "Accessories", "Drinkware", "Academic"].map((c) => (
            <button
              className={category === c ? "selected" : ""}
              onClick={() => setCategory(c)}
              key={c}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="filter-row">
          <div>
            {["All", "READY STOCK", "PRE-ORDER"].map((s) => (
              <button className={status === s ? "active" : ""} onClick={() => setStatus(s)} key={s}>
                {s === "All" ? "All stock" : s === "READY STOCK" ? "Ready stock" : "Pre-order"}
              </button>
            ))}
          </div>
          <label>
            <Icon name="tune" size={16} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option>Popular</option>
              <option>Newest</option>
              <option>Price: Low</option>
            </select>
          </label>
        </div>
        <div className="catalog-head">
          <p>
            <strong>{shown.length}</strong> products found
          </p>
        </div>
        <div className="product-grid">
          {shown.map((p) => (
            <ProductCard key={p.id} product={p} onSelect={selectProduct} />
          ))}
        </div>
        {shown.length === 0 && (
          <div className="empty-state">
            <Icon name="search" size={34} />
            <h3>No products found</h3>
            <p>Try another search or category.</p>
          </div>
        )}
      </main>
    </div>
  );
}

function Detail({
  product,
  navigate,
  addToCart,
  onBack,
}: {
  product: Product;
  navigate: (s: Screen) => void;
  addToCart: (p: Product, qty: number) => void;
  onBack: () => void;
}) {
  const [size, setSize] = useState(product.category === "Apparel" ? "" : "One size");
  const [color, setColor] = useState(product.tone.split(" / ")[0]);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [showSizeGuide, setShowSizeGuide] = useState(false);

  return (
    <div className="screen detail-screen">
      <div className="detail-media">
        <ProductImage crop={product.crop} />

        <button className="floating-back" onClick={onBack}>
          <Icon name="back" />
        </button>

        <button className="floating-heart">
          <Icon name="heart" />
        </button>

        <div className="media-dots">
          <i className="active" />
          <i />
          <i />
        </div>
      </div>

      <main className="detail-copy">
        <div className="detail-title-row">
          <div>
            <span className={`stock-tag static ${product.status === "PRE-ORDER" ? "pre" : ""}`}>
              {product.status}
            </span>

            <h1>{product.name}</h1>
            <p>Official PresUniv Store Collection</p>
          </div>

          <strong>{formatIDR(product.price)}</strong>
        </div>

        {product.status === "PRE-ORDER" && (
          <div className="deadline">
            <Icon name="orders" size={18} />
            <span>
              <b>Pre-order closes 30 Aug 2025</b>
              <small>Illustrative campaign date</small>
            </span>
          </div>
        )}

        {/* DESCRIPTION */}
        <div className="detail-section">
          <SectionHead title="Description" />

          <p>
            Designed for everyday campus life with premium materials, considered details, and a
            clean collegiate silhouette.
          </p>
        </div>

        {/* SELECT SIZE */}
        {product.category === "Apparel" && (
          <div className="detail-section">
            <div className="size-guide-heading">
              <SectionHead title="Select size" />

              <button className="size-guide-link" onClick={() => setShowSizeGuide(true)}>
                Size guide <Icon name="arrow" size={14} />
              </button>
            </div>

            <div className="variant-row">
              {["S", "M", "L", "XL"].map((s) => (
                <button
                  className={size === s ? "selected" : ""}
                  onClick={() => {
                    setSize(s);
                    setError(false);
                  }}
                  key={s}
                >
                  {s}
                </button>
              ))}
            </div>

            {error && <p className="field-error">Please choose a size before adding to cart.</p>}
          </div>
        )}

        {/* COLOR */}
        <div className="detail-section">
          <SectionHead title="Color" />

          <div className="color-row">
            <button
              className={`color-swatch navy ${color === "Navy" ? "selected" : ""}`}
              onClick={() => setColor("Navy")}
            />

            <button
              className={`color-swatch cream ${color === "Cream" ? "selected" : ""}`}
              onClick={() => setColor("Cream")}
            />

            <span>{color}</span>
          </div>
        </div>

        {/* QUANTITY */}
        <div className="quantity-line">
          <span>Quantity</span>

          <div className="stepper">
            <button onClick={() => setQty(Math.max(1, qty - 1))}>
              <Icon name="minus" size={16} />
            </button>

            <b>{qty}</b>

            <button onClick={() => setQty(qty + 1)}>
              <Icon name="plus" size={16} />
            </button>
          </div>
        </div>
      </main>

      {/* ADD TO CART */}
      <div className="sticky-action">
        <button className="wishlist-action">
          <Icon name="heart" />
        </button>

        <button
          className="primary"
          onClick={() => {
            if (product.category === "Apparel" && !size) {
              setError(true);
              return;
            }

            addToCart(product, qty);
            navigate("cart");
          }}
        >
          Add to cart · {formatIDR(product.price * qty)}
        </button>
      </div>

      {/* SIZE GUIDE POPUP */}
      {showSizeGuide && (
        <div className="size-guide-overlay" onClick={() => setShowSizeGuide(false)}>
          <div className="size-guide-modal" onClick={(e) => e.stopPropagation()}>
            <div className="size-guide-modal-header">
              <div>
                <span>FIND YOUR PERFECT FIT</span>
                <h2>Size Guide</h2>
              </div>

              <button onClick={() => setShowSizeGuide(false)} aria-label="Close size guide">
                <Icon name="close" size={20} />
              </button>
            </div>

            <p>Use this measurement chart to find your best apparel size.</p>

            <div className="future-table-wrap">
              <table className="future-table">
                <thead>
                  <tr>
                    <th>Size</th>
                    <th>Chest</th>
                    <th>Length</th>
                    <th>Shoulder</th>
                  </tr>
                </thead>

                <tbody>
                  {[
                    ["S", "48 cm", "66 cm", "42 cm"],
                    ["M", "51 cm", "69 cm", "44 cm"],
                    ["L", "54 cm", "72 cm", "46 cm"],
                    ["XL", "57 cm", "75 cm", "48 cm"],
                  ].map((row) => (
                    <tr key={row[0]}>
                      {row.map((value) => (
                        <td key={value}>{value}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <small>* Sample measurements. Actual sizes may vary by product.</small>

            <button className="future-primary" onClick={() => setShowSizeGuide(false)}>
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Cart({
  items,
  updateQty,
  removeItem,
  navigate,
  onSelect,
}: {
  items: CartItem[];
  updateQty: (id: number, qty: number) => void;
  removeItem: (id: number) => void;
  navigate: (s: Screen) => void;
  onSelect: (p: Product) => void;
}) {
  const [applied, setApplied] = useState(false);
  const itemCount = items.reduce((total, item) => total + item.qty, 0);
  const subtotal = items.reduce((total, item) => total + item.product.price * item.qty, 0);
  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  return (
    <div className="screen">
      <TopBar title="My Cart" onBack={() => navigate("shop")} />
      <main className="content cart-content">
        <p className="small-kicker">
          {itemCount} ITEM{itemCount > 1 ? "S" : ""} IN YOUR CART
        </p>
        <div className="cart-list">
          {items.map(({ product, qty }) => (
            <article className="cart-item" key={product.id}>
              <button
                className="cart-product-link"
                onClick={() => onSelect(product)}
                aria-label={`Open ${product.name}`}
              >
                <ProductImage crop={product.crop} />
                <div>
                  <span
                    className={`stock-tag static ${product.status === "PRE-ORDER" ? "pre" : ""}`}
                  >
                    {product.status}
                  </span>
                  <h3>{product.name}</h3>
                  <p>
                    {product.category === "Apparel" ? "Size M · " : ""}
                    {product.tone}
                  </p>
                  <strong>{formatIDR(product.price)}</strong>
                  <small>Tap to view product</small>
                </div>
              </button>
              <button
                className="remove"
                onClick={() => removeItem(product.id)}
                aria-label={`Remove ${product.name}`}
              >
                <Icon name="close" size={18} />
              </button>
              <div className="stepper">
                <button onClick={() => updateQty(product.id, Math.max(1, qty - 1))}>
                  <Icon name="minus" size={14} />
                </button>
                <b>{qty}</b>
                <button onClick={() => updateQty(product.id, qty + 1)}>
                  <Icon name="plus" size={14} />
                </button>
              </div>
            </article>
          ))}
        </div>
        <button
          className={`apply-voucher ${applied ? "applied" : ""}`}
          onClick={() => setApplied(!applied)}
        >
          <span>
            <Icon name={applied ? "check" : "ticket"} />
            <span>
              <b>{applied ? "PRESUNIV10 applied" : "Use a voucher"}</b>
              <small>
                {applied ? "10% merchandise discount" : "You have 3 available vouchers"}
              </small>
            </span>
          </span>
          <Icon name="arrow" size={18} />
        </button>
        <section className="summary-card">
          <h3>Order summary</h3>
          <p>
            <span>Subtotal</span>
            <b>{formatIDR(subtotal)}</b>
          </p>
          <p>
            <span>Voucher discount</span>
            <b className="red">{discount ? `−${formatIDR(discount)}` : "—"}</b>
          </p>
          <hr />
          <p className="total">
            <span>Total</span>
            <b>{formatIDR(subtotal - discount)}</b>
          </p>
        </section>
        <button className="secondary-wide" onClick={() => navigate("shop")}>
          Continue shopping
        </button>
        <p className="prototype-note">
          Final fulfillment and payment details are confirmed at checkout.
        </p>
      </main>
      <div className="checkout-bar">
        <span>
          <small>TOTAL</small>
          <b>{formatIDR(subtotal - discount)}</b>
        </span>
        <button onClick={() => navigate("checkout")}>
          Proceed to checkout <Icon name="arrow" size={17} />
        </button>
      </div>
    </div>
  );
}

function Vouchers({ navigate }: { navigate: (s: Screen) => void }) {
  const [tab, setTab] = useState("All");
  const [claimed, setClaimed] = useState<number[]>([2]);

  const vouchers = [
    ["10% OFF", "Student Special", "Min. spend Rp200.000", "31 Aug 2025"],
    ["FREE SHIPPING", "Campus Delivery", "Eligible delivery zones", "15 Sep 2025"],
    ["BUNDLE 15%", "Campus Essentials", "Any 3 selected items", "30 Sep 2025"],
  ];

  const filteredVouchers = vouchers
    .map((voucher, index) => ({ voucher, index }))
    .filter(({ index }) => {
      if (tab === "Claimed") return claimed.includes(index);
      if (tab === "Available") return !claimed.includes(index);
      if (tab === "Used") return false;
      return true;
    });

  return (
    <div className="screen">
      <TopBar title="Vouchers" onBack={() => navigate("home")} />

      <main className="content">
        <div className="voucher-hero">
          <Icon name="ticket" size={34} />
          <div>
            <span>PRESUNIV PERKS</span>
            <h2>
              More value for
              <br />
              campus life.
            </h2>
            <p>Exclusive offers for PresUniv students.</p>
          </div>
        </div>

        <div className="tabs">
          {["All", "Available", "Claimed", "Used"].map((t) => (
            <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
              {t}
            </button>
          ))}
        </div>

        <div className="voucher-list">
          {filteredVouchers.map(({ voucher: v, index }) => (
            <article className="voucher-card" key={v[0]}>
              <div className="voucher-cut top" />
              <div className="voucher-cut bottom" />

              <div className="voucher-side">
                <Icon name="ticket" size={24} />
                <span>OFFER</span>
              </div>

              <div>
                <span>{v[1]}</span>
                <h3>{v[0]}</h3>
                <p>{v[2]}</p>
                <small>Valid until {v[3]}</small>
              </div>

              <button
                className={claimed.includes(index) ? "claimed" : ""}
                onClick={() => {
                  setClaimed((prev) => (prev.includes(index) ? prev : [...prev, index]));
                }}
              >
                {claimed.includes(index) ? "Claimed" : "Claim Voucher"}
              </button>
            </article>
          ))}
        </div>

        {tab === "Used" && (
          <div className="empty-state">
            <Icon name="ticket" size={34} />
            <h3>No used vouchers</h3>
            <p>Your voucher history will appear here.</p>
          </div>
        )}
      </main>
    </div>
  );
}
function Checkout({ items, navigate }: { items: CartItem[]; navigate: (s: Screen) => void }) {
  const [fulfillment, setFulfillment] = useState("Pickup");
  const subtotal = items.reduce((total, item) => total + item.product.price * item.qty, 0);
  const discount = Math.round(subtotal * 0.1);
  return (
    <div className="screen">
      <TopBar title="Checkout" onBack={() => navigate("cart")} />
      <main className="content checkout-content">
        <div className="checkout-step">
          <span>1</span>
          <h2>Customer information</h2>
        </div>
        <div className="form-card">
          <label>
            Full name
            <input defaultValue="Nadia Putri" />
          </label>
          <div className="split-fields">
            <label>
              Email
              <input defaultValue="nadia@president.ac.id" />
            </label>
            <label>
              Phone
              <input defaultValue="+62 812 3456 7890" />
            </label>
          </div>
        </div>
        <div className="checkout-step">
          <span>2</span>
          <h2>Fulfillment method</h2>
        </div>
        <div className="option-grid">
          <button
            className={fulfillment === "Pickup" ? "selected" : ""}
            onClick={() => setFulfillment("Pickup")}
          >
            <Icon name="shop" />
            <b>Store pickup</b>
            <small>Building A</small>
          </button>
          <button
            className={fulfillment === "Delivery" ? "selected" : ""}
            onClick={() => setFulfillment("Delivery")}
          >
            <Icon name="truck" />
            <b>Delivery</b>
            <small>Proposed option</small>
          </button>
        </div>
        <div className="notice">
          <Icon name="info" size={18} />
          <p>Fulfillment options and timing are proposed for stakeholder confirmation.</p>
        </div>
        <div className="checkout-step">
          <span>3</span>
          <h2>Payment</h2>
        </div>
        <button className="payment-row">
          <span className="bank-mark">BA</span>
          <span>
            <b>Bank transfer</b>
            <small>Instructions shown after confirmation</small>
          </span>
          <i />
          <Icon name="arrow" />
        </button>
        <div className="checkout-step">
          <span>4</span>
          <h2>Order summary</h2>
        </div>
        <div className="checkout-items">
          {items.map(({ product, qty }) => (
            <article className="mini-order" key={product.id}>
              <ProductImage crop={product.crop} />
              <div>
                <b>{product.name}</b>
                <p>
                  {product.category === "Apparel" ? "Size M · " : ""}Qty {qty}
                </p>
              </div>
              <strong>{formatIDR(product.price * qty)}</strong>
            </article>
          ))}
        </div>
        <section className="summary-card flat">
          <p>
            <span>Subtotal</span>
            <b>{formatIDR(subtotal)}</b>
          </p>
          <p>
            <span>Voucher (PRESUNIV10)</span>
            <b className="red">−{formatIDR(discount)}</b>
          </p>
          <hr />
          <p className="total">
            <span>Total</span>
            <b>{formatIDR(subtotal - discount)}</b>
          </p>
        </section>
        <p className="legal">
          By confirming, you acknowledge this is a prototype flow and no actual payment will be
          processed.
        </p>
      </main>
      <div className="checkout-bar">
        <span>
          <small>TOTAL</small>
          <b>{formatIDR(subtotal - discount)}</b>
        </span>
        <button onClick={() => navigate("confirmed")}>Confirm order</button>
      </div>
    </div>
  );
}

function Confirmation({ product, navigate }: { product: Product; navigate: (s: Screen) => void }) {
  return (
    <div className="screen success-screen">
      <div className="success-top">
        <Logo light />
        <div className="success-check">
          <Icon name="check" size={36} />
        </div>
        <span>ORDER CONFIRMED</span>
        <h1>
          Thank you,
          <br />
          PresUnivers!
        </h1>
        <p>Your order request has been received.</p>
      </div>
      <main className="success-card">
        <div className="reference">
          <span>ORDER REFERENCE</span>
          <strong>PU-2508-1842</strong>
        </div>
        <article className="mini-order">
          <ProductImage crop={product.crop} />
          <div>
            <b>{product.name}</b>
            <p>Size M · Qty 1</p>
          </div>
          <strong>{formatIDR(product.price)}</strong>
        </article>
        <div className="status-line">
          <span>
            <Icon name="check" size={16} />
          </span>
          <div>
            <b>Awaiting payment confirmation</b>
            <p>Proposed instructions will be sent to your email.</p>
          </div>
        </div>
        <div className="pickup-line">
          <Icon name="map" size={20} />
          <div>
            <small>FULFILLMENT</small>
            <b>Store Pickup · Building A</b>
          </div>
        </div>
        <button className="primary-wide" onClick={() => navigate("orderDetail")}>
          View order details
        </button>
        <button className="secondary-wide" onClick={() => navigate("shop")}>
          Continue shopping
        </button>
        <button className="text-button" onClick={() => navigate("home")}>
          Return to home
        </button>
      </main>
    </div>
  );
}

function Orders({ navigate, product }: { navigate: (s: Screen) => void; product: Product }) {
  const [tab, setTab] = useState("All");
  return (
    <div className="screen with-nav">
      <TopBar title="My Orders" />
      <main className="content">
        <div className="tabs scroll">
          {["All", "Pending", "Processing", "Ready", "Completed"].map((t) => (
            <button className={tab === t ? "active" : ""} onClick={() => setTab(t)} key={t}>
              {t}
            </button>
          ))}
        </div>
        <p className="small-kicker">RECENT ORDERS</p>
        <article className="order-card" onClick={() => navigate("orderDetail")}>
          <div className="order-meta">
            <span>PU-2508-1842</span>
            <span className="order-status">PROCESSING</span>
          </div>
          <div className="order-product">
            <ProductImage crop={product.crop} />
            <div>
              <h3>{product.name}</h3>
              <p>Size M · Qty 1</p>
              <small>24 Aug 2025</small>
            </div>
            <Icon name="arrow" />
          </div>
          <div className="order-total">
            <span>Total payment</span>
            <b>{formatIDR(product.price)}</b>
          </div>
        </article>
        <article className="order-card muted">
          <div className="order-meta">
            <span>PU-2507-1093</span>
            <span className="order-status complete">COMPLETED</span>
          </div>
          <div className="order-product">
            <ProductImage crop="tumbler" />
            <div>
              <h3>Heritage Thermal Tumbler</h3>
              <p>Midnight Navy · Qty 1</p>
              <small>12 Jul 2025</small>
            </div>
            <Icon name="arrow" />
          </div>
          <div className="order-total">
            <span>Total payment</span>
            <b>{formatIDR(189000)}</b>
          </div>
        </article>
      </main>
    </div>
  );
}

function OrderDetail({ navigate, product }: { navigate: (s: Screen) => void; product: Product }) {
  const timeline = [
    ["Order placed", "24 Aug · 09:42", "done"],
    ["Payment confirmed", "24 Aug · 10:18", "done"],
    ["Processing", "Your merchandise is being prepared", "current"],
    ["Ready for pickup", "Next step", ""],
    ["Completed", "", ""],
  ];
  return (
    <div className="screen">
      <TopBar title="Order Details" onBack={() => navigate("orders")} />
      <main className="content">
        <section className="order-hero">
          <span>ORDER PU-2508-1842</span>
          <h2>Processing</h2>
          <p>We’re preparing your university merchandise.</p>
        </section>
        <div className="timeline">
          {timeline.map(([title, detail, state]) => (
            <div className={state} key={title}>
              <span>{state === "done" && <Icon name="check" size={14} />}</span>
              <div>
                <b>{title}</b>
                <p>{detail}</p>
              </div>
            </div>
          ))}
        </div>
        <section className="detail-block">
          <h3>Items</h3>
          <article className="mini-order">
            <ProductImage crop={product.crop} />
            <div>
              <b>{product.name}</b>
              <p>Size M · Qty 1</p>
            </div>
            <strong>{formatIDR(product.price)}</strong>
          </article>
        </section>
        <section className="detail-block">
          <h3>Pickup information</h3>
          <div className="pickup-line">
            <Icon name="map" />
            <div>
              <b>PresUniv Store</b>
              <p>President University Building A</p>
            </div>
          </div>
        </section>
        <section className="summary-card flat">
          <p>
            <span>Payment status</span>
            <b className="status-paid">Confirmed</b>
          </p>
          <p>
            <span>Fulfillment</span>
            <b>Store pickup</b>
          </p>
          <hr />
          <p className="total">
            <span>Total</span>
            <b>{formatIDR(product.price)}</b>
          </p>
        </section>
        <p className="prototype-note">
          Order statuses and processing steps shown are proposed UI concepts.
        </p>
      </main>
    </div>
  );
}

function Custom({ navigate }: { navigate: (s: Screen) => void }) {
  const [started, setStarted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [preview, setPreview] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  if (submitted)
    return (
      <div className="screen inquiry-confirm">
        <div className="inquiry-icon">
          <Icon name="check" size={34} />
        </div>
        <span>INQUIRY RECEIVED</span>
        <h1>
          Your idea is
          <br />
          in good hands.
        </h1>
        <p>The store team will review your request and contact you using the details provided.</p>
        <div className="reference">
          <span>INQUIRY REFERENCE</span>
          <strong>CM-2508-047</strong>
        </div>
        <button
          className="primary-wide"
          onClick={() => {
            setSubmitted(false);
            setStarted(false);
          }}
        >
          Back to Custom
        </button>
        <button className="text-button" onClick={() => navigate("home")}>
          Return to home
        </button>
      </div>
    );

  return (
    <div className="screen with-nav">
      <div className="custom-page-header">
        <TopBar />
        <h1 className="custom-page-title">Custom Merchandise</h1>
      </div>

      <main className="content custom-content">
        {!started ? (
          <>
            <section className="custom-hero">
              <img src="/assets/presuniv-hero.png" alt="Custom university merchandise" />
              <div />
              <span>
                FROM YOUR IDEA
                <br />
                TO CAMPUS ICON
              </span>
            </section>

            <section className="custom-intro">
              <span>CUSTOM FOR EVERY COMMUNITY</span>
              <h1>
                Make something
                <br />
                uniquely yours.
              </h1>
              <p>
                For student organizations, event committees, campus communities, and special
                occasions.
              </p>
            </section>

            <div className="custom-examples">
              {[
                ["Apparel", "hoodie"],
                ["Event kits", "notebook"],
                ["Drinkware", "tumbler"],
              ].map(([t, c]) => (
                <div key={t}>
                  <ProductImage crop={c} />
                  <b>{t}</b>
                </div>
              ))}
            </div>

            <section className="how-it-works">
              <SectionHead title="How it works" />
              {[
                "Share your idea & references",
                "Store team reviews your inquiry",
                "Discuss possibilities together",
              ].map((t, i) => (
                <div key={t}>
                  <span>0{i + 1}</span>
                  <p>{t}</p>
                </div>
              ))}
            </section>

            <div className="notice">
              <Icon name="info" size={18} />
              <p>
                Production processes, pricing, and timelines will be confirmed by the store team.
              </p>
            </div>

            <button className="primary-wide" onClick={() => setStarted(true)}>
              Start your custom request
            </button>
          </>
        ) : (
          <>
            <div className="form-intro">
              <span>NEW INQUIRY</span>
              <h1>
                Tell us about
                <br />
                your idea.
              </h1>
              <p>Fields marked * help the team understand your request.</p>
            </div>

            <form
              className="custom-form"
              onSubmit={(e) => {
                e.preventDefault();
                setSubmitted(true);
              }}
            >
              <h3>Contact information</h3>

              <label>
                Customer name *
                <input required placeholder="Your full name" />
              </label>

              <label>
                Email *
                <input required type="email" placeholder="you@example.com" />
              </label>

              <label>
                Phone number *
                <input required placeholder="+62" />
              </label>

              <h3>Request details</h3>

              <label>
                Organization or committee
                <input placeholder="e.g. Student Council" />
              </label>

              <label>
                Event name
                <input placeholder="Optional" />
              </label>

              <div className="split-fields">
                <label>
                  Merchandise type *
                  <select required defaultValue="">
                    <option value="" disabled>
                      Select type
                    </option>
                    <option>Apparel</option>
                    <option>Drinkware</option>
                    <option>Event kit</option>
                  </select>
                </label>

                <label>
                  Est. quantity *
                  <input required type="number" placeholder="50" />
                </label>
              </div>

              <div className="split-fields">
                <label>
                  Preferred budget
                  <input placeholder="Rp" />
                </label>

                <label>
                  Required deadline
                  <input type="date" />
                </label>
              </div>

              <label>
                Customization details *
                <textarea
                  required
                  placeholder="Describe your idea, colors, placement, and other details..."
                  rows={4}
                />
              </label>

              <h3>Design references</h3>

              <input
                ref={inputRef}
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }}
              />

              {preview ? (
                <div className="upload-preview">
                  <img src={preview} alt="Uploaded reference" />
                  <button type="button" onClick={() => setPreview("")}>
                    <Icon name="close" size={18} />
                  </button>
                  <span>Reference image uploaded</span>
                </div>
              ) : (
                <button
                  type="button"
                  className="upload-zone"
                  onClick={() => inputRef.current?.click()}
                >
                  <Icon name="upload" size={27} />
                  <b>Upload design or reference</b>
                  <span>PNG or JPG · You can add artwork, logos, or inspiration</span>
                </button>
              )}

              <label>
                Additional notes
                <textarea placeholder="Anything else the team should know?" rows={3} />
              </label>

              <button className="primary-wide" type="submit">
                Submit custom inquiry
              </button>
            </form>
          </>
        )}
      </main>
    </div>
  );
}

function Profile({
  navigate,
  loggedIn,
  setLoggedIn,
}: {
  navigate: (s: Screen) => void;
  loggedIn: boolean;
  setLoggedIn: (v: boolean) => void;
}) {
  if (!loggedIn) {
    return (
      <div className="screen with-nav">
        <TopBar title="Profile" />

        <main className="content logged-out">
          <div className="avatar outline">
            <Icon name="user" size={38} />
          </div>

          <h1>Welcome, PresUnivers!</h1>
          <p>Sign in to track orders, save favorites, and access your vouchers.</p>

          <button className="primary-wide" onClick={() => navigate("login")}>
            Log in
          </button>

          <button className="secondary-wide" onClick={() => navigate("register")}>
            Create account
          </button>

          <div className="guest-links">
            <button onClick={() => navigate("about")}>
              <Icon name="info" />
              <span>
                <b>About PresUniv Store</b>
                <small>Store information and contact</small>
              </span>
              <Icon name="arrow" />
            </button>

            <button onClick={() => navigate("future")}>
              <Icon name="help" />
              <span>
                <b>Help & Support</b>
                <small>Find answers and contact us</small>
              </span>
              <Icon name="arrow" />
            </button>
          </div>
        </main>
      </div>
    );
  }

  const items = [
    ["orders", "My Orders", "Track and review purchases"],
    ["ticket", "My Vouchers", "Available and claimed offers"],
    ["heart", "Wishlist", "Your saved merchandise"],
    ["custom", "Custom Requests", "Review your inquiries"],
    ["profile", "Account Settings", "Personal details and preferences"],
    ["help", "Help & Support", "Questions and assistance"],
    ["info", "About PresUniv Store", "Store information and contact"],
  ];

  return (
    <div className="screen with-nav profile-screen">
      <TopBar title="Profile" />

      <main className="content">
        <section className="profile-card">
          <div className="avatar">NP</div>

          <div>
            <span>PRESUNIVERS MEMBER</span>
            <h2>Nadia Putri</h2>
            <p>nadia@president.ac.id</p>
          </div>

          <button>Edit</button>
        </section>

        <div className="profile-menu">
          {items.map(([icon, title, sub], i) => (
            <button
              key={title}
              onClick={() => {
                if (i === 0) navigate("orders");
                else if (i === 1) navigate("vouchers");
                else if (i === 3) navigate("custom");
                else if (i === 5) navigate("future");
                else if (i === 6) navigate("about");
              }}
            >
              <span className="menu-icon">
                <Icon name={icon} size={20} />
              </span>

              <span>
                <b>{title}</b>
                <small>{sub}</small>
              </span>

              <Icon name="arrow" size={17} />
            </button>
          ))}
        </div>

        <button className="logout-button" onClick={() => setLoggedIn(false)}>
          <Icon name="logout" size={19} />
          Log out
        </button>

        <p className="app-version">PresUniv Store concept app · v1.0</p>
      </main>
    </div>
  );
}

function Auth({
  mode,
  navigate,
  onLogin,
}: {
  mode: "login" | "register" | "forgot";
  navigate: (s: Screen) => void;
  onLogin: () => void;
}) {
  const [show, setShow] = useState(false);
  const [sent, setSent] = useState(false);
  if (sent)
    return (
      <div className="screen auth-screen">
        <button className="auth-back" onClick={() => navigate("login")}>
          <Icon name="back" />
        </button>
        <div className="auth-success">
          <div>
            <Icon name="check" size={32} />
          </div>
          <h1>Check your inbox.</h1>
          <p>We’ve shown the prototype reset confirmation for your email address.</p>
          <button className="primary-wide" onClick={() => navigate("login")}>
            Back to login
          </button>
        </div>
      </div>
    );
  return (
    <div className="screen auth-screen">
      <button className="auth-back" onClick={() => navigate("profile")}>
        <Icon name="back" />
      </button>
      <div className="auth-brand">
        <Logo />
        <span>OFFICIAL UNIVERSITY MERCHANDISE</span>
      </div>
      <main className="auth-content">
        <span>
          {mode === "register"
            ? "JOIN THE COMMUNITY"
            : mode === "forgot"
              ? "ACCOUNT RECOVERY"
              : "WELCOME BACK"}
        </span>
        <h1>
          {mode === "register" ? (
            <>
              Create your
              <br />
              account.
            </>
          ) : mode === "forgot" ? (
            <>
              Reset your
              <br />
              password.
            </>
          ) : (
            <>
              Good to see
              <br />
              you again.
            </>
          )}
        </h1>
        <p>
          {mode === "forgot"
            ? "Enter your email and we’ll show the reset confirmation flow."
            : "Access your orders, vouchers, and campus favorites."}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (mode === "forgot") setSent(true);
            else onLogin();
          }}
        >
          {mode === "register" && (
            <>
              <label>
                Full name
                <input required placeholder="Your full name" />
              </label>
              <label>
                Student ID <small>OPTIONAL</small>
                <input placeholder="e.g. 0122025" />
              </label>
            </>
          )}
          <label>
            Email address
            <input required type="email" placeholder="you@example.com" />
          </label>
          {mode === "register" && (
            <label>
              Phone number
              <input required placeholder="+62" />
            </label>
          )}
          {mode !== "forgot" && (
            <label>
              Password
              <div className="password">
                <input
                  required
                  type={show ? "text" : "password"}
                  placeholder="At least 8 characters"
                />
                <button type="button" onClick={() => setShow(!show)}>
                  <Icon name="eye" size={19} />
                </button>
              </div>
            </label>
          )}
          {mode === "register" && (
            <label>
              Confirm password
              <input required type="password" placeholder="Repeat password" />
            </label>
          )}
          {mode === "login" && (
            <button className="forgot-link" type="button" onClick={() => navigate("forgot")}>
              Forgot password?
            </button>
          )}
          {mode === "register" && (
            <label className="terms">
              <input required type="checkbox" />
              <span>
                I agree to the prototype terms and acknowledge no live account is created.
              </span>
            </label>
          )}
          <button className="primary-wide" type="submit">
            {mode === "register"
              ? "Create account"
              : mode === "forgot"
                ? "Reset password"
                : "Log in"}
          </button>
        </form>
        {mode !== "forgot" && (
          <p className="auth-switch">
            {mode === "login" ? "New to PresUniv Store?" : "Already have an account?"}{" "}
            <button onClick={() => navigate(mode === "login" ? "register" : "login")}>
              {mode === "login" ? "Create account" : "Log in"}
            </button>
          </p>
        )}
        <p className="prototype-note">
          Authentication is an interactive prototype; no account data is stored.
        </p>
      </main>
    </div>
  );
}

function About({ navigate }: { navigate: (s: Screen) => void }) {
  const [showLocation, setShowLocation] = useState(false);

  return (
    <div className="screen">
      <TopBar title="About & Contact" onBack={() => navigate("profile")} />

      <main className="content about-content">
        {/* ABOUT HERO */}
        <section className="about-hero">
          <Logo light />
          <h1>
            Pride in every
            <br />
            detail.
          </h1>
          <p>A proposed digital home for President University merchandise and campus essentials.</p>
        </section>

        {/* ABOUT STORE */}
        <section>
          <span className="small-kicker">OUR STORE</span>
          <h2>Made for the PresUnivers community.</h2>
          <p>
            PresUniv Store brings official merchandise, academic supplies, and campus essentials
            together in one place.
          </p>
        </section>

        {/* CAMPUS STORE LOCATOR */}
        <section className="about-location-section">
          <span className="small-kicker">FIND US</span>
          <h2>Visit Our Campus Store</h2>
          <p>Looking for official PresUniv merchandise? Visit our physical store on campus.</p>

          <div className="about-location-card">
            <div className="about-map">
              <Icon name="map-pin" size={38} />
              <span>PRESUNIV STORE</span>
            </div>

            <div className="about-location-details">
              <h3>President University Store</h3>

              <p>
                <Icon name="map-pin" size={17} />
                President University Building A
              </p>

              <span className="about-location-badge">Campus Store</span>

              <button
                className="about-location-button"
                onClick={() => setShowLocation(!showLocation)}
              >
                {showLocation ? "Hide Location Details" : "View Location Details"}
                <Icon name="arrow" size={15} />
              </button>

              {showLocation && (
                <div className="about-location-extra">
                  <b>Store Location</b>
                  <p>President University Building A, Jababeka, Cikarang.</p>
                  <small>
                    Please confirm the exact store unit and operating hours with the university.
                  </small>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* CONTACT INFORMATION */}
        <div className="contact-cards">
          <div>
            <Icon name="profile" />
            <span>
              <b>Instagram</b>
              <p>Official store social channel</p>
            </span>
          </div>

          <div>
            <Icon name="help" />
            <span>
              <b>Help & Support</b>
              <p>Contact the store team for assistance</p>
            </span>
          </div>
        </div>

        <div className="notice">
          <Icon name="info" size={18} />
          <p>
            This app is an academic UI/UX prototype for stakeholder evaluation and does not
            represent a currently released official application.
          </p>
        </div>
      </main>
    </div>
  );
}

function FutureFeatures({ navigate }: { navigate: (s: Screen) => void }) {
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [reviewSent, setReviewSent] = useState(false);
  const [liked, setLiked] = useState<number[]>([]);
  const [activeFAQ, setActiveFAQ] = useState<number | null>(0);
  const [selectedProduct, setSelectedProduct] = useState(products[0].id);

  const product = products.find((p) => p.id === selectedProduct) || products[0];

  const posts = [
    {
      id: 1,
      name: "Nadia Putri",
      time: "2 hours ago",
      caption: "Ready for campus with my PresUniv hoodie!",
      crop: "hoodie",
      likes: 24,
    },
    {
      id: 2,
      name: "Kevin Alexander",
      time: "Yesterday",
      caption: "New semester essentials. Love the campus collection!",
      crop: "tumbler",
      likes: 18,
    },
    {
      id: 3,
      name: "Sarah Wijaya",
      time: "2 days ago",
      caption: "Representing PresUniv everywhere I go.",
      crop: "tee",
      likes: 32,
    },
  ];

  const faqs = [
    {
      q: "How can I place an order?",
      a: "Browse the product catalog, select your preferred merchandise, add it to your cart, and continue to checkout.",
    },
    {
      q: "What payment methods are available?",
      a: "The prototype provides Bank Transfer and Cash on Delivery (COD) as sample payment options.",
    },
    {
      q: "How can I track my order?",
      a: "Open the Orders page and select your order to view its current status and order progress.",
    },
    {
      q: "Can I return or exchange a product?",
      a: "Please contact the store team through the Help Center for assistance with return or exchange requests.",
    },
    {
      q: "Where is the physical store located?",
      a: "The proposed store location is President University Building A.",
    },
  ];

  return (
    <div className="screen">
      <TopBar title="Community & Help" onBack={() => navigate("profile")} />

      <main className="content future-content">
        {/* 1. PRODUCT REVIEWS & RATINGS */}
        <section className="future-section">
          <div className="future-kicker">CUSTOMER EXPERIENCE</div>
          <h2>Reviews & Ratings</h2>
          <p className="future-description">
            Share your experience and help other customers choose their merchandise.
          </p>

          <div className="future-rating-summary">
            <div>
              <strong>4.8</strong>
              <div className="future-stars">★★★★★</div>
              <small>Based on sample reviews</small>
            </div>
            <div className="future-rating-bars">
              {[5, 4, 3, 2, 1].map((n, i) => (
                <div key={n}>
                  <span>{n}</span>
                  <div>
                    <i style={{ width: `${[85, 65, 30, 12, 5][i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="future-product-select">
            <label>Choose a product</label>
            <select
              value={selectedProduct}
              onChange={(e) => {
                setSelectedProduct(Number(e.target.value));
                setReviewSent(false);
                setRating(0);
              }}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="future-review-card">
            <b>Write a review</b>
            <p>How would you rate this product?</p>

            <div className="future-rating-input">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  type="button"
                  key={n}
                  className={rating >= n ? "active" : ""}
                  onClick={() => setRating(n)}
                >
                  ★
                </button>
              ))}
            </div>

            <textarea
              rows={3}
              value={review}
              onChange={(e) => {
                setReview(e.target.value);
                setReviewSent(false);
              }}
              placeholder="Share your product experience..."
            />

            <button
              className="future-primary"
              disabled={rating === 0 || !review.trim()}
              onClick={() => setReviewSent(true)}
            >
              Submit Review
            </button>

            {reviewSent && (
              <p className="future-success">Your sample review has been submitted successfully!</p>
            )}
          </div>

          <div className="future-existing-review">
            <div className="future-avatar">NP</div>
            <div>
              <b>Nadia Putri</b>
              <div className="future-stars">★★★★★</div>
              <p>Great quality and comfortable to wear. Love the design!</p>
              <small>Verified sample review</small>
            </div>
          </div>
        </section>

        {/* 2. SOCIAL FEED */}
        <section className="future-section">
          <div className="future-kicker">CAMPUS COMMUNITY</div>
          <h2>Community Feed</h2>
          <p className="future-description">
            See how the PresUniv community styles their favorite merchandise.
          </p>

          {posts.map((post) => (
            <article className="future-post" key={post.id}>
              <div className="future-post-header">
                <div className="future-avatar">
                  {post.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <b>{post.name}</b>
                  <small>{post.time}</small>
                </div>
              </div>

              <ProductImage crop={post.crop} className="future-post-image" />

              <p>{post.caption}</p>

              <button
                className={`future-like ${liked.includes(post.id) ? "liked" : ""}`}
                onClick={() =>
                  setLiked((current) =>
                    current.includes(post.id)
                      ? current.filter((id) => id !== post.id)
                      : [...current, post.id],
                  )
                }
              >
                <Icon name="heart" size={18} />
                {post.likes + (liked.includes(post.id) ? 1 : 0)} Likes
              </button>
            </article>
          ))}
        </section>

        {/* 3. SIZE GUIDE */}
        <section className="future-section">
          <div className="future-kicker">FIND YOUR FIT</div>
          <h2>Size Guide</h2>
          <p className="future-description">
            Check the measurement guide before purchasing apparel.
          </p>

          <div className="future-table-wrap">
            <table className="future-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Chest</th>
                  <th>Length</th>
                  <th>Shoulder</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["S", "48 cm", "66 cm", "42 cm"],
                  ["M", "51 cm", "69 cm", "44 cm"],
                  ["L", "54 cm", "72 cm", "46 cm"],
                  ["XL", "57 cm", "75 cm", "48 cm"],
                ].map((row) => (
                  <tr key={row[0]}>
                    {row.map((value) => (
                      <td key={value}>{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="future-note">
            * Sample measurements for prototype purposes. Actual sizes may vary by product.
          </p>
        </section>

        {/* 4. PRODUCT SPECIFICATIONS */}
        <section className="future-section">
          <div className="future-kicker">PRODUCT DETAILS</div>
          <h2>Specifications</h2>
          <p className="future-description">
            Explore product information before making a purchase.
          </p>

          <div className="future-product-select">
            <label>Select merchandise</label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(Number(e.target.value))}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="future-spec-card">
            <ProductImage crop={product.crop} />
            <div>
              <span className="future-kicker">{product.category}</span>
              <h3>{product.name}</h3>
              <strong>{formatIDR(product.price)}</strong>
            </div>
          </div>

          <div className="future-spec-list">
            <div>
              <span>Category</span>
              <b>{product.category}</b>
            </div>
            <div>
              <span>Available color</span>
              <b>{product.tone}</b>
            </div>
            <div>
              <span>Availability</span>
              <b>{product.status}</b>
            </div>
            <div>
              <span>Product price</span>
              <b>{formatIDR(product.price)}</b>
            </div>
            <div>
              <span>Collection</span>
              <b>Official PresUniv</b>
            </div>
          </div>

          <button className="future-secondary" onClick={() => navigate("shop")}>
            Explore Products
          </button>
        </section>

        {/* 5. HELP CENTER & FAQ */}
        <section className="future-section">
          <div className="future-kicker">WE ARE HERE TO HELP</div>
          <h2>Help Center & FAQ</h2>
          <p className="future-description">
            Find answers to common questions about PresUniv Store.
          </p>

          <div className="future-faq">
            {faqs.map((item, index) => (
              <div className="future-faq-item" key={item.q}>
                <button onClick={() => setActiveFAQ(activeFAQ === index ? null : index)}>
                  <span>{item.q}</span>
                  <Icon name={activeFAQ === index ? "close" : "plus"} size={18} />
                </button>

                {activeFAQ === index && <p>{item.a}</p>}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function Notifications({
  navigate,
  selectProduct,
  unreadIds,
  markRead,
  markAllRead,
}: {
  navigate: (s: Screen) => void;
  selectProduct: (p: Product) => void;
  unreadIds: number[];
  markRead: (id: number) => void;
  markAllRead: () => void;
}) {
  const [filter, setFilter] = useState("All");

  const notifications = [
    {
      id: 1,
      type: "Products",
      title: "New arrival just landed",
      message: "The Essential Crest Tee is now available in ready stock.",
      time: "5 min ago",
      product: products[1],
      crop: "tee",
    },
    {
      id: 2,
      type: "Orders",
      title: "Your order is being processed",
      message: "Order PU-2508-1842 is now being prepared by the store team.",
      time: "32 min ago",
      screen: "orderDetail" as Screen,
      icon: "orders",
    },
    {
      id: 3,
      type: "Promos",
      title: "A new student offer is here",
      message: "Claim 10% off selected merchandise for your next order.",
      time: "2 hours ago",
      screen: "vouchers" as Screen,
      icon: "ticket",
    },
    {
      id: 4,
      type: "Orders",
      title: "Payment confirmed",
      message: "Payment for order PU-2508-1842 has been confirmed.",
      time: "Yesterday",
      screen: "orderDetail" as Screen,
      icon: "check",
    },
    {
      id: 5,
      type: "Products",
      title: "Pre-order closes soon",
      message: "Last chance to order the Founders Edition Hoodie.",
      time: "2 days ago",
      product: products[5],
      crop: "hoodie",
    },
  ];

  const visible = notifications.filter((item) => filter === "All" || item.type === filter);

  const openNotification = (item: (typeof notifications)[number]) => {
    markRead(item.id);

    if (item.product) {
      selectProduct(item.product);
    } else if (item.screen) {
      navigate(item.screen);
    }
  };

  return (
    <div className="screen">
      <header className="notification-header">
        <button className="icon-button" onClick={() => navigate("home")} aria-label="Go back">
          <Icon name="back" />
        </button>

        <h1>Notifications</h1>

        <button className="mark-read" onClick={markAllRead}>
          Mark all read
        </button>
      </header>

      <main className="content notification-content">
        <div className="tabs notification-tabs">
          {["All", "Orders", "Products", "Promos"].map((tab) => (
            <button
              className={filter === tab ? "active" : ""}
              onClick={() => setFilter(tab)}
              key={tab}
            >
              {tab}
            </button>
          ))}
        </div>

        {unreadIds.length > 0 && (
          <div className="notification-summary">
            <span>
              <Icon name="bell" size={17} />
            </span>

            <p>
              <b>{unreadIds.length} new updates</b>
              <small>Stay up to date with your orders and store releases.</small>
            </p>
          </div>
        )}

        <div className="notification-list">
          {visible.map((item) => (
            <button
              className={`notification-item ${unreadIds.includes(item.id) ? "unread" : ""}`}
              key={item.id}
              onClick={() => openNotification(item)}
            >
              {item.crop ? (
                <ProductImage crop={item.crop} />
              ) : (
                <span className={`notification-type type-${item.type.toLowerCase()}`}>
                  <Icon name={item.icon || "bell"} size={20} />
                </span>
              )}

              <span className="notification-copy">
                <span className="notification-meta">
                  {item.type}
                  <i /> {item.time}
                </span>

                <b>{item.title}</b>

                <p>{item.message}</p>

                <small>
                  {item.product
                    ? "View product"
                    : item.type === "Orders"
                      ? "Track order"
                      : "View offer"}{" "}
                  <Icon name="arrow" size={13} />
                </small>
              </span>

              {unreadIds.includes(item.id) && <i className="unread-dot" />}
            </button>
          ))}
        </div>

        {visible.length === 0 && (
          <div className="notification-empty">
            <Icon name="bell" size={30} />
            <h3>No notifications</h3>
            <p>There are no updates in this category yet.</p>
          </div>
        )}

        <p className="prototype-note">
          Notifications shown are sample updates for this interactive prototype.
        </p>
      </main>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selected, setSelected] = useState(products[0]);
  const [detailBack, setDetailBack] = useState<Screen>("shop");
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loggedIn, setLoggedIn] = useState(false);
  const [unreadIds, setUnreadIds] = useState([1, 2, 3]);

  const navigate = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const selectProduct = (p: Product, from: Screen = "shop") => {
    setSelected(p);
    setDetailBack(from);
    navigate("detail");
  };

  const addToCart = (p: Product, qty: number) =>
    setCartItems((current) => {
      const existing = current.find((item) => item.product.id === p.id);

      return existing
        ? current.map((item) =>
            item.product.id === p.id ? { ...item, qty: item.qty + qty } : item,
          )
        : [...current, { product: p, qty }];
    });

  const updateCartQty = (id: number, qty: number) =>
    setCartItems((current) =>
      current.map((item) => (item.product.id === id ? { ...item, qty } : item)),
    );

  const removeCartItem = (id: number) =>
    setCartItems((current) => current.filter((item) => item.product.id !== id));

  const cartCount = cartItems.reduce((total, item) => total + item.qty, 0);

  const lastCartProduct = cartItems.at(-1)?.product ?? products[0];

  const navScreens: Screen[] = ["home", "shop", "custom", "orders", "profile"];

  return (
    <div className="app-shell">
      {screen === "home" && (
        <Home
          navigate={navigate}
          selectProduct={(p) => selectProduct(p, "home")}
          cartCount={cartCount}
          unreadCount={unreadIds.length}
        />
      )}

      {screen === "shop" && (
        <Shop
          navigate={navigate}
          selectProduct={(p) => selectProduct(p, "shop")}
          cartCount={cartCount}
        />
      )}

      {screen === "detail" && (
        <Detail
          product={selected}
          navigate={navigate}
          addToCart={addToCart}
          onBack={() => navigate(detailBack)}
        />
      )}

      {screen === "cart" &&
        (cartItems.length ? (
          <Cart
            items={cartItems}
            updateQty={updateCartQty}
            removeItem={removeCartItem}
            navigate={navigate}
            onSelect={(p) => selectProduct(p, "cart")}
          />
        ) : (
          <div className="screen">
            <TopBar title="My Cart" onBack={() => navigate("shop")} />

            <div className="empty-state full">
              <Icon name="cart" size={40} />
              <h3>Your cart is empty</h3>
              <p>Discover something made for campus life.</p>

              <button className="primary-wide" onClick={() => navigate("shop")}>
                Browse merchandise
              </button>
            </div>
          </div>
        ))}

      {screen === "vouchers" && <Vouchers navigate={navigate} />}

      {screen === "checkout" && (
        <Checkout
          items={cartItems.length ? cartItems : [{ product: products[0], qty: 1 }]}
          navigate={navigate}
        />
      )}

      {screen === "confirmed" && <Confirmation product={lastCartProduct} navigate={navigate} />}

      {screen === "orders" && <Orders navigate={navigate} product={lastCartProduct} />}

      {screen === "orderDetail" && <OrderDetail navigate={navigate} product={lastCartProduct} />}

      {screen === "custom" && <Custom navigate={navigate} />}

      {screen === "profile" && (
        <Profile navigate={navigate} loggedIn={loggedIn} setLoggedIn={setLoggedIn} />
      )}

      {screen === "login" && (
        <Auth
          mode="login"
          navigate={navigate}
          onLogin={() => {
            setLoggedIn(true);
            navigate("profile");
          }}
        />
      )}

      {screen === "register" && (
        <Auth
          mode="register"
          navigate={navigate}
          onLogin={() => {
            setLoggedIn(true);
            navigate("profile");
          }}
        />
      )}

      {screen === "forgot" && <Auth mode="forgot" navigate={navigate} onLogin={() => {}} />}

      {screen === "about" && <About navigate={navigate} />}

      {screen === "future" && <FutureFeatures navigate={navigate} />}

      {screen === "notifications" && (
        <Notifications
          navigate={navigate}
          selectProduct={(p) => selectProduct(p, "notifications")}
          unreadIds={unreadIds}
          markRead={(id) => setUnreadIds((current) => current.filter((item) => item !== id))}
          markAllRead={() => setUnreadIds([])}
        />
      )}

      {navScreens.includes(screen) && <BottomNav active={screen} navigate={navigate} />}
    </div>
  );
}
