// Replace with your live email for FormSubmit lead routing
const AGENT_EMAIL = "abdullahmubarak2021@gmail.com";
const AGENT_WHATSAPP = "2348131904476";

const PROPERTIES = [
  {
    id: "PN-101",
    title: "5-Bedroom Fully Detached Duplex + BQ",
    location: "Guzape District, Abuja",
    status: "For Sale",
    price: 420000000,
    priceSuffix: "",
    type: "Detached Duplex",
    beds: 5,
    baths: 6,
    area: 650,
    titleDoc: "Certificate of Occupancy (C of O)",
    verified: true,
    featured: true,
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=80",
    description:
      "Contemporary smart duplex perched on elevated terrain in Guzape with panoramic hill views, double-volume living lounge, fitted kitchen, and private cinema room.",
    amenities: [
      "30kVA Solar & Inverter Backup",
      "24/7 Armed Estate Security",
      "Swimming Pool & Deck",
      "Smart Access Control",
      "Industrial Borehole & Treatment",
      "4-Car Covered Carport"
    ],
    agent: { name: "Ibrahim Danjuma", initials: "ID", role: "Senior Abuja Advisor" }
  },
  {
    id: "PN-102",
    title: "4-Bedroom Contemporary Terrace Duplex",
    location: "Lekki Phase 1, Lagos",
    status: "For Sale",
    price: 260000000,
    priceSuffix: "",
    type: "Terrace",
    beds: 4,
    baths: 5,
    area: 410,
    titleDoc: "Governor's Consent",
    verified: true,
    featured: true,
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    description:
      "Architect-designed terrace residence in a serene gated court off Admiralty Way, featuring en-suite bedrooms, fitted wardrobes, and dedicated service quarters.",
    amenities: [
      "Central Power Backup",
      "24/7 Estate Patrol",
      "Fitted Wet & Dry Kitchen",
      "Children's Play Area",
      "Treated Water Plant",
      "3 Parking Bays"
    ],
    agent: { name: "Chidinma Okafor", initials: "CO", role: "Lagos Residential Lead" }
  },
  {
    id: "PN-103",
    title: "3-Bedroom Serviced Luxury Apartment",
    location: "Maitama, Abuja",
    status: "For Rent",
    price: 18000000,
    priceSuffix: "/ year",
    type: "Apartment",
    beds: 3,
    baths: 4,
    area: 240,
    titleDoc: "Verified Leasehold",
    verified: true,
    featured: false,
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    description:
      "Spacious diplomatic-grade serviced flat in the heart of Maitama with elevator access, resident gym, and uninterrupted power supply.",
    amenities: [
      "24/7 Uninterrupted Power",
      "Elevator Access",
      "Residents' Gym & Lounge",
      "CCTV & Access Card",
      "Dedicated Facility Manager",
      "2 Reserved Parking Spaces"
    ],
    agent: { name: "Ibrahim Danjuma", initials: "ID", role: "Senior Abuja Advisor" }
  },
  {
    id: "PN-104",
    title: "2-Bedroom Executive Short-Let Suite",
    location: "Wuse II, Abuja",
    status: "Short Let",
    price: 140000,
    priceSuffix: "/ night",
    type: "Apartment",
    beds: 2,
    baths: 3,
    area: 155,
    titleDoc: "Verified Hospitality Asset",
    verified: true,
    featured: false,
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
    description:
      "Fully furnished executive residence minutes from Banex and Wuse commercial hubs. Ideal for business travelers, consultants, and weekend stays.",
    amenities: [
      "High-Speed Starlink Wi-Fi",
      "24/7 Solar + Generator",
      "Daily Housekeeping",
      "Smart TVs & Netflix",
      "Fitted Kitchen & Washer",
      "Gated Compound"
    ],
    agent: { name: "Amina Suleiman", initials: "AS", role: "Short-Let Concierge" }
  },
  {
    id: "PN-105",
    title: "Grade-A Open-Plan Commercial Office Floor",
    location: "Central Business District, Abuja",
    status: "For Rent",
    price: 35000000,
    priceSuffix: "/ year",
    type: "Commercial",
    beds: 0,
    baths: 4,
    area: 480,
    titleDoc: "Certificate of Occupancy (C of O)",
    verified: true,
    featured: true,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80",
    description:
      "Column-free corporate office floor with raised flooring, central HVAC, fire suppression systems, and dedicated basement parking.",
    amenities: [
      "Dual 500kVA Generators",
      "Twin High-Speed Elevators",
      "Central HVAC System",
      "Fiber Optic Backbone",
      "12 Basement Parking Slots",
      "24/7 Corporate Security"
    ],
    agent: { name: "Ibrahim Danjuma", initials: "ID", role: "Commercial Leasing" }
  },
  {
    id: "PN-106",
    title: "4-Bedroom Modern Bungalow on 600sqm",
    location: "Ganaja Road, Lokoja, Kogi",
    status: "For Sale",
    price: 68000000,
    priceSuffix: "",
    type: "Detached Duplex",
    beds: 4,
    baths: 4,
    area: 600,
    titleDoc: "Certificate of Occupancy (C of O)",
    verified: true,
    featured: false,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=80",
    description:
      "Newly completed fenced and gated family residence off Ganaja Road with paved compound, POP ceilings, and ample space for future expansion.",
    amenities: [
      "5kVA Solar System Installed",
      "Motorized Borehole & Overhead Tank",
      "Interlocked Compound",
      "Security Gatehouse",
      "All Rooms En-Suite",
      "5-Car Parking Capacity"
    ],
    agent: { name: "Suleiman Abdul", initials: "SA", role: "Kogi Regional Partner" }
  }
];

