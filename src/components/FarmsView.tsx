import {
  FARMS,
  IMAGES,
  PRODUCTS,
  PRODUCT_ACCENT,
  formatNumber,
} from "../lib/data";
import type { FarmId } from "../lib/data";
import { useSettings } from "../lib/settings";

type FarmsViewProps = {
  onOpen: (farm: FarmId) => void;
};

export default function FarmsView({ onOpen }: FarmsViewProps) {
  const { dict } = useSettings();

  return (
    <section className="farms">
      <div className="market-head">
        <div>
          <p className="eyebrow">
            <span className="live-dot" /> {dict.market.live}
          </p>
          <h1 className="view-title">{dict.farms.title}</h1>
          <p className="view-lead">{dict.farms.lead}</p>
        </div>
        <span className="chip chip--soft">{dict.showcase.eyebrow}</span>
      </div>

      <div className="farm-grid">
        {FARMS.map((farm) => {
          const products = PRODUCTS.filter((product) => product.farm === farm.id);
          const totalStock = products.reduce((sum, product) => sum + product.stock, 0);

          return (
            <article className="farm-card" key={farm.id}>
              <div className="farm-head">
                <div>
                  <h2 className="farm-name">{farm.name}</h2>
                  <p className="farm-area">
                    {farm.area} · {farm.distanceKm} km
                  </p>
                </div>
                <span className="farm-rating">★ {farm.rating.toFixed(1)}</span>
              </div>

              <div className="farm-media">
                {products.map((product) => (
                  <span
                    className="farm-thumb"
                    key={product.id}
                    style={{ borderColor: PRODUCT_ACCENT[product.id] }}
                    title={dict.produce[product.id].name}
                  >
                    <img
                      src={IMAGES[product.id]}
                      alt={dict.produce[product.id].name}
                      loading="lazy"
                    />
                  </span>
                ))}
              </div>

              <div className="chips">
                {products.map((product) => (
                  <span className="chip chip--soft" key={product.id}>
                    {dict.produce[product.id].name}
                  </span>
                ))}
              </div>

              <p className="farm-stock">
                {dict.farms.stock}: {formatNumber(totalStock)} {dict.market.kg}
              </p>

              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => onOpen(farm.id)}
              >
                {dict.showcase.cta}
                <span className="btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
