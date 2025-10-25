     // DOM Content Loaded with Loader
document.addEventListener('DOMContentLoaded', function() {
    // Show page loader initially
    showPageLoader();
    
    // Update cart count
    updateCartCount();
    
    // Show skeleton loader for products
    showProductSkeleton();
    
    // Fetch products from API with loader
    fetchProducts();
    
    // Set up event listeners
    document.getElementById('category-filter').addEventListener('change', filterProducts);
    document.getElementById('price-range').addEventListener('input', filterProducts);
    document.getElementById('search-input').addEventListener('input', filterProducts);
    
    // Hide page loader after a minimum time (for better UX)
    setTimeout(() => {
        hidePageLoader();
    }, 1000);
});

// Updated fetchProducts function with loader
async function fetchProducts() {
    try {
        showProgressBar();
        const response = await fetch('https://fakestoreapi.com/products');
        allProducts = await response.json();
        
        // Simulate network delay for demo (remove in production)
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Hide loader and display products
        hideProgressBar();
        displayProducts(allProducts);
    } catch (error) {
        console.error('Error fetching products:', error);
        hideProgressBar();
        document.getElementById('products-container').innerHTML = 
            '<div class="col-12 text-center"><div class="alert alert-danger">Failed to load products. Please try again later.</div></div>';
    }
}

// Updated addToCart function with loader
function addToCart(productId) {
    const product = allProducts.find(p => p.id == productId);
    if (!product) return;
    
    // Show loading state on button
    const addButton = document.querySelector(`.add-to-cart[data-id="${productId}"]`);
    const originalText = showButtonLoader(addButton);
    
    setTimeout(() => {
        // Check if product already in cart
        const existingItem = cart.find(item => item.id == productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }
        
        // Update localStorage
        localStorage.setItem('cart', JSON.stringify(cart));
        
        // Update cart count
        updateCartCount();
        
        // Hide button loader
        hideButtonLoader(addButton, originalText);
        
        // Show success message
        showToast(`${product.title} added to cart!`);
    }, 500);
}

