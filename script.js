document.addEventListener("DOMContentLoaded", function () {
  const boxes = document.querySelectorAll('.box');

  // Fonction pour animer une boîte
  function animerBox(box) {
      box.style.transform = 'translateY(0)';
      box.style.opacity = '1';
      box.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
  }

  // Masquer toutes les boîtes au départ
  boxes.forEach(box => {
      box.style.transform = 'translateY(100px)';
      box.style.opacity = '0';
  });

  // IntersectionObserver pour animer les boîtes au scroll
  const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
          if (entry.isIntersecting) {
              animerBox(entry.target);
              observer.unobserve(entry.target); // stop observing after animation
          }
      });
  }, {
      threshold: 0.1 // la boîte est visible à 10%
  });

  boxes.forEach(box => {
      observer.observe(box);
  });

  // Le reste de ton code pour clics sur les sections
  const profil = document.getElementById('profil');
  const competence = document.getElementById('competences');
  const projet = document.getElementById('projets');
  const contact = document.getElementById('contact');
  const index = document.getElementById('index');

  function showOnlyColor(colorClass) {
      boxes.forEach(box => {
          if (box.classList.contains(colorClass)) {
              box.style.transform = 'translateY(0)';
              box.style.opacity = '1';
          } else {
              box.style.transform = 'translateY(200px)';
              box.style.opacity = '0';
          }
          box.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
      });      
  }

  function showAllBoxes() {
      boxes.forEach(box => {
          box.style.transform = 'translateY(0)';
          box.style.opacity = '1';
          box.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
      });
  }

  profil.addEventListener('click', e => { e.preventDefault(); showOnlyColor('red'); });
  competence.addEventListener('click', e => { e.preventDefault(); showOnlyColor('blue'); });
  projet.addEventListener('click', e => { e.preventDefault(); showOnlyColor('yellow'); });
  contact.addEventListener('click', e => { e.preventDefault(); showOnlyColor('white'); });
  index.addEventListener('click', e => { e.preventDefault(); showAllBoxes(); });
});
