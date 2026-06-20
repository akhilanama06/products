const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

async function fetchProduct() {
    if (!productId) return;

    try {
        let response = await fetch(`https://dummyjson.com/products/${productId}`);
        let product = await response.json();

        document.getElementById("product").innerHTML = `
            <div class="row g-5 align-items-center">
                <div class="col-12 col-lg-6">
                    <div class="gallery-pane">
                        <img src="${product.thumbnail}" alt="${product.title}">
                    </div>
                </div>
                <div class="col-12 col-lg-5 offset-lg-1">
                    <p class="text-muted text-uppercase fw-semibold mb-2" style="font-size: 0.85rem; letter-spacing: 1px;">
                        ${product.brand || product.category.replace('-', ' ')}
                    </p>
                    
                    <h1 class="fw-bold mb-4" style="font-size: 3rem; letter-spacing: -1px;">${product.title}</h1>
                    
                    <div class="d-flex align-items-baseline gap-3 mb-4">
                        <span class="fw-semibold" style="font-size: 2rem;">$${parseFloat(product.price).toFixed(2)}</span>
                    </div>

                    <p class="text-muted mb-5" style="font-size: 1.1rem; line-height: 1.8;">
                        ${product.description}
                    </p>
                    
                    <button class="btn btn-premium w-100 fs-5">Add to Bag</button>

                    <div class="mt-5 pt-4 border-top">
                        <ul class="list-unstyled text-muted fw-medium d-flex flex-column gap-3">
                            <li>✓ Free standard shipping</li>
                            <li>✓ 30-day return policy</li>
                            <li>✓ Secure checkout</li>
                        </ul>
                    </div>
                </div>
            </div>
        `;
    } catch (error) {
        console.error("Error loading details:", error);
    }
}

fetchProduct();