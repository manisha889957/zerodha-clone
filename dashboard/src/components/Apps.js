import React, { useState } from "react";

const apps = [
  { name: "Console", cat: "Reports", color: "#387ed1", url: "https://console.zerodha.com", desc: "The central dashboard for your Zerodha account. Reports, ledger, P&L and tax statements." },
  { name: "Coin", cat: "Invest", color: "#4caf50", url: "https://coin.zerodha.com", desc: "Buy direct mutual funds online, commission-free, delivered directly to your Demat account." },
  { name: "Kite Connect", cat: "Developers", color: "#ff5722", url: "https://kite.trade", desc: "Build powerful trading platforms and apps with our HTTP/JSON APIs." },
  { name: "Varsity", cat: "Learn", color: "#9c27b0", url: "https://zerodha.com/varsity", desc: "An easy to grasp, collection of stock market lessons with in-depth coverage and illustrations." },
  { name: "Streak", cat: "Trade", color: "#00897b", url: "https://streak.tech", desc: "Algo and backtest trading strategies without writing a single line of code." },
  { name: "Sensibull", cat: "Trade", color: "#f9a825", url: "https://sensibull.com", desc: "Options trading platform with strategy builder, analytics and payoff charts." },
  { name: "smallcase", cat: "Invest", color: "#3f51b5", url: "https://smallcase.zerodha.com", desc: "Invest in portfolios of stocks and ETFs built around a theme or an idea." },
  { name: "Ditto", cat: "Insurance", color: "#e91e63", url: "https://dittoinsurance.com", desc: "Free expert advice on health and term insurance, with no spam and no commission." },
];

const cats = ["All", ...Array.from(new Set(apps.map((a) => a.cat)))];

const Apps = () => {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("All");

  const shown = apps.filter(
    (a) =>
      (cat === "All" || a.cat === cat) &&
      (a.name + a.desc).toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <h3 className="title">Apps</h3>
      <p className="apps-sub">Apps and tools from the Zerodha ecosystem, built to work with your account.</p>

      <div className="apps-toolbar">
        <input
          className="apps-search"
          placeholder="Search apps"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="apps-cats">
          {cats.map((c) => (
            <button
              key={c}
              className={c === cat ? "chip active" : "chip"}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="apps-grid">
        {shown.map((a) => (
          <div className="app-card" key={a.name}>
            <div className="app-logo" style={{ background: a.color }}>
              {a.name[0]}
            </div>
            <div className="app-body">
              <h4>{a.name}</h4>
              <span className="app-cat">{a.cat}</span>
              <p>{a.desc}</p>
              <a href={a.url} target="_blank" rel="noreferrer" className="app-open">
                Open {a.name} &rarr;
              </a>
            </div>
          </div>
        ))}
        {shown.length === 0 && <p className="apps-empty">No apps match your search.</p>}
      </div>
    </>
  );
};

export default Apps;