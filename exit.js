const r = require("raylib");

function draw() {
  r.DrawRectangle(650, 230, 90, 134, r.DARKGREEN);
  r.DrawText("EXIT", 658, 280, 30, r.WHITE);
}

function handleKeyboardInput(exit, world) {
  let key = r.GetCharPressed();
  while (key > 0) {
    const char = String.fromCharCode(key);
    if (char >= "0" && char <= "9" && exit.userGuess.length < 4) {
      exit.userGuess += char;
    }
    key = r.GetCharPressed();
  }

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && exit.state === "playing" && exit.userGuess.length > 0) {
    exit.userGuess = exit.userGuess.slice(0, -1);
  }

  if (r.IsKeyPressed(r.KEY_ENTER) && exit.userGuess == world.code) {
    world.gameState = "finished";
  }
}

function enterCode(code) {
  r.DrawRectangle(80, 30, 840, 540, r.BLACK);
  r.DrawRectangle(100, 50, 800, 500, r.WHITE);
  r.DrawRectangle(390, 160, 220, 90, r.BLACK);
  r.DrawRectangle(400, 170, 200, 70, r.WHITE);
  r.DrawText("ENTER CODE!", 380, 115, 40, r.BLACK);
}

function update(exit, world) {
  if (exit.state === "active") {
    r.DrawRectangle(640, 220, 110, 144, r.WHITE);
    if (r.IsKeyPressed(r.KEY_ENTER)) {
      world.gameState = "exit";
    }
  }
  if (world.gameState === "exit") {
    handleKeyboardInput(exit, world);
  }
}

module.exports = { draw, update, enterCode };
