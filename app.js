/******************************************************
 * Green Earth — Interactive Page (Beginner Friendly)
 * ----------------------------------------------------
 * This file:
 *  - Holds the PLANTS and CATEGORIES data locally
 *  - Renders category buttons (left)
 *  - Renders plant cards (middle)
 *  - Opens a modal when you click a plant name
 *  - Manages a simple cart with total price (right)
 *  - Shows a loading spinner while "loading" (simulated)
 *
 * Tools/Libs used: Plain JavaScript + DaisyUI components
 ******************************************************/

/* ---------------------------
   1) ======= DATA ============
   We can't call the API here, so we copy the data
   you gave and keep it inside JS variables.
----------------------------*/

// All categories (exactly as you provided)
const CATEGORIES_DATA = [
  {
    id: 1,
    category_name: "Fruit Tree",
    small_description:
      "Trees that bear edible fruits like mango, guava, and jackfruit.",
  },
  {
    id: 2,
    category_name: "Flowering Tree",
    small_description: "Trees grown for their beautiful and fragrant flowers.",
  },
  {
    id: 3,
    category_name: "Shade Tree",
    small_description: "Large trees providing cool shade and shelter.",
  },
  {
    id: 4,
    category_name: "Medicinal Tree",
    small_description: "Trees valued for their healing and herbal properties.",
  },
  {
    id: 5,
    category_name: "Timber Tree",
    small_description: "Trees cultivated for strong, valuable wood.",
  },
  {
    id: 6,
    category_name: "Evergreen Tree",
    small_description: "Trees that remain green throughout the year.",
  },
  {
    id: 7,
    category_name: "Ornamental Plant",
    small_description:
      "Plants grown for decorative purposes indoors or outdoors.",
  },
  {
    id: 8,
    category_name: "Bamboo",
    small_description: "Fast-growing versatile plants with woody stems.",
  },
  {
    id: 9,
    category_name: "Climber",
    small_description: "Plants that grow by climbing on supports.",
  },
  {
    id: 10,
    category_name: "Aquatic Plant",
    small_description: "Plants that grow in or near water bodies.",
  },
];

