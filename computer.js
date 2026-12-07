const r = require("raylib");
const game = require("./guess_the_number.js");
function drawTexture({ texture, pos }) {
  r.DrawTextureEx(texture, pos, 0, 0.15, r.WHITE);
}

function drawTable({ texture, pos }) {
  r.DrawTextureEx(texture, pos, 0, 0.2, r.WHITE);
}

function update(computer, world) {
  if (computer.state === "active") {
    r.DrawRectangle(671, 478, 64, 24, r.BLACK);
    r.DrawRectangle(673, 480, 60, 20, r.WHITE);
    r.DrawText("PLAY", 677, 482, 20, r.BLACK);

    if (r.IsKeyPressed(r.KEY_ENTER)) {
      computer.state = "play";
      world.gameState = "computer";
      computer.play = game.initGame();
    }
  }
  if (computer.state === "play") {
    game.update(computer.play, computer);
    if (r.IsKeyPressed(r.KEY_Q)) {
      computer.state = "active";
    }
  }
}

module.exports = {
  drawTexture,
  drawTable,
  update,
  drawComputerGame: game.draw,
};
