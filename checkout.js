   // Global variables
        let cart = JSON.parse(localStorage.getItem('cart')) || [];

        // DOM Content Loaded
        document.addEventListener('DOMContentLoaded', function() {
            // Update cart count
            updateCartCount();
            
            // Display order summary
            displayOrderSummary();
            
            // Set up event listeners
            document.getElementById('place-order-btn').addEventListener('click', placeOrder);
            
            // Payment method selection
            document.querySelectorAll('input[name="paymentMethod"]').forEach(radio => {
                radio.addEventListener('change', function() {
                    togglePaymentForm(this.value);
                });
            });
        });

        // Update cart count in navbar
        function updateCartCount() {
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            document.getElementById('cart-count').textContent = totalItems;
        }

        // Display order summary
        function displayOrderSummary() {
            const orderItems = document.getElementById('order-items');
            
            if (cart.length === 0) {
                orderItems.innerHTML = '<p class="text-muted">Your cart is empty</p>';
                return;
            }
            
            let orderHTML = '';
            
            // Add each order item
            cart.forEach(item => {
                orderHTML += `
                    <div class="order-item">
                        <div class="d-flex align-items-center">
                            <img src="${item.image}" class="order-item-image me-3" alt="${item.title}">
                            <div>
                                <h6 class="mb-0">${item.title}</h6>
                                <small class="text-muted">Qty: ${item.quantity}</small>
                            </div>
                        </div>
                        <span class="fw-bold">$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `;
            });
            
            orderItems.innerHTML = orderHTML;
            
            // Calculate totals
            const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            const tax = subtotal * 0.1;
            const total = subtotal + 5 + tax;
            
            document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
            document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
            document.getElementById('total').textContent = `$${total.toFixed(2)}`;
        }

        // Toggle payment form based on selected method
        function togglePaymentForm(method) {
            const creditCardForm = document.getElementById('credit-card-form');
            
            if (method === 'credit' || method === 'debit') {
                creditCardForm.style.display = 'block';
            } else {
                creditCardForm.style.display = 'none';
            }
        }

        // Place order
        function placeOrder() {
            // Validate form
            const shippingForm = document.getElementById('shipping-form');
            if (!shippingForm.checkValidity()) {
                shippingForm.reportValidity();
                return;
            }
            
            // Check if cart is empty
            if (cart.length === 0) {
                alert('Your cart is empty. Please add items to your cart before placing an order.');
                return;
            }
            
            // Collect order data
            const orderData = {
                customer: {
                    firstName: document.getElementById('firstName').value,
                    lastName: document.getElementById('lastName').value,
                    email: document.getElementById('email').value,
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    state: document.getElementById('state').value,
                    zipCode: document.getElementById('zipCode').value
                },
                payment: {
                    method: document.querySelector('input[name="paymentMethod"]:checked').value
                },
                items: cart,
                orderDate: new Date().toISOString(),
                orderId: 'ORD-' + Math.floor(Math.random() * 1000000)
            };
            
            // Save order to localStorage
            const orders = JSON.parse(localStorage.getItem('orders')) || [];
            orders.push(orderData);
            localStorage.setItem('orders', JSON.stringify(orders));
            
            // Clear cart
            localStorage.removeItem('cart');
            cart = [];
            
            // Show success message
            document.getElementById('success-message').style.display = 'block';
            document.getElementById('checkout-content').style.display = 'none';
            
            // Update cart count
            updateCartCount();
            
            // Redirect to home page after 3 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        }