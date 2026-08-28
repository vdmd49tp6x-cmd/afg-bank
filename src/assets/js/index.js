const track = document.getElementById('track');
const prev  = document.getElementById('prev');
const next  = document.getElementById('next');

let currentIndex = 0;
const total = track.children.length;

function goTo(index) {
  currentIndex = (index + total) % total;
  track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

// Boutons manuels
next.addEventListener('click', () => goTo(currentIndex + 1));
prev.addEventListener('click', () => goTo(currentIndex - 1));

// Défilement automatique toutes les 3 secondes
let autoPlay = setInterval(() => goTo(currentIndex + 1), 3000);

// Pause quand l'utilisateur clique sur les flèches
[prev, next].forEach(btn => {
  btn.addEventListener('click', () => {
    clearInterval(autoPlay);
    autoPlay = setInterval(() => goTo(currentIndex + 1), 3000);
  });
});



function toggleSearch() {
  const dd = document.getElementById('search-dropdown');
  const icon = document.getElementById('search-icon');
  dd.classList.toggle('hidden');
  icon.classList.toggle('text-[#00AD00]');
}

// Ferme le dropdown si on clique ailleurs
document.addEventListener('click', function(e) {
  const icon = document.getElementById('search-icon');
  const dd = document.getElementById('search-dropdown');
  if (!icon.contains(e.target) && !dd.contains(e.target)) {
    dd.classList.add('hidden');
    icon.classList.remove('text-[#00AD00]');
  }
});

window.addEventListener("scroll", (event) => {

const header = document.getElementById("top-bar")
const hd = document.getElementById("main-nav")
const head = document.getElementById("head")

const offset = document.documentElement.offsetHeight
const client = document.documentElement.clientHeight
const Yoffset = window.pageYOffset

console.log(header);
console.log(hd);
const sagnol = header.innerHTML

if (Yoffset >= offset*0.2) {
  header.outerHTML = ""
  hd.style.padding = ""
  head.style.height = "h-1"
} else {
  header.innerHTML = sagnol
    hd.style.padding = "py-1"
}


});




