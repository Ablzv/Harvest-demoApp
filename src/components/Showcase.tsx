import { useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import {
  IMAGES,
  PRODUCTS,
  PRODUCT_ACCENT,
  farmById,
  formatNumber,
} from "../lib/data";
import type { FarmId } from "../lib/data";
import { PRODUCE_NOTES } from "../lib/produceNotes";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";
import Quantity from "./Quantity";
import "./showcase.css";

type ShowcaseProps = {
  farmId: FarmId;
  onClose: () => void;
};

export default function Showcase({ farmId, onClose }: ShowcaseProps) {
  const { dict, lang } = useSettings();
  const { add, setQty, qtyOf, notify } = useStore();
  const farm = farmById(farmId);
  const products = PRODUCTS.filter((product) => product.farm === farmId);

  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const current = active === null ? null : products[active];
  const tint = current ? PRODUCT_ACCENT[current.id] : "#c6f24e";
  const qty = current ? qtyOf(current.id) : 0;

  const shift = (direction: 1 | -1) => {
    if (products.length === 0) return;
    const base = active ?? 0;
    setActive((base + direction + products.length) % products.length);
  };

  const release = () => setActive(null);

  useEffect(() => {
    closeRef.current?.focus();
    const body = document.body;
    const previous = body.style.overflow;
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = previous;
    };
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (active === null) onClose();
        else release();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        shift(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        shift(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const spread = (index: number) =>
    active === null ? index - (products.length - 1) / 2 : index - active;

  return (
    <div
      className={`showcase${current ? " has-selection" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${farm.name} — ${dict.showcase.eyebrow}`}
      style={{ "--sv-tint": tint } as CSSProperties}
    >
      {current ? (
        <img className="showcase-bg" src={IMAGES[current.id]} alt="" aria-hidden="true" />
      ) : null}
      <div className="showcase-veil" aria-hidden="true" />

      <header className="showcase-bar">
        <div>
          <p className="eyebrow">
            <span className="live-dot" /> {dict.showcase.eyebrow} · {farm.area}
          </p>
          <h2 className="showcase-title">{farm.name}</h2>
          <p className="showcase-sub">
            {farm.distanceKm} km · ★ {farm.rating.toFixed(1)} · {products.length}{" "}
            {dict.cart.items}
          </p>
        </div>
        <button
          ref={closeRef}
          type="button"
          className="showcase-close"
          onClick={onClose}
          aria-label={dict.showcase.close}
        >
          ✕
        </button>
      </header>

      <div className="showcase-stage">
        <div className="showcase-row">
          {products.map((product, index) => {
            const offset = spread(index);
            const distance = Math.abs(offset);
            const info = dict.produce[product.id];
            const isActive = index === active;

            return (
              <button
                key={product.id}
                type="button"
                className={`showcase-item${isActive ? " is-active" : ""}`}
                style={
                  {
                    "--x": `${offset * 156}px`,
                    "--z": `${Math.min(distance, 3) * -58}px`,
                    "--rot": `${-offset * 7}deg`,
                    "--scale": `${Math.max(0.78, 1 - Math.min(distance, 3) * 0.075)}`,
                    opacity: Math.max(0.35, 1 - Math.min(distance, 3) * 0.2),
                    zIndex: 30 - Math.round(distance * 3),
                  } as CSSProperties
                }
                aria-pressed={isActive}
                onClick={() => setActive(isActive ? null : index)}
              >
                <span className="showcase-float">
                  <span className="showcase-card">
                    <img src={IMAGES[product.id]} alt={info.name} draggable={false} />
                  </span>
                </span>
                <span className="showcase-name">{info.name}</span>
              </button>
            );
          })}
        </div>
        <div className="showcase-floor" aria-hidden="true" />
      </div>

      {products.length > 1 ? (
        <>
          <button
            type="button"
            className="showcase-arrow is-prev"
            onClick={() => shift(-1)}
            aria-label={dict.showcase.prev}
          >
            ←
          </button>
          <button
            type="button"
            className="showcase-arrow is-next"
            onClick={() => shift(1)}
            aria-label={dict.showcase.next}
          >
            →
          </button>
        </>
      ) : null}

      <p className={`showcase-hint${current ? " is-hidden" : ""}`}>
        {dict.showcase.hint}
      </p>

      <div className={`showcase-detail${current ? " is-open" : ""}`}>
        {current ? (
          <>
            <img
              className="showcase-detail-img"
              src={IMAGES[current.id]}
              alt=""
              aria-hidden="true"
            />
            <div className="showcase-detail-body">
              <div className="showcase-detail-head">
                <div>
                  <p className="eyebrow">{dict.showcase.infoTitle}</p>
                  <h3>{dict.produce[current.id].name}</h3>
                  <p className="showcase-detail-unit">{dict.produce[current.id].unit}</p>
                </div>
                <button type="button" className="link-btn" onClick={release}>
                  {dict.showcase.back}
                </button>
              </div>

              <p className="showcase-detail-note">{PRODUCE_NOTES[lang][current.id]}</p>

              <dl className="showcase-facts">
                <div>
                  <dt>{dict.showcase.farm}</dt>
                  <dd>{farm.name}</dd>
                </div>
                <div>
                  <dt>{dict.showcase.distance}</dt>
                  <dd>{farm.distanceKm} km</dd>
                </div>
                <div>
                  <dt>{dict.showcase.rating}</dt>
                  <dd>★ {farm.rating.toFixed(1)}</dd>
                </div>
                <div>
                  <dt>{dict.showcase.price}</dt>
                  <dd>
                    {formatNumber(current.price)} {dict.market.perKg}
                  </dd>
                </div>
              </dl>

              <div className="showcase-stock">
                <div className="stock-bar">
                  <span
                    style={{
                      width: `${Math.max(
                        8,
                        Math.min(100, Math.round((current.stock / 340) * 100)),
                      )}%`,
                    }}
                  />
                </div>
                <small>
                  {current.stock} {dict.market.kg} · {dict.showcase.stock}
                </small>
              </div>

              <div className="showcase-actions">
                {qty > 0 ? (
                  <Quantity
                    value={qty}
                    label={dict.produce[current.id].name}
                    onDec={() => setQty(current.id, qty - 1)}
                    onInc={() => setQty(current.id, qty + 1)}
                  />
                ) : null}
                <button
                  type="button"
                  className={`btn btn-primary${qty > 0 ? " is-soft" : ""}`}
                  onClick={() => {
                    add(current.id);
                    if (qty === 0) notify(dict.toast.added);
                  }}
                >
                  {qty > 0 ? dict.market.inCart : dict.market.add}
                </button>
              </div>
            </div>
          </>
        ) : null}
      </div>
    </div>
  );
}
