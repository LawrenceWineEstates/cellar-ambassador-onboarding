import React, { useState, useMemo } from "react";
import {
  Check, ChevronRight, ChevronLeft, Lock, ShieldCheck, FileText,
  Banknote, UserRound, ScrollText, Wine, Plus, Minus, X,
  TrendingUp, CircleCheck, ArrowRight, Sparkles, Copy, ExternalLink, ClipboardCheck,
  MapPin, CalendarDays, Grape, Info
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/*  Lawrence Wine Estates — Cellar Ambassador Onboarding                    */
/*  Program + commission overview and required onboarding forms             */
/* ----------------------------------------------------------------------- */

const STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,400&family=Jost:wght@300;400;500&family=UnifrakturMaguntia&family=Pirata+One&family=Rye&family=Pinyon+Script&display=swap');

* { box-sizing: border-box; margin: 0; padding: 0; }

.lwe-root {
  --ink: #0c0b0a;
  --ink-2: #15130f;
  --panel: #1b1814;
  --line: #2e2920;
  --cream: #f3eee2;
  --cream-dim: #b6ad9b;
  --gold: #c2a05e;
  --gold-soft: #d8bc82;
  --wine: #7a2230;
  font-family: 'Jost', sans-serif;
  color: var(--cream);
  background: var(--ink);
  min-height: 100vh;
  -webkit-font-smoothing: antialiased;
  line-height: 1.55;
}
.lwe-serif { font-family: 'Cormorant Garamond', serif; }
.lwe-track { letter-spacing: 0.42em; text-transform: uppercase; }
.lwe-track-sm { letter-spacing: 0.28em; text-transform: uppercase; }

.lwe-shell { max-width: 1180px; margin: 0 auto; padding: 0 28px; }

/* top bar */
.lwe-top {
  display: flex; align-items: center; justify-content: space-between;
  padding: 22px 28px; border-bottom: 1px solid var(--line);
  position: sticky; top: 0; z-index: 30;
  background: rgba(12,11,10,0.86); backdrop-filter: blur(10px);
}
.lwe-logo { font-family: 'Cormorant Garamond', serif; font-weight: 500; font-size: 30px; letter-spacing: 0.16em; }
.lwe-logo small { display:block; font-family:'Jost'; font-size: 8.5px; letter-spacing: 0.5em; color: var(--cream-dim); margin-top: 1px; }
.lwe-top-tag { font-size: 10px; color: var(--cream-dim); }

/* buttons */
.lwe-btn {
  font-family: 'Jost'; font-size: 11px; letter-spacing: 0.22em; text-transform: uppercase;
  padding: 14px 30px; border: 1px solid var(--gold); color: var(--ink);
  background: var(--gold); cursor: pointer; transition: all .25s ease;
  display: inline-flex; align-items: center; gap: 10px;
}
.lwe-btn:hover { background: var(--gold-soft); border-color: var(--gold-soft); }
.lwe-btn:disabled { opacity: .35; cursor: not-allowed; }
.lwe-btn-ghost {
  background: transparent; color: var(--cream); border: 1px solid var(--line);
}
.lwe-btn-ghost:hover { border-color: var(--gold); color: var(--gold-soft); background: transparent; }

/* hero */
.lwe-hero {
  min-height: calc(100vh - 70px); display: flex; flex-direction: column;
  justify-content: center; align-items: center; text-align: center;
  padding: 60px 28px; position: relative; overflow: hidden;
  background:
    radial-gradient(60% 80% at 50% 0%, rgba(122,34,48,0.16), transparent 60%),
    radial-gradient(80% 60% at 50% 120%, rgba(194,160,94,0.10), transparent 60%),
    var(--ink);
}
.lwe-hero h1 { font-family: 'Jost'; font-weight: 300; font-size: clamp(30px, 6vw, 62px); letter-spacing: 0.32em; text-transform: uppercase; }
.lwe-hero .rule { width: 60px; height: 1px; background: var(--gold); margin: 28px 0; }
.lwe-hero p { max-width: 540px; font-family:'Cormorant Garamond'; font-size: 21px; font-weight: 300; color: var(--cream-dim); font-style: italic; }
.lwe-estates { display:flex; flex-wrap:wrap; gap: 26px 40px; justify-content:center; align-items:center; margin: 46px 0; max-width: 820px; }
.lwe-estate { font-family:'Cormorant Garamond'; font-size: 16px; letter-spacing: .14em; color: var(--cream-dim); }
.lwe-brand-logo { margin: 10px 0 12px; }

/* progress rail */
.lwe-rail { display:flex; gap: 0; margin: 36px 0 44px; flex-wrap: wrap; }
.lwe-rail-step { display:flex; align-items:center; gap: 12px; padding-right: 26px; }
.lwe-dot {
  width: 30px; height: 30px; border-radius: 50%; border: 1px solid var(--line);
  display:flex; align-items:center; justify-content:center; font-size: 12px;
  color: var(--cream-dim); flex-shrink: 0; transition: all .3s;
}
.lwe-dot.active { border-color: var(--gold); color: var(--gold); }
.lwe-dot.done { background: var(--gold); border-color: var(--gold); color: var(--ink); }
.lwe-rail-label { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: var(--cream-dim); }
.lwe-rail-label.active { color: var(--cream); }

/* cards / panels */
.lwe-section-label { font-size: 10.5px; letter-spacing: .34em; text-transform: uppercase; color: var(--gold); margin-bottom: 14px; display:flex; align-items:center; gap: 9px; }
.lwe-h2 { font-family:'Cormorant Garamond'; font-weight: 500; font-size: 38px; line-height: 1.1; margin-bottom: 10px; }
.lwe-sub { color: var(--cream-dim); font-size: 14px; max-width: 620px; margin-bottom: 30px; }

.lwe-panel { background: var(--panel); border: 1px solid var(--line); padding: 34px; }

.lwe-field { margin-bottom: 20px; }
.lwe-field label { display:block; font-size: 10px; letter-spacing: .2em; text-transform: uppercase; color: var(--cream-dim); margin-bottom: 8px; }
.lwe-input {
  width: 100%; background: var(--ink-2); border: 1px solid var(--line);
  color: var(--cream); padding: 13px 15px; font-family:'Jost'; font-size: 14px;
  transition: border .2s;
}
.lwe-input:focus { outline: none; border-color: var(--gold); }
.lwe-input::placeholder { color: #6a6356; }
.lwe-grid-2 { display:grid; grid-template-columns: 1fr 1fr; gap: 0 22px; }

/* acknowledgment list */
.lwe-terms { background: var(--ink-2); border:1px solid var(--line); padding: 22px 24px; margin-bottom: 26px; max-height: 280px; overflow-y: auto; }
.lwe-term { margin-bottom: 16px; }
.lwe-term:last-child { margin-bottom: 0; }
.lwe-term strong { color: var(--gold-soft); font-weight: 500; }
.lwe-term p { font-size: 13px; color: var(--cream-dim); margin-top: 4px; }

.lwe-check {
  display:flex; gap: 13px; align-items:flex-start; padding: 14px 16px;
  border: 1px solid var(--line); margin-bottom: 10px; cursor: pointer;
  background: var(--ink-2); transition: border .2s;
}
.lwe-check:hover { border-color: #463e2e; }
.lwe-check.on { border-color: var(--gold); }
.lwe-box {
  width: 18px; height: 18px; border: 1px solid var(--cream-dim); flex-shrink:0; margin-top:1px;
  display:flex; align-items:center; justify-content:center; transition: all .2s;
}
.lwe-check.on .lwe-box { background: var(--gold); border-color: var(--gold); }
.lwe-check span { font-size: 13px; line-height: 1.5; }

/* review rows */
.lwe-review-row { display:flex; justify-content:space-between; padding: 13px 0; border-bottom: 1px solid var(--line); font-size: 13px; }
.lwe-review-row span:first-child { color: var(--cream-dim); letter-spacing:.06em; }
.lwe-review-group { margin-bottom: 28px; }
.lwe-review-group h4 { font-size: 10px; letter-spacing:.26em; text-transform:uppercase; color: var(--gold); margin-bottom: 6px; }

/* portal */
.lwe-tier-bar { display:grid; grid-template-columns: repeat(3,1fr); gap: 14px; margin-bottom: 38px; }
.lwe-tier { border:1px solid var(--line); padding: 22px; background: var(--panel); position: relative; transition: all .3s; }
.lwe-tier.live { border-color: var(--gold); background: linear-gradient(180deg, rgba(194,160,94,0.10), var(--panel)); }
.lwe-tier .pct { font-family:'Cormorant Garamond'; font-size: 44px; font-weight: 500; line-height:1; }
.lwe-tier.live .pct { color: var(--gold-soft); }
.lwe-tier .rng { font-size: 11px; color: var(--cream-dim); letter-spacing:.08em; margin-top: 8px; }
.lwe-tier .badge { position:absolute; top:14px; right:14px; font-size:8.5px; letter-spacing:.2em; text-transform:uppercase; color: var(--gold); }

.lwe-prod-grid { display:grid; grid-template-columns: repeat(2,1fr); gap: 16px; }
.lwe-prod { border:1px solid var(--line); background: var(--panel); padding: 22px; display:flex; flex-direction:column; transition: border .25s; }
.lwe-prod:hover { border-color: #463e2e; }
.lwe-prod .estate { font-size: 9.5px; letter-spacing:.24em; text-transform:uppercase; color: var(--gold); }
.lwe-prod .name { font-family:'Cormorant Garamond'; font-size: 23px; font-weight:500; margin: 7px 0 2px; line-height:1.12; }
.lwe-prod .meta { font-size: 12px; color: var(--cream-dim); margin-bottom: 16px; }
.lwe-prod .lib { display:inline-block; font-size:8.5px; letter-spacing:.18em; text-transform:uppercase; color: var(--wine); border:1px solid var(--wine); padding: 2px 7px; margin-top: 6px; }
.lwe-prod .foot { margin-top:auto; display:flex; align-items:center; justify-content:space-between; padding-top: 16px; border-top:1px solid var(--line); }
.lwe-price { font-family:'Cormorant Garamond'; font-size: 26px; }
.lwe-price small { font-size: 12px; color: var(--cream-dim); font-family:'Jost'; }

.lwe-qty { display:flex; align-items:center; gap: 0; border:1px solid var(--line); }
.lwe-qty button { background: var(--ink-2); border:none; color: var(--cream); width: 34px; height: 34px; cursor:pointer; display:flex; align-items:center; justify-content:center; }
.lwe-qty button:hover { color: var(--gold); }
.lwe-qty span { width: 38px; text-align:center; font-size: 14px; }
.lwe-add { font-size:10px; letter-spacing:.18em; text-transform:uppercase; background: transparent; border:1px solid var(--gold); color: var(--gold); padding: 9px 16px; cursor:pointer; transition: all .2s; }
.lwe-add:hover { background: var(--gold); color: var(--ink); }

/* cart panel */
.lwe-cart { position: sticky; top: 90px; }
.lwe-cart-line { display:flex; justify-content:space-between; gap: 10px; padding: 11px 0; border-bottom:1px solid var(--line); font-size: 13px; }
.lwe-cart-line .nm { color: var(--cream); }
.lwe-cart-line .q { color: var(--cream-dim); font-size: 11px; }
.lwe-cart-remove { background:none; border:none; color: var(--cream-dim); cursor:pointer; }
.lwe-cart-remove:hover { color: var(--wine); }

.lwe-summary-row { display:flex; justify-content:space-between; font-size: 13px; margin: 9px 0; }
.lwe-commission-box { background: linear-gradient(180deg, rgba(194,160,94,0.12), transparent); border:1px solid var(--gold); padding: 18px; margin-top: 18px; text-align:center; }
.lwe-commission-box .lbl { font-size: 9.5px; letter-spacing:.24em; text-transform:uppercase; color: var(--gold); }
.lwe-commission-box .amt { font-family:'Cormorant Garamond'; font-size: 40px; color: var(--gold-soft); line-height:1.1; margin: 4px 0; }
.lwe-commission-box .note { font-size: 11px; color: var(--cream-dim); }

.lwe-footer { border-top:1px solid var(--line); margin-top: 70px; padding: 30px 0; text-align:center; font-size: 11px; color: var(--cream-dim); }

.lwe-done-badge { width: 78px; height: 78px; border-radius: 50%; border: 1px solid var(--gold); color: var(--gold); display:flex; align-items:center; justify-content:center; margin-bottom: 26px; }
.lwe-done-card { background: var(--panel); border:1px solid var(--line); padding: 30px; max-width: 560px; width:100%; margin-top: 34px; text-align:left; }
.lwe-next { display:flex; flex-direction:column; gap: 16px; margin-top: 18px; }
.lwe-next-row { display:flex; gap: 13px; align-items:flex-start; font-size: 13px; line-height:1.5; color: var(--cream); }
.lwe-next-row svg { color: var(--gold); flex-shrink:0; margin-top:1px; }

.lwe-filterbar { display:flex; flex-wrap:wrap; gap: 8px; margin-bottom: 26px; }
.lwe-filter {
  font-family:'Jost'; font-size: 10px; letter-spacing:.16em; text-transform:uppercase;
  background: transparent; border:1px solid var(--line); color: var(--cream-dim);
  padding: 9px 16px; cursor:pointer; transition: all .2s;
}
.lwe-filter:hover { border-color: var(--gold); color: var(--cream); }
.lwe-filter.on { background: var(--gold); border-color: var(--gold); color: var(--ink); }
.lwe-stock { font-size: 10px; color: var(--cream-dim); letter-spacing:.06em; margin-top: 4px; }

.estate-link { background:none; border:none; padding:0; cursor:pointer; font: inherit; transition: color .2s; }
.estate-link:hover { color: var(--gold-soft); }

.lwe-about-banner {
  width:100%; display:flex; align-items:center; justify-content:space-between;
  background: linear-gradient(90deg, rgba(194,160,94,0.12), transparent); border:1px solid var(--gold);
  color: var(--cream); padding: 14px 20px; margin-bottom: 22px; cursor:pointer;
  font-size: 12px; letter-spacing:.06em; transition: background .2s;
}
.lwe-about-banner:hover { background: linear-gradient(90deg, rgba(194,160,94,0.2), transparent); }

.lwe-back { background:none; border:none; color: var(--cream-dim); cursor:pointer; display:flex; align-items:center; gap:6px; font-size: 11px; letter-spacing:.14em; text-transform:uppercase; margin-bottom: 28px; transition: color .2s; }
.lwe-back:hover { color: var(--gold); }
.lwe-brand-hero { border-bottom:1px solid var(--line); padding-bottom: 26px; margin-bottom: 28px; }
.lwe-brand-name { font-size: clamp(36px, 6vw, 60px); font-weight:500; line-height:1.02; margin: 8px 0 6px; }
.lwe-brand-sig { color: var(--gold-soft); font-family:'Cormorant Garamond'; font-style: italic; font-size: 19px; }
.lwe-fact-row { display:grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 38px; }
.lwe-fact { display:flex; gap: 11px; align-items:flex-start; background: var(--panel); border:1px solid var(--line); padding: 16px; }
.lwe-fact svg { color: var(--gold); flex-shrink:0; margin-top:2px; }
.lwe-fact span { display:block; font-size: 9px; letter-spacing:.2em; text-transform:uppercase; color: var(--cream-dim); margin-bottom: 4px; }
.lwe-fact div { font-size: 13px; line-height:1.4; }
.lwe-brand-cols { display:grid; grid-template-columns: 1.5fr 1fr; gap: 32px; }
.lwe-brand-body { font-size: 14.5px; line-height: 1.75; color: var(--cream); font-family:'Cormorant Garamond'; font-size: 19px; }
.lwe-points-panel { background: var(--panel); border:1px solid var(--line); padding: 24px; align-self:start; }
.lwe-point { display:flex; gap:10px; align-items:flex-start; margin-bottom: 14px; font-size: 13px; line-height:1.5; }
.lwe-point:last-child { margin-bottom:0; }
.lwe-point svg { color: var(--gold); flex-shrink:0; margin-top:3px; }
.lwe-brand-wines { display:grid; grid-template-columns:1fr 1fr; gap: 10px; }
.lwe-brand-wine { display:flex; justify-content:space-between; align-items:center; gap:12px; border:1px solid var(--line); background: var(--panel); padding: 14px 18px; }
.lwe-bw-name { font-size: 18px; }
.lwe-bw-meta { font-size: 11px; color: var(--cream-dim); margin-top:2px; }
.lwe-bw-price { font-family:'Cormorant Garamond'; font-size: 22px; color: var(--gold-soft); }
@media (max-width: 820px) {
  .lwe-fact-row, .lwe-brand-cols, .lwe-brand-wines { grid-template-columns: 1fr; }
}

.lwe-overlay { position: fixed; inset: 0; background: rgba(6,5,4,0.78); backdrop-filter: blur(4px); z-index: 80; display:flex; align-items:flex-start; justify-content:center; padding: 48px 20px; overflow-y:auto; }
.lwe-modal { background: var(--ink-2); border:1px solid var(--gold); max-width: 620px; width:100%; padding: 38px; position: relative; }
.lwe-modal-x { position:absolute; top:18px; right:18px; background:none; border:none; color: var(--cream-dim); cursor:pointer; }
.lwe-modal-x:hover { color: var(--gold); }
.lwe-order-text {
  width:100%; min-height: 230px; background: var(--ink); border:1px solid var(--line);
  color: var(--cream); font-family: 'Courier New', monospace; font-size: 12.5px; line-height: 1.6;
  padding: 16px; resize: vertical; white-space: pre;
}
.lwe-order-text:focus { outline:none; border-color: var(--gold); }
.lwe-modal-actions { display:flex; gap: 12px; margin-top: 18px; flex-wrap: wrap; }
.lwe-modal-actions > * { flex: 1; justify-content:center; min-width: 200px; text-decoration:none; }

.lwe-toast { position: fixed; bottom: 26px; left: 50%; transform: translateX(-50%); background: var(--gold); color: var(--ink); padding: 13px 26px; font-size: 11px; letter-spacing:.16em; text-transform:uppercase; z-index: 60; display:flex; align-items:center; gap:9px; }

@media (max-width: 820px) {
  .lwe-grid-2, .lwe-prod-grid, .lwe-tier-bar { grid-template-columns: 1fr; }
  .lwe-portal-cols { grid-template-columns: 1fr !important; }
  .lwe-cart { position: static; }
}
`;

const ESTATES = [
  "Heitz Cellar", "Stony Hill", "Burgess", "Haynes Vineyard",
  "Ink Grade", "Trailside Vineyard", "Château Lascombes",
];

const ACK_TERMS = [
  { t: "Independent Capacity", d: "Any wine consulting, cellar management, purchasing advisory, or related services I provide to private clients are performed independently and not on behalf of the Winery. I am not an employee, agent, or legal representative of the Winery for such activities." },
  { t: "Representations Regarding Client Dealings", d: "For any client I place an order for: I have obtained the client's authorization first; I have disclosed any commission or financial incentive I may receive; I make recommendations in good faith and in the client's best interests; and I will not make material misrepresentations or omissions." },
  { t: "Order Authorization Records", d: "I will maintain records sufficient to demonstrate client authorization for each order placed on a client's behalf, and provide such records to the Winery upon reasonable request. All orders I submit are authorized and accurate." },
  { t: "Limitation of Winery Responsibility; Indemnification", d: "The Winery has no responsibility for my services, advice, or client relationships. I agree to indemnify and hold harmless the Winery from claims arising out of my client interactions, any breach of these obligations, or my independent business activities." },
  { t: "Program Enforcement", d: "Any breach of these representations may result in forfeiture of commissions and termination from the Cellar Ambassador program at the Winery's discretion." },
];

const OFFER_MONTH = "May 2026";

const PRODUCTS = [
  // Burgess Cellars
  { id: "b-sb23", estate: "Burgess", name: "Sauvignon Blanc", region: "Napa Valley AVA", vintage: "2023", price: 65, bottles: 24, library: false },
  { id: "b-prom22", estate: "Burgess", name: "Promiscua Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 125, bottles: 24, library: false },
  { id: "b-qc22", estate: "Burgess", name: "Quartz Creek Vineyard Cabernet Sauvignon", region: "Oak Knoll AVA", vintage: "2022", price: 175, bottles: 12, library: false },
  { id: "b-sor22", estate: "Burgess", name: "Sorenson Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 250, bottles: 24, library: false },
  { id: "b-vs11", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2011", price: 225, bottles: 12, library: true },
  { id: "b-vs10", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2010", price: 235, bottles: 12, library: true },
  { id: "b-vs09", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2009", price: 250, bottles: 12, library: true },
  { id: "b-vs08", estate: "Burgess", name: "Vintage Selection Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2008", price: 265, bottles: 12, library: true },
  { id: "b-ca21", estate: "Burgess", name: "Clos Abeille Cabernet Sauvignon", region: "St. Helena AVA", vintage: "2021", price: 450, bottles: 12, library: false },
  // Stony Hill
  { id: "s-ch19", estate: "Stony Hill", name: "Estate Chardonnay", region: "Spring Mountain AVA", vintage: "2019", price: 160, bottles: 24, library: false },
  { id: "s-ch15", estate: "Stony Hill", name: "Estate Chardonnay", region: "Spring Mountain AVA", vintage: "2015", price: 195, bottles: 24, library: true },
  { id: "s-cdp22", estate: "Stony Hill", name: "Côtes des Pierres Cabernet Sauvignon", region: "Spring Mountain AVA", vintage: "2022", price: 185, bottles: 12, library: false },
  { id: "s-lf22", estate: "Stony Hill", name: "Linda Falls Vineyard Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2022", price: 250, bottles: 24, library: false },
  { id: "s-cr22", estate: "Stony Hill", name: "Côte Rouge Cabernet Sauvignon", region: "Spring Mountain AVA", vintage: "2022", price: 275, bottles: 12, library: false },
  // Heitz Cellar
  { id: "h-nv22", estate: "Heitz Cellar", name: "Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2022", price: 85, bottles: 36, library: false },
  { id: "h-c91-19", estate: "Heitz Cellar", name: "Lot C-91 Cabernet Sauvignon", region: "Napa Valley AVA", vintage: "2019", price: 120, bottles: 36, library: false },
  { id: "h-lf18", estate: "Heitz Cellar", name: "Linda Falls Vineyard Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2018", price: 250, bottles: 36, library: false },
  { id: "h-ts18", estate: "Heitz Cellar", name: "Trailside Vineyard Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2018", price: 200, bottles: 36, library: false },
  { id: "h-mv18", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2018", price: 350, bottles: 36, library: false },
  { id: "h-mv12", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2012", price: 493, bottles: 12, library: true },
  { id: "h-mv01", estate: "Heitz Cellar", name: "Martha's Vineyard Cabernet Sauvignon", region: "Oakville AVA", vintage: "2001", price: 802, bottles: 12, library: true },
  { id: "h-ts01", estate: "Heitz Cellar", name: "Trailside Vineyard Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2001", price: 458, bottles: 24, library: true },
  // Haynes Vineyard
  { id: "hv-ch22", estate: "Haynes Vineyard", name: "Forgeron Chardonnay", region: "Coombsville AVA", vintage: "2022", price: 150, bottles: 36, library: false },
  { id: "hv-pn22", estate: "Haynes Vineyard", name: "Forgeron Pinot Noir", region: "Coombsville AVA", vintage: "2022", price: 150, bottles: 36, library: false },
  { id: "hv-sy22", estate: "Haynes Vineyard", name: "Forgeron Syrah", region: "Coombsville AVA", vintage: "2022", price: 175, bottles: 36, library: false },
  { id: "hv-cz22", estate: "Haynes Vineyard", name: "Corazón Chardonnay", region: "Coombsville AVA", vintage: "2022", price: 250, bottles: 36, library: false },
  // Ink Grade
  { id: "ig-sb22", estate: "Ink Grade", name: "Sauvignon Blanc", region: "Napa Valley AVA", vintage: "2022", price: 75, bottles: 36, library: false },
  { id: "ig-cs19", estate: "Ink Grade", name: "Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2019", price: 195, bottles: 36, library: false },
  { id: "ig-lc22", estate: "Ink Grade", name: "Lost Clouds Merlot", region: "Howell Mountain AVA", vintage: "2022", price: 200, bottles: 36, library: false },
  { id: "ig-pw22", estate: "Ink Grade", name: "Prophet's Water Cabernet Sauvignon", region: "Howell Mountain AVA", vintage: "2022", price: 225, bottles: 36, library: false },
  // Trailside Vineyard
  { id: "tv-cs22", estate: "Trailside Vineyard", name: "Cabernet Sauvignon", region: "Rutherford AVA", vintage: "2022", price: 225, bottles: 36, library: false },
];

const OFFER_ESTATES = ["All", ...Array.from(new Set(PRODUCTS.map((p) => p.estate)))];

const BRANDS = {
  "Heitz Cellar": {
    founded: "1961",
    location: "St. Helena, Napa Valley",
    region: "Oakville · Rutherford · Howell Mountain",
    winemaker: "Brittany Sherwood, Director of Winemaking",
    winemakerBio: "Only the third winemaker in Heitz's history — following founder Joe Heitz and his son David. She has led the cellar since the 2016 vintage, after working alongside David Heitz for six years.",
    history: "Founded in 1961 by Joe and Alice Heitz, the estate helped define Napa's modern era. In 1966 it released Napa's first single-vineyard-designated Cabernet — the legendary Martha's Vineyard — pioneering the idea of terroir in California. The Lawrence family has been steward of the estate since 2018.",
    points: [
      "Creator of Napa's first vineyard-designated Cabernet (Martha's Vineyard, 1966)",
      "Organically farmed, CCOF-certified estate fruit — 100% Napa Valley",
      "Restrained, classic style (no malolactic, minimal oak) built for decades of aging",
      "Iconic library verticals released direct from the cellar",
    ],
    signature: "Martha's Vineyard Cabernet Sauvignon",
  },
  "Stony Hill": {
    founded: "1943 · first Chardonnay 1952",
    location: "Spring Mountain District, St. Helena",
    region: "Spring Mountain District · Howell Mountain",
    winemaker: "Reid Griggs, Winemaker",
    winemakerBio: "Leads winemaking at Stony Hill — and at sister estate Burgess — following the four-decade tenure of the late Mike Chelini, Napa Valley's longest-serving winemaker.",
    history: "Fred and Eleanor McCrea planted Chardonnay on their Spring Mountain property in 1948 and released their first vintage in 1952 — among California's earliest cult wines, sold through Napa's first mailing list. The estate is celebrated for lean, high-elevation, age-worthy whites; its first Cabernet followed in 2009.",
    points: [
      "One of California's original cult Chardonnays — lean, mineral, age-worthy",
      "High-elevation Spring Mountain fruit (800–1,550 ft), volcanic soils over limestone",
      "Decades of restrained, low-oak winemaking",
      "Rare library Chardonnay and mountain Cabernet",
    ],
    signature: "Estate Chardonnay",
  },
  "Burgess": {
    founded: "1972",
    location: "Howell Mountain & Deer Park, Napa Valley",
    region: "Howell Mountain · St. Helena · Oak Knoll",
    winemaker: "Reid Griggs, Winemaker",
    winemakerBio: "Leads winemaking at Burgess alongside Stony Hill, continuing the estate's tradition of mountain-grown, minimal-intervention Cabernet from Howell Mountain's volcanic soils.",
    history: "Founded in 1972 by former Air Force pilot Tom Burgess on the historic Souverain site, Burgess carries more than 150 years of Howell Mountain viticultural heritage first established by Swiss-Italian settlers in the 1870s. The Lawrence family acquired the estate in 2020.",
    points: [
      "Mountain-grown Cabernet from volcanic ash ('tuff') soils on steep slopes",
      "150+ years of hillside heritage on the storied old Souverain estate",
      "At the forefront of Napa's regenerative, minimal-intervention farming",
      "Deep library of structured, age-worthy Vintage Selection Cabernets",
    ],
    signature: "Sorenson Cabernet Sauvignon",
  },
  "Haynes Vineyard": {
    founded: "Vines planted 1967 · estate label 2023",
    location: "Coombsville, Napa Valley",
    region: "Coombsville AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Sonoma-born, with experience at Eisele Vineyard, Burgundy's Domaine Dujac and Joseph Swan. He works this singular old-vine site in a low-intervention, site-driven style that uses oak sparingly.",
    history: "Planted in 1967 under the guidance of André Tchelistcheff and Louis Martini, Haynes holds the oldest Chardonnay and Pinot Noir vines in Napa Valley. Its fruit went to other wineries for nearly fifty years; the Lawrence family — only the third owner of the land — launched it as a single-estate label in 2023.",
    points: [
      "Oldest Chardonnay and Pinot Noir plantings in Napa Valley (1967)",
      "Cool, fog-swept Coombsville site set in an ancient volcanic caldera",
      "Burgundian-inspired, low-intervention whites and reds",
      "Three expressions — Vigneron (grow), Forgeron (make), Corazón (love)",
    ],
    signature: "Forgeron Chardonnay",
  },
  "Ink Grade": {
    founded: "Vines since 1873 · estate label 2021",
    location: "Howell Mountain, Napa Valley",
    region: "Howell Mountain AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Sonoma-born, with experience at Eisele Vineyard, Burgundy's Domaine Dujac and Joseph Swan. Known for a precise, site-driven, regenerative approach.",
    history: "Vines were first planted on this rugged Howell Mountain site in 1873 by pioneer Theron Ink. Heitz Cellar acquired the property in 1989; the Lawrence family relaunched it as a standalone estate in 2021. At roughly 220 planted acres it is Napa's largest Demeter-certified biodynamic ranch.",
    points: [
      "Terraced volcanic 'tufa' vineyards up to ~2,200 ft on Howell Mountain",
      "Napa's largest Demeter-certified biodynamic ranch (certified 2023)",
      "A wild 800-acre estate where vines share the land with forest",
      "Bold yet refined mountain Cabernet, Merlot and Sauvignon Blanc",
    ],
    signature: "Prophet's Water Cabernet Sauvignon",
  },
  "Trailside Vineyard": {
    founded: "First release 2022",
    location: "Rutherford, Napa Valley",
    region: "Rutherford AVA",
    winemaker: "Matt Taylor, Winemaker",
    winemakerBio: "Wines are made by Matt Taylor, who also crafts Ink Grade and Haynes. The project was conceived with Domaine Dujac's Jeremy Seysses and Lawrence Wine Estates CEO Carlton McCoy MS, bringing Burgundian technique to Rutherford Cabernet.",
    history: "A pedigreed Rutherford site — once known as Wildwood Ranch and a source for Heitz Cellar and Spring Mountain Cabernet in the 1970s and 80s. Launched as its own label with the 2022 vintage, it honors Napa's classic era while embracing unconventional Burgundian winemaking.",
    points: [
      "Single-vineyard Rutherford Cabernet from a historic site of seven soil types",
      "Burgundian techniques rare in Napa — whole clusters, submerged cap, mixed vessels",
      "A McCoy × Domaine Dujac collaboration",
      "An homage to Napa's classic Cabernets of the 1960s–70s",
    ],
    signature: "Cabernet Sauvignon, Rutherford",
  },
};

const TIERS = [
  { pct: 10, lo: 0, hi: 9999, label: "$0 – $9,999" },
  { pct: 15, lo: 10000, hi: 14999, label: "$10,000 – $14,999" },
  { pct: 20, lo: 15000, hi: Infinity, label: "$15,000 +" },
];

const fmt = (n) => "$" + n.toLocaleString("en-US");
const tierFor = (total) => TIERS.find((t) => total >= t.lo && total <= t.hi) || TIERS[0];

// Typographic wordmark treatments evoking each estate's identity.
// To use official logo art instead, add a URL/asset path under ESTATE_LOGO_SRC.
const ESTATE_LOGOS = {
  "Heitz Cellar":       { font: "'UnifrakturMaguntia', serif", transform: "none",      tracking: "0.01em", scale: 1.0,  weight: 400 },
  "Stony Hill":         { font: "'Rye', serif",                transform: "uppercase",  tracking: "0.03em", scale: 0.62, weight: 400 },
  "Burgess":            { font: "'Pirata One', serif",         transform: "uppercase",  tracking: "0.05em", scale: 0.9,  weight: 400 },
  "Haynes Vineyard":    { font: "'Jost', sans-serif",          transform: "uppercase",  tracking: "0.34em", scale: 0.58, weight: 300 },
  "Ink Grade":          { font: "'Cormorant Garamond', serif", transform: "uppercase",  tracking: "0.18em", scale: 0.92, weight: 500 },
  "Trailside Vineyard": { font: "'Pinyon Script', cursive",    transform: "none",       tracking: "0",      scale: 1.1,  weight: 400 },
  "Château Lascombes":  { font: "'Cormorant Garamond', serif", transform: "uppercase",  tracking: "0.16em", scale: 0.92, weight: 500 },
};
const ESTATE_LOGO_SRC = {
  // "Heitz Cellar": "https://your-cdn/heitz-logo.png",  // ← drop official logo art here
};

function EstateLogo({ name, size = 28, color = "var(--cream)" }) {
  const src = ESTATE_LOGO_SRC[name];
  if (src) return <img src={src} alt={name} style={{ height: size * 1.15, maxWidth: "100%", objectFit: "contain", display: "block" }} />;
  const c = ESTATE_LOGOS[name] || { font: "'Cormorant Garamond', serif", transform: "none", tracking: "0.02em", scale: 1, weight: 400 };
  return (
    <span style={{
      fontFamily: c.font, textTransform: c.transform, letterSpacing: c.tracking,
      fontWeight: c.weight, fontSize: size * c.scale, lineHeight: 1.05, color,
      display: "inline-block",
    }}>{name}</span>
  );
}


export default function App() {
  const [view, setView] = useState("welcome"); // welcome | onboarding | portal
  const [step, setStep] = useState(0);
  const [toast, setToast] = useState("");

  const [profile, setProfile] = useState({ first: "", last: "", phone: "", email: "", effective: "" });
  const [ackChecks, setAckChecks] = useState(ACK_TERMS.map(() => false));
  const [ackSig, setAckSig] = useState({ name: "", date: "" });
  const [disclosure, setDisclosure] = useState({ scope: "", agree: false });
  const [bank, setBank] = useState({ confirmed: false }); // banking is collected on the secure form, not here
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");

  const [cart, setCart] = useState({}); // id -> qty
  const [estateFilter, setEstateFilter] = useState("All");
  const [brandView, setBrandView] = useState(null); // estate name when viewing a brand page
  const [showOrder, setShowOrder] = useState(false);
  const [order, setOrder] = useState({ client: "", notes: "" });
  const [copied, setCopied] = useState(false);

  // Secure form (RedChirp or similar) where the ambassador enters bank/routing details.
  // Banking info is NEVER collected or stored by this app. Replace with your form URL.
  const DIRECT_DEPOSIT_FORM_URL = "https://app.redchirp.com/app/forms/REPLACE_WITH_DIRECT_DEPOSIT_FORM_ID";

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2200); };

  // Sends the NON-sensitive onboarding summary to a Netlify Function, which emails it
  // via Resend. Banking details are never included — those go to the secure form above.
  const submitOnboarding = async () => {
    setSending(true); setSendError("");
    const payload = {
      first: profile.first, last: profile.last, email: profile.email,
      phone: profile.phone, effective: profile.effective,
      ackName: ackSig.name, ackDate: ackSig.date,
      ackCount: ackChecks.filter(Boolean).length, ackTotal: ACK_TERMS.length,
      disclosureScope: disclosure.scope, disclosureAgree: disclosure.agree,
      directDepositConfirmed: bank.confirmed,
    };
    try {
      const res = await fetch("/.netlify/functions/send-onboarding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(await res.text());
      setView("done");
      showToast("Onboarding complete — summary emailed");
    } catch (err) {
      setSendError("We couldn't send your onboarding summary. This works once the app is deployed to Netlify with Resend configured (it won't send from a plain local preview). Please retry, or contact your program admin.");
    } finally {
      setSending(false);
    }
  };

  /* ---- completion gates ---- */
  const profileDone = profile.first && profile.last && profile.email && profile.phone && profile.effective;
  const ackDone = ackChecks.every(Boolean) && ackSig.name && ackSig.date;
  const disclosureDone = disclosure.scope && disclosure.agree;
  const bankDone = bank.confirmed;
  const allDone = profileDone && ackDone && disclosureDone && bankDone;

  const steps = [
    { key: "profile", label: "Profile", icon: UserRound, done: profileDone },
    { key: "ack", label: "Acknowledgment", icon: ScrollText, done: ackDone },
    { key: "disclosure", label: "Disclosure", icon: ShieldCheck, done: disclosureDone },
    { key: "bank", label: "Direct Deposit", icon: Banknote, done: bankDone },
    { key: "review", label: "Review", icon: FileText, done: allDone },
  ];

  /* ---- cart math ---- */
  const cartItems = useMemo(() =>
    Object.entries(cart).filter(([, q]) => q > 0).map(([id, q]) => ({ ...PRODUCTS.find((p) => p.id === id), qty: q })),
    [cart]);
  const subtotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const tier = tierFor(subtotal);
  const commission = Math.round(subtotal * tier.pct / 100);

  const setQty = (id, delta) =>
    setCart((c) => {
      const max = PRODUCTS.find((p) => p.id === id).bottles;
      return { ...c, [id]: Math.min(max, Math.max(0, (c[id] || 0) + delta)) };
    });

  const visibleProducts = estateFilter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.estate === estateFilter);

  const winesText = useMemo(() => {
    const lines = cartItems.map((i) =>
      `${i.qty} × ${i.vintage} ${i.estate} — ${i.name} (${i.region}) @ ${fmt(i.price)}/btl = ${fmt(i.price * i.qty)}`
    );
    return [
      `${OFFER_MONTH} Offering — Requested Wines`,
      "",
      ...lines,
      "",
      `Total: ${cartItems.reduce((s, i) => s + i.qty, 0)} bottles · ${fmt(subtotal)}`,
      ...(order.notes ? ["", `Notes: ${order.notes}`] : []),
    ].join("\n");
  }, [cartItems, subtotal, order.notes]);

  const prefillUrl = `${ORDER_FORM_URL}?${ORDER_FIELD_KEY}=${encodeURIComponent(winesText)}`;

  const copyOrder = async () => {    try {
      await navigator.clipboard.writeText(winesText);
    } catch {
      const ta = document.getElementById("lwe-order-text");
      if (ta) { ta.select(); document.execCommand("copy"); }
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  /* ===================================================================== */
  return (
    <div className="lwe-root">
      <style>{STYLES}</style>

      {/* top bar */}
      <div className="lwe-top">
        <div className="lwe-logo">LWE<small>Lawrence Wine Estates</small></div>
        <div className="lwe-top-tag lwe-track-sm">
          Cellar Ambassador Onboarding
        </div>
      </div>

      {/* ---------------------------------------------------------------- */}
      {view === "welcome" && (
        <div className="lwe-hero">
          <div className="lwe-section-label" style={{ justifyContent: "center" }}>
            <Sparkles size={13} /> By Invitation Only
          </div>
          <h1>Cellar Ambassador<br />Program</h1>
          <div className="rule" />
          <p>Access to current and library vintages direct from our cellars — with commission on every sale you place for your clients.</p>

          <div className="lwe-estates">
            {ESTATES.map((e) => <EstateLogo key={e} name={e} size={20} color="var(--cream-dim)" />)}
          </div>

          <div className="lwe-tier-bar" style={{ maxWidth: 640, width: "100%" }}>
            {TIERS.map((t) => (
              <div key={t.pct} className="lwe-tier">
                <div className="pct">{t.pct}%</div>
                <div className="rng">{t.label}</div>
              </div>
            ))}
          </div>

          <p style={{ maxWidth: 560, fontSize: 13, fontStyle: "normal", fontFamily: "Jost", color: "var(--cream-dim)", marginTop: 4, marginBottom: 10, lineHeight: 1.7 }}>
            Each month you'll receive a curated offering of current and library releases. Commission is tiered on your monthly sales volume and paid at the end of the following month.
          </p>

          <button className="lwe-btn" onClick={() => { setView("onboarding"); setStep(0); }}>
            Begin Onboarding <ChevronRight size={15} />
          </button>
          <p style={{ fontSize: 11, fontStyle: "normal", fontFamily: "Jost", color: "var(--cream-dim)", marginTop: 22, letterSpacing: ".06em" }}>
            <Lock size={11} style={{ verticalAlign: "-1px", marginRight: 6 }} />
            Completing all required agreements activates your ambassadorship.
          </p>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {view === "onboarding" && (
        <div className="lwe-shell" style={{ paddingTop: 48, paddingBottom: 80 }}>
          <div className="lwe-section-label"><FileText size={13} /> Required Onboarding</div>
          <h2 className="lwe-h2 lwe-serif">Complete your agreements</h2>
          <p className="lwe-sub">Each Cellar Ambassador must complete and acknowledge every form below before gaining access to the product portal.</p>

          {/* progress rail */}
          <div className="lwe-rail">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <div className="lwe-rail-step" key={s.key} onClick={() => setStep(i)} style={{ cursor: "pointer" }}>
                  <div className={`lwe-dot ${i === step ? "active" : ""} ${s.done ? "done" : ""}`}>
                    {s.done ? <Check size={14} /> : <Icon size={14} />}
                  </div>
                  <div className={`lwe-rail-label ${i === step ? "active" : ""}`}>{s.label}</div>
                </div>
              );
            })}
          </div>

          <div className="lwe-panel">
            {/* STEP 0 — PROFILE */}
            {step === 0 && (
              <>
                <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Ambassador Profile</h3>
                <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 26 }}>Your contact details for the program.</p>
                <div className="lwe-grid-2">
                  <div className="lwe-field"><label>First Name</label><input className="lwe-input" value={profile.first} onChange={(e) => setProfile({ ...profile, first: e.target.value })} placeholder="First" /></div>
                  <div className="lwe-field"><label>Last Name</label><input className="lwe-input" value={profile.last} onChange={(e) => setProfile({ ...profile, last: e.target.value })} placeholder="Last" /></div>
                  <div className="lwe-field"><label>Phone</label><input className="lwe-input" value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} placeholder="(___) ___-____" /></div>
                  <div className="lwe-field"><label>Email</label><input className="lwe-input" value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} placeholder="you@email.com" /></div>
                </div>
                <div className="lwe-field" style={{ maxWidth: 300 }}><label>Effective Date</label><input className="lwe-input" type="date" value={profile.effective} onChange={(e) => setProfile({ ...profile, effective: e.target.value })} /></div>
              </>
            )}

            {/* STEP 1 — ACKNOWLEDGMENT */}
            {step === 1 && (
              <>
                <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Cellar Ambassador Acknowledgment</h3>
                <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 20 }}>Terms of participation with Heitz Cellars LLC (the "Winery"). Review each, then confirm.</p>
                <div className="lwe-terms">
                  {ACK_TERMS.map((t, i) => (
                    <div className="lwe-term" key={i}>
                      <strong>{i + 1}. {t.t}.</strong>
                      <p>{t.d}</p>
                    </div>
                  ))}
                </div>
                {ACK_TERMS.map((t, i) => (
                  <div key={i} className={`lwe-check ${ackChecks[i] ? "on" : ""}`} onClick={() => setAckChecks((c) => c.map((v, j) => j === i ? !v : v))}>
                    <div className="lwe-box">{ackChecks[i] && <Check size={13} color="#0c0b0a" />}</div>
                    <span>I have read and agree to <strong style={{ color: "var(--gold-soft)" }}>{t.t}</strong>.</span>
                  </div>
                ))}
                <div className="lwe-grid-2" style={{ marginTop: 22 }}>
                  <div className="lwe-field"><label>Signature (type full name)</label><input className="lwe-input lwe-serif" style={{ fontSize: 18 }} value={ackSig.name} onChange={(e) => setAckSig({ ...ackSig, name: e.target.value })} placeholder="Full legal name" /></div>
                  <div className="lwe-field"><label>Date</label><input className="lwe-input" type="date" value={ackSig.date} onChange={(e) => setAckSig({ ...ackSig, date: e.target.value })} /></div>
                </div>
              </>
            )}

            {/* STEP 2 — DISCLOSURE */}
            {step === 2 && (
              <>
                <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Commission Disclosure Agreement</h3>
                <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 20 }}>You must obtain a signed <em>Disclosure &amp; Acknowledgment of Commission Arrangement</em> from every client before placing an order on their behalf.</p>
                <div className="lwe-terms">
                  <div className="lwe-term"><strong>Commission Relationship.</strong><p>Clients must be informed that you serve as an independent contractor for the Winery and receive compensation based on sales of its products.</p></div>
                  <div className="lwe-term"><strong>Potential Conflict of Interest.</strong><p>Clients must understand that recommending or purchasing the Winery's wines on their behalf creates a financial incentive for you.</p></div>
                  <div className="lwe-term"><strong>No Additional Cost.</strong><p>Commission is paid by the Winery and adds no cost to the client beyond the agreed purchase price. Clients remain free to accept or reject any recommendation.</p></div>
                </div>
                <div className="lwe-field">
                  <label>Default Commission Scope Disclosed to Clients</label>
                  <input className="lwe-input" value={disclosure.scope} onChange={(e) => setDisclosure({ ...disclosure, scope: e.target.value })} placeholder="e.g. 10–20% of order value, tiered by monthly sales" />
                </div>
                <div className={`lwe-check ${disclosure.agree ? "on" : ""}`} onClick={() => setDisclosure({ ...disclosure, agree: !disclosure.agree })}>
                  <div className="lwe-box">{disclosure.agree && <Check size={13} color="#0c0b0a" />}</div>
                  <span>I agree to obtain a signed commission disclosure from each client <strong style={{ color: "var(--gold-soft)" }}>before</strong> placing any order on their behalf, and to retain those records.</span>
                </div>
              </>
            )}

            {/* STEP 3 — DIRECT DEPOSIT (secure handoff) */}
            {step === 3 && (
              <>
                <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Direct Deposit (Secure)</h3>
                <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 20 }}>Your entire commission is deposited to your account each pay period, beginning the 2nd payroll cycle after submission. For your security, banking details are entered on a separate encrypted form — they are never typed into or stored by this app.</p>
                <a className="lwe-btn" href={DIRECT_DEPOSIT_FORM_URL} target="_blank" rel="noopener noreferrer" onClick={() => showToast("Opening the secure direct deposit form")}>
                  Open Secure Direct Deposit Form <ExternalLink size={14} />
                </a>
                <div className={`lwe-check ${bank.confirmed ? "on" : ""}`} style={{ marginTop: 22 }} onClick={() => setBank({ confirmed: !bank.confirmed })}>
                  <div className="lwe-box">{bank.confirmed && <Check size={13} color="#0c0b0a" />}</div>
                  <span>I have completed and submitted the secure direct deposit form.</span>
                </div>
                <p style={{ fontSize: 11, color: "var(--cream-dim)", marginTop: 8 }}>
                  <Lock size={11} style={{ verticalAlign: "-1px", marginRight: 5 }} />
                  Bank and routing numbers are handled only by the secure form. They are not included in the onboarding summary email.
                </p>
              </>
            )}

            {/* STEP 4 — REVIEW */}
            {step === 4 && (
              <>
                <h3 className="lwe-serif" style={{ fontSize: 28, marginBottom: 6 }}>Review &amp; Submit</h3>
                <p style={{ color: "var(--cream-dim)", fontSize: 13, marginBottom: 26 }}>Confirm everything is complete to finish your onboarding.</p>

                <div className="lwe-review-group">
                  <h4>Profile {profileDone && <Check size={11} style={{ verticalAlign: "-1px" }} />}</h4>
                  <div className="lwe-review-row"><span>Name</span><span>{profile.first} {profile.last || "—"}</span></div>
                  <div className="lwe-review-row"><span>Email</span><span>{profile.email || "—"}</span></div>
                  <div className="lwe-review-row"><span>Phone</span><span>{profile.phone || "—"}</span></div>
                  <div className="lwe-review-row"><span>Effective</span><span>{profile.effective || "—"}</span></div>
                </div>
                <div className="lwe-review-group">
                  <h4>Acknowledgment {ackDone && <Check size={11} style={{ verticalAlign: "-1px" }} />}</h4>
                  <div className="lwe-review-row"><span>Terms accepted</span><span>{ackChecks.filter(Boolean).length}/{ACK_TERMS.length}</span></div>
                  <div className="lwe-review-row"><span>Signed</span><span>{ackSig.name || "—"} {ackSig.date && `· ${ackSig.date}`}</span></div>
                </div>
                <div className="lwe-review-group">
                  <h4>Commission Disclosure {disclosureDone && <Check size={11} style={{ verticalAlign: "-1px" }} />}</h4>
                  <div className="lwe-review-row"><span>Scope</span><span>{disclosure.scope || "—"}</span></div>
                  <div className="lwe-review-row"><span>Client disclosure agreed</span><span>{disclosure.agree ? "Yes" : "—"}</span></div>
                </div>
                <div className="lwe-review-group">
                  <h4>Direct Deposit {bankDone && <Check size={11} style={{ verticalAlign: "-1px" }} />}</h4>
                  <div className="lwe-review-row"><span>Secure form</span><span>{bank.confirmed ? "Submitted" : "Not yet submitted"}</span></div>
                  <div className="lwe-review-row"><span>Bank details</span><span>Handled securely · not stored here</span></div>
                </div>

                {!allDone && (
                  <p style={{ color: "var(--wine)", fontSize: 12, marginTop: 14 }}>
                    Some required items are incomplete. Use the steps above to finish them.
                  </p>
                )}
                {sendError && (
                  <p style={{ color: "var(--wine)", fontSize: 12, marginTop: 14, lineHeight: 1.5 }}>{sendError}</p>
                )}
              </>
            )}

            {/* nav buttons */}
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 34, gap: 12, flexWrap: "wrap" }}>
              <button className="lwe-btn lwe-btn-ghost" onClick={() => step === 0 ? setView("welcome") : setStep(step - 1)}>
                <ChevronLeft size={15} /> {step === 0 ? "Back" : "Previous"}
              </button>
              {step < 4 ? (
                <button className="lwe-btn" disabled={!steps[step].done} onClick={() => setStep(step + 1)}>
                  Continue <ChevronRight size={15} />
                </button>
              ) : (
                <button className="lwe-btn" disabled={!allDone || sending} onClick={submitOnboarding}>
                  {sending ? "Sending…" : "Complete Onboarding"} <ArrowRight size={15} />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ---------------------------------------------------------------- */}
      {view === "done" && (
        <div className="lwe-hero" style={{ minHeight: "calc(100vh - 70px)" }}>
          <div className="lwe-done-badge"><CircleCheck size={38} /></div>
          <h1 style={{ fontSize: "clamp(28px,5vw,48px)" }}>You're All Set</h1>
          <div className="rule" />
          <p>Welcome to the Cellar Ambassador Program{profile.first ? `, ${profile.first}` : ""}. Your onboarding is complete and your agreements are on file.</p>

          <div className="lwe-done-card">
            <div className="lwe-section-label" style={{ justifyContent: "center" }}><Sparkles size={13} /> What Happens Next</div>
            <div className="lwe-next">
              <div className="lwe-next-row"><CalendarDays size={16} /><span>You'll receive a curated monthly offering of current and library releases.</span></div>
              <div className="lwe-next-row"><Wine size={16} /><span>Share selections with your clients and place their orders directly from our cellars.</span></div>
              <div className="lwe-next-row"><TrendingUp size={16} /><span>Earn tiered commission of 10–20% on your monthly sales volume, paid the following month.</span></div>
              <div className="lwe-next-row"><Banknote size={16} /><span>Commissions deposit to the account you authorized, beginning the 2nd payroll cycle.</span></div>
            </div>
          </div>

          <button className="lwe-btn lwe-btn-ghost" style={{ marginTop: 30 }} onClick={() => { setView("welcome"); setStep(0); }}>
            <ChevronLeft size={15} /> Back to start
          </button>
        </div>
      )}

      {toast && <div className="lwe-toast"><Check size={13} /> {toast}</div>}
    </div>
  );
}
