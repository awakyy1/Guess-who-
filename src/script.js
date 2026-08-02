// This source mirrors ../script.js so the generated page and source stay aligned.
(function bootstrap(root, factory) {
  const game = factory();

  if (typeof module === 'object' && module.exports) {
    module.exports = game;
  }

  if (root.document) {
    const start = () => game.initialize(root.document);
    if (root.document.readyState === 'loading') {
      root.document.addEventListener('DOMContentLoaded', start, { once: true });
    } else {
      start();
    }
  }
}(typeof globalThis !== 'undefined' ? globalThis : this, function createGame() {
  function randomCardIndex(cardCount, random = Math.random) {
    if (!Number.isInteger(cardCount) || cardCount < 1) {
      throw new RangeError('cardCount must be a positive integer');
    }
    return Math.floor(random() * cardCount);
  }

  function initialize(document) {
    const slots = document.querySelectorAll('.slot');
    const assignedCard = document.getElementById('card-assigned');
    const board = document.getElementById('board');
    const rematchButton = document.getElementById('btn-rematch');
    const modeControl = document.getElementById('btn-mode');

    if (!assignedCard || !board || !rematchButton || slots.length === 0) {
      throw new Error('The game board is incomplete');
    }

    const assignCard = () => {
      assignedCard.className = `card card--assigned card-${randomCardIndex(slots.length)}`;
    };

    assignCard();
    rematchButton.addEventListener('click', assignCard);
    if (modeControl) {
      modeControl.addEventListener('change', () => {
        board.classList.toggle('special', modeControl.checked);
      });
    }
  }

  return { initialize, randomCardIndex };
}));
