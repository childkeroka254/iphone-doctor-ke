const WHATSAPP_NUMBER = "254792838767";

const SERVICES = [
  { name: "Battery replacement", tag: "30–45 mins", info: "Restore full-day charge for worn cells, heat, or sudden shutdowns." },
  { name: "Screen replacement", tag: "30–60 mins", info: "Fix cracked glass, dead touch, green lines, or blank OLED displays." },
  { name: "Camera replacement", tag: "45–60 mins", info: "Resolve blurry focus, shaking lenses, black camera feed, or cracked lenses." },
  { name: "Motherboard replacement", tag: "Board-level", info: "Fix dead boards, charging IC, audio IC, or no-service faults.", warm: true },
  { name: "Data recovery", tag: "Confidential", info: "Recover photos, WhatsApp chats, and files from damaged units.", warm: true },
  { name: "Water damage", tag: "Urgent", info: "Ultrasonic board cleaning and corrosion treatment.", warm: true }
];

const REPAIR_MODELS = [
  { label: "iPhone X / XR / XS / XS Max", tier: 1 },
  { label: "iPhone 11 / 11 Pro / 11 Pro Max", tier: 2 },
  { label: "iPhone 12 / 12 Mini / 12 Pro / 12 Pro Max", tier: 3 },
  { label: "iPhone 13 / 13 Mini / 13 Pro / 13 Pro Max", tier: 4 },
  { label: "iPhone 14 / 14 Plus / 14 Pro / 14 Pro Max", tier: 5 },
  { label: "iPhone 15 / 15 Plus / 15 Pro / 15 Pro Max", tier: 6 },
  { label: "iPhone 16 Series", tier: 7 }
];

const REPAIR_PRICING = {
  "Battery replacement": { time: "30–45 mins • 3-month warranty", rates: {1:[3500,5000],2:[4500,6500],3:[5500,7500],4:[6500,8500],5:[7500,10500],6:[8500,11500],7:[9500,13000]} },
  "Screen replacement": { time: "30–60 mins • True Tone retained", rates: {1:[6500,9000],2:[8500,12000],3:[11000,16000],4:[14000,22000],5:[18000,28000],6:[22000,42000],7:[25000,55000]} },
  "Camera replacement": { time: "45–60 mins • Tested focus & flash", rates: {1:[8000,12000],2:[9000,14000],3:[12000,18000],4:[14000,22000],5:[16000,24000],6:[18000,26000],7:[18000,28000]} },
  "Motherboard replacement": { time: "Same-day / 24 hrs • Free diagnosis", rates: {1:[12000,18000],2:[15000,22000],3:[18000,26000],4:[22000,32000],5:[24000,36000],6:[26000,42000],7:[28000,48000]} },
  "Data recovery": { time: "2–24 hrs • Confidential", rates: {1:[6000,12000],2:[7000,14000],3:[8000,16000],4:[8500,17000],5:[9000,18000],6:[9000,18000],7:[9000,18000]} },
  "Water damage": { time: "1–4 hrs • Ultrasonic board wash", rates: {1:[4500,9000],2:[5000,10000],3:[5500,11000],4:[6000,12000],5:[6500,13000],6:[7000,15000],7:[7000,15000]} }
};

