// ===============================
// LOCALHOST CONFIGURATION
// ===============================

const API_URL = "http://localhost:3000";


// ==========================================
// ATHLETE ZONE PRODUCTS
// ==========================================

const products = [

    // ==========================================
    // BASKETBALL
    // ==========================================

    {
        id: 1,
        sport: "Basketball",
        name: "Basketball Headband",
        price: 200,
        image: "images/bband.jpg",
        description:
            "Comfortable, sweat-absorbing headband that keeps you cool and focused.",
        background: "#e9c29c"
    },

    {
        id: 2,
        sport: "Basketball",
        name: "Leg Compression Sleeve",
        price: 250,
        image: "images/leg_hoop.jpg",
        description:
            "Breathable compression sleeve for basketball players.",
        background: "#f0d5c4"
    },

    {
        id: 3,
        sport: "Basketball",
        name: "Wilson",
        price: 1500,
        image: "images/bball1.jpg",
        description:
            "Durable ball with excellent grip and reliable performance.",
        background: "#f0d5c4"
    },

    {
        id: 4,
        sport: "Basketball",
        name: "Spalding",
        price: 1056,
        image: "images/bball2.jpg",
        description:
            "Durable ball with excellent grip, control, and consistent bounce.",
        background: "#f0d5c4"
    },

    {
        id: 5,
        sport: "Basketball",
        name: "Silver Fern",
        price: 1300,
        image: "images/bball3.jpg",
        description:
            "Durable and reliable ball with great grip and smooth handling.",
        background: "#f0d5c4"
    },


    // ==========================================
    // RUNNING
    // ==========================================

    {
        id: 6,
        sport: "Running",
        name: "PUMA Nitro3",
        price: 4658,
        image: "images/wshoes1.jpg",
        description:
            "Lightweight running shoes for daily miles.",
        background: "#c9d3d8"
    },

    {
        id: 7,
        sport: "Running",
        name: "PUMA Nitro2",
        price: 4599,
        image: "images/gshoes2.jpg",
        description:
            "Breathable and cushioned footwear for smooth, comfortable runs.",
        background: "#c9d3d8"
    },

    {
        id: 8,
        sport: "Running",
        name: "ADIDAS Adizero Boston 13",
        price: 4500,
        image: "images/bshoes3.jpg",
        description:
            "Lightweight shoes designed for speed, comfort, and responsive performance.",
        background: "#c9d3d8"
    },

    {
        id: 9,
        sport: "Running",
        name: "Hydra Running Belt for Men",
        price: 852,
        image: "images/hydra.jpg",
        description:
            "Compact hydration belt for long-distance runs.",
        background: "#dce4cf"
    },

    {
        id: 10,
        sport: "Running",
        name: "Hydra Running Belt for Women",
        price: 852,
        image: "images/hydra2.jpg",
        description:
            "Compact and secure storage for your phone, keys, and small items.",
        background: "#dce4cf"
    },


    // ==========================================
    // VOLLEYBALL
    // ==========================================

    {
        id: 11,
        sport: "Volleyball",
        name: "Mikasa",
        price: 900,
        image: "images/mikasa.jpg",
        description:
            "Soft-touch volleyball for training and competition.",
        background: "#e8ddd0"
    },

    {
        id: 12,
        sport: "Volleyball",
        name: "Mikasa Turbo",
        price: 532,
        image: "images/miturbo.jpg",
        description:
            "Durable ball with excellent grip and consistent flight.",
        background: "#e8ddd0"
    },

    {
        id: 13,
        sport: "Volleyball",
        name: "White Volleyball",
        price: 150,
        image: "images/wvb.jpg",
        description:
            "Lightweight, reliable ball for training and competitive play.",
        background: "#e8ddd0"
    },

    {
        id: 14,
        sport: "Volleyball",
        name: "Volleyball Knee Pads (Buy 1 Take 1)",
        price: 899,
        image: "images/kneepad.jpg",
        description:
            "Impact-protection knee pads for court players.",
        background: "#ddd8e5"
    },


    // ==========================================
    // PICKLEBALL
    // ==========================================

    {
        id: 15,
        sport: "Pickleball",
        name: "Control Pickleball Paddle",
        price: 2999,
        image: "images/paddle.jpg",
        description:
            "Lightweight paddle designed for control and spin.",
        background: "#d9e5b9"
    },

    {
        id: 16,
        sport: "Pickleball",
        name: "Outdoor Pickleballs",
        price: 200,
        image: "images/pball.jpg",
        description:
            "Durable outdoor pickleballs for court sessions.",
        background: "#e1e6c6"
    },

];


