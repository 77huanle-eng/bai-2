/* ============================================================
   main.js — Conceit Agency Website
   Custom JavaScript: active nav, portfolio filter, smooth scroll
   ============================================================ */

/* ----------------------------------------------------------
   1. Active nav link theo scroll
   Map section id → nav href để highlight đúng menu item
---------------------------------------------------------- */
var sections = document.querySelectorAll('section[id], footer[id]');
var navLinks = document.querySelectorAll('.navbar-conceit .nav-link');
var OFFSET   = 100;

/* Mapping: section id → nav href */
var navMap = {
  'hero':        '#hero',
  'about':       '#about',
  'features':    '#about',       /* features nằm gần about, không có nav riêng */
  'portfolio':   '#portfolio',
  'testimonial': '#portfolio',
  'blog':        '#portfolio',
  'contact':     '#contact'
};

function highlightNav(href) {
  navLinks.forEach(function (link) {
    link.parentElement.classList.remove('active');
    if (link.getAttribute('href') === href) {
      link.parentElement.classList.add('active');
    }
  });
}

window.addEventListener('scroll', function () {
  var scrollY  = window.pageYOffset;
  var current  = 'hero';

  sections.forEach(function (sec) {
    if (scrollY >= sec.offsetTop - OFFSET) {
      current = sec.getAttribute('id');
    }
  });

  if (navMap[current]) highlightNav(navMap[current]);
});

/* ----------------------------------------------------------
   2. Portfolio filter buttons — toggle active class (UI only)
   Để lọc thực sự, thêm logic dựa vào data-filter + data-cat
---------------------------------------------------------- */
var filterBtns = document.querySelectorAll('.portfolio-filter .filter-btn');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    filterBtns.forEach(function (b) { b.classList.remove('active'); });
    this.classList.add('active');
  });
});

/* ----------------------------------------------------------
   3. Smooth scroll cho tất cả anchor link nội bộ (#...)
   + Đóng menu mobile khi click link
---------------------------------------------------------- */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
  anchor.addEventListener('click', function (e) {
    var href = this.getAttribute('href');
    if (href === '#') return;          /* bỏ qua link placeholder */

    var target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });

      /* Đóng navbar mobile nếu đang mở */
      var navMenu = document.getElementById('navbarMenu');
      if (navMenu && navMenu.classList.contains('show')) {
        $(navMenu).collapse('hide');   /* dùng jQuery Bootstrap API */
      }
    }
  });
});
