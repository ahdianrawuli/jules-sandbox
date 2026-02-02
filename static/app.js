document.addEventListener('DOMContentLoaded', () => {
    const menuContainer = document.getElementById('menu-container');
    const cartIcon = document.getElementById('cart-icon');
    const cartCount = document.getElementById('cart-count');
    const cartModal = document.getElementById('cart-modal');
    const closeCartBtn = document.getElementById('close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalElement = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');

    const customizeModal = document.getElementById('customize-modal');
    const closeCustomizeBtn = document.getElementById('close-customize');
    const addToCartBtn = document.getElementById('add-to-cart-btn');
    const customizeDrinkName = document.getElementById('customize-drink-name');
    const sugarSelect = document.getElementById('sugar-level');
    const iceSelect = document.getElementById('ice-level');

    let cart = [];
    let currentDrink = null;

    // Fetch Menu
    fetch('/api/menu')
        .then(response => response.json())
        .then(menu => {
            menu.forEach(drink => {
                const card = document.createElement('div');
                card.classList.add('drink-card');

                const h3 = document.createElement('h3');
                h3.textContent = drink.name;

                const pDesc = document.createElement('p');
                pDesc.textContent = drink.description;

                const pPrice = document.createElement('p');
                pPrice.textContent = `$${drink.price.toFixed(2)}`;

                const btn = document.createElement('button');
                btn.textContent = "Add to Order";
                btn.addEventListener('click', () => {
                    openCustomizeModal(drink);
                });

                card.appendChild(h3);
                card.appendChild(pDesc);
                card.appendChild(pPrice);
                card.appendChild(btn);

                menuContainer.appendChild(card);
            });
        });

    // Open Customize Modal
    function openCustomizeModal(drink) {
        currentDrink = drink;
        customizeDrinkName.textContent = `Customize: ${drink.name}`;
        customizeModal.classList.remove('hidden');
        // Reset selections
        sugarSelect.value = "100%";
        iceSelect.value = "Normal";
        document.querySelectorAll('.topping').forEach(cb => cb.checked = false);
    }

    // Close Modals
    closeCustomizeBtn.addEventListener('click', () => {
        customizeModal.classList.add('hidden');
    });

    closeCartBtn.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });

    cartIcon.addEventListener('click', () => {
        renderCart();
        cartModal.classList.remove('hidden');
    });

    // Add to Cart Logic
    addToCartBtn.addEventListener('click', () => {
        const sugar = sugarSelect.value;
        const ice = iceSelect.value;
        const toppings = Array.from(document.querySelectorAll('.topping:checked')).map(cb => cb.value);

        const toppingCost = toppings.length * 0.50;
        const finalPrice = currentDrink.price + toppingCost;

        const cartItem = {
            ...currentDrink,
            sugar,
            ice,
            toppings,
            finalPrice,
            cartId: Date.now()
        };

        cart.push(cartItem);
        updateCartCount();
        customizeModal.classList.add('hidden');
    });

    function updateCartCount() {
        cartCount.textContent = cart.length;
    }

    function renderCart() {
        cartItemsContainer.innerHTML = '';
        let total = 0;

        cart.forEach(item => {
            total += item.finalPrice;
            const itemEl = document.createElement('div');

            // Safe rendering for cart items
            const itemContent = document.createElement('div');

            const strongName = document.createElement('strong');
            strongName.textContent = item.name;

            const priceText = document.createTextNode(` ($${item.finalPrice.toFixed(2)})`);

            const br1 = document.createElement('br');

            const smallDetails = document.createElement('small');
            smallDetails.textContent = `${item.sugar} Sugar, ${item.ice} Ice`;

            const br2 = document.createElement('br');

            const smallToppings = document.createElement('small');
            smallToppings.textContent = `Toppings: ${item.toppings.length > 0 ? item.toppings.join(', ') : 'None'}`;

            itemContent.appendChild(strongName);
            itemContent.appendChild(priceText);
            itemContent.appendChild(br1);
            itemContent.appendChild(smallDetails);
            itemContent.appendChild(br2);
            itemContent.appendChild(smallToppings);

            itemEl.appendChild(itemContent);
            cartItemsContainer.appendChild(itemEl);
        });

        cartTotalElement.textContent = `Total: $${total.toFixed(2)}`;
    }

    // Checkout Logic
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
            return;
        }

        fetch('/api/order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ items: cart }),
        })
        .then(response => response.json())
        .then(data => {
            alert(data.message);
            cart = [];
            updateCartCount();
            renderCart();
            cartModal.classList.add('hidden');
        })
        .catch((error) => {
            console.error('Error:', error);
            alert("Something went wrong!");
        });
    });

    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target == customizeModal) {
            customizeModal.classList.add('hidden');
        }
        if (event.target == cartModal) {
            cartModal.classList.add('hidden');
        }
    });
});
