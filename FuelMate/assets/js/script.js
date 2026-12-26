"use strict";

// 1. Select DOM Elements
const toInput = document.getElementById("to");
const fuelRateInput = document.getElementById("fuelrate");
const mileageInput = document.getElementById("mileage");

const form = document.getElementById("myForm");
const errorElem = document.getElementById("error");

const priceDisplay = document.getElementById("price");
const distanceDisplay = document.getElementById("distance-display");
const totalLiterDisplay = document.getElementById("totalLiter");

const resetBtn = document.getElementById("reset");
const submitBtn = document.getElementById("submit");


// 2. Check Input Fields
const checkInputs = () => {
    const distance = Number(toInput.value);
    const fuelRate = Number(fuelRateInput.value);
    const mileage = Number(mileageInput.value);

    const isValid =
        toInput.value.trim() !== "" &&
        fuelRateInput.value.trim() !== "" &&
        mileageInput.value.trim() !== "" &&
        Number.isFinite(distance) &&
        Number.isFinite(fuelRate) &&
        Number.isFinite(mileage) &&
        distance > 0 &&
        fuelRate > 0 &&
        mileage > 0;

    submitBtn.disabled = !isValid;
};


// 3. Input Event Listeners
[toInput, fuelRateInput, mileageInput].forEach((input) => {
    input.addEventListener("input", checkInputs);
});


// 4. Backward Compatibility (HTML Inline Handlers)
window.isEmpty = checkInputs;


// 5. Form Submit Event
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Get Input Values
    const distance = Number(toInput.value);
    const fuelRate = Number(fuelRateInput.value);
    const mileage = Number(mileageInput.value);

    // Validate Inputs
    if (
        !Number.isFinite(distance) ||
        !Number.isFinite(fuelRate) ||
        !Number.isFinite(mileage) ||
        distance <= 0 ||
        fuelRate <= 0 ||
        mileage <= 0
    ) {
        errorElem.textContent =
            "Please enter valid positive numbers. Mileage cannot be zero or negative.";

        return;
    }

    // Clear Previous Errors
    errorElem.textContent = "";

    // 6. Fuel Cost Calculation
    // Formula: (Distance × Fuel Price) / Mileage

    const cost = (distance * fuelRate) / mileage;
    const roundedValue = Math.round(cost);

    // Calculate Total Fuel Required
    const fuelRequired = distance / mileage;


    // 7. Update Results
    if (distanceDisplay) {
        distanceDisplay.textContent = distance;
    }

    if (priceDisplay) {
        priceDisplay.textContent = roundedValue;
    }

    if (totalLiterDisplay) {
        totalLiterDisplay.textContent = fuelRequired.toFixed(2);
    }


    // 8. Show Result Section
    form.classList.add("active");
});


// 9. Reset Button
resetBtn.addEventListener("click", (event) => {
    event.preventDefault();

    // Clear inputs
    [toInput, fuelRateInput, mileageInput].forEach((input) => {
        input.value = "";
    });

    // Disable submit button
    submitBtn.disabled = true;

    // Clear error message
    errorElem.textContent = "";

    // Hide result section
    form.classList.remove("active");

    // Focus first input
    toInput.focus();
});

// 10. Initial Validation
checkInputs();
