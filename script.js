// Trip Planner frontend logic (paste entire file into script.js)

// 1) DEMO HOTEL DATA (fallback) - uses external image URLs so you don't need local images
const DEMO_HOTELS = [
  {
    id: "demo-goa-1",
    name: "Sea Breeze Resort",
    city: "Goa",
    price: 2800,
    rating: 4.3,
    image:
      "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
    description: "Walkable to the beach, rooftop pool, and free breakfast."
  },
  {
    id: "demo-goa-2",
    name: "Blue Lagoon Beach Hotel",
    city: "Goa",
    price: 4200,
    rating: 4.6,
    image:
      "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
    description: "Sea-facing rooms with balcony, perfect for couples."
  },
  {
    id: "demo-mumbai-1",
    name: "CityLights Business Hotel",
    city: "Mumbai",
    price: 3500,
    rating: 4.2,
    image:
      "https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
    description: "Near Bandra Kurla Complex (BKC); ideal for corporate stays."
  },
  {
    id: "demo-manali-1",
    name: "Snow Peak View",
    city: "Manali",
    price: 2500,
    rating: 4.4,
    image:
      "https://images.pexels.com/photos/2403205/pexels-photo-2403205.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
    description: "Mountain-facing rooms, bonfire nights, and trekking packages."
  },
  {
    id: "demo-jaipur-1",
    name: "Royal Haveli Palace",
    city: "Jaipur",
    price: 3100,
    rating: 4.5,
    image:
      "https://images.pexels.com/photos/1796727/pexels-photo-1796727.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
    description: "Heritage-style property near Hawa Mahal and City Palace."
  }
];

// 2) OPTIONAL REAL API CONFIG (RapidAPI). By default disabled (fallback to DEMO_HOTELS)
const USE_REAL_API = false; // change to true if you add API key + host below
const RAPIDAPI_KEY = "PUT_YOUR_RAPIDAPI_KEY_HERE";
const RAPIDAPI_HOST = "booking-com.p.rapidapi.com";

async function fetchHotelsFromApi(city, checkin, checkout, guests, budget) {
  if (!USE_REAL_API) return [];
  const status = document.getElementById("apiStatus");
  status.textContent = "Calling external hotel API...";
  try {
    const params = new URLSearchParams({
      city_name: city,
      checkin_date: checkin,
      checkout_date: checkout,
      adults_number: String(guests),
      locale: "en-gb",
      order_by: "review_score"
    });
    const url = `https://${RAPIDAPI_HOST}/v1/hotels/search?${params.toString()}`;
    const res = await fetch(url, {
      method: "GET",
      headers: {
        "X-RapidAPI-Key": RAPIDAPI_KEY,
        "X-RapidAPI-Host": RAPIDAPI_HOST
      }
    });
    if (!res.ok) {
      status.textContent = `API error (HTTP ${res.status}). Using demo data.`;
      return [];
    }
    const data = await res.json();
    const list = data.result || data.results || [];
    const mapped = (list || []).slice(0, 12).map((item, idx) => ({
      id: item.hotel_id?.toString() || `api-${idx}`,
      name: item.hotel_name || item.name || "Unnamed Hotel",
      city: item.city_name || city,
      price:
        Math.round(
          (item.min_total_price || item.price || budget || 3000) /
            Math.max((item.nights || 1), 1)
        ) || budget || 3000,
      rating: item.review_score || item.rating || 4.0,
      image:
        item.max_photo_url ||
        item.photoMainUrl ||
        item.imageUrl ||
        "https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&dpr=2&w=600",
      description:
        item.unit_configuration_label ||
        item.address ||
        "Online hotel data from external API."
    }));
    status.textContent =
      mapped.length > 0
        ? "Loaded hotels from live API."
        : "Live API returned 0 hotels. Using demo data.";
    return mapped;
  } catch (err) {
    console.error("API error:", err);
    const statusEl = document.getElementById("apiStatus");
    statusEl.textContent = "Error calling external API. Showing demo hotels.";
    return [];
  }
}

