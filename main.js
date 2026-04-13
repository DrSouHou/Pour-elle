document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. GESTION DE LA DISPARITION DE L'INTERFACE (PHASE 2) ---
    const fakeBouquet = document.getElementById('fake-bouquet');
    const mainUi = document.getElementById('main-ui');
    const flowerScene = document.getElementById('flower-scene');

    fakeBouquet.addEventListener('click', () => {
        // 1. Fait disparaître toute la boîte centrale (Glassmorphism)
        mainUi.style.opacity = '0';
        mainUi.style.pointerEvents = 'none'; // Empêche de bloquer les clics une fois invisible
        mainUi.style.transform = 'scale(0.9)'; // Petit effet de recul
        
        // 2. Révèle les grandes fleurs animées derrière
        setTimeout(() => {
            flowerScene.classList.remove('hidden');
        }, 400); // Léger délai pour que l'interface ait le temps de s'effacer
    });

    // --- 2. LES COMPLIMENTS (Fonctionne avant le clic sur le bouquet) ---
    const compliments = [
        "Ton intelligence illumine chaque conversation.",
        "Tu as un sourire qui rend tout le reste sans importance.",
        "J'adore ta façon de voir le monde.",
        "Tu es une personne incroyablement rare et précieuse.",
        "Ton énergie est tout simplement contagieuse."
    ];

    const complimentBtn = document.getElementById('complimentBtn');
    const textElement = document.getElementById('compliment-text');

    complimentBtn.addEventListener('click', () => {
        textElement.style.opacity = 0;
        
        setTimeout(() => {
            const randomInt = Math.floor(Math.random() * compliments.length);
            textElement.innerText = compliments[randomInt];
            textElement.style.opacity = 1;
        }, 300);
    });

    // --- 3. LA POÉSIE ARABE (Fonctionne tout le temps via les étoiles) ---
    const poems = [
        {
            arabic: "وما كنت ممن يدخل العشق قلبه\nولكن من يبصر جفونك يعشق",
            french: "Je n'étais pas de ceux dont le cœur se laisse envahir par l'amour,\nMais quiconque croise ton regard en tombe amoureux."
        },
        {
            arabic: "وإني لأهوى النوم في غير حينه\nلعل لقاء في المنام يكون",
            french: "Et je désire le sommeil en dehors de ses heures,\nDans l'espoir qu'une rencontre ait lieu dans mes rêves."
        },
        {
            arabic: "أنتِ النعيم الذي أرجوه دائماً\nوأنتِ أمنية طافت بوجداني",
            french: "Tu es la grâce que j'espère toujours,\nEt le vœu qui a traversé mon âme."
        }
    ];

    const modal = document.getElementById('poetryModal');
    const closeBtn = document.getElementById('closeModalBtn');

    function showPoem() {
        const randomPoem = poems[Math.floor(Math.random() * poems.length)];
        document.getElementById('arabicPoem').innerText = randomPoem.arabic;
        document.getElementById('frenchPoem').innerText = randomPoem.french;
        modal.classList.add('active');
    }

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    // --- 4. LES ÉTOILES QUI TOMBENT ---
    function createDriftingSparkles() {
        const emojis = ['✨', '🌸', '🤍', '💫', '💖'];
        
        setInterval(() => {
            const sparkle = document.createElement('div');
            sparkle.classList.add('interactive-sparkle');
            sparkle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
            
            sparkle.style.left = Math.random() * 100 + 'vw';
            sparkle.style.top = '-10vh';
            sparkle.style.animationDuration = (Math.random() * 7 + 8) + 's';
            
            sparkle.addEventListener('click', () => {
                showPoem();
                sparkle.remove();
            });

            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 15000);
        }, 1000); 
    }

    // On lance la pluie d'étoiles au chargement
    createDriftingSparkles();
});
// --- 5. EFFET DE TRAÎNÉE MAGIQUE POUR LA SOURIS ---
    document.addEventListener('mousemove', function(e) {
        // Crée un petit élément div
        const particle = document.createElement('div');
        particle.classList.add('mouse-trail-particle');
        
        // Place la particule exactement sous le pointeur de la souris
        // Le "- 3" permet de centrer la particule (qui fait 6px de large) sous le curseur
        particle.style.left = (e.clientX - 3) + 'px';
        particle.style.top = (e.clientY - 3) + 'px';
        
        // Ajoute la particule à la page
        document.body.appendChild(particle);
        
        // Supprime la particule après l'animation (600 millisecondes)
        setTimeout(() => {
            particle.remove();
        }, 600);
    });