const INVENTORY = [
  { id:"ip18pm", name:"iPhone 18 Pro Max", cat:"iPhone", badge:"Price on request", note:"Message to confirm stock, storage, colour and price.", price:null, img:"images/iphone18promax-back.jpg", imageAlt:"Rear view photo of an iPhone 18 Pro Max" },
  { id:"ip17pm", name:"iPhone 17 Pro Max", cat:"iPhone", badge:"Price on request", note:"Message to confirm stock, storage, colour and price.", price:null, img:"images/iphone17promax-back.jpg", imageAlt:"Rear view photo of an iPhone 17 Pro Max in Cosmic Orange" },
  { id:"ip16", name:"iPhone 16 • 128GB", cat:"iPhone", badge:"Price on request", note:"Message to confirm stock, colour and current price.", price:null, img:"images/iphone16-back.jpg", imageAlt:"Rear view photo of an iPhone 16 in blue" },
  { id:"ip13", name:"iPhone 13 • 128GB", cat:"iPhone", badge:"92% Battery Health", note:"UK Clean • Face ID OK • 6-Month Warranty", price:45000, img:"images/iphone13.jpg", imageAlt:"Illustrative photo of iPhone 13 Pro models; exact listed unit may differ" },
  { id:"ip14p", name:"iPhone 14 Pro • 256GB", cat:"iPhone", badge:"95% Battery Health", note:"Deep Purple • Physical SIM + eSIM", price:75000, img:"images/iphone14pro.jpg", imageAlt:"Illustrative photo of an iPhone 14 Pro in Deep Purple; exact listed unit may differ" },
  { id:"ip15", name:"iPhone 15 • 128GB", cat:"iPhone", badge:"98% Battery Health", note:"USB-C • Dynamic Island • Warranty", price:75000, img:"images/iphone15.jpg", imageAlt:"Illustrative photo of an iPhone; exact model and color may differ" },
  { id:"galaxy-s24-ultra", name:"Samsung Galaxy S24 Ultra", cat:"Samsung", badge:"Price on request", note:"Ask us to confirm storage, colour, condition and current stock.", price:null, img:"images/samsung-galaxy-s24-ultra.jpg", imageAlt:"Samsung Galaxy S24 Ultra photo" },
  { id:"galaxy-s21-5g", name:"Samsung Galaxy S21 5G", cat:"Samsung", badge:"Price on request", note:"Ask us to confirm storage, colour, condition and current stock.", price:null, img:"images/samsung-galaxy-s21-5g.jpg", imageAlt:"Samsung Galaxy S21 5G phone photo" },
  { id:"galaxy-a55", name:"Samsung Galaxy A55 5G", cat:"Samsung", badge:"Price on request", note:"Ask us to confirm storage, colour, condition and current stock.", price:null, img:"images/samsung-galaxy-a55.jpg", imageAlt:"Samsung Galaxy A55 5G photo" },
  { id:"galaxy-a17", name:"Samsung Galaxy A17", cat:"Samsung", badge:"Price on request", note:"Ask us to confirm storage, colour, condition and current stock.", price:null, img:"images/samsung-galaxy-a17.png", imageAlt:"Samsung Galaxy A17 photo" },
  { id:"ipad10", name:"iPad 10th Gen • 64GB", cat:"Tablet", badge:"Clean Grade A", note:"Wi-Fi • Ideal for campus & design", price:48000, img:"images/ipad10.jpg", imageAlt:"Illustrative photo of an Apple iPad; exact generation may differ" },
  { id:"mba1", name:"MacBook Air M1 • 256GB", cat:"MacBook", badge:"Low Cycle Count", note:"8GB RAM • Original MagSafe/USB-C charger", price:89000, img:"images/macbook-m1.jpg", imageAlt:"Photo of a MacBook Air M1; actual condition may vary" },
  { id:"brick20", name:"20W USB-C Fast Charger + Cable", cat:"Accessory", badge:"In Stock", note:"Safe fast charging for iPhone 8 to 16", price:3200, img:"images/charger20w.jpg", imageAlt:"Illustrative photo of an iPhone MagSafe charger and USB-C cable; exact accessory may differ" },
  { id:"guard", name:"MagSafe Case + Privacy Glass", cat:"Accessory", badge:"Bundle Deal", note:"Shockproof clear/matte case + screen guard", price:2500, img:"images/magsafe-bundle.jpg", imageAlt:"Illustrative photo of a smartphone case; exact case and glass may differ" }
];

let activeCategory = "All";
let searchQuery = "";
const bag = new Map();
const kes = (value) => `KES ${Number(value).toLocaleString("en-KE")}`;
const buildWaLink = (text) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

document.getElementById("yearNow").textContent = new Date().getFullYear();
document.getElementById("topWhatsApp").href = buildWaLink("Hello iPhone Doctor KE, I would like to make an enquiry.");
document.getElementById("locationWhatsApp").href = buildWaLink("Hello iPhone Doctor KE, I would like directions or to book a service.");
document.getElementById("appointmentDate").min = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const serviceSelect = document.getElementById("serviceSelect");
const estService = document.getElementById("estService");
const estModel = document.getElementById("estModel");
const serviceCards = document.getElementById("serviceCards");

REPAIR_MODELS.forEach((model, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = model.label;
  estModel.appendChild(option);
});
estModel.value = "3";

SERVICES.forEach((item) => {
  [serviceSelect, estService].forEach((select) => {
    const option = document.createElement("option");
    option.value = item.name;
    option.textContent = item.name;
    select.appendChild(option);
  });

  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `<span class="badge ${item.warm ? "badge-warm" : ""}">${item.tag}</span><h3>${item.name}</h3><p class="muted">${item.info}</p><button class="btn btn-ghost" type="button">Select for booking</button>`;
  card.querySelector("button").addEventListener("click", () => {
    serviceSelect.value = item.name;
    document.getElementById("forms").scrollIntoView({ behavior:"smooth" });
    document.getElementById("repairDevice").focus();
  });
  serviceCards.appendChild(card);
});

