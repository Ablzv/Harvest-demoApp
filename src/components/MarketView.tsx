import { useMemo, useState } from "react";
import {
  FARMS,
  IMAGES,
  PRODUCTS,
  farmById,
  formatNumber,
} from "../lib/data";
import type { Category, FarmId } from "../lib/data";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";
import Quantity from "./Quantity";

type CategoryFilter = "all" | Category;

type MarketViewProps = {
  onOpenCart: () => void;
};

export default function MarketView({ onOpenCart }: MarketViewProps) {
  const { dict } = useSettings();
  const { add, setQty, qtyOf, notify, cartCount } = useStore();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [farm, setFarm] = useState<"all" | FarmId>("all");

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: dict.market.categories.all },
    { id: "veg", label: dict.market.categories.veg },
    { id: "greens", label: dict.market.categories.greens },
    { id: "fruit", label: dict.market.categories.fruit },
  ];

  const products = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (category !== "all" && product.category !== category) return false;
      if (farm !== "all" && product.farm !== farm) return false;
      if (!needle) return true;
      const label = `${dict.produce[product.id].name} ${dict.produce[product.id].unit} ${farmById(product.farm).name}`;
      return label.toLowerCase().includes(needle);
    });
  }, [category, farm, query, dict]);

  return (
    <section className="market">
      <div className="market-head">
        <div>
          <p className="eyebrow">
            <span className="live-dot" /> {dict.market.live}
          </p>
          <h1 className="view-title">{dict.market.title}</h1>
          <p className="view-lead">{dict.market.lead}</p>
        </div>

        <button type="button" className="cart-pill" onClick={onOpenCart}>
          <span aria-hidden="true">🧺</span>
          {dict.tabs.cart}
          <span className="cart-pill-count">{cartCount}</span>
        </button>
      </div>

      <div className="toolbar">
        <label className="search">
          <span className="search-label">{dict.market.searchLabel}</span>
          <input
            type="search"
            value={query}
            placeholder={dict.market.searchPh}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <label className="select">
          <span className="search-label">{dict.market.farmFilter}</span>
          <select
            value={farm}
            onChange={(event) => setFarm(event.target.value as "all" | FarmId)}
          >
            <option value="all">{dict.market.allFarms}</option>
            {FARMS.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </label>

        <div className="chips" role="group" aria-label={dict.market.searchLabel}>
          {categories.map((item) => (
            <button
              key={item.id}
              type="button"
              className="chip-btn"
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {products.length === 0 ? (
        <p className="empty-note">{dict.market.noResults}</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => {
            const info = dict.produce[product.id];
            const farmInfo = farmById(product.farm);
            const qty = qtyOf(product.id);
            const stockPercent = Math.max(6, Math.min(100, Math.round((product.stock / 340) * 100)));

            return (
              <article className="product" key={product.id}>
                <div className="product-media">
                  <img src={IMAGES[product.id]} alt={info.name} loading="lazy" />
                  <span className="product-farm">
                    {farmInfo.name} · {farmInfo.distanceKm} km
                  </span>
                </div>

                <div className="product-body">
                  <div className="product-title">
                    <h2>{info.name}</h2>
                    <span>{info.unit}</span>
                  </div>

                  <p className="product-price">
                    {formatNumber(product.price)} <small>{dict.market.perKg}</small>
                  </p>

                  <div className="stock-bar">
                    <span style={{ width: `${stockPercent}%` }} />
                    <small>
                      {product.stock} {dict.market.kg} {dict.market.stock}
                    </small>
                  </div>

                  <div className="product-foot">
                    {qty > 0 ? (
                      <Quantity
                        value={qty}
                        label={info.name}
                        onDec={() => setQty(product.id, qty - 1)}
                        onInc={() => setQty(product.id, qty + 1)}
                      />
                    ) : null}
                    <button
                      type="button"
                      className={`btn btn-primary btn-sm${qty > 0 ? " is-soft" : ""}`}
                      onClick={() => {
                        add(product.id);
                        if (qty === 0) notify(dict.toast.added);
                      }}
                    >
                      {qty > 0 ? dict.market.inCart : dict.market.add}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
