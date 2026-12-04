/* ============================================================
   KrishiNext — prototype application
   ============================================================ */
(function () {
  "use strict";

  const D = window.KN_DATA;
  const ME_FARMER = "f1";
  const ME_BUYER = "b1";

  /* ---------------------------------------------------------- icons */
  const P = {
    home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
    store: '<path d="M4.5 9.5h15L18 5H6z"/><path d="M5.5 9.5V19a1.5 1.5 0 0 0 1.5 1.5h10A1.5 1.5 0 0 0 18.5 19V9.5"/><path d="M10 20.5v-5h4v5"/>',
    rows: '<path d="M9 6.5h11M9 12h11M9 17.5h11"/><circle cx="4.6" cy="6.5" r="1.1"/><circle cx="4.6" cy="12" r="1.1"/><circle cx="4.6" cy="17.5" r="1.1"/>',
    truck: '<path d="M2.5 7.5h10v9h-10z"/><path d="M12.5 10.5h4l3 3v3h-7z"/><circle cx="6" cy="18.5" r="1.8"/><circle cx="16" cy="18.5" r="1.8"/>',
    chart: '<path d="M4 19.5V13M9.5 19.5V8M15 19.5v-4M20.5 19.5V4.5"/>',
    leaf: '<path d="M4 20c0-8 5.5-14 16-15 0 10-5.5 15-12 15"/><path d="M4 20c2-4 5-7 10-9"/>',
    bell: '<path d="M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 2h-14z"/><path d="M10.5 20.5a2 2 0 0 0 3 0"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 4.5 4.5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevron: '<path d="m9 5 7 7-7 7"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    star: '<path d="m12 4 2.4 5 5.6.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.6-.8z"/>',
    pin: '<path d="M12 21s6.5-6.2 6.5-11a6.5 6.5 0 1 0-13 0C5.5 14.8 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.5V12l3 2"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    user: '<circle cx="12" cy="8.5" r="3.6"/><path d="M4.8 20c.6-4 3.6-6 7.2-6s6.6 2 7.2 6"/>',
    filter: '<path d="M4 6h16l-6 7v6l-4-2v-4z"/>',
    spark: '<path d="M12 3.5 13.6 9l5.4 1.6-5.4 1.6L12 17.5 10.4 12 5 10.5 10.4 9z"/>',
    shield: '<path d="M12 3.5 19 6v5.5c0 4.6-3 8-7 9-4-1-7-4.4-7-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    refresh: '<path d="M19 12a7 7 0 1 1-2-4.9M19 4.5V9h-4.5"/>',
    download: '<path d="M12 4v11M7.5 11 12 15.5 16.5 11M5 19.5h14"/>',
    edit: '<path d="M4.5 19.5h4l10-10-4-4-10 10z"/><path d="m13 6.5 4 4"/>',
    pause: '<path d="M9 6v12M15 6v12"/>',
    trash: '<path d="M4.5 7h15M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
    arrowLeft: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    box: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    sprout: '<path d="M12 21v-7"/><path d="M12 14c0-4 3-6 7-6 0 4-3 6-7 6z"/><path d="M12 14c0-4-3-6-7-6 0 4 3 6 7 6z"/>',
    wallet: '<path d="M4 7.5h13a2 2 0 0 1 2 2V19H5a1 1 0 0 1-1-1z"/><path d="M4 7.5V6a1.5 1.5 0 0 1 1.5-1.5H16"/><circle cx="16.5" cy="13" r="1.2"/>',
    users: '<circle cx="9" cy="9" r="3.2"/><path d="M3 19c.5-3.4 3-5 6-5s5.5 1.6 6 5"/><path d="M16 6.4a3 3 0 0 1 0 5.2M17.5 14.4c2 .7 3.2 2.2 3.5 4.6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.5 1.5M17.5 17.5 19 19M19 5l-1.5 1.5M6.5 17.5 5 19"/>',
    moon: '<path d="M20 13.5A8.5 8.5 0 0 1 10.5 4 8.5 8.5 0 1 0 20 13.5z"/>',
  };
  function ic(name, size) {
    const s = size || 18;
    return '<svg viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + (P[name] || "") + "</svg>";
  }

  /* ---------------------------------------------------------- produce art */
  const ART = {
    rice: { bg: "linear-gradient(150deg,#FBF3DD,#F2E4BE)",
      svg: '<path d="M22 19h20l2 5 3 4v21a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4V28l3-4z" fill="#E5D0A0"/><path d="M22 19h20l1.6 4.5H20.4z" fill="#D6BD85"/><rect x="24" y="35" width="16" height="12" rx="2.4" fill="#FCF6E6"/><path d="M27.5 39h9M27.5 43h6" stroke="#C7AF77" stroke-width="1.6" stroke-linecap="round"/><ellipse cx="28" cy="25" rx="2.1" ry="3.3" fill="#F8EED0" transform="rotate(-20 28 25)"/><ellipse cx="35" cy="25" rx="2.1" ry="3.3" fill="#F8EED0" transform="rotate(16 35 25)"/>' },
    tomato: { bg: "linear-gradient(150deg,#FCEAE4,#F7D6CB)",
      svg: '<circle cx="32" cy="35" r="16" fill="#D4503B"/><ellipse cx="26" cy="29" rx="5" ry="3.4" fill="#E57862" opacity=".65" transform="rotate(-28 26 29)"/><path d="M32 17.5c-4.2 0-7.4 2.2-8.6 5.4 3.2-1.1 5.6-1.1 8.6 0 3-1.1 5.4-1.1 8.6 0-1.2-3.2-4.4-5.4-8.6-5.4z" fill="#4B8A4D"/><path d="M32 17.5v5" stroke="#3C7040" stroke-width="2" stroke-linecap="round"/>' },
    mango: { bg: "linear-gradient(150deg,#FDF1D4,#F8E0A9)",
      svg: '<ellipse cx="31" cy="37" rx="16.5" ry="13" fill="#F0A939" transform="rotate(-18 31 37)"/><ellipse cx="26" cy="31" rx="5.4" ry="3.4" fill="#F8C869" opacity=".75" transform="rotate(-18 26 31)"/><path d="M42.5 21c3-2.4 6.4-2.2 7.2.2-1.4 3-4.6 4-7.8 2.6z" fill="#5C8F3D"/>' },
    egg: { bg: "linear-gradient(150deg,#FBF6E7,#F1E8D0)",
      svg: '<ellipse cx="24" cy="38" rx="8.4" ry="10.4" fill="#F8F0DA"/><ellipse cx="24" cy="38" rx="8.4" ry="10.4" fill="none" stroke="#E2D4B2" stroke-width="1.2"/><ellipse cx="41" cy="39" rx="8" ry="10" fill="#FBF4E2"/><ellipse cx="41" cy="39" rx="8" ry="10" fill="none" stroke="#E2D4B2" stroke-width="1.2"/><ellipse cx="32.5" cy="27" rx="7.6" ry="9.6" fill="#FDF8EA"/><ellipse cx="32.5" cy="27" rx="7.6" ry="9.6" fill="none" stroke="#E4D7B6" stroke-width="1.2"/>' },
    lentil: { bg: "linear-gradient(150deg,#FAEFDD,#F1DFC3)",
      svg: '<path d="M13 34h38c0 10.6-8.4 17-19 17s-19-6.4-19-17z" fill="#D49A56"/><ellipse cx="32" cy="34" rx="19" ry="6" fill="#E8BC80"/><circle cx="24" cy="33" r="2.6" fill="#C98643"/><circle cx="31" cy="34.5" r="2.6" fill="#C98643"/><circle cx="38" cy="32.6" r="2.6" fill="#C98643"/><circle cx="34" cy="29.6" r="2.2" fill="#D9A05B"/><circle cx="27" cy="29" r="2.2" fill="#D9A05B"/>' },
    greens: { bg: "linear-gradient(150deg,#EBF5DF,#DBEDC9)",
      svg: '<path d="M32 50c-1-13 4-22 18-25-1 14-8 23-18 25z" fill="#4F8F3D"/><path d="M32 50c1-13-4-22-18-25 1 14 8 23 18 25z" fill="#69A84C"/><path d="M32 50c0-9 1-15 4-21" stroke="#356B2E" stroke-width="1.6" fill="none"/><path d="M32 50c0-9-1-15-4-21" stroke="#2F6330" stroke-width="1.6" fill="none"/><path d="M33 40c5-3 9-4 12-4" stroke="#8CC63F" stroke-width="1.4" fill="none"/><path d="M31 40c-5-3-9-4-12-4" stroke="#8CC63F" stroke-width="1.4" fill="none"/>' },
    okra: { bg: "linear-gradient(150deg,#EAF3DD,#D8E8C3)",
      svg: '<g stroke="#5F8C3C" stroke-width="1.2"><rect x="21" y="12" width="8.6" height="35" rx="4.3" fill="#6E9B45" transform="rotate(-14 25 30)"/><rect x="31" y="14" width="8.6" height="36" rx="4.3" fill="#7BA84F" transform="rotate(4 35 32)"/><rect x="40" y="15" width="8.2" height="31" rx="4.1" fill="#628F3E" transform="rotate(18 44 30)"/></g><g stroke="#4E7A33" stroke-width="1" opacity=".55"><path d="M24 18v24M34 20v24M43 21v20"/></g>' },
    seed: { bg: "linear-gradient(150deg,#F9F1D7,#EFE1B4)",
      svg: '<ellipse cx="24" cy="36" rx="6" ry="4.4" fill="#C9A227" transform="rotate(-22 24 36)"/><ellipse cx="36" cy="30" rx="6" ry="4.4" fill="#D9B341" transform="rotate(18 36 30)"/><ellipse cx="40" cy="42" rx="5.4" ry="4" fill="#C9A227" transform="rotate(-8 40 42)"/><ellipse cx="25" cy="47" rx="5" ry="3.6" fill="#D9B341" transform="rotate(24 25 47)"/><path d="M28 24c3-4 7-5 10-4-1 4-4 6-9 6z" fill="#5C8F3D"/><path d="M29 25c1-2 2-3 4-4" stroke="#3E6B2C" stroke-width="1.3"/>' },
    banana: { bg: "linear-gradient(150deg,#FCF3D1,#F7E2A4)",
      svg: '<path d="M16 43c3-15 14-24 28-24-3 12-13 21-25 23z" fill="#F2CB4E"/><path d="M20 43c3-12 12-20 23-21-3 10-11 18-21 20z" fill="#F7DA74"/><path d="M43 19c2 0 3 1 3 3" stroke="#B98F1F" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M16 43c-1 2 0 3 2 3" stroke="#B98F1F" stroke-width="2" fill="none" stroke-linecap="round"/>' },
    potato: { bg: "linear-gradient(150deg,#F5EEDF,#E8DDC4)",
      svg: '<ellipse cx="28" cy="35" rx="16" ry="12.4" fill="#D6B385" transform="rotate(-14 28 35)"/><ellipse cx="42" cy="26" rx="10.6" ry="8.4" fill="#DEBE93" transform="rotate(18 42 26)"/><g fill="#B08F62"><circle cx="24" cy="31" r="1.5"/><circle cx="31" cy="37" r="1.5"/><circle cx="27" cy="41" r="1.2"/><circle cx="44" cy="24" r="1.2"/><circle cx="45" cy="29" r="1.2"/></g>' },
  };
  function art(kind, size) {
    const a = ART[kind] || ART.greens;
    return a.svg;
  }
  function artBg(kind) { return (ART[kind] || ART.greens).bg; }

  /* ---------------------------------------------------------- helpers */
  const $ = (s, r) => (r || document).querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const tk = (n) => "Tk " + Math.round(n).toLocaleString("en-US");
  const tkShort = (n) => (n >= 1000 ? "Tk " + (n / 1000).toFixed(1).replace(/\.0$/, "") + "k" : tk(n));
  const pad = (n) => String(n).padStart(2, "0");
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function fmtDate(iso) {
    const d = new Date(iso);
    return pad(d.getDate()) + " " + MONTHS[d.getMonth()] + ", " + fmtTime(iso);
  }
  function fmtTime(iso) {
    const d = new Date(iso);
    let h = d.getHours(); const m = d.getMinutes(); const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + pad(m) + " " + ap;
  }
  function addH(iso, hours) { return new Date(new Date(iso).getTime() + hours * 3600e3).toISOString(); }
  function farmer(id) { return D.farmers.find((f) => f.id === id) || D.farmers[0]; }
  function product(id) { return S.products.find((p) => p.id === id) || D.products[0]; }
  function orderTotal(o) { return o.items.reduce((s, it) => s + product(it.pid).price * it.qty, 0); }
  // what the buyer actually pays: produce + farmer-arranged transport
  function orderTransport(o) { return Math.round(orderTotal(o) * 0.045); }
  function orderGrand(o) { return orderTotal(o) + orderTransport(o); }
  // the number each side cares about: buyer pays transport, farmer receives produce value
  function orderView(o) { return S.role === "farmer" ? orderTotal(o) : orderGrand(o); }
  function itemCount(o) { return o.items.reduce((s, it) => s + it.qty, 0); }

  const STAGES = [
    { key: "placed", label: "Order placed", note: "Buyer submitted the request" },
    { key: "confirmed", label: "Confirmed by farmer", note: "Stock reserved for this order" },
    { key: "preparing", label: "Preparing", note: "Graded, weighed and packed" },
    { key: "dispatched", label: "Dispatched", note: "On the way to the buyer" },
    { key: "delivered", label: "Delivered", note: "Signed off at the shop" },
  ];
  const stageIndex = (s) => Math.max(0, STAGES.findIndex((x) => x.key === s));

  /* ---------------------------------------------------------- state */
  const KEY = "krishinext.v1";
  const S = {
    role: "farmer",
    route: "overview",
    products: JSON.parse(JSON.stringify(D.products)),
    orders: JSON.parse(JSON.stringify(D.orders)),
    notes: JSON.parse(JSON.stringify(D.notes)),
    cart: [],
    q: "",
    cat: "all",
    sort: "popular",
    selOrder: "KN-2053",
    selProduct: null,
    drawer: null,
    modal: null,
    showChain: true,
    booted: false,
  };

  function save() {
    try {
      localStorage.setItem(KEY, JSON.stringify({
        role: S.role, products: S.products, orders: S.orders, notes: S.notes, cart: S.cart,
      }));
    } catch (e) { /* storage disabled — prototype still works in memory */ }
  }
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d && Array.isArray(d.products) && d.products.length) {
        S.role = d.role === "buyer" ? "buyer" : "farmer";
        S.products = d.products; S.orders = d.orders; S.notes = d.notes || S.notes;
        S.cart = d.cart || [];
      }
    } catch (e) { /* ignore corrupt state */ }
  }

  const me = () => (S.role === "farmer"
    ? { kind: "farmer", id: ME_FARMER, name: farmer(ME_FARMER).name, person: "Rahim Uddin", initials: "RU", place: farmer(ME_FARMER).place }
    : { kind: "buyer", id: ME_BUYER, name: D.buyer.name, person: D.buyer.person, initials: "NJ", place: D.buyer.place });

  const myOrders = () => S.orders
    .filter((o) => (S.role === "farmer" ? o.farmerId === ME_FARMER : o.buyerId === ME_BUYER))
    .sort((a, b) => new Date(b.placed) - new Date(a.placed));

  const needsAction = () => myOrders().filter((o) => o.status === "placed").length;

  /* ---------------------------------------------------------- chrome */
  const NAV = [
    { id: "overview", label: "Overview", icon: "home" },
    { id: "market", label: "Marketplace", icon: "store" },
    { id: "listings", label: "My Listings", icon: "rows", farmerOnly: true },
    { id: "listings", label: "Suppliers", icon: "users", buyerOnly: true },
    { id: "orders", label: "Orders", icon: "truck" },
    { id: "prices", label: "Price Board", icon: "chart" },
    { id: "impact", label: "Impact", icon: "leaf" },
  ];

  function shell(inner) {
    const m = me();
    const nav = NAV.filter((n) => (m.kind === "farmer" ? !n.buyerOnly : !n.farmerOnly));
    const unread = S.notes.filter((n) => n.unread).length;
    return (
      '<div class="app">' +
        '<aside class="sidebar">' +
          '<div class="brand"><img src="assets/mark-light.png" alt="" /><div><div class="brand-name">KrishiNext</div><div class="brand-tag">B2B agri market</div></div></div>' +
          '<div class="role-switch">' +
            '<button data-act="role" data-v="farmer" class="' + (S.role === "farmer" ? "on" : "") + '">' + ic("sprout", 15) + "Farmer</button>" +
            '<button data-act="role" data-v="buyer" class="' + (S.role === "buyer" ? "on" : "") + '">' + ic("bag", 15) + "Buyer</button>" +
          "</div>" +
          '<div class="nav-label">Workspace</div>' +
          '<nav class="nav">' + nav.map((n) => {
            const on = S.route === n.id;
            const count = n.id === "orders" && S.role === "farmer" && needsAction() ? '<span class="count">' + needsAction() + "</span>" : "";
            return '<button class="nav-item ' + (on ? "on" : "") + '" data-act="route" data-v="' + n.id + '">' + ic(n.icon) + "<span>" + n.label + "</span>" + count + "</button>";
          }).join("") + "</nav>" +
          '<div class="side-foot">' +
            '<div class="pledge">' +
              '<div class="pledge-k">' + ic("shield", 11) + "Our promise</div>" +
              '<div class="pledge-v">0% commission</div>' +
              '<div class="pledge-s">Every taka reaches the farmer</div>' +
            "</div>" +
            '<div class="usercard">' +
              '<div class="avat">' + m.initials + "</div>" +
              '<div><div class="un">' + esc(m.name) + '</div><div class="ur">' + esc(m.place) + "</div></div>" +
              '<div class="badge-demo">demo</div>' +
            "</div>" +
          "</div>" +
        "</aside>" +
        '<div class="main">' +
          '<div class="topbar">' +
            '<div class="spacer">' + (S.role === "farmer" ? "Farmer workspace" : "Buyer workspace") + " · Dhaka, Bangladesh</div>" +
            '<label class="search">' + ic("search", 15) + '<input id="q" placeholder="Search produce, farms, orders" value="' + esc(S.q) + '" />' +
              "<kbd>" + ((window.KN && window.KN.platform === "darwin") ? "⌘K" : "Ctrl K") + "</kbd></label>" +
            '<button class="icon-btn ' + (unread ? "has-dot" : "") + '" data-act="notes" title="Notifications">' + ic("bell") + "</button>" +
            '<button class="icon-btn" data-act="cart" title="Your order" style="position:relative">' + ic("bag") + (S.cart.length ? '<span class="cart-badge">' + S.cart.length + "</span>" : "") + "</button>" +
            '<button class="icon-btn plain" data-act="reset" title="Reset demo data">' + ic("refresh") + "</button>" +
          "</div>" +
          '<div class="page" id="page">' + inner + "</div>" +
        "</div>" +
      "</div>"
    );
  }

  /* ---------------------------------------------------------- views */
  // the seeded payout note only makes sense on the selling side
  function notesFor() {
    if (S.role !== "buyer") return S.notes;
    return S.notes.map((n) => n.id === "n3"
      ? { ...n, title: "Delivery completed", body: "KN-2048 arrived at your Dhaka shop" }
      : n.id === "n1"
        ? { ...n, title: "Order placed with Rahim Farms", body: "80 kg Miniket Rice · Tk 5,685" }
        : n);
  }

  function activityCard() {
    const rows = notesFor().slice(0, 3).map((n) => {
      const ico = n.kind === "order" ? "box" : n.kind === "price" ? "chart" : "check";
      return '<div style="display:flex;gap:10px;padding:9px 0;border-bottom:1px solid var(--line-2)">' +
        '<div style="width:30px;height:30px;border-radius:9px;display:grid;place-items:center;flex:0 0 30px;background:' + (n.kind === "order" ? "var(--lime-soft)" : "var(--cream-2)") + ';color:#45631A">' + ic(ico, 14) + "</div>" +
        '<div style="flex:1;min-width:0"><div style="font-size:11.5px;font-weight:500">' + esc(n.title) + '</div><div class="t-sub">' + esc(n.body) + "</div></div>" +
        '<div class="t-sub" style="white-space:nowrap">' + n.time + "</div></div>";
    }).join("");
    return '<div class="card">' +
      '<div class="card-head"><div><div class="card-title">Recent activity</div><div class="card-sub">' + (S.role === "buyer" ? "Orders, prices and deliveries" : "Orders, prices and payouts") + '</div></div>' +
        '<button class="link more" data-act="notes">View all ' + ic("chevron", 12) + "</button></div>" +
      '<div style="padding:4px 20px 12px">' + rows + "</div></div>";
  }

  function viewOverview() {
    const m = me();
    const mine = myOrders();
    const open = mine.filter((o) => o.status !== "delivered");
    const revenue = mine.filter((o) => o.status === "delivered").reduce((s, o) => s + orderTotal(o), 0);
    const spend = mine.reduce((s, o) => s + orderGrand(o), 0);
    const pending = mine.filter((o) => o.status === "placed");

    const kpi = S.role === "farmer"
      ? [
        { label: "Settled this week", val: tkShort(revenue), sub: "0% platform commission", trend: "+12.4%", ico: "wallet", hero: true },
        { label: "Active listings", val: S.products.filter((p) => p.farmerId === ME_FARMER).length, sub: "1,240 views this week", trend: "+8.1%", ico: "rows" },
        { label: "New orders", val: pending.length, sub: pending.length ? "waiting for your confirmation" : "all caught up", trend: "", ico: "box" },
        { label: "Price vs market", val: "+9%", sub: "you keep the full margin", trend: "fair", ico: "chart" },
      ]
      : [
        { label: "Spent this week", val: tkShort(spend), sub: "no middleman markup", trend: "-6.2%", ico: "wallet", hero: true },
        { label: "Open orders", val: open.length, sub: open.filter((o) => o.status === "dispatched").length + " in transit today", trend: "", ico: "truck" },
        { label: "Farmers connected", val: D.farmers.length, sub: "all identity-verified", trend: "+2", ico: "users" },
        { label: "Saved vs wholesale", val: "14%", sub: "on this week's basket", trend: "fair", ico: "chart" },
      ];

    const kpiHtml = kpi.map((k) =>
      '<div class="kpi ' + (k.hero ? "hero" : "") + '">' +
        '<div class="k-top"><span class="k-ico">' + ic(k.ico, 14) + "</span>" + k.label + "</div>" +
        '<div class="k-val">' + k.val + "</div>" +
        '<div class="k-foot">' +
          (k.trend && k.trend.indexOf("%") > -1 ? '<span class="trend">' + ic(k.trend[0] === "-" ? "down" : "up", 11) + k.trend + "</span>" : "") +
          (k.trend === "fair" ? '<span class="trend">' + ic("shield", 11) + "transparent" + "</span>" : "") +
          "<span>" + k.sub + "</span>" +
        "</div>" +
      "</div>").join("");

    const watch = S.products.filter((p) => ["p1", "p2", "p3", "p4", "p5"].indexOf(p.id) > -1);
    const watchHtml = watch.map((p) => {
      const d = p.trend >= 0;
      return '<div class="row-between" style="padding:9px 0;border-bottom:1px solid var(--line-2)">' +
        '<div style="display:flex;align-items:center;gap:9px">' +
          '<div class="thumb" style="width:34px;height:34px;flex:0 0 34px;background:' + artBg(p.kind) + '"><svg viewBox="0 0 64 64" style="width:22px;height:22px">' + art(p.kind) + "</svg></div>" +
          "<div><div style='font-size:11.5px;font-weight:500'>" + p.name + "</div><div class='t-sub'>" + farmer(p.farmerId).name + "</div></div>" +
        "</div>" +
        '<div style="text-align:right"><div style="font-size:12px;font-weight:600">' + tk(p.price) + "</div>" +
        '<div class="trend ' + (d ? "" : "down") + '" style="font-size:10px">' + ic(d ? "up" : "down", 9) + Math.abs(p.trend) + "%</div></div>" +
      "</div>";
    }).join("");

    const focus = (S.role === "farmer" ? pending : open.slice(0, 3));
    const focusHtml = focus.length ? focus.map(orderRow).join("")
      : '<div class="empty"><div class="e-ico">' + ic("check", 22) + "</div><h4>Nothing waiting</h4><p>New orders will appear here the moment they arrive.</p></div>";

    const fresh = S.products.slice(0, 4);

    return '<div class="page-in">' +
      '<div class="page-head">' +
        "<div>" +
          '<div class="eyebrow"><span class="dot"></span>' + (S.role === "farmer" ? "Farmer dashboard" : "Buyer dashboard") + "</div>" +
          '<h1 class="page-title">' + (S.role === "farmer" ? "Good morning, <em>Rahim</em>." : "Good morning, <em>Nusrat</em>.") + "</h1>" +
          '<div class="page-sub">' + (S.role === "farmer"
            ? "Your farm is trading directly with businesses — here is today at a glance."
            : "Fresh supply, straight from the farm. No middlemen between you and the grower.") + "</div>" +
        "</div>" +
        '<div class="page-actions">' +
          '<button class="btn" data-act="route" data-v="prices">' + ic("chart", 15) + "Price board</button>" +
          '<button class="btn primary" data-act="' + (S.role === "farmer" ? "listing:new" : "route") + '" data-v="market">' + ic(S.role === "farmer" ? "plus" : "store", 15) + (S.role === "farmer" ? "New listing" : "Browse market") + "</button>" +
        "</div>" +
      "</div>" +
      '<div class="kpis">' + kpiHtml + "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 360px;gap:14px;margin-top:14px;align-items:start">' +
        '<div class="stack">' +
        '<div class="card">' +
          '<div class="card-head"><div><div class="card-title">' + (S.role === "farmer" ? "Orders that need you" : "On the way to your shop") + '</div><div class="card-sub">' + (S.role === "farmer" ? "Confirm or decline in one tap" : "Live status, updated by the farmer") + "</div></div>" +
            '<button class="link more" data-act="route" data-v="orders">All orders ' + ic("chevron", 12) + "</button></div>" +
          '<div style="padding:10px 10px 12px">' + focusHtml + "</div>" +
        "</div>" +
        activityCard() +
        "</div>" +
        '<div class="card">' +
          '<div class="card-head"><div><div class="card-title">Today\'s prices</div><div class="card-sub">Same price for both sides</div></div><span class="badge live"><span class="d"></span>live</span></div>' +
          '<div style="padding:6px 20px 14px">' + watchHtml + "</div>" +
          '<div style="padding:0 20px 18px"><button class="btn soft block sm" data-act="route" data-v="prices">' + ic("shield", 13) + "See the full price board</button></div>" +
        "</div>" +
      "</div>" +
      '<div class="row-between" style="margin:22px 0 12px">' +
        '<div><div class="card-title">Fresh on the marketplace</div><div class="card-sub">Picked, graded and listed by verified farmers</div></div>' +
        '<button class="link" data-act="route" data-v="market">View all ' + ic("chevron", 12) + "</button>" +
      "</div>" +
      '<div class="product-grid">' + fresh.map(productCard).join("") + "</div>" +
    "</div>";
  }

  function orderRow(o) {
    const f = farmer(o.farmerId);
    const first = product(o.items[0].pid);
    return '<div class="order-item" data-act="order:open" data-v="' + o.id + '">' +
      '<div class="oi-thumb" style="background:' + artBg(first.kind) + '"><svg viewBox="0 0 64 64">' + art(first.kind) + "</svg></div>" +
      '<div class="oi-main"><div class="oi-id">' + o.id + " · " + (S.role === "farmer" ? D.buyer.name : f.name) + "</div>" +
        '<div class="oi-sub">' + o.items.map((it) => it.qty + " " + product(it.pid).unit + " " + product(it.pid).name).join(" · ") + "</div></div>" +
      '<div class="oi-right"><div class="oi-amt">' + tk(orderView(o)) + "</div>" +
        '<span class="badge ' + o.status + '" style="margin-top:4px"><span class="d"></span>' + o.status + "</span></div>" +
    "</div>";
  }

  function productCard(p) {
    const f = farmer(p.farmerId);
    return '<article class="product" data-act="product:open" data-v="' + p.id + '">' +
      '<div class="p-media" style="background:' + artBg(p.kind) + '">' +
        (p.organic ? '<span class="p-flag">ORGANIC</span>' : "") +
        '<button class="p-fav" data-act="fav" data-v="' + p.id + '" title="Save">' + ic("star", 13) + "</button>" +
        '<svg viewBox="0 0 64 64">' + art(p.kind) + "</svg>" +
      "</div>" +
      '<div class="p-body">' +
        '<div class="p-name">' + p.name + "</div>" +
        '<div class="p-farm">' + ic("pin", 11) + '<span class="p-farm-t">' + f.name + " · " + f.place.split(",")[0] + "</span></div>" +
        '<div class="p-foot">' +
          '<div class="p-price">' + tk(p.price) + " <small>/ " + p.unit + "</small></div>" +
          (S.role === "buyer" ? '<button class="add-btn" data-act="cart:add" data-v="' + p.id + '" title="Add to order">' + ic("plus", 15) + "</button>" : "") +
        "</div>" +
        '<div class="p-stock">' + p.stock + " " + p.unit + " available</div>" +
      "</div>" +
    "</article>";
  }

  /* ---------------------------------------------------------- marketplace */
  function viewMarket() {
    const cats = ["all", "Grains", "Vegetables", "Fruits", "Pulses", "Poultry", "Oilseeds"];
    let list = S.products.slice();
    if (S.cat !== "all") list = list.filter((p) => p.category === S.cat);
    if (S.q) {
      const q = S.q.toLowerCase();
      list = list.filter((p) => (p.name + " " + p.category + " " + farmer(p.farmerId).name + " " + farmer(p.farmerId).place).toLowerCase().indexOf(q) > -1);
    }
    if (S.sort === "price") list.sort((a, b) => a.price - b.price);
    if (S.sort === "price-d") list.sort((a, b) => b.price - a.price);
    if (S.sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (S.sort === "popular") list.sort((a, b) => b.sold - a.sold);

    return '<div class="page-in">' +
      '<div class="page-head"><div>' +
        '<div class="eyebrow"><span class="dot"></span>Direct from the farm</div>' +
        '<h1 class="page-title">The <em>marketplace</em>.</h1>' +
        '<div class="page-sub">Every listing is posted by a verified farmer with the price they set themselves.</div>' +
      "</div>" +
      '<div class="page-actions">' +
        '<button class="btn" data-act="cart">' + ic("bag", 15) + "Your order" + (S.cart.length ? " · " + S.cart.length : "") + "</button>" +
        '<button class="btn primary" data-act="route" data-v="prices">' + ic("shield", 15) + "Price transparency</button>" +
      "</div></div>" +
      '<div class="toolbar">' +
        '<div class="chips">' + cats.map((c) => '<button class="chip ' + (S.cat === c ? "on" : "") + '" data-act="cat" data-v="' + c + '">' + (c === "all" ? "All produce" : c) + "</button>").join("") + "</div>" +
        '<div class="grow"></div>' +
        '<span class="t-sub">' + list.length + " listings</span>" +
        '<select class="select" id="sort">' +
          '<option value="popular"' + (S.sort === "popular" ? " selected" : "") + ">Most ordered</option>" +
          '<option value="price"' + (S.sort === "price" ? " selected" : "") + ">Price: low to high</option>" +
          '<option value="price-d"' + (S.sort === "price-d" ? " selected" : "") + ">Price: high to low</option>" +
          '<option value="rating"' + (S.sort === "rating" ? " selected" : "") + ">Top rated</option>" +
        "</select>" +
      "</div>" +
      (list.length ? '<div class="product-grid">' + list.map(productCard).join("") + "</div>"
        : '<div class="card"><div class="empty"><div class="e-ico">' + ic("search", 22) + "</div><h4>No produce matches</h4><p>Try another category or clear the search.</p></div></div>") +
    "</div>";
  }

  /* ---------------------------------------------------------- listings / suppliers */
  function viewListings() {
    if (S.role === "buyer") return viewSuppliers();
    const mine = S.products.filter((p) => p.farmerId === ME_FARMER);
    const rows = mine.map((p) =>
      '<tr>' +
        '<td><div style="display:flex;align-items:center;gap:10px">' +
          '<div class="thumb" style="width:38px;height:38px;flex:0 0 38px;background:' + artBg(p.kind) + '"><svg viewBox="0 0 64 64" style="width:24px;height:24px">' + art(p.kind) + "</svg></div>" +
          "<div><div class='t-strong'>" + p.name + '</div><div class="t-sub">' + p.category + " · " + p.harvest + "</div></div></div></td>" +
        "<td>" + tk(p.price) + " <span class='t-sub'>/" + p.unit + "</span></td>" +
        "<td>" + p.stock + " " + p.unit + (p.stock < 100 ? ' <span class="badge" style="background:#FBEEDD;color:#A2661F">low</span>' : "") + "</td>" +
        '<td><span class="badge live"><span class="d"></span>active</span></td>' +
        "<td class='t-sub'>" + p.sold.toLocaleString() + " sold</td>" +
        '<td style="text-align:right"><div style="display:flex;gap:4px;justify-content:flex-end">' +
          '<button class="icon-btn plain" data-act="listing:edit" data-v="' + p.id + '" title="Edit">' + ic("edit", 15) + "</button>" +
          '<button class="icon-btn plain" data-act="listing:pause" data-v="' + p.id + '" title="Pause">' + ic("pause", 15) + "</button></div></td>" +
      "</tr>").join("");

    const incoming = myOrders().filter((o) => o.status === "placed" || o.status === "confirmed").slice(0, 3);

    return '<div class="page-in">' +
      '<div class="page-head"><div>' +
        '<div class="eyebrow"><span class="dot"></span>Your catalogue</div>' +
        '<h1 class="page-title">My <em>listings</em>.</h1>' +
        '<div class="page-sub">You set the price, the stock and the terms. Buyers see exactly what you publish.</div>' +
      "</div>" +
      '<div class="page-actions"><button class="btn primary" data-act="listing:new">' + ic("plus", 15) + "Create listing</button></div>" +
      "</div>" +
      '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="kpi"><div class="k-top"><span class="k-ico">' + ic("rows", 14) + "</span>Live listings</div><div class=\"k-val\">" + mine.length + '</div><div class="k-foot">across ' + new Set(mine.map((p) => p.category)).size + " categories</div></div>" +
        '<div class="kpi"><div class="k-top"><span class="k-ico">' + ic("users", 14) + "</span>Views this week</div><div class=\"k-val\">1,240</div><div class=\"k-foot\"><span class=\"trend\">" + ic("up", 11) + "+8.1%</span><span>vs last week</span></div></div>" +
        '<div class="kpi"><div class="k-top"><span class="k-ico">' + ic("box", 14) + "</span>Units in stock</div><div class=\"k-val\">" + mine.reduce((s, p) => s + p.stock, 0).toLocaleString() + '</div><div class="k-foot">ready for dispatch</div></div>' +
      "</div>" +
      '<div class="card" style="margin-top:14px">' +
        '<div class="card-head"><div><div class="card-title">Catalogue</div><div class="card-sub">Prices are live on the marketplace</div></div><span class="badge live more"><span class="d"></span>synced</span></div>' +
        '<div style="padding:6px 8px 10px"><table class="table"><thead><tr><th>Produce</th><th>Price</th><th>Stock</th><th>Status</th><th>Sold</th><th></th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
      "</div>" +
      '<div class="card" style="margin-top:14px">' +
        '<div class="card-head"><div><div class="card-title">Incoming orders</div><div class="card-sub">Accepting reserves the stock instantly</div></div>' +
          '<button class="link more" data-act="route" data-v="orders">Open orders ' + ic("chevron", 12) + "</button></div>" +
        '<div style="padding:10px">' + (incoming.length ? incoming.map(orderRow).join("") :
          '<div class="empty"><div class="e-ico">' + ic("truck", 22) + "</div><h4>No open requests</h4><p>Orders from buyers will show up here.</p></div>") + "</div>" +
      "</div>" +
    "</div>";
  }

  function viewSuppliers() {
    const cards = D.farmers.map((f) => {
      const own = S.products.filter((p) => p.farmerId === f.id);
      const count = own.length;
      const strip = own.slice(0, 4).map((p) =>
        '<div style="width:44px;height:44px;border-radius:12px;background:' + artBg(p.kind) + ';display:grid;place-items:center" title="' + esc(p.name) + '">' +
          '<svg viewBox="0 0 64 64" style="width:29px;height:29px">' + art(p.kind) + "</svg></div>").join("");
      return '<div class="card" style="padding:18px">' +
        '<div style="display:flex;align-items:center;gap:11px">' +
          '<div class="avat" style="width:42px;height:42px;font-size:13px">' + f.initials + "</div>" +
          "<div><div style='font-weight:600;font-size:13.5px'>" + f.name + "</div>" +
            '<div class="t-sub">' + f.place + "</div></div>" +
          '<span class="badge live" style="margin-left:auto"><span class="d"></span>verified</span>' +
        "</div>" +
        '<div class="hr"></div>' +
        '<div class="row-between"><div class="meta-row">' + ic("star", 12) + "<b style='color:var(--ink)'>" + f.rating + "</b> · since " + f.since + "</div>" +
          '<div class="t-sub">' + count + " listing" + (count === 1 ? "" : "s") + "</div></div>" +
        '<div style="display:flex;gap:7px;margin-top:12px">' + strip +
          (count > 4 ? '<div style="width:44px;height:44px;border-radius:12px;background:var(--cream-2);display:grid;place-items:center;font-size:11px;color:var(--muted)">+' + (count - 4) + "</div>" : "") +
        "</div>" +
        '<button class="btn block sm" style="margin-top:12px" data-act="route" data-v="market">View catalogue</button>' +
      "</div>";
    }).join("");
    return '<div class="page-in">' +
      '<div class="page-head"><div><div class="eyebrow"><span class="dot"></span>Your supply base</div>' +
        '<h1 class="page-title">Verified <em>farmers</em>.</h1>' +
        '<div class="page-sub">Every farm is identity-checked before it can list on KrishiNext.</div></div>' +
        '<div class="page-actions"><button class="btn primary" data-act="route" data-v="market">' + ic("store", 15) + "Browse produce</button></div>" +
      "</div>" +
      '<div class="product-grid" style="grid-template-columns:repeat(auto-fill,minmax(300px,1fr))">' + cards + "</div>" +
    "</div>";
  }

  /* ---------------------------------------------------------- orders */
  function ordersSummary() {
    const mine = myOrders();
    const delivered = mine.filter((o) => o.status === "delivered");
    const open = mine.filter((o) => o.status !== "delivered" && o.status !== "cancelled");
    const val = S.role === "farmer" ? orderTotal : orderGrand;
    const settled = delivered.reduce((s, o) => s + val(o), 0);
    const openValue = open.reduce((s, o) => s + val(o), 0);
    return '<div class="card" style="padding:16px 18px">' +
      '<div class="row-between" style="margin-bottom:2px"><div class="card-title">' + (S.role === "farmer" ? "Settled to date" : "Delivered to date") + "</div>" +
        '<span class="badge live">' + ic("shield", 11) + "0% fee</span></div>" +
      '<div style="font-family:var(--serif);font-size:27px;margin:4px 0 10px">' + tk(settled) + "</div>" +
      '<div class="kv"><span>Delivered orders</span><span>' + delivered.length + "</span></div>" +
      '<div class="kv"><span>' + (S.role === "farmer" ? "In progress" : "Open value") + "</span><span>" + tk(openValue) + "</span></div>" +
      '<div class="kv"><span>Commission paid</span><span style="color:var(--green);font-weight:600">Tk 0</span></div>' +
    "</div>";
  }

  function viewOrders() {
    const list = myOrders();
    if (!list.length) return '<div class="page-in"><div class="page-head"><div><h1 class="page-title">Orders</h1></div></div><div class="card"><div class="empty"><div class="e-ico">' + ic("truck", 22) + "</div><h4>No orders yet</h4><p>Place an order from the marketplace to see it here.</p></div></div></div>";
    const sel = list.find((o) => o.id === S.selOrder) || list[0];
    return '<div class="page-in">' +
      '<div class="page-head"><div><div class="eyebrow"><span class="dot"></span>' + (S.role === "farmer" ? "Incoming" : "Purchases") + "</div>" +
        '<h1 class="page-title">Orders &amp; <em>tracking</em>.</h1>' +
        '<div class="page-sub">One shared record — the buyer and the farmer see the same status, at the same time.</div></div>' +
        '<div class="page-actions"><span class="badge live"><span class="d"></span>' + list.filter((o) => o.status !== "delivered").length + " active</span></div>" +
      "</div>" +
      '<div class="split-orders">' +
        '<div class="stack">' +
        '<div class="card" style="padding:8px">' +
          list.map((o) => {
            const f = farmer(o.farmerId);
            const first = product(o.items[0].pid);
            const on = o.id === sel.id;
            return '<div class="order-item ' + (on ? "on" : "") + '" data-act="order:select" data-v="' + o.id + '">' +
              '<div class="oi-thumb" style="background:' + artBg(first.kind) + '"><svg viewBox="0 0 64 64">' + art(first.kind) + "</svg></div>" +
              '<div class="oi-main"><div class="oi-id">' + o.id + "</div>" +
                '<div class="oi-sub">' + (S.role === "farmer" ? D.buyer.name : f.name) + " · " + itemCount(o) + " units</div></div>" +
              '<div class="oi-right"><div class="oi-amt">' + tk(orderView(o)) + "</div>" +
                '<span class="badge ' + o.status + '"><span class="d"></span>' + o.status + "</span></div>" +
            "</div>";
          }).join("") +
        "</div>" +
        ordersSummary() +
        "</div>" +
        '<div class="stack">' + orderDetail(sel) + "</div>" +
      "</div>" +
    "</div>";
  }

  function orderDetail(o) {
    const f = farmer(o.farmerId);
    const total = orderTotal(o);
    const idx = stageIndex(o.status);
    const times = [0, 0.4, 2.5, 7, 27];
    const steps = STAGES.map((s, i) => {
      const cls = i < idx ? "done" : i === idx ? "now" : "pending";
      return '<div class="step ' + cls + '"><div class="dot">' + (i < idx ? ic("check", 8) : "") + "</div>" +
        '<div class="s-title">' + s.label + '</div><div class="s-time">' +
        (i <= idx ? fmtDate(addH(o.placed, times[i])) : "Pending") + "</div>" +
        '<div class="s-note">' + s.note + "</div></div>";
    }).join("");
    const pct = idx === 0 ? 4 : (idx / (STAGES.length - 1)) * 100;

    const items = o.items.map((it) => {
      const p = product(it.pid);
      return '<div class="row-between" style="padding:9px 0;border-bottom:1px solid var(--line-2)">' +
        '<div style="display:flex;align-items:center;gap:10px">' +
          '<div class="thumb" style="width:38px;height:38px;flex:0 0 38px;background:' + artBg(p.kind) + '"><svg viewBox="0 0 64 64" style="width:23px;height:23px">' + art(p.kind) + "</svg></div>" +
          "<div><div style='font-size:12px;font-weight:500'>" + p.name + "</div><div class='t-sub'>" + it.qty + " " + p.unit + " · " + tk(p.price) + "/" + p.unit + "</div></div>" +
        "</div>" +
        '<div style="font-size:12px;font-weight:600">' + tk(p.price * it.qty) + "</div>" +
      "</div>";
    }).join("");

    const farmerCut = total;
    const transport = orderTransport(o);
    const grand = total + transport;
    const actions = [];
    if (S.role === "farmer") {
      if (o.status === "placed") actions.push('<button class="btn primary" data-act="order:advance" data-v="' + o.id + '">' + ic("check", 15) + "Accept order</button>");
      if (o.status === "placed") actions.push('<button class="btn danger" data-act="order:reject" data-v="' + o.id + '">Decline</button>');
      if (o.status === "confirmed") actions.push('<button class="btn primary" data-act="order:advance" data-v="' + o.id + '">' + ic("box", 15) + "Start preparing</button>");
      if (o.status === "preparing") actions.push('<button class="btn primary" data-act="order:advance" data-v="' + o.id + '">' + ic("truck", 15) + "Mark dispatched</button>");
      if (o.status === "dispatched") actions.push('<button class="btn primary" data-act="order:advance" data-v="' + o.id + '">' + ic("check", 15) + "Confirm delivery</button>");
    } else {
      actions.push('<button class="btn" data-act="toast" data-v="Message sent to the farmer">' + ic("user", 15) + "Message farmer</button>");
      actions.push('<button class="btn" data-act="toast" data-v="Invoice downloaded">' + ic("download", 15) + "Invoice</button>");
    }

    return '<div class="card" style="padding:20px 22px">' +
      '<div class="row-between">' +
        '<div><div style="display:flex;align-items:center;gap:9px"><span style="font-size:16px;font-weight:600">' + o.id + '</span>' +
          '<span class="badge ' + o.status + '"><span class="d"></span>' + o.status + "</span></div>" +
          '<div class="t-sub" style="margin-top:3px">Placed ' + fmtDate(o.placed) + " · " + (S.role === "farmer" ? "from " + D.buyer.name : "with " + f.name) + "</div></div>" +
        '<div style="text-align:right"><div style="font-family:var(--serif);font-size:24px">' + tk(orderView(o)) + '</div><div class="t-sub">' + itemCount(o) + " units · " + (S.role === "farmer" ? "you receive" : "incl. transport") + "</div></div>" +
      "</div>" +
      (actions.length ? '<div style="display:flex;gap:8px;margin-top:14px">' + actions.join("") + "</div>" : "") +
      '<div class="hr"></div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:18px">' +
        "<div><div class='card-title' style='margin-bottom:8px'>Items</div>" + items +
          '<div class="row-between" style="padding-top:10px"><span class="t-sub">Transport' + (S.role === "farmer" ? " (buyer pays)" : "") + '</span><span style="font-size:12px">' + tk(transport) + "</span></div>" +
          '<div class="row-between" style="padding-top:4px"><span class="t-sub">Platform commission</span><span style="font-size:12px;color:var(--green);font-weight:600">Tk 0</span></div>' +
          '<div class="row-between" style="padding-top:8px;border-top:1px solid var(--line-2);margin-top:6px"><span style="font-weight:600;font-size:12.5px">' + (S.role === "farmer" ? "You receive" : "You pay") + '</span><span style="font-weight:600">' + tk(S.role === "farmer" ? farmerCut : grand) + "</span></div>" +
        "</div>" +
        '<div><div class="card-title" style="margin-bottom:12px">Live tracking</div>' +
          '<div class="track"><div class="track-line"><div class="fill" style="height:' + pct + '%"></div></div>' + steps + "</div>" +
        "</div>" +
      "</div>" +
      '<div class="hr"></div>' +
      '<div style="display:flex;align-items:center;gap:10px;background:#F4F8E6;border:1px solid #E1ECB6;border-radius:12px;padding:10px 12px">' +
        ic("pin", 15) + '<div><div style="font-size:11px;font-weight:600">' + (S.role === "farmer" ? "Deliver to " + D.buyer.name : f.name + " dispatches from") + "</div>" +
        '<div class="t-sub">' + (S.role === "farmer" ? D.buyer.place : f.place) + "</div></div>" +
        '<span class="badge live" style="margin-left:auto">' + ic("shield", 11) + "shared record</span>" +
      "</div>" +
    "</div>";
  }

  /* ---------------------------------------------------------- price board */
  function viewPrices() {
    const sample = ["p1", "p2", "p3", "p5", "p4", "p6"].map(product);
    const rows = sample.map((p) => {
      const mid = Math.round(p.price * 1.38);
      const retail = Math.round(p.price * 1.72);
      return '<tr><td><div style="display:flex;align-items:center;gap:9px">' +
        '<div class="thumb" style="width:32px;height:32px;flex:0 0 32px;background:' + artBg(p.kind) + '"><svg viewBox="0 0 64 64" style="width:20px;height:20px">' + art(p.kind) + "</svg></div>" +
        "<div><div class='t-strong'>" + p.name + '</div><div class="t-sub">' + farmer(p.farmerId).name + "</div></div></div></td>" +
        "<td style='font-weight:600'>" + tk(p.price) + "</td>" +
        "<td style='color:var(--green);font-weight:600'>" + tk(p.price) + "</td>" +
        "<td class='t-sub'>" + tk(mid) + "</td>" +
        "<td class='t-sub'>" + tk(retail) + "</td>" +
        '<td><span class="badge live">100%</span></td></tr>';
    }).join("");

    const p = product("p1");
    const chain = S.showChain ? [
      { l: "Farmer receives", v: p.price, c: "var(--green)" },
      { l: "Middleman adds", v: Math.round(p.price * 0.38), c: "var(--gold)" },
      { l: "Retail markup", v: Math.round(p.price * 0.34), c: "var(--red)" },
    ] : [
      { l: "Farmer receives", v: p.price, c: "var(--green)" },
      { l: "KrishiNext commission", v: 0, c: "var(--muted-2)" },
      { l: "Buyer pays", v: p.price, c: "var(--blue)" },
    ];
    const maxV = Math.max.apply(null, chain.map((x) => x.v)) || 1;

    return '<div class="page-in">' +
      '<div class="page-head"><div><div class="eyebrow"><span class="dot"></span>Fair trade</div>' +
        '<h1 class="page-title">One price, <em>both sides</em>.</h1>' +
        '<div class="page-sub">The number the farmer sets is the number the buyer sees. No hidden margin, no surprise.</div></div>' +
        '<div class="page-actions"><button class="btn" data-act="toggle:chain">' + ic("chart", 15) + (S.showChain ? "Show our model" : "Show middleman chain") + "</button></div>" +
      "</div>" +
      '<div class="kpis" style="grid-template-columns:repeat(3,1fr)">' +
        '<div class="kpi hero"><div class="k-top"><span class="k-ico">' + ic("shield", 14) + "</span>Platform commission</div><div class=\"k-val\">0%</div><div class=\"k-foot\">on every single order</div></div>" +
        '<div class="kpi"><div class="k-top"><span class="k-ico">' + ic("wallet", 14) + "</span>Farmer keeps</div><div class=\"k-val\">100%</div><div class=\"k-foot\"><span class=\"trend\">" + ic("up", 11) + "+38%</span><span>vs middleman chain</span></div></div>" +
        '<div class="kpi"><div class="k-top"><span class="k-ico">' + ic("users", 14) + "</span>Price visibility</div><div class=\"k-val\">Both</div><div class=\"k-foot\">farmer and buyer, same record</div></div>" +
      "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 380px;gap:14px;margin-top:14px;align-items:start">' +
        '<div class="card">' +
          '<div class="card-head"><div><div class="card-title">Price board</div><div class="card-sub">Same produce, three ways to reach a buyer</div></div><span class="badge live more"><span class="d"></span>updated 4 min ago</span></div>' +
          '<div style="padding:6px 8px 10px"><table class="table"><thead><tr><th>Produce</th><th>Farmer sets</th><th>Buyer pays</th><th>Middleman</th><th>Retail</th><th>Kept</th></tr></thead><tbody>' + rows + "</tbody></table></div>" +
          '<div style="padding:0 20px 18px"><div class="legend"><span><i style="background:var(--green)"></i>KrishiNext price</span><span><i style="background:var(--gold)"></i>Middleman benchmark</span><span><i style="background:var(--red)"></i>Retail shelf</span></div></div>' +
        "</div>" +
        '<div class="card" style="padding:20px">' +
          '<div class="card-title">Where each taka goes</div><div class="card-sub" style="margin-bottom:14px">Miniket Rice · per kg</div>' +
          chain.map((c) => '<div class="bar-row" style="grid-template-columns:120px 1fr 58px"><span class="bar-label">' + c.l + "</span>" +
            '<span class="bar-track"><span class="bar-fill" style="width:' + Math.max(3, (c.v / maxV) * 100) + "%;background:" + c.c + '"></span></span>' +
            '<span class="bar-value">' + tk(c.v) + "</span></div>").join("") +
          '<div class="hr"></div>' +
          '<div class="kv"><span>Buyer pays</span><span>' + tk(S.showChain ? Math.round(p.price * 1.72) : p.price) + "</span></div>" +
          '<div class="kv"><span>Farmer receives</span><span style="color:var(--green)">' + tk(p.price) + "</span></div>" +
          '<div class="kv"><span>Lost to the chain</span><span>' + tk(S.showChain ? Math.round(p.price * 0.72) : 0) + "</span></div>" +
          '<div style="margin-top:12px" class="pill-note">' + ic("shield", 12) + "The same figures are shown to the buyer" + "</div>" +
        "</div>" +
      "</div>" +
    "</div>";
  }

  /* ---------------------------------------------------------- impact */
  function viewImpact() {
    const stats = [
      { k: "0%", v: "commission on every order" },
      { k: "6", v: "verified farms onboard" },
      { k: "38%", v: "more value kept in the village" },
      { k: "4", v: "tracked stages per order" },
    ];
    const road = [
      { t: "Now", d: "Scene-2 prototype: listings, marketplace, orders, tracking and a shared price board." },
      { t: "Next", d: "Expand across Bangladesh, district by district, with farmer onboarding in each union." },
      { t: "Then", d: "Group purchasing of seeds and fertiliser to cut the farmer's input cost." },
      { t: "Later", d: "Demand forecasting so farmers plant what buyers will actually need." },
    ];
    return '<div class="page-in">' +
      '<div class="page-head"><div><div class="eyebrow"><span class="dot"></span>The bigger picture</div>' +
        '<h1 class="page-title">Trade that <em>gives back</em>.</h1>' +
        '<div class="page-sub">A transparent market is not only fairer for farmers — it is better for buyers, and for how the country feeds itself.</div></div>' +
      "</div>" +
      '<div class="sdg-grid">' +
        '<div class="sdg s8"><div class="num">8</div><div class="nm">Decent Work &amp; Economic Growth</div><div class="ds">Direct market access lifts farmer income without a middle layer taking a cut.</div></div>' +
        '<div class="sdg s2"><div class="num">2</div><div class="nm">Zero Hunger</div><div class="ds">Shorter, more reliable supply chains move fresh produce to shops faster.</div></div>' +
        '<div class="sdg s12"><div class="num">12</div><div class="nm">Responsible Consumption</div><div class="ds">Better matching of harvest to demand means less waste between farm and shelf.</div></div>' +
      "</div>" +
      '<div class="kpis" style="grid-template-columns:repeat(4,1fr);margin-top:14px">' +
        stats.map((s) => '<div class="kpi"><div class="k-val">' + s.k + '</div><div class="k-foot">' + s.v + "</div></div>").join("") +
      "</div>" +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:14px;align-items:start">' +
        '<div class="card" style="padding:22px">' +
          '<div class="card-title">What we are building next</div><div class="card-sub" style="margin-bottom:14px">From prototype to national platform</div>' +
          road.map((r, i) => '<div style="display:flex;gap:12px;padding:10px 0;' + (i < road.length - 1 ? "border-bottom:1px solid var(--line-2)" : "") + '">' +
            '<span style="font-size:9px;letter-spacing:.12em;text-transform:uppercase;color:var(--green);width:44px;flex:0 0 44px;padding-top:3px">' + r.t + "</span>" +
            '<span style="font-size:11.5px;color:var(--ink-2)">' + r.d + "</span></div>").join("") +
        "</div>" +
        '<div class="card" style="padding:26px;background:linear-gradient(155deg,#0B3F28,#082E1E);color:#FBF9EE;border:0;position:relative;overflow:hidden">' +
          '<img src="assets/mark-light.png" alt="" style="width:74px;height:74px;opacity:.9;margin-bottom:14px" />' +
          '<div style="font-family:var(--serif);font-size:29px;line-height:1.18">Bridging farms<br/>and markets.</div>' +
          '<div style="font-size:11.5px;color:rgba(255,255,255,.62);margin-top:10px;max-width:300px">KrishiNext is a business-to-business agricultural marketplace built for Bangladesh — direct, transparent and commission-free.</div>' +
          '<div style="display:flex;gap:18px;margin-top:22px">' +
            '<div><div style="font-family:var(--serif);font-size:22px">' + D.farmers.length + '</div><div style="font-size:9.5px;color:rgba(255,255,255,.5);letter-spacing:.08em;text-transform:uppercase">farms</div></div>' +
            '<div><div style="font-family:var(--serif);font-size:22px">' + S.products.length + '</div><div style="font-size:9.5px;color:rgba(255,255,255,.5);letter-spacing:.08em;text-transform:uppercase">listings</div></div>' +
            '<div><div style="font-family:var(--serif);font-size:22px">' + S.orders.length + '</div><div style="font-size:9.5px;color:rgba(255,255,255,.5);letter-spacing:.08em;text-transform:uppercase">orders</div></div>' +
          "</div>" +
          '<div style="position:absolute;right:-40px;bottom:-50px;width:190px;height:190px;border:1px solid rgba(255,255,255,.12);border-radius:50%"></div>' +
        "</div>" +
      "</div>" +
    "</div>";
  }

  /* ---------------------------------------------------------- render */
  const VIEWS = { overview: viewOverview, market: viewMarket, listings: viewListings, orders: viewOrders, prices: viewPrices, impact: viewImpact };

  function render() {
    const view = (VIEWS[S.route] || viewOverview)();
    const root = $("#root");
    const page = S.booted ? $("#page") : null;
    if (page) {
      page.innerHTML = view;
      page.scrollTop = 0;
    } else {
      root.innerHTML = shell(view);
    }
    paintOverlays();
    syncCart();
    syncNav();
    S.booted = true;
    save();
  }

  function syncNav() {
    const btn = document.querySelector('[data-act="route"][data-v="orders"]');
    if (!btn) return;
    let c = btn.querySelector(".count");
    const n = S.role === "farmer" ? needsAction() : 0;
    if (!n) { if (c) c.remove(); return; }
    if (!c) { c = document.createElement("span"); c.className = "count"; btn.appendChild(c); }
    c.textContent = n;
  }

  function syncCart() {
    const btn = document.querySelector('[data-act="cart"]');
    if (!btn) return;
    let b = btn.querySelector(".cart-badge");
    if (!S.cart.length) { if (b) b.remove(); return; }
    if (!b) { b = document.createElement("span"); b.className = "cart-badge"; btn.appendChild(b); }
    b.textContent = S.cart.length;
  }

  function rerenderChrome(reset) {
    // role / route changes swap the nav, so re-render the whole shell
    const page = $("#page");
    const top = reset ? 0 : page ? page.scrollTop : 0;
    $("#root").innerHTML = shell((VIEWS[S.route] || viewOverview)());
    const np = $("#page"); if (np) np.scrollTop = top;
    paintOverlays();
    syncCart();
    syncNav();
    save();
  }

  /* ---------------------------------------------------------- overlays */
  function paintOverlays() {
    const scrim = $("#scrim"), drawer = $("#drawer"), modal = $("#modal");

    // product drawer
    if (S.drawer && S.drawer.type === "product") {
      const p = product(S.drawer.id);
      const f = farmer(p.farmerId);
      drawer.innerHTML = drawerProduct(p, f);
      drawer.hidden = false; scrim.hidden = false;
      drawer.style.display = "flex";
    } else if (S.drawer && S.drawer.type === "notes") {
      drawer.innerHTML = drawerNotes();
      drawer.hidden = false; scrim.hidden = false;
      drawer.style.display = "flex";
    } else if (S.drawer && S.drawer.type === "cart") {
      drawer.innerHTML = drawerCart();
      drawer.hidden = false; scrim.hidden = false;
      drawer.style.display = "flex";
    } else {
      drawer.hidden = true; drawer.style.display = "none";
      if (!S.modal) scrim.hidden = true;
    }

    if (S.modal) {
      modal.innerHTML = modalShell();
      modal.hidden = false; scrim.hidden = false;
    } else {
      modal.hidden = true; modal.innerHTML = "";
      if (!S.drawer) scrim.hidden = true;
    }
  }

  function drawerProduct(p, f) {
    const inCart = S.cart.find((c) => c.pid === p.id);
    const qty = inCart ? inCart.qty : 10;
    const buyBox = S.role === "buyer"
      ? ('<div class="field" style="margin-top:16px"><label>Quantity (' + p.unit + ")</label>" +
          '<div style="display:flex;align-items:center;gap:8px">' +
            '<input id="qty" type="number" min="1" max="' + p.stock + '" value="' + qty + '" style="height:44px" />' +
            '<div class="t-sub" style="white-space:nowrap">max ' + p.stock + "</div>" +
          "</div>" +
        "</div>" +
        '<div class="row-between" style="margin-top:6px"><span class="t-sub">Produce total</span><span id="lineTotal" style="font-size:17px;font-family:var(--serif)">' + tk(p.price * qty) + "</span></div>" +
        '<button class="btn primary block" style="margin-top:14px" data-act="product:addtocart" data-v="' + p.id + '">' + ic("bag", 15) + "Add to order</button>" +
        '<div class="t-sub" style="text-align:center;margin-top:8px">You can review quantities before placing the order.</div>')
      : ('<div class="pill-note" style="margin-top:16px;display:flex;gap:7px;align-items:flex-start;line-height:1.45">' +
          ic("shield", 13) + "You are viewing the selling side — create a listing to publish your own price." + "</div>");
    return '<div style="padding:20px 22px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line)">' +
      "<div style='font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)'>Listing detail</div>" +
      '<button class="icon-btn plain" style="margin-left:auto" data-act="drawer:close">' + ic("x") + "</button></div>" +
      '<div style="overflow:auto;padding:0 22px 22px">' +
        '<div style="height:188px;border-radius:18px;margin:18px 0 16px;background:' + artBg(p.kind) + ';display:grid;place-items:center;position:relative">' +
          '<svg viewBox="0 0 64 64" style="width:136px;height:136px">' + art(p.kind) + "</svg>" +
          (p.organic ? '<span class="p-flag" style="top:12px;left:12px">ORGANIC</span>' : "") +
        "</div>" +
        '<div style="display:flex;align-items:flex-start;gap:10px"><div>' +
          '<div style="font-family:var(--serif);font-size:26px;line-height:1.1">' + p.name + "</div>" +
          '<div class="meta-row" style="margin-top:5px">' + ic("pin", 12) + f.name + " · " + f.place + "</div>" +
        "</div>" +
        '<div style="margin-left:auto;text-align:right"><div style="font-family:var(--serif);font-size:26px">' + tk(p.price) + '</div><div class="t-sub">per ' + p.unit + "</div></div></div>" +
        '<div style="display:flex;gap:7px;margin-top:12px;flex-wrap:wrap">' +
          '<span class="badge live">' + ic("star", 11) + p.rating + " rating</span>" +
          '<span class="badge">' + p.stock + " " + p.unit + " available</span>" +
          '<span class="badge">' + p.harvest + "</span>" +
          '<span class="badge">' + p.category + "</span>" +
        "</div>" +
        '<p style="font-size:12px;color:var(--ink-2);margin-top:14px;line-height:1.6">' + p.desc + "</p>" +
        '<div class="hr"></div>' +
        '<div class="card" style="padding:14px;background:#FBFAF1;border-color:var(--line)">' +
          '<div class="kv"><span>Farmer sets</span><span>' + tk(p.price) + " / " + p.unit + "</span></div>" +
          '<div class="kv"><span>You pay</span><span>' + tk(p.price) + " / " + p.unit + "</span></div>" +
          '<div class="kv"><span>KrishiNext fee</span><span style="color:var(--green);font-weight:600">Tk 0</span></div>' +
          '<div class="t-sub" style="margin-top:6px;display:flex;gap:6px;align-items:center">' + ic("shield", 12) + "The farmer sees this exact price.</div>" +
        "</div>" +
        buyBox +
      "</div>";
  }

  function drawerNotes() {
    return '<div style="padding:20px 22px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line)">' +
      '<div style="font-size:14px;font-weight:600">Notifications</div>' +
      '<span class="badge live">' + notesFor().filter((n) => n.unread).length + " new</span>" +
      '<button class="icon-btn plain" style="margin-left:auto" data-act="drawer:close">' + ic("x") + "</button></div>" +
      '<div style="overflow:auto;padding:14px 16px">' +
      notesFor().map((n) => '<div class="card" style="padding:13px;margin-bottom:9px;' + (n.unread ? "border-color:#DDE9BA;background:#FAFCF2" : "") + '">' +
        '<div style="display:flex;gap:10px"><div class="k-ico" style="width:30px;height:30px;border-radius:9px;background:var(--lime-soft);display:grid;place-items:center;color:#45631A">' +
        ic(n.kind === "order" ? "box" : n.kind === "price" ? "chart" : "check", 15) + "</div>" +
        '<div style="flex:1"><div style="font-size:12px;font-weight:600">' + n.title + '</div><div class="t-sub" style="margin-top:2px">' + n.body + '</div></div></div>' +
        '<div class="t-sub" style="margin-top:8px;text-align:right">' + n.time + "</div></div>").join("") +
      "</div>";
  }

  function cartTotal() { return S.cart.reduce((s, c) => s + product(c.pid).price * c.qty, 0); }
  function cartTransport() { return Math.round(cartTotal() * 0.045); }

  function drawerCart() {
    if (!S.cart.length) {
      return '<div style="padding:20px 22px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line)"><div style="font-size:14px;font-weight:600">Your order</div><button class="icon-btn plain" style="margin-left:auto" data-act="drawer:close">' + ic("x") + "</button></div>" +
        '<div class="empty"><div class="e-ico">' + ic("bag", 22) + '</div><h4>Your order is empty</h4><p>Add produce from the marketplace to build a basket.</p><button class="btn primary sm" style="margin-top:14px" data-act="route" data-v="market">Browse marketplace</button></div>';
    }
    const rows = S.cart.map((c) => {
      const p = product(c.pid);
      return '<div style="display:flex;gap:11px;padding:12px 0;border-bottom:1px solid var(--line-2)">' +
        '<div class="thumb" style="background:' + artBg(p.kind) + '"><svg viewBox="0 0 64 64">' + art(p.kind) + "</svg></div>" +
        '<div style="flex:1"><div style="font-size:12.5px;font-weight:500">' + p.name + '</div><div class="t-sub">' + farmer(p.farmerId).name + " · " + tk(p.price) + "/" + p.unit + "</div>" +
          '<div style="display:flex;align-items:center;gap:6px;margin-top:7px">' +
            '<button class="qty-btn" data-act="cart:dec" data-v="' + p.id + '">−</button>' +
            '<span style="min-width:26px;text-align:center;font-size:12px;font-weight:600">' + c.qty + "</span>" +
            '<button class="qty-btn" data-act="cart:inc" data-v="' + p.id + '">+</button>' +
            '<span class="t-sub" style="margin-left:4px">' + p.unit + "</span>" +
          "</div></div>" +
        '<div style="text-align:right"><div style="font-size:12.5px;font-weight:600">' + tk(p.price * c.qty) + "</div>" +
          '<button class="t-sub" style="margin-top:6px" data-act="cart:remove" data-v="' + p.id + '">Remove</button></div>' +
      "</div>";
    }).join("");
    return '<div style="padding:20px 22px;display:flex;align-items:center;gap:10px;border-bottom:1px solid var(--line)">' +
      '<div style="font-size:14px;font-weight:600">Your order</div><span class="badge">' + S.cart.length + " items</span>" +
      '<button class="icon-btn plain" style="margin-left:auto" data-act="drawer:close">' + ic("x") + "</button></div>" +
      '<div style="overflow:auto;padding:6px 22px 0;flex:1">' + rows +
        '<div style="display:flex;gap:9px;margin-top:16px;padding:11px 13px;border-radius:12px;background:#F4F8E6;border:1px solid #E1ECB6">' +
          ic("truck", 15) + '<div><div style="font-size:11px;font-weight:600">Delivered by the farms</div>' +
          '<div class="t-sub">Each farmer confirms and dispatches their own items.</div></div>' +
        "</div>" +
      "</div>" +
      '<div style="padding:16px 22px 20px;border-top:1px solid var(--line);background:#FFF">' +
        '<div class="kv"><span>Subtotal</span><span>' + tk(cartTotal()) + "</span></div>" +
        '<div class="kv"><span>Transport (est.)</span><span>' + tk(cartTransport()) + "</span></div>" +
        '<div class="kv"><span>Platform fee</span><span style="color:var(--green);font-weight:600">Tk 0</span></div>' +
        '<div class="kv" style="font-size:14px;padding-top:8px"><span style="font-weight:600">Total</span><span style="font-weight:600">' + tk(cartTotal() + cartTransport()) + "</span></div>" +
        '<button class="btn primary block" style="margin-top:12px" data-act="cart:checkout">' + ic("check", 15) + "Place order</button>" +
        '<div class="t-sub" style="text-align:center;margin-top:8px">The farmer confirms before dispatch.</div>' +
      "</div>";
  }

  function modalShell() {
    if (S.modal === "listing") {
      return '<div class="sheet"><div class="sheet-head"><div><div class="sheet-title">Create a listing</div>' +
        '<div class="sheet-sub">Publish directly to the marketplace. You set the price.</div></div>' +
        '<button class="icon-btn plain" style="margin-left:auto" data-act="modal:close">' + ic("x") + "</button></div>" +
        '<form class="sheet-body" id="listingForm">' +
          '<div class="field"><label>Produce name</label><input name="name" required placeholder="e.g. Miniket Rice" /></div>' +
          '<div class="field-2">' +
            '<div class="field"><label>Category</label><select name="category">' +
              ["Grains", "Vegetables", "Fruits", "Pulses", "Poultry", "Oilseeds"].map((c) => "<option>" + c + "</option>").join("") +
            "</select></div>" +
            '<div class="field"><label>Produce type</label><select name="kind">' +
              [["rice", "Rice"], ["tomato", "Tomato"], ["mango", "Mango"], ["egg", "Eggs"], ["lentil", "Dal"], ["greens", "Greens"], ["okra", "Okra"], ["potato", "Potato"], ["banana", "Banana"], ["seed", "Seed"]].map((k) => '<option value="' + k[0] + '">' + k[1] + "</option>").join("") +
            "</select></div>" +
          "</div>" +
          '<div class="field-2">' +
            '<div class="field"><label>Price per unit (Tk)</label><input name="price" type="number" min="1" value="60" required /></div>' +
            '<div class="field"><label>Stock available</label><input name="stock" type="number" min="1" value="100" required /></div>' +
          "</div>" +
          '<div class="field"><label>Short description</label><textarea name="desc" placeholder="How it was grown, graded or packed"></textarea></div>' +
          '<div class="pill-note" style="margin-bottom:14px">' + ic("shield", 12) + "This price is shown to buyers exactly as entered." + "</div>" +
          '<div style="display:flex;gap:8px;justify-content:flex-end"><button type="button" class="btn" data-act="modal:close">Cancel</button>' +
            '<button type="submit" class="btn primary">' + ic("plus", 15) + "Publish listing</button></div>" +
        "</form></div>";
    }
    if (S.modal === "checkout") {
      return '<div class="sheet"><div class="sheet-head"><div><div class="sheet-title">Order placed</div>' +
        '<div class="sheet-sub">The farmer has been notified and will confirm shortly.</div></div></div>' +
        '<div class="sheet-body"><div class="empty" style="padding:26px 10px"><div class="e-ico" style="background:var(--lime-soft);color:#3F5B12">' + ic("check", 24) + "</div>" +
        '<h4>Thank you, order is in</h4><p>You can follow every stage from the Orders tab — the same timeline the farmer sees.</p></div>' +
        '<div style="display:flex;gap:8px"><button class="btn block" data-act="modal:close">Keep browsing</button>' +
        '<button class="btn primary block" data-act="modal:close;go:orders">Track order</button></div></div></div>';
    }
    return "";
  }

  /* ---------------------------------------------------------- toast */
  function toast(msg) {
    const box = $("#toasts");
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = '<span class="ti">' + ic("check", 13) + "</span><span>" + esc(msg) + "</span>";
    box.appendChild(el);
    setTimeout(() => { el.classList.add("out"); setTimeout(() => el.remove(), 240); }, 2400);
  }

  /* ---------------------------------------------------------- actions */
  function go(route) {
    S.route = route;
    S.drawer = null;
    rerenderChrome(true);
  }

  function advance(o) {
    const i = stageIndex(o.status);
    if (i < STAGES.length - 1) {
      o.status = STAGES[i + 1].key;
      S.notes.unshift({ id: "n" + Date.now(), kind: "order", title: o.id + " · " + o.status, body: "Status updated for both sides", time: "just now", unread: true });
      toast(o.id + " marked " + o.status);
      save();
      render();
    }
  }

  function checkout() {
    if (!S.cart.length) return;
    const groups = {};
    S.cart.forEach((c) => {
      const p = product(c.pid);
      (groups[p.farmerId] = groups[p.farmerId] || []).push({ pid: c.pid, qty: c.qty });
    });
    let n = 0;
    Object.keys(groups).forEach((fid) => {
      const id = "KN-" + (2054 + S.orders.length - D.orders.length + n);
      S.orders.unshift({ id, farmerId: fid, buyerId: ME_BUYER, status: "placed", placed: new Date().toISOString(), items: groups[fid] });
      n++;
    });
    S.cart = [];
    S.notes.unshift({ id: "n" + Date.now(), kind: "order", title: "New order placed", body: "Sent to the farmer for confirmation", time: "just now", unread: true });
    S.modal = "checkout";
    S.drawer = null;
    toast(n > 1 ? n + " orders placed" : "Order placed");
    save();
    render();
  }

  function run(act, v) {
    if (act === "route") { go(v); return; }
    if (act === "role") {
      S.role = v; S.route = "overview"; S.drawer = null; S.modal = null;
      rerenderChrome(true); return;
    }
    if (act === "product:open") { S.drawer = { type: "product", id: v }; S.selProduct = v; paintOverlays(); return; }
    if (act === "product:addtocart") {
      const p = product(v);
      const el = $("#qty");
      let q = parseInt(el && el.value, 10) || 10;
      q = Math.max(1, Math.min(p.stock, q));
      const ex = S.cart.find((c) => c.pid === v);
      if (ex) ex.qty = Math.min(p.stock, ex.qty + q); else S.cart.push({ pid: v, qty: q });
      toast(q + " " + p.unit + " of " + p.name + " added");
      S.drawer = null;
      save(); paintOverlays(); render();
      return;
    }
    if (act === "cart:add") {
      const p = product(v);
      const ex = S.cart.find((c) => c.pid === v);
      if (ex) ex.qty = Math.min(p.stock, ex.qty + 10); else S.cart.push({ pid: v, qty: 10 });
      toast(p.name + " added to your order");
      save();
      const badge = document.querySelector('[data-act="cart"]');
      if (badge) badge.textContent = "";
      render();
      return;
    }
    if (act === "cart") { S.drawer = { type: "cart" }; S.modal = null; paintOverlays(); return; }
    if (act === "cart:inc" || act === "cart:dec") {
      const it = S.cart.find((c) => c.pid === v); if (!it) return;
      const p = product(v);
      it.qty = Math.max(1, Math.min(p.stock, it.qty + (act === "cart:inc" ? 10 : -10)));
      save(); paintOverlays(); return;
    }
    if (act === "cart:remove") { S.cart = S.cart.filter((c) => c.pid !== v); save(); paintOverlays(); render(); return; }
    if (act === "cart:checkout") { checkout(); return; }
    if (act === "notes") { S.drawer = { type: "notes" }; S.notes.forEach((n) => { n.unread = false; }); paintOverlays(); save(); return; }
    if (act === "drawer:close" || act === "modal:close") { S.drawer = null; S.modal = null; paintOverlays(); return; }
    if (act === "order:open" || act === "order:select") {
      const wasOrders = S.route === "orders";
      S.selOrder = v; S.route = "orders"; S.drawer = null;
      if (wasOrders) render(); else rerenderChrome(true);
      return;
    }
    if (act === "order:advance") {
      const o = S.orders.find((x) => x.id === v); if (o) advance(o); return;
    }
    if (act === "order:reject") {
      const o = S.orders.find((x) => x.id === v); if (!o) return;
      o.status = "cancelled";
      S.notes.unshift({ id: "n" + Date.now(), kind: "order", title: o.id + " declined", body: "The buyer has been notified", time: "just now", unread: true });
      toast(o.id + " declined"); save(); render(); return;
    }
    if (act === "listing:new") { S.modal = "listing"; paintOverlays(); return; }
    if (act === "listing:edit") { S.modal = "listing"; paintOverlays(); return; }
    if (act === "listing:pause") { toast("Listing paused — hidden from buyers"); return; }
    if (act === "cat") { S.cat = v; render(); return; }
    if (act === "toggle:chain") { S.showChain = !S.showChain; render(); return; }
    if (act === "fav") { toast("Saved to your shortlist"); return; }
    if (act === "toast") { toast(v || "Done"); return; }
    if (act === "go:orders") { S.modal = null; S.drawer = null; S.route = "orders"; render(); return; }
    if (act === "reset") {
      try { localStorage.removeItem(KEY); } catch (err) {}
      location.reload(); return;
    }
  }

  document.addEventListener("click", function (e) {
    const t = e.target.closest("[data-act]");
    if (!t) return;
    const v = t.getAttribute("data-v");
    t.getAttribute("data-act").split(";").forEach(function (a) { run(a.trim(), v); });
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "listingForm") {
      e.preventDefault();
      const fd = new FormData(e.target);
      const p = {
        id: "p" + (Date.now() % 100000),
        name: fd.get("name") || "New listing",
        kind: fd.get("kind") || "greens",
        farmerId: ME_FARMER,
        price: Number(fd.get("price")) || 50,
        unit: "kg",
        stock: Number(fd.get("stock")) || 100,
        category: fd.get("category") || "Vegetables",
        harvest: "Listed today",
        rating: 4.8,
        sold: 0,
        organic: false,
        trend: 0,
        desc: fd.get("desc") || "Freshly listed by the farm.",
      };
      S.products.unshift(p);
      S.modal = null;
      S.route = "listings";
      toast("Listing published to the marketplace");
      save(); render();
    }
  });

  document.addEventListener("input", function (e) {
    if (e.target.id === "q") { S.q = e.target.value; if (S.route !== "market") S.route = "market"; render(); focusSearch(); }
    if (e.target.id === "qty") {
      const p = product(S.drawer && S.drawer.id);
      const q = Math.max(1, Math.min(p.stock, parseInt(e.target.value, 10) || 1));
      const lt = $("#lineTotal"); if (lt) lt.textContent = tk(p.price * q);
    }
  });
  document.addEventListener("change", function (e) {
    if (e.target.id === "sort") { S.sort = e.target.value; render(); }
  });

  function focusSearch() {
    const el = $("#q"); if (!el) return;
    el.focus();
    const v = el.value; el.value = ""; el.value = v;
  }

  // cmd/ctrl+K
  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); const el = $("#q"); if (el) el.focus(); }
    if (e.key === "Escape") { if (S.drawer || S.modal) { S.drawer = null; S.modal = null; paintOverlays(); } }
  });

  /* ---------------------------------------------------------- boot */
  (function platform() {
    const p = (window.KN && window.KN.platform) || "web";
    document.body.classList.add(p === "darwin" ? "is-mac" : p === "win32" ? "is-win" : "is-web");
  })();
  load();
  render();

  // used by the screenshot harness
  window.__kn = {
    go: function (r) { go(r); },
    setRole: function (r) { S.role = r; rerenderChrome(); },
    open: function (type, id) { S.drawer = { type: type, id: id }; paintOverlays(); },
    close: function () { S.drawer = null; S.modal = null; paintOverlays(); },
    modal: function (m) { S.modal = m; paintOverlays(); },
    state: S,
  };
})();
