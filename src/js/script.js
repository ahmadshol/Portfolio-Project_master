//hamburger

const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll(".nav-link");


hamburger.addEventListener('click', function() {
    hamburger.classList.toggle('hamburger-active');
    navMenu.classList.toggle('hidden');
});

// Navbar fix
window.onscroll = function() {
    const header = document.querySelector('header');
    const fixedNav = header.offsetTop;
    const toTop = document.querySelector('#to-top')

    if(window.pageYOffset > fixedNav) {
        header.classList.add('navbar-fixed');
        toTop.classList.remove('hidden');
        toTop.classList.add('flex');
    } else {
        header.classList.remove('navbar-fixed');
        toTop.classList.remove('flex');
        toTop.classList.add('hidden');
    }
}

// hamburger click hidden

window.addEventListener('click', function(e) {
    if(e.target !=hamburger && e.target !=navMenu) {
    hamburger.classList.remove('hamburger-active');
    navMenu.classList.add('hidden');
    }
});

// darkmode
const darkToggle = document.querySelector('#dark-toggle');
const html = document.querySelector('html');

darkToggle.addEventListener('click', function() {
  if (darkToggle.checked) {
    html.classList.add('dark');
    localStorage.theme = 'dark';
} else {
    html.classList.remove('dark');
    localStorage.theme = 'light';
  }
});

// posisi toggle sesuai tema
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    darkToggle.checked = true;
} else {
    darkToggle.checked = false;
}

// nav active
document.addEventListener("DOMContentLoaded", function () {
  function updateActiveLink() {
    const currentHash = window.location.hash || "#home";

    navLinks.forEach(link => {
      if (link.getAttribute("href") === currentHash) {
        link.classList.add("text-primary", "border-b-2", "border-primary");
      } else {
        link.classList.remove("text-primary", "border-b-2", "border-primary");
      }
    });
  }

  // Update saat pertama kali
  updateActiveLink();

  // Update saat hash berubah (klik menu atau langsung masuk via URL)
  window.addEventListener("hashchange", updateActiveLink);
});