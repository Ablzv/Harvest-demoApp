import { farmById, formatNumber, productById } from "../lib/data";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";

type OrdersViewProps = {
  onMarket: () => void;
};

export default function OrdersView({ onMarket }: OrdersViewProps) {
  const { dict, lang } = useSettings();
  const { orders } = useStore();

  const timeLabel = (createdAt: number) =>
    new Date(createdAt).toLocaleTimeString(
      lang === "ru" ? "ru-RU" : lang === "en" ? "en-GB" : "uz-UZ",
      { hour: "2-digit", minute: "2-digit" },
    );

  return (
    <section className="orders">
      <div className="market-head">
        <div>
          <p className="eyebrow">
            <span className="live-dot" /> {dict.orders.live}
          </p>
          <h1 className="view-title">{dict.orders.title}</h1>
          <p className="view-lead">{dict.orders.lead}</p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <p className="empty-title">{dict.orders.empty}</p>
          <p className="empty-desc">{dict.orders.emptyHint}</p>
          <button type="button" className="btn btn-primary" onClick={onMarket}>
            {dict.cart.toMarket}
          </button>
        </div>
      ) : (
        <div className="order-list">
          {orders.map((order) => {
            const itemCount = order.lines.reduce((sum, line) => sum + line.qty, 0);
            const farms = [
              ...new Set(order.lines.map((line) => farmById(productById(line.id).farm).name)),
            ];
            const currentStatus = dict.orders.statuses[order.status];

            return (
              <article className="order-card" key={order.id}>
                <div className="order-head">
                  <div>
                    <span className="order-id">{order.id}</span>
                    <span className="order-meta">
                      {" "}
                      · {timeLabel(order.createdAt)} · {itemCount} {dict.orders.items}
                    </span>
                  </div>
                  <span className="status-chip">{currentStatus}</span>
                </div>

                <p className="order-items">{farms.join(", ")}</p>

                <ol className="timeline">
                  {dict.orders.statuses.map((label, index) => (
                    <li
                      key={label}
                      className={`timeline-step${index <= order.status ? " is-done" : ""}${
                        index === order.status ? " is-current" : ""
                      }`}
                    >
                      <span className="timeline-dot" aria-hidden="true" />
                      <span className="timeline-label">{label}</span>
                    </li>
                  ))}
                </ol>

                <p className="order-total">
                  <span>
                    {dict.orders.window}: {dict.cart.windows[order.window]}
                  </span>
                  <span>
                    {formatNumber(order.total)} {dict.orders.sum}
                  </span>
                </p>
                <p className="order-note">{dict.orders.note}</p>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
