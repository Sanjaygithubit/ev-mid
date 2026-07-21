// Site Configuration - Centralized constants
export const SITE_CONFIG = {
  name: "Om EV Motors",
  tagline: "Your Trusted EV Parts Distribution Partner",
  description: "Genuine Stock • Dealer Pricing • Fast Fulfilment",
  
  // Contact Information
  contact: {
    phone: ["+91 8778316745"],
    email: ["omevmotors@gmail.com"],
    address: {
      street: "Ground Floor 10, VasukiNagar 1st, Street",
      area: "Kodungaiyur",
      city: "Chennai",
      pincode: "600118",
      state: "Tamil Nadu",
      country: "India"
    },
    businessHours: {
      weekdays: "9AM – 6PM",
      weekend: "Closed"
    }
  },
  
  // WhatsApp Configuration
  whatsapp: {
    phone: "918778316745",
    defaultMessage: "Hi, I am interested in EV spare parts. Please share details."
  },
  
  // Social Media
  social: {
    whatsapp: "https://wa.me/918778316745",
    // Add other social links as needed
  },
  
  // SEO
  seo: {
    url: "https://omevmotors.com",
    ogImage: "/og-image.jpg"
  },
  
  // Google Maps
  googleMaps: "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3885.501363841069!2d80.25190607507919!3d13.130744187199507!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTPCsDA3JzUwLjciTiA4MMKwMTUnMTYuMSJF!5e0!3m2!1sen!2sin!4v1784637558689!5m2!1sen!2sin",
  
  // EmailJS Configuration
  emailjs: {
    serviceId: "service_o1w4i8c",
    templateId: "template_wz0nmqa",
    publicKey: "syl3cQj7PExk4dDdg"
  }
};

// Product Categories
export const CATEGORIES = [
  "All",
  "EV Batteries",
  "EV Charger",
  "EV Rickshaw",
  "EV Bike Spare Parts",
  "EV Bicycle Conversion Kit",
  "EV Conversion Kit"
];

// Sub Categories
export const SUB_CATEGORIES = {
  "EV Rickshaw": ["Motor", "Controller", "Gear Box", "Battery", "Charger", "Rear Axle", "Suspension", "Body Parts"],
  "EV Bike Spare Parts": ["Motor", "Controller", "Brake", "Display", "Throttle"],
  "EV Bicycle Conversion Kit": ["Bicycle Kit"],
  "EV Conversion Kit": ["Scooter Kit", "Bike Kit", "TVS XL Kit"],
  "EV Batteries": ["Lithium", "Lead Acid"],
  "EV Charger": ["Lithium Charger", "Lead Acid Charger"]
};

// Navigation Categories (for Navbar dropdown)
export const NAV_CATEGORIES = [
  "EV Bike Spare Parts",
  "EV Rickshaw Spare Parts",
  "EV Bicycle Conversion Kit",
  "EV Conversion Kit",
  "EV Charger",
  "EV Batteries"
];

// Key Highlights
export const HIGHLIGHTS = [
  {
    icon: "shield",
    value: "100%",
    title: "Genuine EV Parts",
    desc: "Certified and quality checked components"
  },
  {
    icon: "tag",
    value: "Dealer",
    title: "Best Pricing",
    desc: "Wholesale rates for bulk buyers"
  },
  {
    icon: "truck",
    value: "24–48H",
    title: "Fast Dispatch",
    desc: "Quick processing & shipping"
  },
  {
    icon: "globe",
    value: "PAN-India",
    title: "Delivery Network",
    desc: "Reliable logistics across India"
  }
];

// Why Choose Us items
export const WHY_CHOOSE_US = [
  {
    title: "Verified EV suppliers",
    desc: "We work only with certified and trusted suppliers"
  },
  {
    title: "Genuine & compatible parts",
    desc: "100% authentic parts with quality assurance"
  },
  {
    title: "Dealer-friendly pricing",
    desc: "Competitive wholesale rates for bulk orders"
  },
  {
    title: "Fast dispatch system",
    desc: "Quick processing with PAN-India delivery"
  }
];

// Segments for Home page
export const SEGMENTS = [
  {
    title: "EV Bike Spare Parts",
    desc: "Batteries, chargers, displays & motors",
    bgImage: "/images/bike.png",
    image: "/images/bike.png"
  },
  {
    title: "EV Rickshaw Spare Parts",
    desc: "Motors, controllers, wiring & accessories",
    bgImage: "/images/rickshaw.png",
    image: "/images/rickshaw.png"
  },
  {
    title: "EV Bicycle Conversion Kit",
    desc: "Convert bicycles into electric vehicles",
    bgImage: "/images/bicycle.png",
    image: "/images/bicycle.png"
  },
  {
    title: "EV Conversion Kit",
    desc: "Complete EV conversion solutions",
    bgImage: "/images/conversion.png",
    image: "/images/conversion.png"
  },
  {
    title: "EV Charger",
    desc: "AC & DC fast charging solutions",
    bgImage: "/images/charger.png",
    image: "/images/charger.png"
  },
  {
    title: "EV Batteries",
    desc: "Lithium-ion & lead-acid battery packs",
    bgImage: "/images/battery.png",
    image: "/images/battery.png"
  }
];

// Brand Logos - Commented out as images don't exist
// If you have brand logo images, add them to public/images/ and uncomment below
// export const BRANDS = [
//   "/images/brand1.png",
//   "/images/brand2.png",
//   "/images/brand3.png",
//   "/images/brand4.png"
// ];
export const BRANDS = [];
