// ================================
// Elements
// ================================

const predictBtn = document.getElementById("predictBtn");
const loadingSection = document.getElementById("loadingSection");
const resultSection = document.getElementById("resultSection");

// Hide sections on page load
loadingSection.style.display = "none";
resultSection.style.display = "none";

// ================================
// Predict Button
// ================================

predictBtn.addEventListener("click", function () {

    // Get Values
    let area = Number(document.getElementById("area").value);
    let bedrooms = Number(document.getElementById("bedrooms").value);
    let bathrooms = Number(document.getElementById("bathrooms").value);
    let floors = Number(document.getElementById("floors").value);
    let parking = document.getElementById("parking").value;
    let age = Number(document.getElementById("age").value);
    let city = document.getElementById("city").value;
    let property = document.getElementById("property").value;

    // Validation
    if (
        area <= 0 ||
        bedrooms <= 0 ||
        bathrooms <= 0 ||
        floors <= 0 ||
        age < 0 ||
        parking === ""
    ) {
        alert("Please fill all the details correctly.");
        return;
    }

    // ================================
    // Price Calculation
    // ================================

    let rate = 5000;

    switch (city) {
        case "Mumbai":
            rate = 18000;
            break;

        case "Delhi":
            rate = 12000;
            break;

        case "Bangalore":
            rate = 10000;
            break;

        case "Hyderabad":
            rate = 9000;
            break;

        case "Lucknow":
            rate = 6500;
            break;
    }

    let price = area * rate;

    price += bedrooms * 500000;
    price += bathrooms * 300000;
    price += floors * 200000;

    if (parking === "Yes") {
        price += 400000;
    }

    price -= age * 10000;

    switch (property) {
        case "Villa":
            price += 3000000;
            break;

        case "Bungalow":
            price += 5000000;
            break;

        case "Duplex":
            price += 2000000;
            break;
    }

    // Safety check
    if (price < 0) {
        price = 0;
    }

    // EMI & Price/Sq.ft
    let emi = Math.round(price / 180);
    let sqft = Math.round(price / area);

    // ================================
    // Show Loading
    // ================================

    resultSection.style.display = "none";
    loadingSection.style.display = "block";

    loadingSection.scrollIntoView({
        behavior: "smooth"
    });

    // ================================
    // Show Result After 2 Seconds
    // ================================

    setTimeout(function () {

        loadingSection.style.display = "none";
        resultSection.style.display = "block";

        document.getElementById("price").innerHTML =
            "₹ " + price.toLocaleString("en-IN");

        document.getElementById("emi").innerHTML =
            "₹ " + emi.toLocaleString("en-IN");

        document.getElementById("sqft").innerHTML =
            "₹ " + sqft.toLocaleString("en-IN");

        resultSection.scrollIntoView({
            behavior: "smooth"
        });

    }, 2000);

});