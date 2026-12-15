import { useEffect, useState } from "react";
import "../App.css";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const loadProducts = async () => {
      try {
        setIsLoading(true);
        const res = await fetch("https://dummyjson.com/products", {
          signal: controller.signal,
        });

        if (!res.ok) throw new Error(`HTTP error! Status: ${res.status}`);

        const data = await res.json();
        setProducts(data.products ?? []);
        setTotal(data.total ?? 0);
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
    return () => controller.abort();
  }, []);

  // Tracks cursor position per card to drive CSS 3D tilt & spotlight variables
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = ((x / rect.width) - 0.5) * 16; // -8deg to +8deg
    const rotateX = ((y / rect.height) - 0.5) * -16;

    card.style.setProperty("--mx", `${x}px`);
    card.style.setProperty("--my", `${y}px`);
    card.style.setProperty("--rx", `${rotateX.toFixed(2)}deg`);
    card.style.setProperty("--ry", `${rotateY.toFixed(2)}deg`);
  };

  const handleMouseLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
  };

  if (isLoading) {
    return (
      <div className="cyber-status">
        <div className="cyber-scanner">LOADING_CATALOG_DATA...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="cyber-status">
        <div className="cyber-error">SYSTEM_FAULT: {error}</div>
      </div>
    );
  }

  return (
    <div className="storefront">
      {/* Kinetic Marquee Top Bar */}
      <div className="ticker-wrap">
        <div className="ticker-track">
          <span>★ DROP // 2026</span>
          <span>★ TOTAL INVENTORY: {total} UNITS</span>
          <span>★ EXPRESS WORLDWIDE DISPATCH</span>
          <span>★ VERIFIED QUALITY</span>
          <span>★ DROP // 2026</span>
          <span>★ TOTAL INVENTORY: {total} UNITS</span>
          <span>★ EXPRESS WORLDWIDE DISPATCH</span>
          <span>★ VERIFIED QUALITY</span>
        </div>
      </div>

      <main className="store-container">
        <header className="store-header">
          <div className="index-tag">INDEX [01—{products.length}]</div>
          <h1 className="store-title">
            CATALOG<span className="acid-dot">.</span>ARCHIVE
          </h1>
          <p className="store-meta">
            DISPLAYING <strong>{products.length}</strong> OF{" "}
            <strong>{total}</strong> ITEMS
          </p>
        </header>

        <section className="bento-grid">
          {products.map((item, idx) => (
            <article
              key={item.id}
              className="holo-card"
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
            >
              <div className="holo-card-inner">
                {/* Top Metadata Strip */}
                <div className="card-topbar">
                  <span className="item-serial">
                    #{String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="item-category">{item.category}</span>
                  <span className="item-rating">★ {item.rating}</span>
                </div>

                {/* Image Stage with Blueprint Grid */}
                <div className="image-stage">
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    loading="lazy"
                    className="stage-img"
                  />
                  {item.discountPercentage > 10 && (
                    <span className="discount-sticker">
                      -{Math.round(item.discountPercentage)}%
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="card-content">
                  <h2 className="item-title">{item.title}</h2>
                  <p className="item-desc">{item.description}</p>

                  <div className="card-action-bar">
                    <div className="price-box">
                      <span className="price-label">PRICE</span>
                      <span className="price-value">${item.price}</span>
                    </div>

                    <button type="button" className="brutal-btn">
                      <span>ACQUIRE</span>
                      <span className="arrow">↗</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Products;