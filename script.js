/* =========================================================
   script.js - all the interactive parts of the website
   I kept the JS simple (no frameworks) so I can explain
   every line during evaluation.
   ========================================================= */

// Tanish didn't want a phone number on the website, so all orders
// go to the Tohfa Tales Instagram DMs instead.
const INSTAGRAM_DM = "https://ig.me/m/tohfatales__";

// copies text so the customer can paste it in the Instagram chat
// (Instagram links can't pre-fill a message like WhatsApp can)
function copyText(text) {
  if (navigator.clipboard) {
    return navigator.clipboard.writeText(text).catch(function () {});
  }
  return Promise.resolve();
}

/* ---------- 1. Mobile menu (hamburger) ---------- */
const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    navLinks.classList.toggle("open");
    // change icon between ☰ and ✕
    menuBtn.textContent = navLinks.classList.contains("open") ? "✕" : "☰";
  });
}

/* ---------- 2. Scroll reveal animation ---------- */
// elements with class "reveal" fade in when they come on screen
const revealItems = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target); // only animate once
    }
  });
}, { threshold: 0.15 });

revealItems.forEach(function (item) { observer.observe(item); });

/* ---------- 3. Testimonials slider (home page) ---------- */
const testimonials = document.querySelectorAll(".testimonial");
const dotsBox = document.querySelector(".dots");
let current = 0;

if (testimonials.length > 0 && dotsBox) {
  // make one dot for each testimonial
  testimonials.forEach(function (t, i) {
    const dot = document.createElement("span");
    dot.className = "dot";
    dot.addEventListener("click", function () { showTestimonial(i); });
    dotsBox.appendChild(dot);
  });

  function showTestimonial(i) {
    testimonials.forEach(function (t) { t.classList.remove("show"); });
    dotsBox.querySelectorAll(".dot").forEach(function (d) { d.classList.remove("active"); });
    testimonials[i].classList.add("show");
    dotsBox.children[i].classList.add("active");
    current = i;
  }

  showTestimonial(0);
  // auto change every 5 seconds
  setInterval(function () {
    showTestimonial((current + 1) % testimonials.length);
  }, 5000);
}

/* ---------- 4. Hamper filter buttons (hampers page) ---------- */
const filterBtns = document.querySelectorAll(".filter-btn");
const hamperCards = document.querySelectorAll(".hamper");

filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function () {
    filterBtns.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");

    const type = btn.dataset.filter;
    hamperCards.forEach(function (card) {
      if (type === "all" || card.dataset.type === type) {
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
});

/* ---------- 5. "Order" buttons open Instagram DM ---------- */
// Tohfa Tales takes orders in Instagram DMs, so instead of a cart each
// hamper has a button that copies a ready message and opens the DM.
document.querySelectorAll(".enquire-btn").forEach(function (btn) {
  btn.addEventListener("click", function () {
    const hamper = btn.dataset.hamper;
    const msg = "Hi! I saw the " + hamper + " on your website. Can you share the details?";
    copyText(msg); // copy first, while our page still has focus
    window.open(INSTAGRAM_DM, "_blank");
    btn.textContent = "Message copied ✓ paste it in the chat";
  });
});

/* ---------- 6. Gallery lightbox ---------- */
const lightbox = document.querySelector(".lightbox");
const lightboxContent = document.querySelector(".lightbox-content");

document.querySelectorAll(".gallery .photo").forEach(function (photo) {
  photo.addEventListener("click", function () {
    lightboxContent.innerHTML = "";
    lightboxContent.appendChild(photo.cloneNode(true));
    lightbox.classList.add("open");
  });
});

if (lightbox) {
  lightbox.addEventListener("click", function (e) {
    // close if user clicks the dark area or the X
    if (e.target === lightbox || e.target.classList.contains("lightbox-close")) {
      lightbox.classList.remove("open");
    }
  });
}

/* ---------- 7. FAQ accordion (contact page) ---------- */
document.querySelectorAll(".faq-q").forEach(function (q) {
  q.addEventListener("click", function () {
    const item = q.parentElement;
    item.classList.toggle("open");
    q.querySelector("span").textContent = item.classList.contains("open") ? "−" : "+";
  });
});

/* ---------- 8. Order enquiry form ---------- */
// checks the inputs, copies the order details and opens Tohfa Tales' Instagram DM
// (no server needed, which is good because GitHub Pages is static)
const form = document.getElementById("enquiry-form");

if (form) {
  // don't allow past dates for delivery
  const dateInput = document.getElementById("date");
  dateInput.min = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    let ok = true;

    const name = document.getElementById("name");
    const phone = document.getElementById("phone");
    const occasion = document.getElementById("occasion");
    const budget = document.getElementById("budget");
    const message = document.getElementById("message");

    // simple validation
    ok = check(name, name.value.trim().length >= 2) && ok;
    ok = check(phone, /^[6-9]\d{9}$/.test(phone.value.trim())) && ok; // 10 digit Indian mobile
    ok = check(occasion, occasion.value !== "") && ok;

    if (!ok) return;

    const text =
      "Hi Tohfa Tales! New hamper order from your website\n" +
      "Name: " + name.value.trim() + "\n" +
      "Phone: " + phone.value.trim() + "\n" +
      "Occasion: " + occasion.value + "\n" +
      "Budget: " + (budget.value || "Not sure") + "\n" +
      "Needed by: " + (dateInput.value || "Flexible") + "\n" +
      "Details: " + (message.value.trim() || "-");

    copyText(text); // copy first, while our page still has focus
    window.open(INSTAGRAM_DM, "_blank");
    form.reset();
    document.getElementById("form-success").style.display = "block";
  });
}

// shows or hides the red error under a field
function check(field, condition) {
  const err = field.parentElement.querySelector(".error-msg");
  if (err) err.style.display = condition ? "none" : "block";
  return condition;
}

/* ---------- 9. Footer year ---------- */
document.querySelectorAll(".year").forEach(function (el) {
  el.textContent = new Date().getFullYear();
});