// All plants (exactly as you provided)
const PLANTS_DATA = [
  {
    id: 1,
    image: "https://i.ibb.co.com/cSQdg7tf/mango-min.jpg",
    name: "Mango Tree",
    description:
      "A fast-growing tropical tree that produces delicious, juicy mangoes during summer. Its dense green canopy offers shade, while its sweet fruits are rich in vitamins and minerals.",
    category: "Fruit Tree",
    price: 500,
  },
  {
    id: 2,
    image: "https://i.ibb.co.com/WNbbx3rn/guava-min.jpg",
    name: "Guava Tree",
    description:
      "A hardy fruit tree that grows in various climates, yielding guavas packed with Vitamin C. Its low maintenance nature makes it a favorite for home gardens.",
    category: "Fruit Tree",
    price: 350,
  },
  {
    id: 3,
    image: "https://i.ibb.co.com/xt98PwZq/jackfruit-min.jpg",
    name: "Jackfruit Tree",
    description:
      "A large tropical tree that bears the world’s biggest fruit, the jackfruit. Its sweet and aromatic flesh is both nutritious and filling, and the tree itself provides generous shade.",
    category: "Fruit Tree",
    price: 800,
  },
  {
    id: 4,
    image: "https://i.ibb.co.com/1YzsVWjm/Gulmohar-min.jpg",
    name: "Gulmohar",
    description:
      "Known as the ‘Flame of the Forest’, this tree bursts into a vibrant display of red flowers every summer. Perfect for beautifying avenues and gardens.",
    category: "Flowering Tree",
    price: 400,
  },
  {
    id: 5,
    image: "https://i.ibb.co.com/qY8qS7YN/champa-min.jpg",
    name: "Champa",
    description:
      "A fragrant flowering tree that adorns gardens with its delicate white blossoms. Widely cherished in traditional rituals and perfumery.",
    category: "Flowering Tree",
    price: 300,
  },
  {
    id: 6,
    image: "https://i.ibb.co.com/MxPrt83c/Krishnachura-min.jpg",
    name: "Krishnachura",
    description:
      "A striking ornamental tree famous for its brilliant orange-red blossoms. Its wide canopy adds a festive charm to parks and roadsides.",
    category: "Flowering Tree",
    price: 450,
  },
  {
    id: 7,
    image: "https://i.ibb.co.com/FkH6MRhR/banyan-min.jpg",
    name: "Banyan Tree",
    description:
      "A majestic shade tree with a vast canopy and iconic aerial roots. Revered in many cultures, it offers shelter to countless birds and animals.",
    category: "Shade Tree",
    price: 1200,
  },
  {
    id: 8,
    image: "https://i.ibb.co.com/CKXhH7nP/neem-min.jpg",
    name: "Neem Tree",
    description:
      "A medicinal shade tree with powerful insect-repelling properties. Its leaves, bark, and seeds are widely used in traditional remedies.",
    category: "Shade Tree",
    price: 600,
  },
  {
    id: 9,
    image: "https://i.ibb.co.com/svQdDjS8/rain-min.jpg",
    name: "Rain Tree",
    description:
      "A fast-growing tree with umbrella-like canopy and soft pink flowers. Perfect for roadside planting to provide cool shade.",
    category: "Shade Tree",
    price: 900,
  },
  {
    id: 10,
    image: "https://i.ibb.co.com/50K7Cgv/amla-min.jpg",
    name: "Amla Tree",
    description:
      "A small to medium tree producing fruits rich in Vitamin C and antioxidants. Its fruits are used in Ayurvedic tonics for boosting immunity.",
    category: "Medicinal Tree",
    price: 550,
  },
  {
    id: 11,
    image: "https://i.ibb.co.com/MxSDCxV4/arjun-min.jpg",
    name: "Arjun Tree",
    description:
      "A sturdy tree with bark known for its heart-strengthening properties. Valued in herbal medicine for cardiovascular health.",
    category: "Medicinal Tree",
    price: 700,
  },
  {
    id: 12,
    image: "https://i.ibb.co.com/pB68Sz1g/bael-min.jpg",
    name: "Bael Tree",
    description:
      "A fruit tree whose pulp is used as a natural coolant and digestive aid. The fragrant flowers also attract bees and butterflies.",
    category: "Medicinal Tree",
    price: 500,
  },
  {
    id: 13,
    image: "https://i.ibb.co.com/391CtLWD/teak-min.jpg",
    name: "Teak",
    description:
      "A high-value hardwood tree known for its durability and resistance to termites. Widely used in luxury furniture and shipbuilding.",
    category: "Timber Tree",
    price: 2000,
  },
  {
    id: 14,
    image: "https://i.ibb.co.com/QvGgW8Fb/mahogony-min.jpg",
    name: "Mahogany",
    description:
      "A premium timber tree producing richly colored, strong wood. Favored for fine furniture and interior paneling.",
    category: "Timber Tree",
    price: 2500,
  },
  {
    id: 15,
    image: "https://i.ibb.co.com/Lz6BSq4Z/sal-min.jpg",
    name: "Sal Tree",
    description:
      "A tall hardwood tree producing extremely strong timber. Used extensively in heavy construction and railway sleepers.",
    category: "Timber Tree",
    price: 1800,
  },
  {
    id: 16,
    image: "https://i.ibb.co.com/fdYphDNS/pine-min.jpg",
    name: "Pine",
    description:
      "An evergreen tree with needle-like leaves and fragrant resin. Commonly used for timber, paper production, and landscaping.",
    category: "Evergreen Tree",
    price: 1500,
  },
  {
    id: 17,
    image: "https://i.ibb.co.com/YTJjYcGX/cypress-min.jpg",
    name: "Cypress",
    description:
      "A tall, dense evergreen tree often planted for privacy screens. Its wood is resistant to decay and pests.",
    category: "Evergreen Tree",
    price: 1300,
  },
  {
    id: 18,
    image: "https://i.ibb.co.com/xSL9M8tg/fir-min.jpg",
    name: "Fir",
    description:
      "A conical evergreen tree ideal for ornamental gardens. Its wood is also used in light construction and paper making.",
    category: "Evergreen Tree",
    price: 1400,
  },
  {
    id: 19,
    image: "https://i.ibb.co.com/x8gt87ks/bonsai-min.jpg",
    name: "Bonsai",
    description:
      "An artfully grown miniature tree cultivated in pots. Represents patience, harmony, and a connection to nature.",
    category: "Ornamental Plant",
    price: 800,
  },
  {
    id: 20,
    image: "https://i.ibb.co.com/Y79mHSng/areca-palm-min.jpg",
    name: "Areca Palm",
    description:
      "An elegant indoor palm that purifies air and adds tropical charm. Low maintenance and perfect for home interiors.",
    category: "Ornamental Plant",
    price: 600,
  },
  {
    id: 21,
    image: "https://i.ibb.co.com/8gqbH5LC/fan-palm-min.jpg",
    name: "Fan Palm",
    description:
      "A decorative palm with large, fan-shaped leaves. Suitable for both indoor decoration and garden landscapes.",
    category: "Ornamental Plant",
    price: 900,
  },
  {
    id: 22,
    image: "https://i.ibb.co.com/xqFD0WyS/golden-bamboo-min.jpg",
    name: "Golden Bamboo",
    description:
      "A fast-growing bamboo variety with golden-yellow stems. Perfect for privacy hedges and eco-friendly construction.",
    category: "Bamboo",
    price: 700,
  },
  {
    id: 23,
    image: "https://i.ibb.co.com/BKZ52h3q/black-bamboo-min.jpg",
    name: "Black Bamboo",
    description:
      "An exotic bamboo variety with striking black stems. Often used for ornamental purposes and furniture making.",
    category: "Bamboo",
    price: 900,
  },
  {
    id: 24,
    image: "https://i.ibb.co.com/FL3c30KJ/giant-bamboo-min.jpg",
    name: "Giant Bamboo",
    description:
      "The tallest bamboo species, producing strong, thick stems. Useful for building materials and garden landscaping.",
    category: "Bamboo",
    price: 1200,
  },
  {
    id: 25,
    image: "https://i.ibb.co.com/svtZJ7nw/money-plant-min.jpg",
    name: "Money Plant",
    description:
      "A popular indoor climber believed to bring prosperity. Thrives easily in soil or water with minimal care.",
    category: "Climber",
    price: 350,
  },
  {
    id: 26,
    image: "https://i.ibb.co.com/Ngzp0tkJ/Bougainvillea-min.jpg",
    name: "Bougainvillea",
    description:
      "A vibrant flowering climber with pink, purple, or red blooms. Perfect for covering fences and garden walls.",
    category: "Climber",
    price: 400,
  },
  {
    id: 27,
    image: "https://i.ibb.co.com/4ZrDBFHC/passion-flower-min.jpg",
    name: "Passion Flower",
    description:
      "An ornamental and medicinal climber with striking flowers. Known for attracting pollinators like bees and butterflies.",
    category: "Climber",
    price: 500,
  },
  {
    id: 28,
    image: "https://i.ibb.co.com/VWNQPDMR/water-lily-min.jpg",
    name: "Water Lily",
    description:
      "A floating aquatic plant with large leaves and stunning blooms. Adds beauty to ponds while supporting aquatic life.",
    category: "Aquatic Plant",
    price: 300,
  },
  {
    id: 29,
    image: "https://i.ibb.co.com/4g4J0Tkj/lotus-min.jpg",
    name: "Lotus",
    description:
      "A sacred aquatic plant with beautiful pink or white flowers. Symbolizes purity and grows in still, shallow water.",
    category: "Aquatic Plant",
    price: 450,
  },
  {
    id: 30,
    image: "https://i.ibb.co.com/0jLycYdv/Water-Hyacinth-min.jpg",
    name: "Water Hyacinth",
    description:
      "A floating plant with violet flowers that provide shade to aquatic creatures. Known for rapid growth in ponds.",
    category: "Aquatic Plant",
    price: 250,
  },
];

