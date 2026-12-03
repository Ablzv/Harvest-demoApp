import { useState } from "react";
import { IMAGES, farmById, formatNumber, productById } from "../lib/data";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";
import type { Order } from "../lib/store";
import Quantity from "./Quantity";

type CartViewProps = {
  onOrders: () => void;
  onMarket: () => void;
};

type Step = "cart" | "checkout" | "success";

export default function CartView({ onOrders, onMarket }: CartViewProps) {
  const { dict } = useSettings();
  const { cart, setQty, remove, clear, totals, placeOrder, lastOrder, notify } =
    useStore();

  const [step, setStep] = useState<Step>("cart");
  const [windowIndex, setWindowIndex] = useState(0);
  const [form, setForm] = useState({ name: "", phone: "", address: "" });
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);

  const cartInfo = dict.cart;
  const order = placed ?? lastOrder;

  const submit = () => {
    const digits = form.phone.replace(/\D/g, "");
    if (form.name.trim().length < 2 || digits.length < 9 || form.address.trim().length < 5) {
      setError(cartInfo.validation);
      return;
    }

    const created = placeOrder(windowIndex);
    setPlaced(created);
    setError("");
    setForm({ name: "", phone: "", address: "" });
    setStep("success");
    notify(dict.toast.placed);
  };

  if (step === "success" && order) {
    return (
      <section className="cart">
        <div className="success-card">
          <span className="success-check" aria-hidden="true">
            ✓
          </span>
          <h1 className="success-title">{dict.success.title}</h1>
          <p className="view-lead">{dict.success.desc}</p>

          <div className="success-grid">
            <div className="success-cell">
              <span>{dict.success.orderNo}</span>
              <strong>{order.id}</strong>
            </div>
            <div className="success-cell">
              <span>{dict.success.window}</span>
              <strong>{cartInfo.windows[order.window]}</strong>
            </div>
            <div className="success-cell">
              <span>{dict.success.total}</span>
              <strong>
                {formatNumber(order.total)} {cartInfo.sum}
              </strong>
            </div>
          </div>

          <div className="success-actions">
            <button type="button" className="btn btn-primary" onClick={onOrders}>
              {dict.success.orders}
            </button>
            <button type="button" className="btn btn-ghost" onClick={onMarket}>
              {dict.success.market}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="cart">
        <h1 className="view-title">{cartInfo.title}</h1>
        <div className="empty-state">
          <p className="empty-title">{cartInfo.empty}</p>
          <p className="empty-desc">{cartInfo.emptyHint}</p>
          <button type="button" className="btn btn-primary" onClick={onMarket}>
            {cartInfo.toMarket}
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="cart">
      <div className="market-head">
        <div>
          <p className="eyebrow">
            <span className="live-dot" /> {dict.market.live}
          </p>
          <h1 className="view-title">
            {step === "checkout" ? cartInfo.formTitle : cartInfo.title}
          </h1>
          <p className="view-lead">
            {cart.length} {cartInfo.items} · {formatNumber(totals.total)}{" "}
            {cartInfo.sum}
          </p>
        </div>
        {step === "checkout" ? (
          <button type="button" className="link-btn" onClick={() => setStep("cart")}>
            ← {cartInfo.backToCart}
          </button>
        ) : (
          <button type="button" className="link-btn" onClick={clear}>
            {cartInfo.clear}
          </button>
        )}
      </div>

      <div className="cart-layout">
        {step === "checkout" ? (
          <div className="form">
            <label className="field">
              <span className="search-label">{cartInfo.name}</span>
              <input
                value={form.name}
                placeholder={cartInfo.namePh}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <label className="field">
              <span className="search-label">{cartInfo.phone}</span>
              <input
                value={form.phone}
                placeholder={cartInfo.phonePh}
                inputMode="tel"
                onChange={(event) => setForm({ ...form, phone: event.target.value })}
              />
            </label>
            <label className="field">
              <span className="search-label">{cartInfo.address}</span>
              <input
                value={form.address}
                placeholder={cartInfo.addressPh}
                onChange={(event) => setForm({ ...form, address: event.target.value })}
              />
            </label>

            <div className="window-picker">
              <span className="search-label">{cartInfo.window}</span>
              {cartInfo.windows.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className="window-btn"
                  aria-pressed={windowIndex === index}
                  onClick={() => setWindowIndex(index)}
                >
                  {label}
                </button>
              ))}
            </div>

            {error ? <p className="form-error">{error}</p> : null}
          </div>
        ) : (
          <div className="cart-list">
            {cart.map((line) => {
              const product = productById(line.id);
              const info = dict.produce[line.id];
              return (
                <div className="cart-row" key={line.id}>
                  <img
                    className="cart-thumb"
                    src={IMAGES[line.id]}
                    alt={info.name}
                    loading="lazy"
                  />
                  <div>
                    <div className="cart-name">{info.name}</div>
                    <div className="cart-meta">
                      {farmById(product.farm).name} · {info.unit}
                    </div>
                    <div className="cart-price">
                      {formatNumber(product.price * line.qty)} {cartInfo.sum}
                    </div>
                  </div>
                  <div className="cart-controls">
                    <Quantity
                      value={line.qty}
                      label={info.name}
                      onDec={() => setQty(line.id, line.qty - 1)}
                      onInc={() => setQty(line.id, line.qty + 1)}
                    />
                    <button
                      type="button"
                      className="link-btn"
                      onClick={() => remove(line.id)}
                    >
                      {cartInfo.remove}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <aside className="summary">
          {step === "cart" ? (
            <div className="window-picker">
              <span className="search-label">{cartInfo.window}</span>
              {cartInfo.windows.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className="window-btn"
                  aria-pressed={windowIndex === index}
                  onClick={() => setWindowIndex(index)}
                >
                  {label}
                </button>
              ))}
            </div>
          ) : null}

          <div className="summary-row">
            <span>{cartInfo.subtotal}</span>
            <span>{formatNumber(totals.subtotal)} {cartInfo.sum}</span>
          </div>
          <div className="summary-row">
            <span>{cartInfo.commission}</span>
            <span>{formatNumber(totals.commission)} {cartInfo.sum}</span>
          </div>
          <div className="summary-row is-total">
            <span>{cartInfo.total}</span>
            <span>{formatNumber(totals.total)} {cartInfo.sum}</span>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => (step === "checkout" ? submit() : setStep("checkout"))}
          >
            {step === "checkout" ? cartInfo.confirm : cartInfo.checkout}
          </button>
          <p className="order-note">{cartInfo.note}</p>
        </aside>
      </div>
    </section>
  );
}