// 3) ELEMENT REFERENCES
const searchForm = document.getElementById("searchForm");
const resultsContainer = document.getElementById("resultsContainer");
const resultCount = document.getElementById("resultCount");
const noResultsMessage = document.getElementById("noResultsMessage");
const bookingModal = document.getElementById("bookingModal");
const bookingSummary = document.getElementById("bookingSummary");
const confirmBookingBtn = document.getElementById("confirmBookingBtn");
const cancelBookingBtn = document.getElementById("cancelBookingBtn");
const closeModalBtn = document.getElementById("closeModalBtn");
const bookingsList = document.getElementById("bookingsList");
const noBookingsMessage = document.getElementById("noBookingsMessage");
const clearBookingsBtn = document.getElementById("clearBookingsBtn");
const apiStatus = document.getElementById("apiStatus");

// 4) SEARCH FORM HANDLER
searchForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  apiStatus.textContent = "";

  const city = document.getElementById("cityInput").value.trim();
  const checkin = document.getElementById("checkinInput").value;
  const checkout = document.getElementById("checkoutInput").value;
  const guests = parseInt(document.getElementById("guestsInput").value || "1", 10);
  const budget = parseInt(document.getElementById("budgetInput").value || "0", 10);

  if (!city || !checkin || !checkout || !guests) {
    alert("Please fill all fields.");
    return;
  }

  // Try live API first (if enabled)
  let hotels = await fetchHotelsFromApi(city, checkin, checkout, guests, budget);

  // Fallback to demo data filtered by city
  if (!hotels || hotels.length === 0) {
    hotels = DEMO_HOTELS.filter((h) =>
      h.city.toLowerCase().includes(city.toLowerCase())
    );
  }

  renderHotelCards(hotels, { city, checkin, checkout, guests, budget });
});

// 5) RENDER HOTEL CARDS
function renderHotelCards(hotels, searchInfo) {
  resultsContainer.innerHTML = "";
  if (!hotels || hotels.length === 0) {
    resultCount.classList.add("hidden");
    noResultsMessage.classList.remove("hidden");
    return;
  }
  noResultsMessage.classList.add("hidden");
  resultCount.textContent = `${hotels.length} hotel(s) found`;
  resultCount.classList.remove("hidden");

  hotels.forEach((hotel) => {
    const card = document.createElement("article");
    card.className =
      "bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden flex flex-col shadow-lg";
    card.innerHTML = `
      <div class="h-40 bg-cover bg-center" style="background-image:url('${hotel.image}')"></div>
      <div class="p-4 flex flex-col gap-2 flex-1">
        <div class="flex justify-between items-start gap-2">
          <div>
            <h3 class="font-semibold text-sm md:text-base">${hotel.name}</h3>
            <p class="text-xs text-slate-400">${hotel.city}</p>
          </div>
          <span class="px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-[11px] text-emerald-300">
            ⭐ ${hotel.rating?.toFixed ? hotel.rating.toFixed(1) : hotel.rating}
          </span>
        </div>
        <p class="text-xs text-slate-300 line-clamp-3">${hotel.description}</p>
        <div class="mt-2 flex items-center justify-between">
          <div>
            <div class="text-xs text-slate-400">From</div>
            <div class="font-semibold text-sm">₹${hotel.price.toLocaleString()}
              <span class="text-xs text-slate-400">/ night</span>
            </div>
          </div>
          <button
            class="book-btn px-3 py-1.5 rounded-lg bg-blue-500 hover:bg-blue-600 text-xs font-semibold"
            data-hotel='${JSON.stringify(hotel)}'>
            Book Now
          </button>
        </div>
      </div>
    `;
    resultsContainer.appendChild(card);
  });

  attachBookingHandlers(searchInfo);
}

