import Controls from "./Controls";
import type { Tab } from "../lib/i18n";
import { useSettings } from "../lib/settings";
import { useStore } from "../lib/store";

type TopBarProps = {
  tab: Tab;
  onTab: (tab: Tab) => void;
};

export default function TopBar({ tab, onTab }: TopBarProps) {
  const { dict } = useSettings();
  const { cartCount, orders } = useStore();

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "market", label: dict.tabs.market, count: 0 },
    { id: "farms", label: dict.tabs.farms, count: 0 },
    { id: "cart", label: dict.tabs.cart, count: cartCount },
    { id: "orders", label: dict.tabs.orders, count: orders.length },
  ];

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a className="brand" href={dict.siteUrl} target="_blank" rel="noopener noreferrer">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path
                d="M12 3c4.6 2.3 6.7 5.9 6.7 9.4 0 4-3.1 7.4-6.7 8.6-3.6-1.2-6.7-4.6-6.7-8.6C5.3 8.9 7.4 5.3 12 3Z"
                fill="currentColor"
                opacity="0.2"
              />
              <path
                d="M12 3c4.6 2.3 6.7 5.9 6.7 9.4 0 4-3.1 7.4-6.7 8.6-3.6-1.2-6.7-4.6-6.7-8.6C5.3 8.9 7.4 5.3 12 3Z"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
              />
              <path d="M12 6v12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </span>
          <span className="brand-word">HARVEST</span>
          <span className="badge">{dict.demoBadge}</span>
        </a>

        <div className="topbar-right">
          <Controls />
          <a className="back-link" href={dict.siteUrl} target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">←</span> {dict.back}
          </a>
        </div>
      </div>

      <nav className="tabs" aria-label={dict.a11y.tabs}>
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            className="tab"
            aria-pressed={tab === item.id}
            onClick={() => onTab(item.id)}
          >
            {item.label}
            {item.count > 0 ? <span className="tab-count">{item.count}</span> : null}
          </button>
        ))}
      </nav>
    </header>
  );
}
