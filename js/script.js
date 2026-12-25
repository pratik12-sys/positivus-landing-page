const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector(".primary-nav");

if (menuToggle && primaryNavigation) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNavigation.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      primaryNavigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = primaryNavigation.contains(event.target);
    const clickedToggle = menuToggle.contains(event.target);

    if (!clickedInsideMenu && !clickedToggle) {
      primaryNavigation.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    }
  });
}
/* =========================================
   WORKING PROCESS ACCORDION
========================================= */

const processItems = document.querySelectorAll(".process-item");

processItems.forEach((item) => {

    const header = item.querySelector(".process-header");
    const toggle = item.querySelector(".process-toggle");

    header.addEventListener("click", () => {

        const isCurrentlyActive = item.classList.contains("active");

        // Close all accordion items
        processItems.forEach((processItem) => {

            processItem.classList.remove("active");

            const processHeader =
                processItem.querySelector(".process-header");

            const processToggle =
                processItem.querySelector(".process-toggle");

            processHeader.setAttribute("aria-expanded", "false");
            processToggle.textContent = "+";

        });

        // Open the clicked item if it was previously closed
        if (!isCurrentlyActive) {

            item.classList.add("active");

            header.setAttribute("aria-expanded", "true");
            toggle.textContent = "−";

        }

    });

});
/* ==============================
   TESTIMONIAL SLIDER
============================== */

const testimonialSlides = document.querySelectorAll(
    ".testimonial-slide"
);

const testimonialDots = document.querySelectorAll(
    ".testimonial-dot"
);

const previousButton = document.querySelector(
    "#testimonial-prev"
);

const nextButton = document.querySelector(
    "#testimonial-next"
);

let currentTestimonial = 0;

function showTestimonial(index) {
    if (testimonialSlides.length === 0) return;

    currentTestimonial =
        (index + testimonialSlides.length) %
        testimonialSlides.length;

    testimonialSlides.forEach((slide, i) => {
        slide.classList.toggle(
            "active",
            i === currentTestimonial
        );
    });

    testimonialDots.forEach((dot, i) => {
        dot.classList.toggle(
            "active",
            i === currentTestimonial
        );

        if (i === currentTestimonial) {
            dot.setAttribute("aria-current", "true");
        } else {
            dot.removeAttribute("aria-current");
        }
    });
}

if (previousButton && nextButton) {
    previousButton.addEventListener("click", () => {
        showTestimonial(currentTestimonial - 1);
    });

    nextButton.addEventListener("click", () => {
        showTestimonial(currentTestimonial + 1);
    });
}

testimonialDots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
        showTestimonial(index);
    });
});
/* ==============================
   CONTACT FORM VALIDATION
============================== */

const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.checkValidity()) {
            contactForm.reportValidity();
            return;
        }

        formFeedback.textContent =
            "Your form is valid! Message sending is not configured yet.";

        contactForm.reset();
    });
}
/* ==============================
   NEWSLETTER FORM
============================== */

const newsletterForm = document.querySelector("#newsletter-form");
const newsletterEmail = document.querySelector("#newsletter-email");
const newsletterFeedback = document.querySelector(
    "#newsletter-feedback"
);

if (newsletterForm && newsletterEmail && newsletterFeedback) {
    newsletterForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!newsletterForm.checkValidity()) {
            newsletterForm.reportValidity();
            return;
        }

        newsletterFeedback.textContent =
            "Email format is valid. Newsletter subscription is not configured yet.";

        newsletterForm.reset();
    });
}