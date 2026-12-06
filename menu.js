/* =====================================================================
   SHREE TIRUMALA CAFÉ — MENU
   This is the only file management needs to edit to change the menu.

   HOW TO EDIT
   - Change a price: edit the number after  price:  (rupees, no ₹ sign).
   - Hide an item for a day: set  available: false
   - Price not confirmed: set  price: null  (shows "Ask at counter").
   - Add an item: copy one line, change id/name/desc/price/cat.
   - img: photo file name placed next to index.html (see README image list).
     If the photo is missing, a styled placeholder shows instead.
   - tags: any of "bestseller", "spicy", "new", "jain"
   - veg: true = green veg mark, false = red non-veg mark

   !!! IMPORTANT: The dishes below are a STARTER LIST based on the café's
   listing as a South Indian snacks/tiffin café. Every dish and EVERY
   PRICE (all null) must be VERIFIED WITH OWNER against the printed menu
   before launch. No prices have been guessed.
   ===================================================================== */
window.MENU_CATEGORIES = [
  { id: "idli",    label: "Idli & Vada" },
  { id: "dosa",    label: "Dosa" },
  { id: "bath",    label: "Rice & Bath" },
  { id: "snacks",  label: "Snacks" },
  { id: "sweets",  label: "Sweets" },
  { id: "drinks",  label: "Coffee & Drinks" }
];