// Updated filterProducts function with loader
function filterProducts() {
    const category = document.getElementById('category-filter').value;
    const maxPrice = document.getElementById('price-range').value;
    const searchTerm = document.getElementById('search-input').value.toLowerCase();
    
    // Update price range display
    document.getElementById('price-value').textContent = `0 - ${maxPrice}`;
    
    // Show skeleton loader during filtering
    showProductSkeleton();
    
    // Simulate filtering delay (remove in production)
    setTimeout(() => {
        const filteredProducts = allProducts.filter(product => {
            const matchesCategory = category === 'all' || product.category === category;
            const matchesPrice = product.price <= parseFloat(maxPrice);
            const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                    product.description.toLowerCase().includes(searchTerm);
            
            return matchesCategory && matchesPrice && matchesSearch;
        });
        
        displayProducts(filteredProducts);
    }, 500);
}    

     // Global variables
        let allProducts = [];
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Update cart count
            updateCartCount();
            
            // Fetch products from API
            fetchProducts();
            
            // Set up event listeners
            document.getElementById('category-filter').addEventListener('change', filterProducts);
            document.getElementById('price-range').addEventListener('input', filterProducts);
            document.getElementById('search-input').addEventListener('input', filterProducts);
        });

        // Fetch products from API
        async function fetchProducts() {
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                allProducts = await response.json();
                
                // Hide loader and display products
                document.getElementById('products-loader').style.display = 'none';
                displayProducts(allProducts);
            } catch (error) {
                console.error('Error fetching products:', error);
                document.getElementById('products-loader').innerHTML = 
                    '<div class="alert alert-danger">Failed to load products. Please try again later.</div>';
            }
        }

        // Display products in the grid
        function displayProducts(products) {
            const container = document.getElementById('products-container');
            container.innerHTML = '';
            
            if (products.length === 0) {
                container.innerHTML = '<div class="col-12 text-center"><p>No products found matching your criteria.</p></div>';
                return;
            }
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'col-md-6 col-lg-4 mb-4';
                productCard.innerHTML = `
                    <div class="card product-card h-100">
                        <img src="${product.image}" class="card-img-top product-image" alt="${product.title}">
                        <div class="card-body d-flex flex-column">
                            <h5 class="card-title">${product.title.substring(0, 50)}...</h5>
                            <p class="card-text flex-grow-1">${product.description.substring(0, 100)}...</p>
                            <div class="mt-auto">
                                <p class="price-tag fs-4">$${product.price}</p>
                                <div class="d-grid gap-2 d-md-flex justify-content-md-between">
                                    <button class="btn btn-outline-primary view-details" data-id="${product.id}">
                                        <i class="fas fa-eye me-1"></i>Details
                                    </button>
                                    <button class="btn btn-primary add-to-cart" data-id="${product.id}">
                                        <i class="fas fa-cart-plus me-1"></i>Add to Cart
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                `;
                container.appendChild(productCard);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.view-details').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-id');
                    showProductDetails(productId);
                });
            });
            
            document.querySelectorAll('.add-to-cart').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-id');
                    addToCart(productId);
                });
            });
        }

        // Filter products based on category, price and search
        function filterProducts() {
            const category = document.getElementById('category-filter').value;
            const maxPrice = document.getElementById('price-range').value;
            const searchTerm = document.getElementById('search-input').value.toLowerCase();
            
            // Update price range display
            document.getElementById('price-value').textContent = `0 - ${maxPrice}`;
            
            const filteredProducts = allProducts.filter(product => {
                const matchesCategory = category === 'all' || product.category === category;
                const matchesPrice = product.price <= parseFloat(maxPrice);
                const matchesSearch = product.title.toLowerCase().includes(searchTerm) || 
                                     product.description.toLowerCase().includes(searchTerm);
                
                return matchesCategory && matchesPrice && matchesSearch;
            });
            
            displayProducts(filteredProducts);
        }

        // Show product details in modal
        function showProductDetails(productId) {
            const product = allProducts.find(p => p.id == productId);
            if (!product) return;
            
            document.getElementById('modal-product-title').textContent = product.title;
            document.getElementById('modal-product-name').textContent = product.title;
            document.getElementById('modal-product-price').textContent = `$${product.price}`;
            document.getElementById('modal-product-description').textContent = product.description;
            document.getElementById('modal-product-image').src = product.image;
            
            // Set up add to cart button in modal
            document.getElementById('modal-add-to-cart').setAttribute('data-id', product.id);
            document.getElementById('modal-add-to-cart').onclick = function() {
                addToCart(product.id);
                // Close modal after adding to cart
                const modal = bootstrap.Modal.getInstance(document.getElementById('productModal'));
                modal.hide();
            };
            
            // Show modal
            const productModal = new bootstrap.Modal(document.getElementById('productModal'));
            productModal.show();
        }

        // Add product to cart
        function addToCart(productId) {
            const product = allProducts.find(p => p.id == productId);
            if (!product) return;
            
            // Check if product already in cart
            const existingItem = cart.find(item => item.id == productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    title: product.title,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            // Update localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update cart count
            updateCartCount();
            
            // Show success message
            showToast(`${product.title} added to cart!`);
        }

        // Update cart count in navbar
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cart-count').textContent = totalItems;
        }

        // Show toast notification
        function showToast(message) {
            // Create toast element
            const toast = document.createElement('div');
            toast.className = 'toast align-items-center text-white bg-success border-0 position-fixed bottom-0 end-0 m-3';
            toast.setAttribute('role', 'alert');
            toast.innerHTML = `
                <div class="d-flex">
                    <div class="toast-body">
                        ${message}
                    </div>
                    <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
                </div>
            `;
            
            document.body.appendChild(toast);
            
            // Initialize and show toast
            const bsToast = new bootstrap.Toast(toast);
            bsToast.show();
            
            // Remove toast from DOM after it's hidden
            toast.addEventListener('hidden.bs.toast', function() {
                document.body.removeChild(toast);
            });
        }