let allProducts = [];
let activeCategory = "all"; // Tracks the custom dropdown value

async function fetchInitialData() {
    try {
        let productsResponse = await fetch("https://dummyjson.com/products?limit=30");
        let productsData = await productsResponse.json();
        allProducts = productsData.products;
        displayProducts(allProducts);

        let categoriesResponse = await fetch("https://dummyjson.com/products/categories");
        let categoriesData = await categoriesResponse.json();
        populateCategories(categoriesData);
        setupEventListeners();
    } catch (error) {
        console.error("Error loading data:", error);
    }
}

function populateCategories(categories) {
    const list = document.getElementById("category-dropdown-list");

    categories.forEach(function(cat) {
        let div = document.createElement("div");
        div.className = "dropdown-item-custom text-capitalize";

        div.dataset.value = cat.slug || cat;
        div.textContent = cat.name ? cat.name.replace('-', ' ') : cat.replace('-', ' ');

        list.appendChild(div);
    });

    setupCustomDropdown();
}

function setupCustomDropdown() {
    const btn = document.getElementById("category-dropdown-btn");
    const list = document.getElementById("category-dropdown-list");
    const btnText = document.getElementById("category-selected-text");

    // Open/close the menu when the button is clicked
    btn.addEventListener("click", function(e) {
        e.stopPropagation(); // Prevents click from bubbling up
        list.classList.toggle("show");
    });

    // Handle selecting an item from the custom list
    list.addEventListener("click", function(e) {
        if (e.target.classList.contains("dropdown-item-custom")) {
            activeCategory = e.target.dataset.value;
            btnText.textContent = e.target.textContent;
            list.classList.remove("show"); // Close it after they select something
            triggerSearchAndFilter();
        }
    });

    // Close the dropdown if the user clicks anywhere else on the screen
    document.addEventListener("click", function(e) {
        if (!e.target.closest('.position-relative')) {
            list.classList.remove("show");
        }
    });
}

function setupEventListeners() {
    const searchBtn = document.getElementById("search-btn");
    const searchInput = document.getElementById("search-input");

    searchBtn.addEventListener("click", triggerSearchAndFilter);

    searchInput.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            triggerSearchAndFilter();
        }
    });
}

async function triggerSearchAndFilter() {
    let searchTerm = document.getElementById("search-input").value.toLowerCase();
    let apiUrl = "https://dummyjson.com/products?limit=30";

    // Use our activeCategory tracker instead of a native <select>
    if (activeCategory !== "all") {
        apiUrl = `https://dummyjson.com/products/category/${activeCategory}`;
    }

    try {
        let response = await fetch(apiUrl);
        let data = await response.json();

        let finalFilteredList = data.products.filter(function(product) {
            return product.title.toLowerCase().includes(searchTerm) ||
                product.description.toLowerCase().includes(searchTerm);
        });

        displayProducts(finalFilteredList);
    } catch (error) {
        console.error("Filter error:", error);
    }
}

function displayProducts(productsList) {
    let template = document.getElementById("products-template");
    let container = document.getElementById("products");
    container.innerHTML = "";

    if (productsList.length === 0) {
        container.innerHTML = `<div class="col-12 text-center py-5 text-muted">No products found.</div>`;
        return;
    }

    productsList.forEach(function(product) {
        let clone = template.content.cloneNode(true);

        clone.querySelector(".title").textContent = product.title;
        clone.querySelector(".description").textContent = product.description;
        clone.querySelector(".image").src = product.thumbnail;
        clone.querySelector(".price").textContent = `$${parseFloat(product.price).toFixed(2)}`;

        let clickableCard = clone.querySelector(".premium-card");
        clickableCard.addEventListener("click", function() {
            window.location.href = `detailes.html?id=${product.id}`;
        });

        container.appendChild(clone);
    });
}

fetchInitialData();