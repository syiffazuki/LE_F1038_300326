// Index //
document.addEventListener("DOMContentLoaded", () => {
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const loginBtn = document.querySelector(".custom-btn");
    const card = document.querySelector(".login-card");

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showAlert(message, type = "danger") {
        const existingAlert = document.querySelector(".alert");
        if (existingAlert) existingAlert.remove();
        const alertDiv = document.createElement("div");
        alertDiv.className = `alert alert-${type} mt-3`;
        alertDiv.textContent = message;
        card.prepend(alertDiv);
        setTimeout(() => alertDiv.remove(), 3000);
    }

    loginBtn.addEventListener("click", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();

        if (!email || !password || !confirmPassword) {
            showAlert("Please fill in all fields.");
            return;
        }

        if (!isValidEmail(email)) {
            showAlert("Please enter a valid email address.");
            return;
        }

        if (password !== confirmPassword) {
            showAlert("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            showAlert("Password must be at least 6 characters.");
            return;
        }

        showAlert("Login successful!", "success");
        emailInput.value = "";
        passwordInput.value = "";
        confirmPasswordInput.value = "";
    });
});

// Home //
document.addEventListener("DOMContentLoaded", () => {
    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const currentPage = window.location.pathname.split("/").pop();

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");
        if (linkPage === currentPage) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }
    });
});

const smoothLinks = document.querySelectorAll('a[href^="#"]');
smoothLinks.forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
            targetEl.scrollIntoView({ behavior: "smooth" });
        }
    });
});

const buttons = document.querySelectorAll(".btn-custom");
buttons.forEach(btn => {
    btn.addEventListener("click", () => {
        btn.classList.add("btn-clicked");
        setTimeout(() => btn.classList.remove("btn-clicked"), 200);
    });
});

// Gallery //
document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.getElementById("demoCarousel");
    const progressBar = document.getElementById("carouselProgress");
    const thumbs = document.querySelectorAll(".thumbs img");
    const carouselInstance = new bootstrap.Carousel(carousel, { interval: 3000 });
    const totalItems = carousel.querySelectorAll(".carousel-item").length;

    function updateProgress(index) {
        const percent = ((index + 1) / totalItems) * 100;
        progressBar.style.width = percent + "%";
        thumbs.forEach((thumb, i) => {
            thumb.classList.toggle("active-thumb", i === index);
        });
    }

    carousel.addEventListener("slide.bs.carousel", (e) => {
        updateProgress(e.to);
    });

    thumbs.forEach((thumb) => {
        thumb.addEventListener("click", () => {
            const index = parseInt(thumb.getAttribute("data-slide-to"));
            carouselInstance.to(index);
        });
    });

    updateProgress(0);
});

// Booking //
document.addEventListener("DOMContentLoaded", () => {
    const bookingForm = document.getElementById("bookingForm");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const rangeInput = document.getElementById("rangeInput");
    const rangeValue = document.getElementById("rangeValue");
    const successMessage = document.getElementById("successMessage");

    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    rangeInput.addEventListener("input", () => {
        rangeValue.textContent = rangeInput.value;
    });

    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        const gender = bookingForm.gender.value;

        if (!email || !password || !confirmPassword || !gender) {
            alert("Please fill in all fields.");
            return;
        }

        if (!isValidEmail(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        if (password.length < 6) {
            alert("Password must be at least 6 characters.");
            return;
        }

        successMessage.classList.remove("d-none");
        bookingForm.reset();
        rangeValue.textContent = "1";
    });
});