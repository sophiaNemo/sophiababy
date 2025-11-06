// Moving Photocards Viewer
(() => {
  const gameArea = document.getElementById('gameArea');
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImage');
  const closeButton = document.querySelector('.close-button');

  // Configuration
  const NUM_CARDS = 9;
  const CARD_WIDTH = 150;
  const CARD_HEIGHT = 200;
  const SPEED = 5; // Even faster speed

  // Message words for each card
  const messageWords = [
    'Happy',
    'Monthsary',
    'Baby',
    'Nemo',
    'Loves',
    'Youu',
    'Sooo',
    'Muchhh',
    '<3'
  ];
  
  // Local photocard images
  const photoUrls = [
    'images/1.jfif',
    'images/2.jfif',
    'images/3.jfif',
    'images/4.jfif',
    'images/5.jfif',
    'images/6.jfif',
    'images/7.jfif',
    'images/8.jfif',
    'images/9.jfif'
  ];

  // Store card states
  const cards = [];

  // Create cards
  function createCards() {
    for (let i = 0; i < NUM_CARDS; i++) {
      const card = document.createElement('div');
      card.className = 'photocard';
      
      const img = document.createElement('img');
      img.src = photoUrls[i];
      img.alt = `Photocard ${i + 1}`;
      card.appendChild(img);

      // Random starting position and direction
      const cardState = {
        element: card,
        x: Math.random() * (gameArea.clientWidth - CARD_WIDTH),
        y: Math.random() * (gameArea.clientHeight - CARD_HEIGHT),
        vx: (Math.random() - 0.5) * SPEED,
        vy: (Math.random() - 0.5) * SPEED
      };

      cards.push(cardState);
      gameArea.appendChild(card);

      // Click handler for the card
      card.addEventListener('click', () => {
        modalImg.src = photoUrls[i];
        modal.classList.add('show');
        
        // Show and animate popup text
        const popup = document.getElementById('popup-text');
        popup.textContent = ` ${messageWords[i]} `;
        popup.classList.remove('show'); // Reset animation
        void popup.offsetWidth; // Force reflow
        popup.classList.add('show');

        // Create floating hearts
        for (let j = 0; j < 12; j++) {
          const heart = document.createElement('div');
          heart.className = 'heart';
          heart.textContent = '💖🌸💖🌸';
          heart.style.setProperty('--tx', `${(Math.random() - 0.5) * 200}px`);
          heart.style.setProperty('--ty', `${-100 - Math.random() * 100}px`);
          heart.style.setProperty('--rot', `${(Math.random() - 0.5) * 90}deg`);
          heart.style.left = `${50 + (Math.random() - 0.5) * 40}%`;
          heart.style.top = '60%';
          heart.style.animation = 'floatHeart 1.5s ease-out forwards';
          document.body.appendChild(heart);
          
          // Remove heart after animation
          setTimeout(() => heart.remove(), 1500);
        }
      });
    }
  }

  // Update card positions
  function updateCards() {
    const areaWidth = gameArea.clientWidth;
    const areaHeight = gameArea.clientHeight;

    cards.forEach(card => {
      // Update position
      card.x += card.vx;
      card.y += card.vy;

      // Bounce off walls (DVD logo style)
      if (card.x <= 0 || card.x >= areaWidth - CARD_WIDTH) {
        card.vx = -card.vx;
        card.x = Math.max(0, Math.min(card.x, areaWidth - CARD_WIDTH));
      }
      if (card.y <= 0 || card.y >= areaHeight - CARD_HEIGHT) {
        card.vy = -card.vy;
        card.y = Math.max(0, Math.min(card.y, areaHeight - CARD_HEIGHT));
      }

      // Apply new position
      card.element.style.transform = `translate(${card.x}px, ${card.y}px)`;
    });

    requestAnimationFrame(updateCards);
  }

  // Close modal when clicking close button or outside
  closeButton.addEventListener('click', () => {
    modal.classList.remove('show');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.remove('show');
    }
  });

  // Handle window resize
  function handleResize() {
    const areaWidth = gameArea.clientWidth;
    const areaHeight = gameArea.clientHeight;

    cards.forEach(card => {
      // Keep cards in bounds after resize
      card.x = Math.min(card.x, areaWidth - CARD_WIDTH);
      card.y = Math.min(card.y, areaHeight - CARD_HEIGHT);
    });
  }

  window.addEventListener('resize', handleResize);

  // Initialize
  createCards();
  updateCards();

})();
