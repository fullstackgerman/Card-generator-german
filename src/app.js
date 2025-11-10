window.onload = function() {
  generateCard();
  document.getElementById('new-card-btn').addEventListener('click', generateCard);
};

function generateCard() {
  const suits = ['heart', 'spade', 'club', 'diamond'];
  const suitSymbols = { heart: '♥', spade: '♠', club: '♣', diamond: '♦' };
  const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];

  const randomSuit = suits[Math.floor(Math.random() * suits.length)];
  const randomValue = values[Math.floor(Math.random() * values.length)];

  const card = document.getElementById('card');
  const topSuit = document.getElementById('top-suit');
  const bottomSuit = document.getElementById('bottom-suit');
  const value = document.getElementById('value');

  card.className = `card ${randomSuit}`;
  topSuit.textContent = suitSymbols[randomSuit];
  bottomSuit.textContent = suitSymbols[randomSuit];
  value.textContent = randomValue;
}
