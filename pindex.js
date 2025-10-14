let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let currentIndex = 0;
let interval;

// Função para mostrar o slide atual
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
  currentIndex = index;
}

// Próximo slide
function nextSlide() {
  let nextIndex = (currentIndex + 1) % slides.length;
  showSlide(nextIndex);
}

// Slide anterior
function prevSlide() {
  let prevIndex = (currentIndex - 1 + slides.length) % slides.length;
  showSlide(prevIndex);
}

// Troca automática
function startAutoSlide() {
  interval = setInterval(nextSlide, 4000);
}

// Parar ao interagir
function stopAutoSlide() {
  clearInterval(interval);
}

// Eventos dos botões
document.querySelector(".next").addEventListener("click", () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});

// Eventos dos dots
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    stopAutoSlide();
    showSlide(i);
    startAutoSlide();
  });
});

// Iniciar
showSlide(currentIndex);
startAutoSlide();