// ==========================================
// CART
// ==========================================

let cart = JSON.parse(
    localStorage.getItem("athleteZoneCart")
) || [];


// ==========================================
// CURRENT FILTER
// ==========================================

let selectedSport = "All";


// ==========================================
// MONEY FORMAT
// ==========================================

function formatMoney(number) {

    return "₱" + number.toLocaleString("en-PH");

}


// ==========================================
// DISPLAY PRODUCTS
// ==========================================

function displayProducts() {

    const container =
        document.getElementById("productsContainer");

    const search =
        document
            .getElementById("searchInput")
            .value
            .toLowerCase();


    const filteredProducts =
        products.filter(product => {

            const matchesSport =
                selectedSport === "All" ||
                product.sport === selectedSport;


            const matchesSearch =
                (
                    product.name +
                    " " +
                    product.sport +
                    " " +
                    product.description
                )
                .toLowerCase()
                .includes(search);


            return matchesSport && matchesSearch;

        });


    if (filteredProducts.length === 0) {

        container.innerHTML = `
            <p class="no-products">
                No products found.
            </p>
        `;

        return;
    }


    container.innerHTML =
        filteredProducts.map(product => `

            <article class="product-card">

                <div
                    class="product-image"
                    style="background:${product.background}"
                >

                    <span class="product-sport">
                        ${product.sport}
                    </span>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        class="product-img"
                        onerror="this.style.display='none';"
                    >

                </div>


                <div class="product-info">

                    <h3>
                        ${product.name}
                    </h3>


                    <p class="product-description">
                        ${product.description}
                    </p>


                    <div class="price-row">

                        <span class="price">
                            ${formatMoney(product.price)}
                        </span>


                        <button
                            class="add-button"
                            onclick="addToCart(${product.id})"
                        >
                            Add to Cart
                        </button>

                    </div>

                </div>

            </article>

        `).join("");

}


// ==========================================
// ADD TO CART
// ==========================================

function addToCart(productId) {

    const existingProduct =
        cart.find(
            item => item.id === productId
        );


    if (existingProduct) {

        existingProduct.quantity++;

    } else {

        cart.push({

            id: productId,

            quantity: 1

        });

    }


    saveCart();

    displayCart();

    showToast("Added to cart ✓");

}


// ==========================================
// SAVE CART
// ==========================================

function saveCart() {

    localStorage.setItem(
        "athleteZoneCart",
        JSON.stringify(cart)
    );


    updateCartCount();

}


// ==========================================
// CART COUNT
// ==========================================

function updateCartCount() {

    const count =
        cart.reduce(
            (total, item) =>
                total + item.quantity,
            0
        );


    document.getElementById(
        "cartCount"
    ).textContent = count;

}


// ==========================================
// DISPLAY CART
// ==========================================

