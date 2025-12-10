// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const menuIcon = mobileMenuToggle.querySelector('.menu-icon');
const closeIcon = mobileMenuToggle.querySelector('.close-icon');

mobileMenuToggle.addEventListener('click', function() {
    mobileMenu.classList.toggle('hidden');
    menuIcon.classList.toggle('hidden');
    closeIcon.classList.toggle('hidden');
});

// Close mobile menu when clicking on a link
const mobileLinks = document.querySelectorAll('.nav-link-mobile');
mobileLinks.forEach(link => {
    link.addEventListener('click', function() {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
    });
});

// Smooth scroll for navigation links
const navLinks = document.querySelectorAll('a[href^="#"]');
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerOffset = 80;
            const elementPosition = targetSection.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Contact Form Handling
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    let isSubmitting=false;

contactForm.addEventListener('submit', async function (e) {
    e.preventDefault();
    const submitBtn = contactForm.querySelector('button[type="submit"]');
submitBtn.disabled = true;

    // Get form data
    const formData = {
        full_name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        service:document.getElementById('service').value,
        message: document.getElementById('message').value
    };

    try {
        const response = await fetch("http://127.0.0.1:5000/api/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        });
        const result = await response.json();   
        if (response.ok) {
            alert(result.message ?? "Your message has been received!");
            contactForm.reset();
        } else {
            alert("Error submitting form. Please try again.");
        }
    } catch (error) {
        console.error("Error:", error);
        alert("Server not responding. Please check backend connection.");
    } finally {
                submitBtn.disabled=false;
                isSubmitting=false;
}
   
});
}

// Add active state to navigation links on scroll
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const scrollPosition = window.pageYOffset + 100;

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            // Remove active class from all links
           
            
            // Add active class to current section link
           
        }
    });
});

// Add transition to header
//header.style.transition = 'transform 0.3s ease-in-out';
// -------- Panel Toggle Logic --------
function togglePanel(selector, show) {
  const el = document.querySelector(selector);
  if (!el) return;

  if (show === undefined) {
    el.classList.toggle("hidden");
  } else {
    el.classList.toggle("hidden", !show);
  }
}

// Open panel when clicking Login / Get Started
document.querySelectorAll("[data-target]").forEach(btn => {
  btn.addEventListener("click", function(e) {
    e.preventDefault();

    const target = this.getAttribute("data-target");

    // Close all panels first
    document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));

    // Show selected panel
    togglePanel(target, true);
  });
});

// Close panel when clicking on X
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("close-btn")) {
    const panel = e.target.closest(".panel");
    panel.classList.add("hidden");
  }
});

// Clicking outside should close panels
document.addEventListener("click", function(e) {
  if (!e.target.closest(".panel") && !e.target.closest("[data-target]")) {
    document.querySelectorAll(".panel").forEach(p => p.classList.add("hidden"));
  }
});
// FOOTER ACCORDION
const footerColumns = document.querySelectorAll(".footer-column");

footerColumns.forEach(column => {
    const title = column.querySelector(".footer-title");
    if (title) {
        title.addEventListener("click", () => {
            column.classList.toggle("active");
        });
    }
});
document.querySelectorAll('.footer-title').forEach(title => {
  title.addEventListener('click', () => {
    title.parentElement.classList.toggle('active');
  });
});