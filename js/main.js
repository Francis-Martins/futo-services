// ── MOCK DATA ──
const PROVIDERS = [
  {
    id: 1,
    name: "Bright Sparks Electrical",
    owner: "Chukwuemeka Obi",
    initials: "BS",
    category: "Home Services",
    categoryIcon: "🔌",
    services: ["Electrical Wiring", "Fault Repair", "Installations"],
    description: "Professional electrical services for homes and offices. 5+ years experience on FUTO campus and Owerri.",
    area: "FUTO Campus & Owerri",
    whatsapp: "2348012345678",
    phone: "+234 801 234 5678",
    email: "brightsparkselec@gmail.com",
    rating: 4.8,
    reviewCount: 34,
    tags: ["electrical", "wiring", "repair", "installation", "sparks", "bright"],
    gallery: ["⚡", "🔧", "💡", "🔌", "🛠️", "⚡"],
    reviews: [
      { name: "Adaeze N.", rating: 5, text: "Fixed my apartment wiring in under 2 hours. Very professional!", date: "2 days ago", initials: "AN" },
      { name: "Tunde Bello", rating: 5, text: "Reliable and affordable. Highly recommend for hostel repairs.", date: "1 week ago", initials: "TB" },
      { name: "Grace O.", rating: 4, text: "Good work but arrived a bit late. Overall satisfied.", date: "2 weeks ago", initials: "GO" }
    ]
  },
  {
    id: 2,
    name: "PureClean Services",
    owner: "Ngozi Eze",
    initials: "PC",
    category: "Cleaning",
    categoryIcon: "🧹",
    services: ["Room Cleaning", "Deep Clean", "Laundry", "Office Cleaning"],
    description: "Top-quality cleaning for hostels, apartments and offices. We bring all supplies.",
    area: "FUTO Hostels & Surroundings",
    whatsapp: "2348023456789",
    phone: "+234 802 345 6789",
    email: "purecleanfuto@gmail.com",
    rating: 4.9,
    reviewCount: 61,
    tags: ["clean", "cleaning", "laundry", "wash", "pure", "hostel"],
    gallery: ["🧹", "✨", "🫧", "🧺", "🪣", "🧽"],
    reviews: [
      { name: "Emeka Chukwu", rating: 5, text: "My room has never been cleaner. Worth every naira!", date: "3 days ago", initials: "EC" },
      { name: "Blessing A.", rating: 5, text: "Fast, thorough and friendly. My go-to cleaning service.", date: "5 days ago", initials: "BA" },
      { name: "Musa Ibrahim", rating: 5, text: "Deep cleaned my apartment before my parents visited. Perfect!", date: "1 week ago", initials: "MI" }
    ]
  },
  {
    id: 3,
    name: "PixelCraft Studio",
    owner: "Damilola Adeyemi",
    initials: "PX",
    category: "Digital Services",
    categoryIcon: "💻",
    services: ["Graphic Design", "Logo Design", "Flyer Making", "Photo Editing"],
    description: "Creative designs for your brand, event or business. Fast delivery, quality guaranteed.",
    area: "Online / FUTO",
    whatsapp: "2348034567890",
    phone: "+234 803 456 7890",
    email: "pixelcraftstudio@gmail.com",
    rating: 4.7,
    reviewCount: 28,
    tags: ["design", "graphic", "logo", "flyer", "photo", "edit", "pixel", "creative", "brand"],
    gallery: ["🎨", "✏️", "🖼️", "💡", "🖥️", "🎭"],
    reviews: [
      { name: "Funke O.", rating: 5, text: "Made an amazing flyer for my event in just 1 hour!", date: "1 day ago", initials: "FO" },
      { name: "Kingsley U.", rating: 4, text: "Great designs, reasonable price. Will use again.", date: "3 days ago", initials: "KU" },
      { name: "Amaka P.", rating: 5, text: "My business logo is perfect. Very talented designer.", date: "1 week ago", initials: "AP" }
    ]
  },
  {
    id: 4,
    name: "FitLife Coaching",
    owner: "Samuel Okeke",
    initials: "FL",
    category: "Health & Wellness",
    categoryIcon: "💪",
    services: ["Personal Training", "Diet Planning", "Weight Loss", "Fitness Advice"],
    description: "Certified personal trainer helping FUTO students and staff achieve their fitness goals.",
    area: "FUTO Sports Complex",
    whatsapp: "2348045678901",
    phone: "+234 804 567 8901",
    email: "fitlifefuto@gmail.com",
    rating: 4.6,
    reviewCount: 19,
    tags: ["fitness", "gym", "workout", "training", "diet", "health", "weight", "fit"],
    gallery: ["💪", "🏃", "🥗", "🏋️", "🎯", "❤️"],
    reviews: [
      { name: "Chioma B.", rating: 5, text: "Lost 5kg in 6 weeks! Sam is an amazing trainer.", date: "4 days ago", initials: "CB" },
      { name: "Peter A.", rating: 4, text: "Good training plans, very motivating coach.", date: "2 weeks ago", initials: "PA" }
    ]
  },
  {
    id: 5,
    name: "QuickFix Plumbing",
    owner: "Ifeanyi Nwosu",
    initials: "QF",
    category: "Home Services",
    categoryIcon: "🔧",
    services: ["Pipe Repair", "Leakage Fix", "Bathroom Fitting", "Water Heater"],
    description: "Fast and reliable plumbing for hostels and student apartments. Available 7 days.",
    area: "FUTO & Ihiagwa",
    whatsapp: "2348056789012",
    phone: "+234 805 678 9012",
    email: "quickfixplumb@gmail.com",
    rating: 4.5,
    reviewCount: 22,
    tags: ["plumbing", "pipe", "leak", "water", "bathroom", "fix", "quick"],
    gallery: ["🔧", "🚿", "💧", "🛁", "🔩", "⚙️"],
    reviews: [
      { name: "Uche M.", rating: 5, text: "Fixed my bathroom leak same day. Very fast service!", date: "6 days ago", initials: "UM" },
      { name: "Sophia K.", rating: 4, text: "Knows his work well. Fair pricing too.", date: "2 weeks ago", initials: "SK" }
    ]
  },
  {
    id: 6,
    name: "TechTutor Academy",
    owner: "Oluwaseun Adebayo",
    initials: "TT",
    category: "Tutoring",
    categoryIcon: "📚",
    services: ["Programming Tutoring", "Math Lessons", "Assignment Help", "Project Guidance"],
    description: "500 level engineering student offering tutoring in programming, math and engineering courses.",
    area: "FUTO Campus",
    whatsapp: "2348067890123",
    phone: "+234 806 789 0123",
    email: "techtutor.futo@gmail.com",
    rating: 4.9,
    reviewCount: 47,
    tags: ["tutoring", "tutor", "teach", "programming", "math", "study", "lesson", "code", "tech"],
    gallery: ["📚", "💻", "✏️", "🧮", "📐", "🎓"],
    reviews: [
      { name: "Dera O.", rating: 5, text: "Passed my programming exam because of Seun's tutoring. Amazing!", date: "1 day ago", initials: "DO" },
      { name: "Halima M.", rating: 5, text: "Explains very well. Best tutor on campus!", date: "3 days ago", initials: "HM" },
      { name: "Nonso A.", rating: 5, text: "Helped me complete my final year project. Brilliant!", date: "1 week ago", initials: "NA" }
    ]
  },
  {
    id: 7,
    name: "Mama Cooks Kitchen",
    owner: "Chidinma Okonkwo",
    initials: "MC",
    category: "Food & Catering",
    categoryIcon: "🍲",
    services: ["Home Cooking", "Event Catering", "Food Delivery", "Meal Plans"],
    description: "Delicious homemade Nigerian meals delivered to your hostel or office on campus.",
    area: "FUTO Campus & Environs",
    whatsapp: "2348078901234",
    phone: "+234 807 890 1234",
    email: "mamacooks.futo@gmail.com",
    rating: 4.8,
    reviewCount: 89,
    tags: ["food", "cook", "catering", "meal", "delivery", "kitchen", "rice", "soup"],
    gallery: ["🍲", "🍛", "🍚", "🥘", "🍱", "👩‍🍳"],
    reviews: [
      { name: "Bright E.", rating: 5, text: "Best jollof rice I've had since leaving home!", date: "2 days ago", initials: "BE" },
      { name: "Zainab A.", rating: 5, text: "Delivered hot and fresh. Will order again tomorrow!", date: "4 days ago", initials: "ZA" }
    ]
  },
  {
    id: 8,
    name: "StyleEdge Salon",
    owner: "Precious Alozie",
    initials: "SE",
    category: "Beauty & Fashion",
    categoryIcon: "💇",
    services: ["Hair Styling", "Braiding", "Makeup", "Nails"],
    description: "Professional salon services for FUTO ladies. Modern styles, affordable prices.",
    area: "FUTO Female Hostels Area",
    whatsapp: "2348089012345",
    phone: "+234 808 901 2345",
    email: "styleedgesalon@gmail.com",
    rating: 4.7,
    reviewCount: 53,
    tags: ["hair", "salon", "braid", "makeup", "nails", "beauty", "style", "fashion"],
    gallery: ["💇", "💄", "💅", "✂️", "👑", "🌟"],
    reviews: [
      { name: "Tochi O.", rating: 5, text: "Precious did my braids perfectly for my convocation!", date: "1 week ago", initials: "TO" },
      { name: "Ifeoma N.", rating: 4, text: "Good work, nice environment. Slightly busy on weekends.", date: "2 weeks ago", initials: "IN" }
    ]
  }
];