function displayCart() {

    const cartContainer =
        document.getElementById("cartItems");


    if (cart.length === 0) {

        cartContainer.innerHTML = `
            <div class="empty-cart">
                Your cart is empty.<br><br>
                Add sports gear to get started.
            </div>
        `;


        document.getElementById(
            "cartTotal"
        ).textContent = "₱0";


        return;

    }


    let total = 0;


    cartContainer.innerHTML =
        cart.map(item => {

            const product =
                products.find(
                    p => p.id === item.id
                );


            // If an old/invalid product ID
            // is stored in localStorage,
            // skip it safely.
            if (!product) {
                return "";
            }


            const itemTotal =
                product.price *
                item.quantity;


            total += itemTotal;


            return `

                <div class="cart-item">

                    <div
                        class="cart-item-icon"
                        style="background:${product.background}"
                    >

                        <img
                            src="${product.image}"
                            alt="${product.name}"
                        >

                    </div>


                    <div>

                        <h4>
                            ${product.name}
                        </h4>


                        <p>
                            ${product.sport}
                            ·
                            ${formatMoney(product.price)}
                        </p>


                        <div class="quantity-controls">

                            <button
                                onclick="
                                    changeQuantity(
                                        ${product.id},
                                        -1
                                    )
                                "
                            >
                                −
                            </button>


                            <strong>
                                ${item.quantity}
                            </strong>


                            <button
                                onclick="
                                    changeQuantity(
                                        ${product.id},
                                        1
                                    )
                                "
                            >
                                +
                            </button>

                        </div>

                    </div>


                    <button
                        class="remove-button"
                        onclick="
                            removeFromCart(
                                ${product.id}
                            )
                        "
                    >
                        Remove
                    </button>

                </div>

            `;

        }).join("");


    document.getElementById(
        "cartTotal"
    ).textContent = formatMoney(total);

}


// ==========================================
// CHANGE QUANTITY
// ==========================================

function changeQuantity(
    productId,
    amount
) {

    const item =
        cart.find(
            item => item.id === productId
        );


    if (!item) return;


    item.quantity += amount;


    if (item.quantity <= 0) {

        cart =
            cart.filter(
                item =>
                    item.id !== productId
            );

    }


    saveCart();

    displayCart();

}


// ==========================================
// REMOVE PRODUCT
// ==========================================

function removeFromCart(productId) {

    cart =
        cart.filter(
            item =>
                item.id !== productId
        );


    saveCart();

    displayCart();

}


// ==========================================
// OPEN CART
// ==========================================

function openCart() {

    document
        .getElementById("cartSidebar")
        .classList.add("open");


    document
        .getElementById("cartOverlay")
        .classList.add("open");

}


// ==========================================
// CLOSE CART
// ==========================================

function closeCart() {

    document
        .getElementById("cartSidebar")
        .classList.remove("open");


    document
        .getElementById("cartOverlay")
        .classList.remove("open");

}


// ==========================================
// SPORT FILTER
// ==========================================

document
    .querySelectorAll(".sport-button")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                document
                    .querySelectorAll(".sport-button")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );


                this.classList.add("active");


                selectedSport =
                    this.dataset.sport;


                document.getElementById(
                    "shopTitle"
                ).textContent =
                    selectedSport === "All"
                        ? "All Products"
                        : selectedSport + " Gear";


                displayProducts();

            }
        );

    });


// ==========================================
// SEARCH
// ==========================================

document
    .getElementById("searchInput")
    .addEventListener(
        "input",
        displayProducts
    );


// ==========================================
// CART BUTTON
// ==========================================

document
    .getElementById("cartButton")
    .addEventListener(
        "click",
        openCart
    );


// ==========================================
// CLOSE CART BUTTON
// ==========================================

document
    .getElementById("closeCart")
    .addEventListener(
        "click",
        closeCart
    );


// ==========================================
// CART OVERLAY
// ==========================================

document
    .getElementById("cartOverlay")
    .addEventListener(
        "click",
        closeCart
    );


// ==========================================
// CHECKOUT
// ==========================================

document
    .getElementById("checkoutButton")
    .addEventListener(
        "click",
        function () {

            if (cart.length === 0) {

                showToast(
                    "Your cart is empty."
                );

                return;
            }


            showToast(
                "Demo checkout only."
            );

        }
    );


// ==========================================
// TOAST
// ==========================================

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;


    toast.classList.add("show");


    setTimeout(
        () => {

            toast.classList.remove("show");

        },
        1500
    );

}


// ==========================================
// CLEAN OLD CART DATA
// ==========================================

// This removes old cart items that may have
// duplicate/old IDs from the previous version.

cart = cart.filter(item =>
    products.some(product =>
        product.id === item.id
    )
);

saveCart();


// ==========================================
// INITIALIZE
// ==========================================

displayProducts();

displayCart();

updateCartCount();