/* ---------------------------
   2) ====== HELPERS ==========
----------------------------*/

/** Shorten long text for card description */
function truncate(text, limit = 110) {
  if (!text) return "";
  return text.length > limit ? text.slice(0, limit) + "..." : text;
}

/** Show or hide the loading spinner and the cards grid */
function manageSpinner(show) {
  const spinner = document.getElementById("spinner");
  const cards = document.getElementById("cards-container");

  if (show) {
    spinner.classList.remove("hidden");
    cards.classList.add("hidden");
  } else {
    spinner.classList.add("hidden");
    cards.classList.remove("hidden");
  }
}

/** Remove "active" style from all category buttons */
function removeActiveFromCategories() {
  const btns = document.querySelectorAll(".category-btn");
  btns.forEach((btn) => {
    btn.classList.remove("bg-green-700", "text-white");
    btn.classList.add("btn-ghost");
  });
}

/** Find the category name by id (e.g., 1 -> "Fruit Tree") */
function getCategoryNameById(id) {
  const found = CATEGORIES_DATA.find((c) => c.id === id);
  return found ? found.category_name : "";
}

/* ---------------------------
   3) ====== RENDER UI ========
----------------------------*/

/** Render the left-side category list dynamically */
function renderCategories() {
  const container = document.getElementById("category-list");
  container.innerHTML = "";

  // "All Trees" button (default)
  const allBtn = document.createElement("button");
  allBtn.id = "cat-btn-all";
  allBtn.className =
    "category-btn btn btn-ghost w-full md:justify-start rounded-lg";
  allBtn.textContent = "All Trees";
  allBtn.onclick = () => loadPlantsByCategory("all");
  container.appendChild(allBtn);

  // Add each category button
  for (const cat of CATEGORIES_DATA) {
    const btn = document.createElement("button");
    btn.id = `cat-btn-${cat.id}`;
    btn.className =
      "category-btn btn btn-ghost w-full md:justify-start rounded-lg";
    btn.innerHTML = `
      <div class="flex items-start gap-2">
        <span>${cat.category_name}</span>
      </div>
    `;
    btn.onclick = () => loadPlantsByCategory(cat.id);
    container.appendChild(btn);
  }
}