const CATEGORIES = [
  { name: "All", icon: "🌟" },
  { name: "Home Services", icon: "🔌" },
  { name: "Cleaning", icon: "🧹" },
  { name: "Digital Services", icon: "💻" },
  { name: "Tutoring", icon: "📚" },
  { name: "Food & Catering", icon: "🍲" },
  { name: "Health & Wellness", icon: "💪" },
  { name: "Beauty & Fashion", icon: "💇" },
];

// ── SMART SEARCH ──
function smartSearch(query, category = "All") {
  const q = query.trim().toLowerCase();
  return PROVIDERS.filter(p => {
    const matchesCategory = category === "All" || p.category === category;
    if (!q) return matchesCategory;
    const searchable = [
      p.name, p.owner, p.category, p.description, p.area,
      ...p.services, ...p.tags
    ].join(" ").toLowerCase();
    return matchesCategory && searchable.includes(q);
  });
}

// ── RENDER STARS ──
// FIX 1: Star color — uses box-style dots matching the design system
function renderStars(rating) {
  const full = Math.round(rating);
  let html = '<div style="display:flex;gap:2px;">';
  for (let i = 0; i < 5; i++) {
    html += `<div style="width:10px;height:10px;border-radius:2px;background:${i < full ? '#C8A87A' : '#E2EAF0'};"></div>`;
  }
  html += '</div>';
  return html;
}