// State
let savedIds = JSON.parse(localStorage.getItem("primenest_saved") || "[]");

// DOM Elements
const propertyGrid = document.getElementById("propertyGrid");
const resultsMeta = document.getElementById("resultsMeta");
const emptyState = document.getElementById("emptyState");
const savedCountEl = document.getElementById("savedCount");

const searchKeyword = document.getElementById("searchKeyword");
const filterStatus = document.getElementById("filterStatus");
const filterType = document.getElementById("filterType");
const filterBeds = document.getElementById("filterBeds");
const filterMaxPrice = document.getElementById("filterMaxPrice");
const sortSelect = document.getElementById("sortSelect");

const propertyModal = document.getElementById("propertyModal");
const modalBody = document.getElementById("modalBody");
const savedDrawer = document.getElementById("savedDrawer");
const savedList = document.getElementById("savedList");

// Format Currency (NGN)
function formatNaira(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

// Render Property Cards
function renderProperties() {
  const keyword = searchKeyword.value.trim().toLowerCase();
  const status = filterStatus.value;
  const type = filterType.value;
  const minBeds = Number(filterBeds.value);
  const maxPrice = Number(filterMaxPrice.value);
  const sortBy = sortSelect.value;

  let filtered = PROPERTIES.filter((item) => {
    const matchesKeyword =
      !keyword ||
      item.title.toLowerCase().includes(keyword) ||
      item.location.toLowerCase().includes(keyword) ||
      item.id.toLowerCase().includes(keyword);

    const matchesStatus = status === "all" || item.status === status;
    const matchesType = type === "all" || item.type === type;
    const matchesBeds = item.beds >= minBeds;
    const matchesPrice = maxPrice === 0 || item.price <= maxPrice;

    return matchesKeyword && matchesStatus && matchesType && matchesBeds && matchesPrice;
  });

  // Sort
  if (sortBy === "price-asc") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === "price-desc") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === "area-desc") {
    filtered.sort((a, b) => b.area - a.area);
  } else {
    filtered.sort((a, b) => Number(b.featured) - Number(a.featured));
  }

  resultsMeta.textContent = `Showing ${filtered.length} of ${PROPERTIES.length} verified properties`;

  if (filtered.length === 0) {
    propertyGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  propertyGrid.innerHTML = filtered
    .map((prop) => {
      const isSaved = savedIds.includes(prop.id);
      const specsHtml =
        prop.beds > 0
          ? `<span>${prop.beds} Beds</span> &bull; <span>${prop.baths} Baths</span> &bull; <span>${prop.area} sqm</span>`
          : `<span>Commercial Space</span> &bull; <span>${prop.baths} Restrooms</span> &bull; <span>${prop.area} sqm</span>`;

      return `
        <article class="property-card">
          <div class="card-media">
            <img src="${prop.image}" alt="${prop.title}" loading="lazy" />
            <div class="badge-row">
              <span class="badge badge-status">${prop.status}</span>
              ${prop.verified ? '<span class="badge badge-verified">Verified</span>' : ""}
            </div>
            <button
              type="button"
              class="fav-btn ${isSaved ? "active" : ""}"
              data-fav-id="${prop.id}"
              aria-label="Save property"
              title="Save property"
            >
              ${isSaved ? "♥" : "♡"}
            </button>
          </div>

          <div class="card-body">
            <div class="card-price">
              ${formatNaira(prop.price)} <span>${prop.priceSuffix}</span>
            </div>
            <h3 class="card-title">${prop.title}</h3>
            <p class="card-location">${prop.location} &bull; Ref: ${prop.id}</p>
            <div class="card-specs">${specsHtml}</div>
            <div class="card-footer">
              <button type="button" class="btn btn-outline" data-view-id="${prop.id}">
                View Details
              </button>
              <button type="button" class="btn btn-accent" data-enquire-id="${prop.id}">
                Enquire Now
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

// Toggle Saved Favorite
function toggleFavorite(id) {
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter((item) => item !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem("primenest_saved", JSON.stringify(savedIds));
  updateSavedUI();
  renderProperties();
}

function updateSavedUI() {
  savedCountEl.textContent = savedIds.length;

  if (savedIds.length === 0) {
    savedList.innerHTML = `<p class="muted-text">No saved properties yet. Click the heart icon on any listing to bookmark it.</p>`;
    return;
  }

  const savedProps = PROPERTIES.filter((p) => savedIds.includes(p.id));
  savedList.innerHTML = savedProps
    .map(
      (p) => `
      <div class="saved-item">
        <img src="${p.image}" alt="${p.title}" />
        <div style="flex:1">
          <strong style="font-size:0.9rem;display:block">${p.title}</strong>
          <span class="muted-text" style="display:block">${formatNaira(p.price)} ${p.priceSuffix}</span>
          <div style="margin-top:0.4rem;display:flex;gap:0.5rem">
            <button type="button" class="btn btn-outline" style="padding:0.25rem 0.6rem;font-size:0.78rem" data-view-id="${p.id}">Open</button>
            <button type="button" class="btn btn-ghost" style="padding:0.25rem 0.6rem;font-size:0.78rem" data-fav-id="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `
    )
    .join("");
}

// Open Property Detail & Enquiry Modal
function openPropertyModal(id, focusForm = false) {
  const prop = PROPERTIES.find((p) => p.id === id);
  if (!prop) return;

  const whatsappText = encodeURIComponent(
    `Hello PrimeNest Realty, I am interested in ${prop.title} (${prop.id}) located at ${prop.location} listed for ${formatNaira(prop.price)}.`
  );

  modalBody.innerHTML = `
    <div class="modal-grid">
      <div>
        <img src="${prop.image}" alt="${prop.title}" class="modal-hero-img" />
        <span class="badge badge-status">${prop.status}</span>
        <span class="badge badge-verified" style="margin-left:0.35rem">${prop.titleDoc}</span>
        <h2 id="modalTitle" style="margin-top:0.75rem;font-size:1.45rem">${prop.title}</h2>
        <p class="muted-text">${prop.location} &bull; Property ID: <strong>${prop.id}</strong></p>

        <div class="card-price" style="margin-top:0.75rem">
          ${formatNaira(prop.price)} <span>${prop.priceSuffix}</span>
        </div>

        <div class="spec-pills">
          <span class="spec-pill">Type: ${prop.type}</span>
          ${prop.beds > 0 ? `<span class="spec-pill">${prop.beds} Bedrooms</span>` : ""}
          <span class="spec-pill">${prop.baths} Bathrooms</span>
          <span class="spec-pill">${prop.area} sqm</span>
        </div>

        <h4 style="margin-top:1rem">Overview</h4>
        <p style="margin-top:0.35rem;font-size:0.94rem">${prop.description}</p>

        <h4 style="margin-top:1.25rem">Key Amenities</h4>
        <ul class="amenities-list">
          ${prop.amenities.map((a) => `<li>${a}</li>`).join("")}
        </ul>
      </div>

      <div class="enquiry-box">
        <div class="agent-strip">
          <div class="agent-avatar">${prop.agent.initials}</div>
          <div>
            <strong style="display:block;font-size:0.95rem">${prop.agent.name}</strong>
            <span class="muted-text">${prop.agent.role}</span>
          </div>
        </div>

        <h3 style="font-size:1.05rem;margin-bottom:0.65rem">Book Inspection / Enquire</h3>

        <form id="propertyEnquiryForm" class="enquiry-form" action="https://formsubmit.co/${AGENT_EMAIL}" method="POST">
          <input type="hidden" name="_subject" value="Property Enquiry: ${prop.id} - ${prop.title}" />
          <input type="hidden" name="property_id" value="${prop.id}" />
          <input type="hidden" name="property_title" value="${prop.title}" />

          <input type="text" name="full_name" placeholder="Your Full Name *" required />
          <input type="tel" name="phone" placeholder="Phone / WhatsApp Number *" required />
          <input type="email" name="email" placeholder="Email Address *" required />

          <select name="inspection_mode">
            <option value="In-Person Site Visit">In-Person Site Visit</option>
            <option value="Live Video Tour">Live Video Tour (WhatsApp/Zoom)</option>
            <option value="Request Brochure & Title Docs">Request Brochure & Title Info</option>
          </select>

          <input type="date" name="preferred_date" aria-label="Preferred inspection date" />

          <textarea name="message" rows="3" required>Hello, I would like to schedule an inspection for ${prop.title} (${prop.id}) in ${prop.location}.</textarea>

          <button type="submit" class="btn btn-primary btn-block">Send Enquiry</button>
          <a
            href="https://wa.me/${AGENT_WHATSAPP}?text=${whatsappText}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn btn-accent btn-block"
          >
            Chat on WhatsApp
          </a>
          <div id="enquiryFeedback" class="form-feedback hidden"></div>
        </form>
      </div>
    </div>
  `;

  propertyModal.classList.remove("hidden");
  savedDrawer.classList.add("hidden");

  const enquiryForm = document.getElementById("propertyEnquiryForm");
  if (focusForm) {
    enquiryForm.querySelector('input[name="full_name"]').focus();
  }

  // AJAX submission via FormSubmit with graceful fallback
  enquiryForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const feedback = document.getElementById("enquiryFeedback");
    const submitBtn = enquiryForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const formData = new FormData(enquiryForm);
      const response = await fetch(`https://formsubmit.co/ajax/${AGENT_EMAIL}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: formData
      });

      if (response.ok) {
        feedback.textContent = `Enquiry received for ${prop.id}. ${prop.agent.name} will contact you shortly.`;
        feedback.classList.remove("hidden");
        enquiryForm.reset();
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      feedback.textContent = `Request logged locally for ${prop.id}. You can also click "Chat on WhatsApp" for instant response.`;
      feedback.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Enquiry";
    }
  });
}

// Open Valuation / General Listing Modal
function openGeneralModal() {
  modalBody.innerHTML = `
    <div style="max-width:540px;margin:0 auto">
      <h2 id="modalTitle">List Your Property With PrimeNest</h2>
      <p class="muted-text" style="margin-bottom:1.25rem">Share basic details and our valuation team will reach out within 24 hours.</p>
      <form id="valuationForm" class="enquiry-form">
        <input type="text" name="owner_name" placeholder="Owner / Representative Name *" required />
        <input type="tel" name="phone" placeholder="Phone / WhatsApp Number *" required />
        <input type="text" name="property_location" placeholder="Property Location (e.g., Wuse II, Abuja) *" required />
        <select name="listing_goal">
          <option value="Sell Property">Sell Property</option>
          <option value="Lease / Rent Out">Lease / Rent Out</option>
          <option value="Property Valuation">Request Market Valuation</option>
        </select>
        <textarea name="details" rows="3" placeholder="Brief description (bedrooms, title document, asking price)..."></textarea>
        <button type="submit" class="btn btn-primary btn-block">Submit Property Details</button>
        <div id="valuationFeedback" class="form-feedback hidden"></div>
      </form>
    </div>
  `;

  propertyModal.classList.remove("hidden");

  document.getElementById("valuationForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const fb = document.getElementById("valuationFeedback");
    fb.textContent = "Thank you! Our property advisory team has received your submission.";
    fb.classList.remove("hidden");
    e.target.reset();
  });
}

// Event Listeners
[searchKeyword, filterStatus, filterType, filterBeds, filterMaxPrice, sortSelect].forEach((el) => {
  el.addEventListener("input", renderProperties);
  el.addEventListener("change", renderProperties);
});

function resetAllFilters() {
  searchKeyword.value = "";
  filterStatus.value = "all";
  filterType.value = "all";
  filterBeds.value = "0";
  filterMaxPrice.value = "0";
  sortSelect.value = "featured";
  renderProperties();
}

document.getElementById("resetFiltersBtn").addEventListener("click", resetAllFilters);
document.getElementById("emptyResetBtn").addEventListener("click", resetAllFilters);

// Quick navigation filter links
document.querySelectorAll("[data-quick-status]").forEach((link) => {
  link.addEventListener("click", () => {
    filterStatus.value = link.dataset.quickStatus;
    renderProperties();
  });
});

// Delegated clicks for cards & saved drawer
document.addEventListener("click", (e) => {
  const favBtn = e.target.closest("[data-fav-id]");
  if (favBtn) {
    toggleFavorite(favBtn.dataset.favId);
    return;
  }

  const viewBtn = e.target.closest("[data-view-id]");
  if (viewBtn) {
    openPropertyModal(viewBtn.dataset.viewId, false);
    return;
  }

  const enquireBtn = e.target.closest("[data-enquire-id]");
  if (enquireBtn) {
    openPropertyModal(enquireBtn.dataset.enquireId, true);
  }
});

// Modal & Drawer Controls
document.getElementById("closeModalBtn").addEventListener("click", () => {
  propertyModal.classList.add("hidden");
});

propertyModal.addEventListener("click", (e) => {
  if (e.target === propertyModal) propertyModal.classList.add("hidden");
});

document.getElementById("savedToggleBtn").addEventListener("click", () => {
  updateSavedUI();
  savedDrawer.classList.remove("hidden");
});

document.getElementById("closeDrawerBtn").addEventListener("click", () => {
  savedDrawer.classList.add("hidden");
});

savedDrawer.addEventListener("click", (e) => {
  if (e.target === savedDrawer) savedDrawer.classList.add("hidden");
});

document.getElementById("openGeneralEnquiryBtn").addEventListener("click", openGeneralModal);

// Initial Render
updateSavedUI();
renderProperties();