/** Render the plant cards grid (middle) */
function renderCards(plants = []) {
  const cardsContainer = document.getElementById("cards-container");
  cardsContainer.innerHTML = "";

  // If no plants match the filter, show a friendly message
  if (!plants.length) {
    cardsContainer.innerHTML = `
      <div class="col-span-full text-center bg-white p-10 rounded-2xl">
        <img class="mx-auto mb-4 w-16 opacity-70" src="https://cdn-icons-png.flaticon.com/512/748/748151.png" alt="No data" />
        <p class="text-gray-600">No trees found for this category.</p>
      </div>
    `;
    return;
  }

  // Create a card for each plant
  for (const plant of plants) {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl shadow-sm border border-gray-100";

    card.innerHTML = `
      <figure class="h-40 bg-gray-100 rounded-t-2xl overflow-hidden">
        <img
          class="w-full h-full object-cover"
          src="${plant.image}"
          alt="${plant.name}"
          onerror="this.style.display='none'"
        />
      </figure>

      <div class="p-4 space-y-3">
        <!-- Clicking the name opens the modal -->
        <h3
          class="font-semibold text-lg hover:underline cursor-pointer"
          onclick="openPlantModal(${plant.id})"
          title="Click to see details"
        >
          ${plant.name}
        </h3>

        <p class="text-sm text-gray-600">
          ${truncate(plant.description)}
        </p>

        <div class="flex items-center justify-between">
          <span class="badge badge-success badge-outline">${
            plant.category
          }</span>
          <span class="font-semibold">৳${plant.price}</span>
        </div>

        <button class="btn btn-success w-full text-white"
                onclick="addToCart(${plant.id})">
          Add to Cart
        </button>
      </div>
    `;

    cardsContainer.appendChild(card);
  }
}