function updateEstimator() {
  const model = REPAIR_MODELS[Number(estModel.value)];
  const pricing = REPAIR_PRICING[estService.value];
  const [minimum, maximum] = pricing.rates[model.tier];
  document.getElementById("estPrice").textContent = `${kes(minimum)} – ${maximum.toLocaleString("en-KE")}`;
  document.getElementById("estTime").textContent = `Turnaround: ${pricing.time}`;
}
estModel.addEventListener("change", updateEstimator);
estService.addEventListener("change", updateEstimator);
updateEstimator();

document.getElementById("applyQuoteBtn").addEventListener("click", () => {
  const modelLabel = REPAIR_MODELS[Number(estModel.value)].label;
  const serviceName = estService.value;
  const quoteText = document.getElementById("estPrice").textContent;
  document.getElementById("repairDevice").value = modelLabel;
  serviceSelect.value = serviceName;
  document.getElementById("repairDetails").value = `Website estimator quote: ${quoteText}`;
  document.getElementById("forms").scrollIntoView({ behavior:"smooth" });
});

function renderCatalog() {
  const host = document.getElementById("catalogCards");
  const query = searchQuery.trim().toLowerCase();
  const rows = INVENTORY.filter((item) => {
    const categoryMatches = activeCategory === "All" || item.cat === activeCategory;
    const searchMatches = !query || `${item.name} ${item.cat} ${item.note} ${item.badge}`.toLowerCase().includes(query);
    return categoryMatches && searchMatches;
  });

  host.innerHTML = "";
  if (!rows.length) {
    host.innerHTML = '<p class="muted">No matching stock right now. Message us on WhatsApp to request this model.</p>';
    return;
  }

  rows.forEach((item) => {
    const card = document.createElement("article");
    card.className = "card";
    const imageMarkup = item.img
      ? `<img src="${item.img}" alt="${item.imageAlt}" loading="lazy" decoding="async"><div class="thumb-fallback" hidden><strong class="accent">${item.cat}</strong><span>Photo unavailable</span></div>`
      : `<div class="thumb-fallback"><strong class="accent">${item.cat}</strong><span>Rear photo coming soon</span></div>`;
    const priceMarkup = item.price === null
      ? '<div class="price">Message for current price</div>'
      : `<div class="price">${kes(item.price)}</div>`;
    const buttonLabel = item.price === null ? "Ask price & availability" : "Add to order bag";
    card.innerHTML = `<div class="product-thumb ${["ip18pm", "ip17pm", "ip16"].includes(item.id) ? "product-thumb-featured" : ""}">${imageMarkup}</div><div class="badge-row"><span class="badge">${item.cat}</span><span class="badge badge-warm">${item.badge}</span></div><h3>${item.name}</h3><p class="muted">${item.note}</p>${priceMarkup}<button class="btn btn-green" type="button">${buttonLabel}</button>`;
    const photo = card.querySelector(".product-thumb img");
    if (photo) {
      photo.addEventListener("error", () => {
        photo.hidden = true;
        card.querySelector(".thumb-fallback").hidden = false;
      }, { once:true });
    }
    card.querySelector("button").addEventListener("click", () => {
      if (item.price === null) {
        window.open(buildWaLink(`Hello iPhone Doctor KE, please confirm the current availability and price for ${item.name}.`), "_blank", "noopener");
        return;
      }
      const current = bag.get(item.id) || { ...item, qty:0 };
      current.qty += 1;
      bag.set(item.id, current);
      renderBag();
    });
    host.appendChild(card);
  });
}

const deliverySelect = document.getElementById("deliveryZone");
function renderBag() {
  let count = 0;
  let subtotal = 0;
  const list = document.getElementById("bagItems");
  list.innerHTML = "";

  bag.forEach((entry) => {
    count += entry.qty;
    subtotal += entry.price * entry.qty;
    const row = document.createElement("div");
    row.className = "bag-row";
    row.innerHTML = `<span>${entry.name}</span><span class="qty"><button type="button" aria-label="Decrease">−</button><strong>${entry.qty}</strong><button type="button" aria-label="Increase">+</button></span>`;
    const [decrease, increase] = row.querySelectorAll("button");
    decrease.addEventListener("click", () => { entry.qty -= 1; if (entry.qty <= 0) bag.delete(entry.id); renderBag(); });
    increase.addEventListener("click", () => { entry.qty += 1; renderBag(); });
    list.appendChild(row);
  });

  const deliveryFee = count > 0 ? Number(deliverySelect.value) : 0;
  if (!count) list.textContent = "Add iPhones, Samsung phones, tablets, MacBooks or accessories.";
  document.getElementById("bagCount").textContent = count;
  document.getElementById("bagTotal").textContent = kes(subtotal + deliveryFee);
  document.getElementById("mobileBagCount").textContent = count;
  document.getElementById("mobileBagTotal").textContent = kes(subtotal + deliveryFee);
}
deliverySelect.addEventListener("change", renderBag);

