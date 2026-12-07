function generateSecretNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isValidGuess(input, min, max) {
  const num = parseInt(input, 10);
  return !isNaN(num) && num >= min && num <= max;
}

function processGuess(game, config) {
  if (game.state !== "playing") return;

  if (!isValidGuess(game.userGuess, config.min, config.max)) {
    game.hint = `Please enter a valid number between ${config.min} and ${config.max}.`;
    return;
  }

  const guess = parseInt(game.userGuess, 10);
  game.guessCount++;

  if (guess === game.secretNumber) {
    game.state = "won";
    game.hint = `🎉 Correct! The number was ${game.secretNumber}. You won in ${game.guessCount} guess${game.guessCount > 1 ? "es" : ""}!`;
  } else if (game.guessCount >= config.maxGuesses) {
    game.state = "lost";
    game.hint = `💀 Game Over! The number was ${game.secretNumber}.`;
  } else if (guess < game.secretNumber) {
    game.hint = `📈 Too low! Try a higher number. (${config.maxGuesses - game.guessCount} attempts left)`;
  } else {
    game.hint = `📉 Too high! Try a lower number. (${config.maxGuesses - game.guessCount} attempts left)`;
  }

  game.userGuess = "";
}

function resetGame(game, config) {
  game.secretNumber = generateSecretNumber(config.min, config.max);
  game.userGuess = "";
  game.hint = `Guess a number between ${config.min} and ${config.max}!`;
  game.guessCount = 0;
  game.state = "playing";
}

module.exports = {
  generateSecretNumber,
  isValidGuess,
  processGuess,
  resetGame,
};
