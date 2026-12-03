import { useState } from "react";
import TopBar from "./components/TopBar";
import MarketView from "./components/MarketView";
import FarmsView from "./components/FarmsView";
import CartView from "./components/CartView";
import OrdersView from "./components/OrdersView";
import Showcase from "./components/Showcase";
import { SettingsProvider, useSettings } from "./lib/settings";
import { StoreProvider, useStore } from "./lib/store";
import type { FarmId } from "./lib/data";
import type { Tab } from "./lib/i18n";

export default function App() {
  return (
    <SettingsProvider>
      <StoreProvider>
        <Demo />
      </StoreProvider>
    </SettingsProvider>
  );
}

function Demo() {
  const { dict } = useSettings();
  const { toast } = useStore();
  const [tab, setTab] = useState<Tab>("market");
  const [showcase, setShowcase] = useState<FarmId | null>(null);

  return (
    <div className="app">
      <TopBar tab={tab} onTab={setTab} />

      <main className="view">
        {tab === "market" ? <MarketView onOpenCart={() => setTab("cart")} /> : null}
        {tab === "farms" ? <FarmsView onOpen={setShowcase} /> : null}
        {tab === "cart" ? (
          <CartView onOrders={() => setTab("orders")} onMarket={() => setTab("market")} />
        ) : null}
        {tab === "orders" ? <OrdersView onMarket={() => setTab("market")} /> : null}
      </main>

      <footer className="app-foot">
        <span>{dict.cart.note}</span>
        <a href={dict.siteUrl} target="_blank" rel="noopener noreferrer">
          {dict.back} · harvest
        </a>
      </footer>

      {showcase ? (
        <Showcase farmId={showcase} onClose={() => setShowcase(null)} />
      ) : null}

      <div className={`toast${toast ? " is-on" : ""}`} role="status" aria-live="polite">
        {toast}
      </div>
    </div>
  );
}