const orderBag = document.getElementById("orderBag");
const bagView = document.getElementById("bagView");
const bagClose = document.getElementById("bagClose");

function setBagOpen(isOpen) {
  const mobile = window.matchMedia("(max-width: 560px)").matches;
  document.body.classList.toggle("bag-open", mobile && isOpen);
  orderBag.setAttribute("aria-hidden", String(mobile && !isOpen));
  bagView.setAttribute("aria-expanded", String(isOpen));
}

bagView.addEventListener("click", () => setBagOpen(true));
bagClose.addEventListener("click", () => setBagOpen(false));
window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setBagOpen(false);
});
window.addEventListener("resize", () => setBagOpen(false));
setBagOpen(false);

document.getElementById("catBar").addEventListener("click", (event) => {
  if (!event.target.matches(".chip")) return;
  document.querySelectorAll(".chip").forEach((chip) => chip.classList.remove("active"));
  event.target.classList.add("active");
  activeCategory = event.target.dataset.cat;
  renderCatalog();
});
document.getElementById("stockSearch").addEventListener("input", (event) => { searchQuery = event.target.value; renderCatalog(); });

document.getElementById("repairForm").addEventListener("submit", (event) => {
  event.preventEventDefault?.();
  event.preventDefault();
  const message = `Hello iPhone Doctor KE, I need a repair.%0ADevice: ${document.getElementById("repairDevice").value}%0AService: ${serviceSelect.value}%0ALogistics: ${document.getElementById("repairLogistics").value}%0ADetails: ${document.getElementById("repairDetails").value}`;
  window.open(buildWaLink(message.replaceAll("%0A", "\n")), "_blank", "noopener");
});

document.getElementById("swapForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const message = `Hello iPhone Doctor KE, I want a trade-in estimate.%0ACurrent device: ${document.getElementById("swapCurrent").value}%0ATarget device: ${document.getElementById("swapTarget").value}%0ACondition: ${document.getElementById("swapCondition").value}`;
  window.open(buildWaLink(message.replaceAll("%0A", "\n")), "_blank", "noopener");
});

document.getElementById("appointmentForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const date = document.getElementById("appointmentDate").value;
  const dateParts = date.split("-").map(Number);
  const appointmentDay = new Date(dateParts[0], dateParts[1] - 1, dateParts[2]).getDay();
  const sundayNotice = appointmentDay === 0
    ? "\nSunday visits are by appointment only. I understand this request needs WhatsApp confirmation before I visit."
    : "";
  const message = [
    "Hello iPhone Doctor KE, I would like to request a store appointment.",
    `Name: ${document.getElementById("appointmentName").value}`,
    `Phone: ${document.getElementById("appointmentPhone").value}`,
    `Visit reason: ${document.getElementById("appointmentReason").value}`,
    `Preferred date: ${date}`,
    `Preferred time: ${document.getElementById("appointmentTime").value}`,
    `Device / details: ${document.getElementById("appointmentDetails").value || "Not specified"}`,
    `Location: Bazaar Plaza, 1st Floor, Unit 2, Room 04, Moi Avenue, Nairobi${sundayNotice}`
  ].join("\n");
  window.open(buildWaLink(message), "_blank", "noopener");
});

document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (!bag.size) {
    document.getElementById("catalog").scrollIntoView({ behavior:"smooth" });
    return;
  }
  const items = [...bag.values()].map((entry) => `${entry.qty} × ${entry.name}`).join("\n");
  const delivery = deliverySelect.options[deliverySelect.selectedIndex].text;
  const total = document.getElementById("bagTotal").textContent;
  window.open(buildWaLink(`Hello iPhone Doctor KE, I would like to place this order:\n${items}\nDelivery: ${delivery}\nTotal: ${total}`), "_blank", "noopener");
});

renderCatalog();
renderBag();