// ── CATEGORY THUMB COLORS ──
const categoryThumbBg = {
  'Cleaning':         '#EAF3FB',
  'Tutoring':         '#FEF3E2',
  'Home Services':    '#EAE8E0',
  'Food & Catering':  '#E8F5F0',
  'Digital Services': '#F3EAF8',
  'Health & Wellness':'#EAF3DE',
  'Beauty & Fashion': '#FEF0F8',
};
const categoryAvatarBg = {
  'Cleaning':         '#5D8AA8',
  'Tutoring':         '#C8A87A',
  'Home Services':    '#466D85',
  'Food & Catering':  '#1D9E75',
  'Digital Services': '#7A6AAB',
  'Health & Wellness':'#5A8A5A',
  'Beauty & Fashion': '#A86AA8',
};

// ── RENDER PROVIDER CARD ──
function renderProviderCard(p) {
  // FIX 2: Category-colored thumb background, no emoji — just initials circle
  const thumbBg  = categoryThumbBg[p.category]  || '#EAE8E0';
  const avatarBg = categoryAvatarBg[p.category] || '#5D8AA8';

  return `
    <div class="provider-card" onclick="window.location='provider-profile.html?id=${p.id}'">
      <div class="card-image" style="background:${thumbBg};">
        <div style="width:52px;height:52px;border-radius:50%;background:${avatarBg};display:flex;align-items:center;justify-content:center;font-size:17px;font-weight:800;color:#fff;">${p.initials}</div>
        <span class="card-category">${p.category}</span>
      </div>
      <div class="card-body">
        <div class="card-provider">
          <div class="card-avatar" style="background:${avatarBg};">${p.initials}</div>
          <div class="card-info">
            <h3>${p.name}</h3>
            <span>${p.owner}</span>
          </div>
        </div>
        <div class="card-rating">
          ${renderStars(p.rating)}
          <span class="rating-count" style="margin-left:6px;">${p.rating} (${p.reviewCount})</span>
        </div>
        <div class="card-services" style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:0.75rem;">
          ${p.services.slice(0, 3).map(s => `<span class="service-tag">${s}</span>`).join("")}
          ${p.services.length > 3 ? `<span class="service-tag">+${p.services.length - 3}</span>` : ""}
        </div>
        <div class="card-footer">
          <span class="card-area">
            <span style="width:5px;height:5px;border-radius:50%;background:#C8A87A;display:inline-block;margin-right:4px;vertical-align:middle;"></span>${p.area}
          </span>
          <span class="btn btn-primary" style="font-size:0.75rem;padding:0.35rem 0.9rem;">View</span>
        </div>
      </div>
    </div>
  `;
}

// ── TOAST ──
function showToast(msg) {
  let t = document.getElementById("toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 3000);
}

// ── URL PARAMS ──
function getParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

// ── NAVIGATE SEARCH ──
function goSearch(query) {
  window.location.href = `search.html?q=${encodeURIComponent(query)}`;
}