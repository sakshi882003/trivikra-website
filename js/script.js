// ==== NAV Scroll
window.addEventListener("scroll", function () {
  const navbar = document.querySelector(".navbar");
  const logo = document.querySelector(".nav-logo");

  const whiteLogo = "/assets/LOGO white.png"; // top logo
  const darkLogo = "/assets/logo.png";  // scroll logo (tumhara png)

  if (window.scrollY > 60) {
    navbar.classList.add("scrolled");
    logo.src = darkLogo;
  } else {
    navbar.classList.remove("scrolled");
    logo.src = whiteLogo;
  }
});


// === Enroll Process 

document.addEventListener("DOMContentLoaded", function () {

  const steps = document.querySelectorAll(".steps-list li");
  const contents = document.querySelectorAll(".enrolment-section .content-box");
  const activeLine = document.querySelector(".steps-active");

  const indicatorMove = 56;

  function updateUI(index) {
    steps.forEach(step => step.classList.remove("active"));
    contents.forEach(content => content.classList.remove("active"));

    steps[index].classList.add("active");
    contents[index].classList.add("active");

    activeLine.style.transform = `translateY(${index * indicatorMove}px)`;
  }

  steps.forEach(step => {
    step.addEventListener("click", () => {
      updateUI(Number(step.dataset.step));
    });
  });

});



// ====== Form submit to Google 
(function setupForms() {

  const scriptURL = 'https://script.google.com/macros/s/AKfycbyGY8d_G4yY0ddfHi1Maq4D3gf_DFBFbWNpYcvJiAr-Bo67BVpkJNcppeTGzDa9x5YC/exec';

  function attachFormHandler(formEl, endpoint) {
    if (!formEl) return;

    formEl.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData = new FormData(formEl);

      fetch(endpoint, {
        method: 'POST',
        body: formData
      })
      .then(res => res.text())
      .then(() => {
        alert('Form submitted successfully!');
        formEl.reset();
      })
      .catch(() => {
        alert('Something went wrong. Please try again!');
      });
    });
  }

  // Existing forms
  attachFormHandler(document.getElementById('enquiryForm'), scriptURL);

  // ✅ Book Call Modal Form
  attachFormHandler(document.getElementById('bookCallForm'), scriptURL);

})();




// Wending Machine
const counters = document.querySelectorAll(".counter");

const runCounter = (counter) => {
  const target = +counter.getAttribute("data-target");
  let current = 0;
  const speed = 40; // lower = faster

  const update = () => {
    const increment = Math.ceil(target / 30);
    current += increment;

    if (current < target) {
      counter.innerText = current + "+";
      setTimeout(update, speed);
    } else {
      counter.innerText = target + "+";
    }
  };

  update();
};

// Run animation when section enters viewport
const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        runCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 }
);

counters.forEach(counter => observer.observe(counter));



// ==== Image Change ui training
const buttons = document.querySelectorAll('.accordion-button');
  const image = document.getElementById('accordionImage');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const newImage = button.getAttribute('data-image');
      if (!newImage) return;

      image.classList.remove('fade-in');
      image.src = newImage;

      image.onload = () => {
        image.classList.add('fade-in');
      };
    });
  });


  

  // ====== Accordien js
  document.querySelectorAll(".accordion-button").forEach(btn => {
  btn.addEventListener("click", function () {
    document.querySelectorAll(".module-card").forEach(c => c.classList.remove("module-card--active"));
    this.closest(".module-card").classList.add("module-card--active");
  });
});



// pointer 
const cursor = document.getElementById("cursor");
let x, y, targetX, targetY;

// STEP 1: Capture mouse instantly
document.addEventListener("mousemove", e => {
  targetX = e.clientX;
  targetY = e.clientY;
});

// STEP 2: SNAP ON FIRST MOVE (important)
document.addEventListener("mousemove", function init() {
  x = targetX;
  y = targetY;
  cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  document.removeEventListener("mousemove", init);
});

// STEP 3: Smooth follow
function animate() {
  if (targetX !== undefined && targetY !== undefined) {
    x += (targetX - x) * 0.2;
    y += (targetY - y) * 0.2;
    cursor.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
  }
  requestAnimationFrame(animate);
}

animate();