window.MENU = [
  // ---------- IDLI & VADA ----------
  { id: "ghee-podi-idli",  cat: "idli",  name: "Ghee Podi Idli",        desc: "Button idlis tossed in hot ghee and spiced gunpowder.",           price: null, veg: true, tags: ["bestseller","spicy"], img: "dish-ghee-podi-idli.jpg", available: true },
  { id: "thatte-idli",     cat: "idli",  name: "Thatte Idli",           desc: "Plate-sized, pillow-soft idli with white butter and chutney.",   price: null, veg: true, tags: [], img: "dish-thatte-idli.jpg", available: true },
  { id: "idli-vada",       cat: "idli",  name: "Idli Vada",             desc: "Two idlis, one crisp medu vada, sambar and coconut chutney.",    price: null, veg: true, tags: ["bestseller"], img: "dish-idli-vada.jpg", available: true },
  { id: "medu-vada",       cat: "idli",  name: "Medu Vada",             desc: "Crisp outside, fluffy inside urad dal vada.",                    price: null, veg: true, tags: [], img: "dish-medu-vada.jpg", available: true },
  { id: "sambar-vada",     cat: "idli",  name: "Sambar Vada",           desc: "Vada soaked in piping hot sambar.",                              price: null, veg: true, tags: [], img: "dish-sambar-vada.jpg", available: true },

  // ---------- DOSA ----------
  { id: "benne-masala",    cat: "dosa",  name: "Benne Masala Dosa",     desc: "Golden, crisp dosa with a dollop of white butter and potato palya.", price: null, veg: true, tags: ["bestseller"], img: "dish-benne-masala-dosa.jpg", available: true },
  { id: "ghee-roast",      cat: "dosa",  name: "Ghee Roast Dosa",       desc: "Paper-thin, roasted in pure ghee till it crackles.",             price: null, veg: true, tags: [], img: "dish-ghee-roast-dosa.jpg", available: true },
  { id: "podi-masala",     cat: "dosa",  name: "Ghee Podi Masala Dosa", desc: "Podi-dusted dosa, ghee and masala filling.",                     price: null, veg: true, tags: ["spicy"], img: "dish-podi-masala-dosa.jpg", available: true },
  { id: "set-dosa",        cat: "dosa",  name: "Set Dosa",              desc: "Three soft, spongy dosas with sagu and chutney.",                price: null, veg: true, tags: [], img: "dish-set-dosa.jpg", available: true },
  { id: "plain-dosa",      cat: "dosa",  name: "Plain Dosa",            desc: "The classic, with sambar and chutney.",                          price: null, veg: true, tags: ["jain"], img: "dish-plain-dosa.jpg", available: true },
  { id: "onion-uttappa",   cat: "dosa",  name: "Onion Uttappa",         desc: "Thick dosa topped with onion, chilli and coriander.",            price: null, veg: true, tags: [], img: "dish-onion-uttappa.jpg", available: true },

  // ---------- RICE & BATH ----------
  { id: "pongal",          cat: "bath",  name: "Ghee Pongal",           desc: "Rice and moong dal, pepper, cumin and ghee.",                    price: null, veg: true, tags: [], img: "dish-ghee-pongal.jpg", available: true },
  { id: "bisi-bele",       cat: "bath",  name: "Bisi Bele Bath",        desc: "Karnataka's spiced rice-lentil classic with boondi.",            price: null, veg: true, tags: ["bestseller"], img: "dish-bisi-bele-bath.jpg", available: true },
  { id: "khara-bath",      cat: "bath",  name: "Khara Bath",            desc: "Savoury rava upma with vegetables.",                             price: null, veg: true, tags: [], img: "dish-khara-bath.jpg", available: true },
  { id: "chow-chow",       cat: "bath",  name: "Chow Chow Bath",        desc: "Khara bath + kesari bath — the Bengaluru combo.",                price: null, veg: true, tags: ["new"], img: "dish-chow-chow-bath.jpg", available: true },
  { id: "puliyogare",      cat: "bath",  name: "Puliyogare",            desc: "Tamarind rice with peanuts and curry leaves.",                   price: null, veg: true, tags: [], img: "dish-puliyogare.jpg", available: true },

  // ---------- SNACKS ----------
  { id: "mangalore-buns",  cat: "snacks", name: "Mangalore Buns",       desc: "Sweet banana puris, soft and fluffy, with chutney.",             price: null, veg: true, tags: [], img: "dish-mangalore-buns.jpg", available: true },
  { id: "goli-baje",       cat: "snacks", name: "Goli Baje",            desc: "Mangalore-style fritters, crisp outside, soft inside.",          price: null, veg: true, tags: [], img: "dish-goli-baje.jpg", available: true },
  { id: "poori-sagu",      cat: "snacks", name: "Poori Sagu",           desc: "Puffed pooris with mixed-vegetable sagu.",                       price: null, veg: true, tags: [], img: "dish-poori-sagu.jpg", available: true },

  // ---------- SWEETS ----------
  { id: "kesari-bath",     cat: "sweets", name: "Kesari Bath",          desc: "Saffron semolina halwa with ghee and cashew.",                   price: null, veg: true, tags: [], img: "dish-kesari-bath.jpg", available: true },
  { id: "pineapple-sheera",    cat: "sweets", name: "Pineapple Sheera",     desc: "Seasonal fruit sheera.",                                         price: null, veg: true, tags: ["new"], img: "dish-pineapple-sheera.jpg", available: true },

  // ---------- COFFEE & DRINKS ----------
  { id: "filter-coffee",   cat: "drinks", name: "Filter Coffee",        desc: "Strong decoction, frothy milk, steel tumbler and dabara.",       price: null, veg: true, tags: ["bestseller"], img: "dish-filter-coffee.jpg", available: true },
  { id: "masala-tea",      cat: "drinks", name: "Masala Tea",           desc: "Ginger, cardamom and a little spice.",                           price: null, veg: true, tags: [], img: "dish-masala-tea.jpg", available: true },
  { id: "badam-milk",      cat: "drinks", name: "Badam Milk",           desc: "Hot or cold, with saffron and almond.",                          price: null, veg: true, tags: [], img: "dish-badam-milk.jpg", available: true },
  { id: "buttermilk",      cat: "drinks", name: "Masala Majjige",       desc: "Spiced buttermilk with ginger and coriander.",                   price: null, veg: true, tags: [], img: "dish-masala-majjige.jpg", available: true }
];

/* Signature dishes shown in the big cards near the top (use ids from above). */
window.SIGNATURE_IDS = ["ghee-podi-idli", "benne-masala", "bisi-bele", "filter-coffee"];