/** Render the cart list (right) and update total */
function renderCart() {
  const list = document.getElementById("cart-list");
  const totalEl = document.getElementById("cart-total");
  list.innerHTML = "";

  // Calculate total price
  let total = 0;

  // When cart is empty, show a hint
  const ids = Object.keys(CART);
  if (!ids.length) {
    list.innerHTML = `<li class="text-sm text-gray-500">Your cart is empty.</li>`;
    totalEl.textContent = "৳0";
    return;
  }

  // Show each item in the cart
  for (const id of ids) {
    const item = CART[id]; // { id, name, price, qty }
    const itemTotal = item.price * item.qty;
    total += itemTotal;

    const li = document.createElement("li");
    li.className =
      "flex items-center justify-between bg-[#f7faf7] rounded-lg px-3 py-2";

    li.innerHTML = `
      <div>
        <div class="font-semibold">${item.name}</div>
        <div class="text-sm text-gray-600">৳${item.price} × ${item.qty}</div>
      </div>
      <button class="text-gray-500 hover:text-red-600"
              title="Remove from cart"
              onclick="removeFromCart(${item.id})">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;

    list.appendChild(li);
  }

  totalEl.textContent = `৳${total}`;
}

/* ---------------------------
   4) ====== LOGIC FLOW =======
----------------------------*/

/** Global in-memory cart (very simple)
 *  Structure:
 *  CART[id] = { id, name, price, qty }
 */
const CART = {};

/** Load plants for a given category
 *  catId can be:
 *   - "all" (string) -> show all plants
 *   - number (1..10) -> filter by category id
 */
function loadPlantsByCategory(catId) {
  // 1) Show spinner (simulate a real network call)
  manageSpinner(true);

  // 2) Visually mark the active category button
  removeActiveFromCategories();
  const activeBtn =
    catId === "all"
      ? document.getElementById("cat-btn-all")
      : document.getElementById(`cat-btn-${catId}`);
  if (activeBtn) {
    activeBtn.classList.remove("btn-ghost");
    activeBtn.classList.add("bg-green-700", "text-white");
  }

  // 3) Get the correct list of plants
  //    setTimeout(...) is used only to simulate "loading"
  setTimeout(() => {
    let plantsToShow = [];

    if (catId === "all") {
      // show every plant
      plantsToShow = PLANTS_DATA;
    } else {
      // convert ID to category name, then filter
      const catName = getCategoryNameById(Number(catId));
      plantsToShow = PLANTS_DATA.filter((p) => p.category === catName);
    }

    // 4) Render cards and hide spinner
    renderCards(plantsToShow);
    manageSpinner(false);
  }, 500); // 0.5s fake loading for nicer UX
}

/** Add a plant to the cart (if already exists, increase qty) */
function addToCart(plantId) {
  const plant = PLANTS_DATA.find((p) => p.id === plantId);
  if (!plant) return;

  // If not in cart, create it with qty 1; otherwise increase qty
  if (!CART[plantId]) {
    CART[plantId] = {
      id: plant.id,
      name: plant.name,
      price: plant.price,
      qty: 1,
    };
  } else {
    CART[plantId].qty += 1;
  }

  renderCart();
}

/** Remove a plant entirely from the cart */
function removeFromCart(plantId) {
  delete CART[plantId];
  renderCart();
}

/** Open the modal with full details of the clicked plant */
function openPlantModal(plantId) {
  const plant = PLANTS_DATA.find((p) => p.id === plantId);
  if (!plant) return;

  const modalBox = document.getElementById("modal-content");
  modalBox.innerHTML = `
    <h3 class="text-2xl font-bold mb-3">${plant.name}</h3>
    <img class="w-full h-56 object-cover rounded-lg mb-4"
         src="${plant.image}" alt="${plant.name}"
         onerror="this.style.display='none'"/>
    <p class="mb-2 text-sm text-gray-600"><span class="badge badge-success badge-outline">${plant.category}</span></p>
    <p class="mb-2">${plant.description}</p>
    <p class="font-semibold">Price: ৳${plant.price}</p>
  `;

  document.getElementById("plant_modal").showModal();
}

/* ---------------------------
   5) ====== PAGE BOOT ========
----------------------------*/

/** Handle the donation form (simple demo only) */
function setupDonationForm() {
  const form = document.getElementById("donation-form");
  const msg = document.getElementById("donation-message");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop page refresh

    const name = document.getElementById("donor-name").value.trim();
    const email = document.getElementById("donor-email").value.trim();
    const count = document.getElementById("donor-count").value;

    // A small friendly message
    msg.textContent = `Thank you, ${name}! We will plant ${count} tree(s) and email a receipt to ${email}. 🌱`;
    form.reset();
  });
}

/** Put current year in the footer */
function setYear() {
  const y = new Date().getFullYear();
  const el = document.getElementById("year");
  if (el) el.textContent = y;
}

/** Initialize everything on page load */
function init() {
  setYear();
  renderCategories(); // build the category buttons
  loadPlantsByCategory("all"); // default: show all
  renderCart(); // draw empty cart
  setupDonationForm(); // enable donation form
}

// Kick it off!
init();