// 6) BOOKING FLOW (modal + localStorage)
let currentBooking = null;

function attachBookingHandlers(searchInfo) {
  document.querySelectorAll(".book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const hotel = JSON.parse(btn.getAttribute("data-hotel"));
      const nights = calculateNights(searchInfo.checkin, searchInfo.checkout);
      const total = nights * hotel.price;

      currentBooking = {
        id: `${hotel.id}-${Date.now()}`,
        hotelName: hotel.name,
        city: hotel.city,
        checkin: searchInfo.checkin,
        checkout: searchInfo.checkout,
        guests: searchInfo.guests,
        pricePerNight: hotel.price,
        nights,
        total,
        createdAt: new Date().toISOString()
      };

      bookingSummary.innerHTML = `
        <p><strong>Hotel:</strong> ${hotel.name}</p>
        <p><strong>City:</strong> ${hotel.city}</p>
        <p><strong>Check-in:</strong> ${searchInfo.checkin}</p>
        <p><strong>Check-out:</strong> ${searchInfo.checkout}</p>
        <p><strong>Guests:</strong> ${searchInfo.guests}</p>
        <p><strong>Nights:</strong> ${nights}</p>
        <p class="mt-1"><strong>Estimated total:</strong> ₹${total.toLocaleString()}</p>
        <p class="mt-2 text-xs text-slate-400">
          Note: This is a front-end demo booking only. For real payments/booking integration,
          connect to a backend (Java Spring Boot, Node.js) and a payment gateway.
        </p>
      `;
      openBookingModal();
    });
  });
}

function calculateNights(checkin, checkout) {
  const inDate = new Date(checkin);
  const outDate = new Date(checkout);
  const diffMs = outDate - inDate;
  const nights = Math.max(Math.round(diffMs / (1000 * 60 * 60 * 24)), 1);
  return nights;
}

function openBookingModal() {
  bookingModal.classList.remove("hidden");
}

function closeBookingModal() {
  bookingModal.classList.add("hidden");
  currentBooking = null;
}

confirmBookingBtn.addEventListener("click", () => {
  if (!currentBooking) return;
  const existing = JSON.parse(localStorage.getItem("tripPlannerBookings") || "[]");
  existing.push(currentBooking);
  localStorage.setItem("tripPlannerBookings", JSON.stringify(existing));
  renderBookings();
  closeBookingModal();
  alert("Booking saved locally. Show this in My Bookings for demo.");
});

cancelBookingBtn.addEventListener("click", closeBookingModal);
closeModalBtn.addEventListener("click", closeBookingModal);
bookingModal.addEventListener("click", (e) => {
  if (e.target === bookingModal) closeBookingModal();
});

// 7) MY BOOKINGS SECTION
function renderBookings() {
  const bookings = JSON.parse(localStorage.getItem("tripPlannerBookings") || "[]");
  bookingsList.innerHTML = "";

  if (bookings.length === 0) {
    noBookingsMessage.classList.remove("hidden");
    return;
  }

  noBookingsMessage.classList.add("hidden");

  bookings.forEach((b) => {
    const div = document.createElement("div");
    div.className =
      "bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 flex justify-between items-center text-xs md:text-sm";
    div.innerHTML = `
      <div>
        <div class="font-semibold">${b.hotelName}</div>
        <div class="text-slate-400">${b.city} • ${b.checkin} → ${b.checkout} • ${b.guests} guest(s)</div>
      </div>
      <div class="text-right">
        <div class="font-semibold">₹${b.total.toLocaleString()}</div>
        <div class="text-slate-400 text-[11px]">Nights: ${b.nights}</div>
      </div>
    `;
    bookingsList.appendChild(div);
  });
}

clearBookingsBtn.addEventListener("click", () => {
  if (confirm("Clear all saved demo bookings?")) {
    localStorage.removeItem("tripPlannerBookings");
    renderBookings();
  }
});

// Initial load: show no bookings
renderBookings();
