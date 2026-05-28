const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const topBtn = document.getElementById('topBtn');
const goalForm = document.getElementById('goalForm');
const goalSelect = document.getElementById('goalSelect');
const goalResult = document.getElementById('goalResult');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');
const testimonial = document.getElementById('testimonial');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');

menuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    topBtn.classList.add('show');
  } else {
    topBtn.classList.remove('show');
  }
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const suggestions = {
  emagrecer: 'Seu foco pode ser criar um plano alimentar equilibrado, com déficit calórico saudável e acompanhamento semanal.',
  massa: 'Seu foco pode ser ajustar proteínas, carboidratos e horários das refeições para favorecer o ganho de massa muscular.',
  energia: 'Seu foco pode ser melhorar a qualidade das refeições, hidratação e distribuição dos alimentos ao longo do dia.',
  habitos: 'Seu foco pode ser começar com pequenas mudanças sustentáveis, como montar pratos mais completos e planejar lanches.'
};

goalForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const selectedGoal = goalSelect.value;
  goalResult.textContent = suggestions[selectedGoal];
  goalResult.style.display = 'block';
});

const testimonials = [
  {
    text: '“Aprendi a comer melhor sem passar fome. O atendimento foi muito humano.”',
    name: 'Marcelo Aparecido'
  },
  {
    text: '“Meu plano alimentar finalmente combinou com minha rotina. Recomendo muito!”',
    name: 'Antonio Batista'
  },
  {
    text: '“Consegui melhorar minha disposição e minha relação com a comida.”',
    name: 'Simone Silva'
  }
];

let currentTestimonial = 0;

function updateTestimonial() {
  testimonial.innerHTML = `
    <p>${testimonials[currentTestimonial].text}</p>
    <h3>${testimonials[currentTestimonial].name}</h3>
  `;
}

nextBtn.addEventListener('click', () => {
  currentTestimonial = (currentTestimonial + 1) % testimonials.length;
  updateTestimonial();
});

prevBtn.addEventListener('click', () => {
  currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
  updateTestimonial();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  formMessage.textContent = `Obrigada, ${name}! Sua mensagem foi recebida. Em breve entraremos em contato.`;
  contactForm.reset();
});
