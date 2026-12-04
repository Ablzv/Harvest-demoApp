import { useState } from "react";
import {
  FARMS,
  IMAGES,
  PRODUCTS,
  farmById,
  formatNumber,
  productById,
} from "../lib/data";
import type { FarmId, ProductId } from "../lib/data";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";
import type { Order } from "../lib/store";
import Quantity from "./Quantity";

type CartViewProps = {
  onOrders: () => void;
  onMarket: () => void;
};

type Step = "cart" | "checkout" | "success";

type Form = {
  farm: FarmId;
  produce: ProductId;
  qty: number;
  name: string;
  card: string;
  phone: string;
  address: string;
};

// Mijoz o'ziga eng yaqin fermadan boshlaydi.
const NEAREST_FARM = [...FARMS].sort((a, b) => a.distanceKm - b.distanceKm)[0];

const START: Form = {
  farm: NEAREST_FARM.id,
  produce:
    PRODUCTS.find((product) => product.farm === NEAREST_FARM.id)?.id ??
    PRODUCTS[0].id,
  qty: 1,
  name: "",
  card: "",
  phone: "",
  address: "",
};

const formatCard = (raw: string): string =>
  raw
    .replace(/\D/g, "")
    .slice(0, 16)
    .replace(/(\d{4})(?=\d)/g, "$1 ");

const formatQty = (raw: string): number => {
  const digits = raw.replace(/\D/g, "").slice(0, 2);
  return digits ? Math.min(Number(digits), 99) : 0;
};

export default function CartView({ onOrders, onMarket }: CartViewProps) {
  const { dict } = useSettings();
  const { cart, setQty, remove, clear, totals, placeOrder, lastOrder, notify } =
    useStore();

  const [step, setStep] = useState<Step>("cart");
  const [windowIndex, setWindowIndex] = useState(0);
  const [form, setForm] = useState<Form>(START);
  const [error, setError] = useState("");
  const [placed, setPlaced] = useState<Order | null>(null);

  const cartInfo = dict.cart;
  const order = placed ?? lastOrder;
  const chosenPrice = productById(form.produce).price * form.qty;

  const submit = () => {
    const digits = form.phone.replace(/\D/g, "");
    const card = form.card.replace(/\D/g, "");
    if (
      form.qty < 1 ||
      form.qty > 99 ||
      form.name.trim().length < 2 ||
      card.length !== 16 ||
      digits.length < 9 ||
      form.address.trim().length < 5
    ) {
      setError(cartInfo.validation);
      return;
    }

    const created = placeOrder(
      windowIndex,
      { id: form.produce, qty: form.qty },
      {
        farm: form.farm,
        produce: form.produce,
        qty: form.qty,
        name: form.name.trim(),
        phone: form.phone.trim(),
        address: form.address.trim(),
      },
    );
    setPlaced(created);
    setError("");
    setForm({ ...START, farm: form.farm, produce: form.produce });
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

          {order.details ? (
            <p className="order-note">
              {dict.produce[order.details.produce].name} · {order.details.qty}{" "}
              {cartInfo.kg} · {farmById(order.details.farm).name}
            </p>
          ) : null}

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
            <label className="select">
              <span className="search-label">{cartInfo.farm}</span>
              <select
                value={form.farm}
                onChange={(event) => {
                  const farm = event.target.value as FarmId;
                  const first = PRODUCTS.find((product) => product.farm === farm);
                  setForm({
                    ...form,
                    farm,
                    produce: first ? first.id : form.produce,
                  });
                }}
              >
                {FARMS.map((farm) => (
                  <option key={farm.id} value={farm.id}>
                    {farm.name} · {farm.distanceKm} km
                  </option>
                ))}
              </select>
            </label>

            <label className="select">
              <span className="search-label">{cartInfo.produce}</span>
              <select
                value={form.produce}
                onChange={(event) => {
                  const produce = event.target.value as ProductId;
                  setForm({
                    ...form,
                    produce,
                    farm: productById(produce).farm,
                  });
                }}
              >
                {PRODUCTS.map((product) => (
                  <option key={product.id} value={product.id}>
                    {dict.produce[product.id].name} ·{" "}
                    {farmById(product.farm).name}
                  </option>
                ))}
              </select>
            </label>

            <label className="field">
              <span className="search-label">{cartInfo.qty}</span>
              <input
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                value={form.qty === 0 ? "" : form.qty}
                onChange={(event) =>
                  setForm({ ...form, qty: formatQty(event.target.value) })
                }
              />
              <span className="field-note">
                {formatNumber(chosenPrice)} {cartInfo.sum} · {form.qty}{" "}
                {cartInfo.kg}
              </span>
            </label>

            <label className="field">
              <span className="search-label">{cartInfo.name}</span>
              <input
                value={form.name}
                placeholder={cartInfo.namePh}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>

            <label className="field">
              <span className="search-label">{cartInfo.card}</span>
              <input
                value={form.card}
                placeholder={cartInfo.cardPh}
                inputMode="numeric"
                autoComplete="cc-number"
                onChange={(event) =>
                  setForm({ ...form, card: formatCard(event.target.value) })
                }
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
                onChange={(event) =>
                  setForm({ ...form, address: event.target.value })
                }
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
            <span>
              {formatNumber(totals.subtotal)} {cartInfo.sum}
            </span>
          </div>
          <div className="summary-row">
            <span>{cartInfo.commission}</span>
            <span>
              {formatNumber(totals.commission)} {cartInfo.sum}
            </span>
          </div>
          <div className="summary-row is-total">
            <span>{cartInfo.total}</span>
            <span>
              {formatNumber(totals.total)} {cartInfo.sum}
            </span>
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
