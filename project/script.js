document.addEventListener("DOMContentLoaded", function () {
  const boxes = document.querySelectorAll('.box');
  const profil = document.getElementById('profil');
  const competence = document.getElementById('competences');
  const projet = document.getElementById('projets');
  const contact = document.getElementById('contact');
  const index= document.getElementById('index');

  // Fonction générique pour afficher uniquement une couleur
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

  // Fonction pour tout afficher
  function showAllBoxes() {
      boxes.forEach(box => {
          box.style.transform = 'translateY(0)';
          box.style.opacity = '1';
          box.style.transition = 'transform 0.8s ease, opacity 0.8s ease';
      });

  }

  // Événements pour chaque lien
  profil.addEventListener('click', function (e) {
      e.preventDefault();
      showOnlyColor('red');
  });

  competence.addEventListener('click', function (e) {
      e.preventDefault();
      showOnlyColor('blue');
  });

  projet.addEventListener('click', function (e) {
      e.preventDefault();
      showOnlyColor('yellow');
  });

  contact.addEventListener('click', function (e) {
      e.preventDefault();
      showOnlyColor('white');
  });

  index.addEventListener('click', function (e) {
      e.preventDefault();
      showAllBoxes();
  });


  showAllBoxes();

});

let alerteTimeout;

function afficherAlerte(message, couleur = 'rouge') {
  const alerte = document.getElementById('alerte');

  // Nettoie le timeout précédent
  clearTimeout(alerteTimeout);

  // Réinitialise les classes de couleur et de visibilité
  alerte.classList.remove('visible', 'rouge', 'bleue', 'jaune', 'blanc');
  
  // Ajoute la bonne couleur
  alerte.classList.add(couleur);
  
  // Met à jour le texte et rend visible
  alerte.textContent = message;
  alerte.classList.add('visible');

  // Cache après 4 secondes
  alerteTimeout = setTimeout(() => {
    alerte.classList.remove('visible');
  }, 2500);
}

function afficherProfil() {
  // Animation pour masquer les boîtes non rouges ici...
  afficherAlerte("Trouve la boîte rouge pour accéder à mon profil", 'rouge');
}

function afficherCompetences() {
  // Animation pour masquer les boîtes non bleues ici...
  afficherAlerte("Trouve la boîte bleue pour accéder à mes compétences", 'bleue');
}

function afficherProjets() {
    // Animation pour masquer les boîtes non bleues ici...
    afficherAlerte("Trouve la boîte jaune pour accéder à mes projets", 'jaune');
  }

function afficherContact() {
    // Animation pour masquer les boîtes non bleues ici...
    afficherAlerte("Trouve la boîte blanche pour accéder à mon contact", 'blanc');
  }



  const slideSon = document.getElementById("slide-son");
  let sectionActive = ""; // pour garder en mémoire la dernière section activée
  
  // Sélecteurs des liens de navigation
  document.querySelectorAll("nav ul li a").forEach(lien => {
      lien.addEventListener("click", (e) => {
          const id = lien.getAttribute("id");
  
          // Si c’est une nouvelle section → on joue le son
          if (sectionActive !== id) {
              jouerSlide();
              sectionActive = id;
  
              // ici tu peux aussi déclencher les animations de boîtes
              // exemple : animerBoitesPour(id);
          }
      });
  });
  
  // Gestion du <h1> pour revenir à l’état initial
  const lienH1 = document.querySelector("h1 a");
  if (lienH1) {
      lienH1.addEventListener("click", () => {
          // Si ce n’est pas déjà l’état "accueil"
          if (sectionActive !== "accueil") {
              jouerSlide();
              sectionActive = "accueil";
  
              // ici tu peux aussi remettre les boîtes visibles
              // exemple : remettreToutesLesBoites();
          }
      });
  }
  
  function jouerSlide() {
      slideSon.currentTime = 0;
      slideSon.play();
  }
  

 


