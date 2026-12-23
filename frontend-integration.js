
const API_URL = "http://127.0.0.1:8000";

const anonymousUserId = "guest_201";

// LOAD PRODUCTS
async function loadProductsFromBackend() {

    const response = await fetch(
        `${API_URL}/api/products`
    );

    if (!response.ok) {
        throw new Error("Could not load products");
    }

    return response.json();
}


// SAVE USER INTERESTS
async function sendInterestsToBackend(interests) {

    const response = await fetch(
        `${API_URL}/api/users/${anonymousUserId}/interests`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                interests
            })
        }
    );

    if (!response.ok) {
        throw new Error("Could not save interests");
    }

    return response.json();
}


// GET RECOMMENDATIONS
async function getRecommendationsFromBackend() {

    const response = await fetch(
        `${API_URL}/api/recommendations/${anonymousUserId}?limit=5`
    );

    if (!response.ok) {
        throw new Error("Could not get recommendations");
    }

    return response.json();
}


// RECORD USER INTERACTION
async function recordProductInteraction(
    productId,
    action = "save"
) {

    const response = await fetch(
        `${API_URL}/api/interactions`,
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                user_id: anonymousUserId,
                product_id: productId,
                interaction_type: action
            })
        }
    );

    if (!response.ok) {
        throw new Error("Could not record interaction");
    }

    return response.json();
}
