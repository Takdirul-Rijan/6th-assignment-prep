/********************************************
 * 🌴 Display Plants in 3-Column Card Layout
 ********************************************/

// 🌴 Get All Plants
const loadAllPlants = () => {
  showSpinner(true); // show spinner
  fetch("https://openapi.programming-hero.com/api/plants")
    .then((res) => res.json())
    .then((data) => {
      showSpinner(false); // hide spinner
      const plants = data.plants;
      displayCategories(plants);
      displayPlants(plants); // show all by default
    });
};

// 🌴 Render Categories Vertically
const displayCategories = (plants) => {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";

  // Add "All Trees" button
  const allBtn = document.createElement("button");
  allBtn.innerText = "All Trees";
  allBtn.className =
    "block w-full text-center md:text-left px-4 py-3 rounded-md text-semibold text-grey-900";
  allBtn.onclick = () => {
    setActive(allBtn);
    filterWithSpinner(plants); // ✅ use spinner
  };
  container.appendChild(allBtn);

  // Unique categories
  const unique = [...new Set(plants.map((p) => p.category))];

  unique.forEach((cat) => {
    const btn = document.createElement("button");
    btn.innerText = cat;
    btn.className =
      "block w-full text-center md:text-left px-4 py-3 rounded-md text-semibold text-grey-900";
    btn.onclick = () => {
      setActive(btn);
      const filtered = plants.filter((p) => p.category === cat);
      filterWithSpinner(filtered); // ✅ use spinner
    };

    container.appendChild(btn);
  });
};

// ✅ Spinner wrapper for filtering
function filterWithSpinner(list) {
  showSpinner(true);
  setTimeout(() => {
    displayPlants(list);
    showSpinner(false);
  }, 100); // fake delay for smooth spinner
}

// 🌴 Render Plants in Card Layout
const displayPlants = (plants) => {
  const container = document.getElementById("plants-container");
  container.innerHTML = "";

  if (plants.length === 0) {
    container.innerHTML = `<p class="col-span-full text-center text-gray-600">No trees found.</p>`;
    return;
  }

  plants.forEach((plant) => {
    const card = document.createElement("div");
    card.className =
      "bg-white rounded-xl shadow p-4 flex flex-col justify-between";

    card.innerHTML = `
      <img src="${plant.image}" alt="" class="w-full h-40 object-cover rounded-lg mb-3" />
      <h3 class="font-bold text-lg mb-1 text-green-800 cursor-pointer hover:underline">
        ${plant.name}
      </h3>
      <p class="text-sm text-gray-600 mb-2">
        ${plant.description}
      </p>
      <div class="flex justify-between items-center mb-2">
        <span class="badge bg-[#DCFCE7] text-green-800 rounded-full px-3 py-1 text-sm">
          ${plant.category}
        </span>
        <span class="font-semibold">৳${plant.price}</span>
      </div>
      <button class="btn btn-success bg-green-700 rounded-3xl w-full text-white">
        Add to Cart
      </button>
    `;

    // modal open on plant name click
    card.querySelector("h3").addEventListener("click", () => {
      openModal(plant);
    });

    // ✅ add to cart button with alert
    card.querySelector("button").addEventListener("click", () => {
      const confirmed = alert(
        `${plant.name} will be added to your cart!\nPrice: ৳${plant.price}`
      );
      // ⚠️ alert() doesn’t return true/false, so we just add after OK
      addToCart(plant);
    });

    container.appendChild(card);
  });
};

// 🌴 Active Button Highlight
const setActive = (btn) => {
  const allBtns = document
    .getElementById("categories-container")
    .querySelectorAll("button");
  allBtns.forEach((b) => b.classList.remove("bg-green-700", "text-white"));
  btn.classList.add("bg-green-700", "text-white");
};

// 🌴 Modal
const openModal = (plant) => {
  const modal = document.getElementById("plant-modal");
  modal.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-black opacity-40" onclick="closeModal()"></div>
      <div class="bg-white rounded-xl shadow-lg z-10 max-w-xl w-full p-6">
        <div class="flex justify-between items-start">
          <h3 class="text-2xl font-bold text-green-800">${plant.name}</h3>
          <button class="text-gray-500" onclick="closeModal()">✖</button>
        </div>
        <img src="${plant.image}" alt="${plant.name}" class="w-full h-56 object-cover rounded-lg my-4" />
        <p class="text-gray-700 mb-3">${plant.description}</p>
        <div class="flex justify-between items-center">
          <span class="badge bg-[#DCFCE7] text-green-800 px-3 py-1">${plant.category}</span>
          <span class="font-semibold">৳${plant.price}</span>
        </div>
      </div>
    </div>
  `;
};
const closeModal = () => {
  document.getElementById("plant-modal").innerHTML = "";
};

/********************************************
 * 🛒 Simple Cart + Spinner (Beginner Friendly)
 ********************************************/

let cart = []; // store selected plants

// Add to Cart
function addToCart(plant) {
  cart.push(plant); // add plant to array
  showCart();
}

// Show Cart
function showCart() {
  const container = document.getElementById("cart-container");
  container.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    const row = document.createElement("div");
    row.className =
      "flex justify-between items-center bg-[#F0FDF4] rounded-2xl m-2 p-4";

    row.innerHTML = `
    <div class="grid grid-cols-1"><span class="my-2">${item.name}</span>
      <span class="mb-2">৳${item.price}</span ></div>
      
      <button class="text-red-500">❌</button>
    `;

    // remove button
    row.querySelector("button").onclick = () => removeFromCart(index);

    container.appendChild(row);
  });

  document.getElementById("cart-total").innerText = "৳" + total;
}

// Remove from Cart
function removeFromCart(index) {
  cart.splice(index, 1); // remove item
  showCart();
}

// Spinner Show/Hide
function showSpinner(isShow) {
  document.getElementById("spinner").style.display = isShow ? "flex" : "none";
}

// 🌴 Initial Load
loadAllPlants();
