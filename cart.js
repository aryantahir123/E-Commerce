        // Global variables
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Update cart count
            updateCartCount();
            
            // Display cart items
            displayCartItems();
        });

        // Update cart count in navbar
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cart-count').textContent = totalItems;
        }

        // Display cart items
        function displayCartItems() {
            const cartContent = document.getElementById('cart-content');
            
            if (cart.length === 0) {
                cartContent.innerHTML = `
                    <div class="empty-cart">
                        <div class="empty-cart-icon">
                            <i class="fas fa-shopping-cart"></i>
                        </div>
                        <h3>Your cart is empty</h3>
                        <p class="text-muted">Browse our products and add items to your cart</p>
                        <a href="index.html" class="btn btn-primary mt-3">Continue Shopping</a>
                    </div>
                `;
                return;
            }
            
            let cartHTML = `
                <div class="row">
                    <div class="col-lg-8">
            `;
            
            // Add each cart item
            cart.forEach(item => {
                cartHTML += `
                    <div class="cart-item" data-id="${item.id}">
                        <div class="row align-items-center">
                            <div class="col-md-2">
                                <img src="${item.image}" class="cart-item-image" alt="${item.title}">
                            </div>
                            <div class="col-md-4">
                                <h5 class="mb-1">${item.title}</h5>
                                <p class="price-tag mb-0">$${item.price}</p>
                            </div>
                            <div class="col-md-3">
                                <div class="quantity-control">
                                    <button class="quantity-btn decrease-quantity" data-id="${item.id}">
                                        <i class="fas fa-minus"></i>
                                    </button>
                                    <span class="quantity-display">${item.quantity}</span>
                                    <button class="quantity-btn increase-quantity" data-id="${item.id}">
                                        <i class="fas fa-plus"></i>
                                    </button>
                                </div>
                            </div>
                            <div class="col-md-2 text-center">
                                <p class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                            <div class="col-md-1 text-end">
                                <button class="delete-btn remove-item" data-id="${item.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                `;
            });
            
            // Calculate total
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            
            cartHTML += `
                    </div>
                    <div class="col-lg-4">
                        <div class="cart-summary">
                            <h3 class="mb-4">Order Summary</h3>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Subtotal:</span>
                                <span>$${total.toFixed(2)}</span>
                            </div>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Shipping:</span>
                                <span>$5.00</span>
                            </div>
                            <div class="d-flex justify-content-between mb-2">
                                <span>Tax:</span>
                                <span>$${(total * 0.1).toFixed(2)}</span>
                            </div>
                            <hr>
                            <div class="d-flex justify-content-between mb-4">
                                <strong>Total:</strong>
                                <strong class="price-tag">$${(total + 5 + (total * 0.1)).toFixed(2)}</strong>
                            </div>
                            <div class="d-grid">
                                <a href="checkout.html" class="btn btn-primary btn-lg">Proceed to Checkout</a>
                            </div>
                            <div class="text-center mt-3">
                                <a href="index.html" class="text-muted">Continue Shopping</a>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            cartContent.innerHTML = cartHTML;
            
            // Add event listeners
            document.querySelectorAll('.increase-quantity').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-id');
                    updateQuantity(productId, 1);
                });
            });
            
            document.querySelectorAll('.decrease-quantity').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-id');
                    updateQuantity(productId, -1);
                });
            });
            
            document.querySelectorAll('.remove-item').forEach(button => {
                button.addEventListener('click', function() {
                    const productId = this.getAttribute('data-id');
                    removeFromCart(productId);
                });
            });
        }

        // Update item quantity
        function updateQuantity(productId, change) {
            const itemIndex = cart.findIndex(item => item.id == productId);
            
            if (itemIndex !== -1) {
                cart[itemIndex].quantity += change;
                
                // Remove item if quantity becomes 0
                if (cart[itemIndex].quantity <= 0) {
                    cart.splice(itemIndex, 1);
                }
                
                // Update localStorage
                localStorage.setItem('cart', JSON.stringify(cart));
                
                // Update display
                updateCartCount();
                displayCartItems();
            }
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id != productId);
            
            // Update localStorage
            localStorage.setItem('cart', JSON.stringify(cart));
            
            // Update display
            updateCartCount();
            displayCartItems();
            
            // Show notification
            showToast('Item removed from cart');
        }

        // Show toast notification
        function showToast(message) {
            // Create toast element
            const toast = document.createElement('div');
            toast.className = 'toast align-items-center text-white bg-danger border-0 position-fixed bottom-0 end-0 m-3';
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