// 🔍 Search functionality
const searchInput = document.querySelector(".search-input");
const searchIcon = document.querySelector(".search-icon");

searchIcon.addEventListener("click", () => {
    let value = searchInput.value;
    if (value === "") {
        alert("Please enter something to search");
    } else {
        alert("You searched for: " + value);
    }
});

// 🛒 Cart click
const cart = document.querySelector(".nav-cart");

cart.addEventListener("click", () => {
    alert("Cart feature coming soon 🛒");
});

// 📱 Mobile menu toggle (for responsiveness)
const menuBtn = document.querySelector(".panel-all");
const panelOps = document.querySelector(".panel-ops");

menuBtn.addEventListener("click", () => {
    panelOps.classList.toggle("active");
});

// 🎯 Hover effect for boxes
const boxes = document.querySelectorAll(".box");

boxes.forEach(box => {
    box.addEventListener("mouseenter", () => {
        box.style.transform = "scale(1.05)";
        box.style.transition = "0.3s";
    });

    box.addEventListener("mouseleave", () => {
        box.style.transform = "scale(1)";
    });
});