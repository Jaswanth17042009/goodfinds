
const products = [
    {
        name: "Wireless Headphones",
        category: "Tech",
        price: 2499,
        emoji: "🎧",
        tags: ["Tech", "Music"]
    },
    {
        name: "Creative Habit Book",
        category: "Books",
        price: 399,
        emoji: "📚",
        tags: ["Books", "Lifestyle"]
    },
    {
        name: "Minimal Desk Lamp",
        category: "Home",
        price: 1299,
        emoji: "💡",
        tags: ["Home", "Tech"]
    },
    {
        name: "Fitness Band",
        category: "Fitness",
        price: 1899,
        emoji: "⌚",
        tags: ["Fitness", "Tech"]
    },
    {
        name: "Travel Bottle",
        category: "Home",
        price: 699,
        emoji: "🥤",
        tags: ["Home", "Fitness"]
    },
    {
        name: "Bluetooth Speaker",
        category: "Tech",
        price: 1599,
        emoji: "🔊",
        tags: ["Tech", "Music"]
    }
];

const interests = [
    "Tech",
    "Books",
    "Home",
    "Fitness",
    "Music",
    "Lifestyle"
];

let selectedInterests = [];
let currentCategory = "All";

function renderProducts() {

    const search = document
        .getElementById("search")
        .value.toLowerCase();

    let filtered = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(search) ||
            product.category.toLowerCase().includes(search);

        const matchesCategory =
            currentCategory === "All" ||
            product.category === currentCategory;

        return matchesSearch && matchesCategory;
    });

    // Personalised product ranking
    filtered.sort((a, b) => {
        return scoreProduct(b) - scoreProduct(a);
    });

    const container = document.getElementById("products");

    container.innerHTML = "";

    filtered.forEach(product => {

        container.innerHTML += `
            <div class="product">

                <div class="product-image">
                    ${product.emoji}
                </div>

                <h3>${product.name}</h3>

                <p>Category: ${product.category}</p>

                <p>₹${product.price}</p>

                <button onclick="saveProduct('${product.name}')">
                    Save for later
                </button>

            </div>
        `;
    });
}

function scoreProduct(product) {

    return product.tags.filter(tag =>
        selectedInterests.includes(tag)
    ).length;
}

function setCategory(category) {

    currentCategory = category;
    renderProducts();

}

function saveProduct(name) {

    alert(name + " saved to your wishlist!");

}

function openInterests() {

    const modal = document.getElementById("interestModal");
    const options = document.getElementById("interestOptions");

    options.innerHTML = "";

    interests.forEach(interest => {

        const button = document.createElement("button");

        button.textContent = interest;
        button.className = "interest";

        if (selectedInterests.includes(interest)) {
            button.classList.add("selected");
        }

        button.onclick = () => {

            if (selectedInterests.includes(interest)) {

                selectedInterests =
                    selectedInterests.filter(i => i !== interest);

                button.classList.remove("selected");

            } else {

                selectedInterests.push(interest);
                button.classList.add("selected");

            }
        };

        options.appendChild(button);

    });

    modal.style.display = "flex";

}

function closeInterests() {

    document.getElementById("interestModal")
        .style.display = "none";

}

function saveInterests() {

    if (selectedInterests.length < 3) {

        alert("Please select at least 3 interests.");
        return;

    }

    closeInterests();
    renderProducts();

    alert("Your recommendations are personalised!");

}

// Display products when website loads
renderProducts();
