const ratingDiv = document.querySelector(".rating");
const thankYouDiv = document.querySelector(".thankyou");
const ratingText = document.querySelector(".rating-text");

const ratingsList = document.querySelector(".rating-nums");
const ratingNums = Array.from(ratingsList.children);

const submitBtn = document.querySelector(".submit");

let selectedRating = null;

/* Rating Selection */

ratingsList.addEventListener("click", (e) => {

    if (e.target.tagName !== "LI") return;

    ratingNums.forEach((rating) => {
        rating.classList.remove("active");
    });

    e.target.classList.add("active");

    selectedRating = e.target.textContent;
});

/* Submit Rating */

submitBtn.addEventListener("click", () => {

    if (!selectedRating) {
        alert("Please select a rating before submitting.");
        return;
    }

    ratingDiv.classList.add("hide");
    thankYouDiv.classList.remove("hide");

    ratingText.textContent = `You selected ${selectedRating} out of 5`;
});