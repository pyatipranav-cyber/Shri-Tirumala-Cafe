/* =====================================================================
   SHREE TIRUMALA CAFÉ — SITE SETTINGS
   Edit the values below. Do not rename the keys.
   Anything marked  // VERIFY WITH OWNER  must be confirmed before launch.
   ===================================================================== */
window.CAFE = {
  name: "Shree Tirumala Café",
  nameKannada: "ಶ್ರೀ ತಿರುಮಲ ಕೆಫೆ",            // VERIFY WITH OWNER (preferred spelling)
  tagline: "Ghee, podi & filter coffee — the South Indian tiffin Belagavi wakes up for.",

  // Phone in international format, digits only, e.g. "919876543210".
  // Leave "" until confirmed: buttons will show a reminder instead of dialling.
  phone: "",                                     // VERIFY WITH OWNER
  whatsapp: "",                                  // VERIFY WITH OWNER (often same as phone)
  email: "",                                     // optional

  // Address as listed on Zomato (Dec 2026). Confirm landmark + PIN.
  address: {
    line1: "CTS 2742/1 & 2742/2, Ground Floor, Bebalgi Plaza",
    line2: "Angol Main Road, Belagavi",
    pin: "590006",                               // VERIFY WITH OWNER (Angol area PIN)
    landmark: ""                                 // VERIFY WITH OWNER e.g. "Near ___ Circle"
  },
  // Text used for the embedded map + directions. Replace with the exact
  // Google Maps place name once the Google Business Profile is live.
  mapQuery: "Shree Tirumala Cafe, Bebalgi Plaza, Angol Main Road, Belagavi",

  // Opening hours. 24h "HH:MM". Use null for a weekly off day.
  // ALL VALUES BELOW ARE PLACEHOLDERS — VERIFY WITH OWNER.
  hours: {
    mon: ["07:00", "22:00"],
    tue: ["07:00", "22:00"],
    wed: ["07:00", "22:00"],
    thu: ["07:00", "22:00"],
    fri: ["07:00", "22:00"],
    sat: ["07:00", "22:00"],
    sun: ["07:00", "22:00"]
  },

  // Social / ordering links. Leave "" to hide a button.
  links: {
    instagram: "",                               // VERIFY WITH OWNER
    facebook: "",
    google: "",        // Google Business Profile link (to read reviews)
    googleReview: "",  // "Write a review" short link from Google Business Profile
    zomato: "",        // VERIFY WITH OWNER — listing exists on Zomato
    swiggy: ""
  },

  // Ratings shown in the Reviews section. Update monthly.
  ratings: [
    { source: "Zomato", score: 4.0, note: "Delivery rating, Dec 2026" } // VERIFY current figure
  ],

  // Real customer reviews ONLY (copied with permission, name as they wrote it).
  // Never invent reviews. Empty list = section shows "Review us" call-to-action.
  reviews: [
    // { name: "Customer name", text: "Their exact words", source: "Google", stars: 5 }
  ],

  // Offers. Empty list hides the Offers section.
  offers: [
    { title: "Bulk & party tiffin orders", text: "Idli, vada, dosa and bath for functions, offices and pujas. Call or WhatsApp a day ahead for a quote.", tag: "Pre-order" },   // VERIFY WITH OWNER
    { title: "Office breakfast runs", text: "Order for your whole team before 9:30 AM and pick up hot and packed.", tag: "Weekdays" }                                         // VERIFY WITH OWNER
  ],

  // Optional: Formspree form ID (e.g. "xyzabcd") to also e-mail each enquiry.
  formspreeId: "",

  siteUrl: "https://www.shreetirumalacafe.in"    // VERIFY — your final domain, no trailing slash
};
