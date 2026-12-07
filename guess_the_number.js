const r = require("raylib");
const { processGuess, resetGame, generateSecretNumber } = require("./utils");

const initGame = function () {
  const config = {
    min: 1,
    max: 100,
    maxGuesses: 7,
    palette: {
      gold: r.GOLD,
      lightGray: r.LIGHTGRAY,
      white: r.WHITE,
      won: r.GREEN,
      lost: r.RED,
      playing: r.LIME,
      yellow: r.YELLOW,
    },
  };

  const game = {
    secretNumber: generateSecretNumber(config.min, config.max),
    userGuess: "",
    hint: `Guess a number between ${config.min} and ${config.max}!`,
    guessCount: 0,
    state: "playing",
  };

  return { game, config };
};

function handleKeyboardInput(game, config) {
  let key = r.GetCharPressed();
  while (key > 0) {
    const char = String.fromCharCode(key);
    if (game.state === "playing" && char >= "0" && char <= "9" && game.userGuess.length < 3) {
      game.userGuess += char;
    }
    key = r.GetCharPressed();
  }

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && game.state === "playing" && game.userGuess.length > 0) {
    game.userGuess = game.userGuess.slice(0, -1);
  }

  if (r.IsKeyPressed(r.KEY_ENTER) && game.state === "playing") {
    processGuess(game, config);
  }

  if (r.IsKeyPressed(r.KEY_R)) {
    resetGame(game, config);
  }
}

const update = function ({ game, config }, computer) {
  if (game.state === "won") {
    computer.state = "done";
  }
  handleKeyboardInput(game, config);
};

function drawBorder() {
  r.DrawRectangle(80, 30, 840, 540, r.BLACK);
  r.DrawRectangle(100, 50, 800, 500, r.MAROON);
}

function drawTitle(config) {
  r.DrawText("NUMBER GUESSING GAME", 300, 80, 36, config.palette.gold);
}

function drawInstructions(config) {
  r.DrawText(
    `Find the secret number between ${config.min} and ${config.max}.`,
    330,
    130,
    16,
    config.palette.lightGray,
  );
  r.DrawText(`You have ${config.maxGuesses} attempts.`, 380, 155, 16, config.palette.lightGray);
}

function drawGameStatus(game, config) {
  const statusColor = config.palette[game.state];

  r.DrawText(game.hint, 300, 200, 20, config.palette.yellow);
  r.DrawText(`Attempts: ${game.guessCount} / ${config.maxGuesses}`, 420, 250, 20, statusColor);

  if (game.state !== "playing") {
    r.DrawText("Press R to play again", 380, 300, 25, config.palette.gold);
  }
}

function drawTextInput(game) {
  const boxX = 400;
  const boxY = 290;
  const boxW = 200;
  const boxH = 50;

  r.DrawRectangle(boxX, boxY, boxW, boxH, r.DARKGRAY);
  r.DrawRectangleLines(boxX, boxY, boxW, boxH, r.GOLD);
  r.DrawText(game.userGuess || "Enter guess...", boxX + 15, boxY + 12, 24, r.WHITE);
}

function drawSubmitLabel() {
  r.DrawText("[ENTER] to guess", 440, 360, 16, r.LIGHTGRAY);
}

const draw = function ({ game, config }) {
  drawBorder();
  drawTitle(config);
  drawInstructions(config);
  drawGameStatus(game, config);
  if (game.state === "playing") {
    drawTextInput(game);
    drawSubmitLabel();
  }
};

module.exports = {
  initGame,
  update,
  draw,
};
