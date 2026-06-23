const header = document.querySelector("header");
const menuButton = document.querySelector(".hamburger-icon");
const navLink = document.querySelector(".nav-links");
const navIcon = document.getElementById("nav-icon");
const navLinkItems = document.querySelectorAll(".nav-links-item");

let showMenu = false;

function closeNav() {
  setTimeout(() => {
    showMenu = false;
    navLink.classList.remove("show-nav-links");
    changeIcon();
  }, 200);
}

function headerColor() {
  window.scrollY >= 10 || showMenu
    ? header.classList.add("scroll-header")
    : header.classList.remove("scroll-header");
}

function changeIcon() {
  showMenu
    ? navIcon.setAttribute("src", "assets/x.svg")
    : navIcon.setAttribute("src", "assets/hamburger.svg");
}

function toggleMenu() {
  menuButton.addEventListener("click", () => {
    navLink.classList.toggle("show-nav-links");
    showMenu = !showMenu;
    headerColor();
    changeIcon();
  });
}

toggleMenu();
window.addEventListener("scroll", headerColor);
navLink.addEventListener("click", closeNav);

// Lightbox / Zoom imagens
const lightbox = document.getElementById('lightbox');
const lightboxImage = lightbox ? lightbox.querySelector('img') : null;
const lightboxClose = lightbox ? lightbox.querySelector('.lightbox-close') : null;

function openLightbox(src, alt){
  if(!lightbox || !lightboxImage) return;
  // se existir atributo data-full, usá-lo para mostrar versão em tamanho real
  const full = src;
  lightboxImage.src = full;
  lightboxImage.alt = alt || '';
  lightbox.classList.add('open');
  lightbox.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  if(!lightbox || !lightboxImage) return;
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden','true');
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

document.addEventListener('click', function(e){
  const btn = e.target.closest && e.target.closest('.zoom-btn');
  if(btn){
    const li = btn.closest('.project');
    if(!li) return;
    const img = li.querySelector('img.project-thumb');
    if(img) openLightbox(img.src, img.alt);
  }
});

if(lightbox){
  lightbox.addEventListener('click', function(e){
    if(e.target === lightbox || e.target === lightboxClose) closeLightbox();
  });
}

document.addEventListener('keydown', function(e){
  if(e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) closeLightbox();
});
