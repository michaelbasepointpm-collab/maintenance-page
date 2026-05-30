// Basepoint navbar mobile/dropdown behavior

document.addEventListener("DOMContentLoaded", function () {
  const navLinks = document.querySelector(".nav-links");
  const menuOpenBtn = document.querySelector(".navbar .bx-menu");
  const menuCloseBtn = document.querySelector(".nav-links .bx-x");

  const projectArrow = document.querySelector(".htmlcss-arrow");
  const propertyArrow = document.querySelector(".js-arrow");
  const moreArrow = document.querySelector(".more-arrow");

  // Open mobile menu
  if (menuOpenBtn && navLinks) {
    menuOpenBtn.addEventListener("click", function () {
      navLinks.style.left = "0";
    });
  }

  // Close mobile menu
  if (menuCloseBtn && navLinks) {
    menuCloseBtn.addEventListener("click", function () {
      navLinks.style.left = "-100%";
    });
  }

  // Project Leasing dropdown
  if (projectArrow && navLinks) {
    projectArrow.addEventListener("click", function () {
      navLinks.classList.toggle("show1");
    });
  }

  // Property Management dropdown
  if (propertyArrow && navLinks) {
    propertyArrow.addEventListener("click", function () {
      navLinks.classList.toggle("show3");
    });
  }

  // More dropdown, if used later
  if (moreArrow && navLinks) {
    moreArrow.addEventListener("click", function () {
      navLinks.classList.toggle("show2");
    });
  }
});