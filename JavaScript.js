const form = document.querySelector("#contact-form");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

// ✅ Formspree endpoint (replace this with your real link)
const FORM_ENDPOINT = "https://formspree.io/f/mjggvvvg";

const messageContainer = document.createElement("div");
messageContainer.style.marginTop = "10px";
form.appendChild(messageContainer);

const spinner = document.createElement("div");
spinner.style.display = "none";
spinner.style.border = "4px solid #00edf5";
spinner.style.borderTop = "4px solid transparent";
spinner.style.borderRadius = "50%";
spinner.style.width = "30px";
spinner.style.height = "30px";
spinner.style.margin = "10px auto";
spinner.style.animation = "spin 1s linear infinite";
form.appendChild(spinner);

const style = document.createElement("style");
style.textContent = `
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;
document.head.appendChild(style);

function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    messageContainer.textContent = "";
    messageContainer.style.color = "";

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    if (!name || !email || !message) {
        messageContainer.textContent = "⚠️ Please fill out all fields.";
        messageContainer.style.color = "#ff5c5c";
        return;
    }

    if (!isValidEmail(email)) {
        messageContainer.textContent = "⚠️ Please enter a valid email address.";
        messageContainer.style.color = "#ff5c5c";
        return;
    }

    spinner.style.display = "block";

    try {
        const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({ name, email, message })
        });

        spinner.style.display = "none";

        if (response.ok) {
            messageContainer.textContent = "✅ Message sent successfully!";
            messageContainer.style.color = "#00edf5";
            form.reset();
        } else {
            messageContainer.textContent = "⚠️ Something went wrong. Please try again.";
            messageContainer.style.color = "#ff5c5c";
        }
    } catch (err) {
        spinner.style.display = "none";
        messageContainer.textContent = "⚠️ Network error. Please try again.";
        messageContainer.style.color = "#ff5c5c";
    }
});

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section");

navLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href");
        document.querySelector(targetId).scrollIntoView({
            behavior: "smooth"
        });
    });
});

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${current}`) {
            link.classList.add("active");
        }
    });
});

let i = 0;
const txt = 'Hello, my name is Zaina Qadan.';
const speed = 50;

function typeWriter() {
    if (i < txt.length) {
        document.getElementById("intro-text").textContent += txt.charAt(i);
        i++;
        setTimeout(typeWriter, speed);
    }
}

window.onload = typeWriter;

const heading = document.querySelector("#intro h1");
heading.addEventListener("mouseover", () => {
    heading.style.textShadow = "0 0 20px #00edf5";
});

heading.addEventListener("mouseout", () => {
    heading.style.textShadow = "none";
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.classList.add("fade-in");
    observer.observe(section);
});

document.querySelector(".scroll-button").addEventListener("click", () => {
    const aboutSection = document.getElementById("about");
    aboutSection.scrollIntoView({ behavior: "smooth" });

    setTimeout(() => {
        aboutSection.style.opacity = 1;
        aboutSection.style.transform = "translateY(0)";
    }, 400);
});

// ---------------------------
// PROJECT CAROUSEL
// ---------------------------

const track = document.querySelector(".carousel-track");
const slides = Array.from(document.querySelectorAll(".carousel-slide"));
const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");
const dotsContainer = document.querySelector(".carousel-dots");

let currentIndex = 0;

// Create dots based on number of slides
slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = "carousel-dot";
    dot.setAttribute("aria-label", `Go to project ${idx + 1}`);
    if (idx === 0) dot.classList.add("active");
    dotsContainer.appendChild(dot);
});

const dots = Array.from(document.querySelectorAll(".carousel-dot"));

function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach(d => d.classList.remove("active"));
    if (dots[currentIndex]) dots[currentIndex].classList.add("active");
}

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    updateCarousel();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateCarousel();
});

dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
        currentIndex = idx;
        updateCarousel();
    });
});
