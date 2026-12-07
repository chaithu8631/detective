const r = require("raylib");

function drawTexture({ texture, pos }) {
  r.DrawTextureEx(texture, pos, 0, 0.5, r.WHITE);
}

const areArraysEqual = function (a, b) {
  if (a.length !== b.length) {
    return false;
  }

  for (let i = 0; i < a.length; i++) {
    if (a[i] !== b[i]) {
      return false;
    }
  }

  return true;
};

function playPianoKeys(piano) {
  const mousePosition = r.GetMousePosition();
  for (let i = 0; i < 3; i++) {
    if (
      r.CheckCollisionPointRec(mousePosition, piano.keys[i]) &&
      r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
    ) {
      piano.idle = false;

      r.PlaySound(piano.playlist[i]);
      piano.attempt.push(i);
    }

    if (piano.attempt.length === 5 && areArraysEqual(piano.attempt, piano.answer)) {
      piano.win = true;
      piano.state = "done";
      r.DrawText("YOU WON! CODE: 2184", 140, 520, 30, r.GREEN);
      return;
    }

    if (
      (piano.attempt.length === 5 || piano.idle) &&
      !areArraysEqual(piano.attempt, piano.answer)
    ) {
      piano.idle = true;
      r.DrawText("WRONG! TRY AGAIN!", 140, 520, 30, r.RED);
      piano.attempt = [];
    }
  }
}

function drawPianoKeys(piano) {
  piano.keys = [];
  let x = 120;
  for (let i = 0; i < 3; i++) {
    r.DrawRectangle(x - 10, 220, 120, 270, r.BLACK);
    r.DrawRectangle(x, 230, 100, 250, r.WHITE);
    piano.keys.push({ x, y: 230, width: 100, height: 250 });
    x += 160;
  }
}

function drawPianoGame(piano) {
  r.DrawRectangle(80, 30, 840, 540, r.BLACK);
  r.DrawRectangle(100, 50, 800, 500, r.WHITE);
  // listen button
  r.DrawRectangle(390, 90, 220, 90, r.BLACK);
  r.DrawRectangle(400, 100, 200, 70, r.WHITE);
  r.DrawText("LISTEN", 425, 115, 40, r.BLACK);
  drawPianoKeys(piano);
  playPianoKeys(piano);
}

function clickedListen() {
  const listenButtonBounds = { x: 400, y: 100, width: 200, height: 70 };
  const mousePosition = r.GetMousePosition();
  if (
    r.CheckCollisionPointRec(mousePosition, listenButtonBounds) &&
    r.IsMouseButtonPressed(r.MOUSE_BUTTON_LEFT)
  ) {
    return true;
  }
  return false;
}

function update(piano, world) {
  if (piano.state === "done") {
    if (r.IsKeyPressed(r.KEY_Q)) {
      world.gameState = "intro";
    }
    return;
  }

  if (piano.state === "active") {
    r.DrawRectangle(327, 230, 64, 24, r.BLACK);
    r.DrawRectangle(329, 232, 60, 20, r.WHITE);
    r.DrawText("PLAY", 333, 232, 20, r.BLACK);
    // change it to check getmousex and y coordinates to detect play next time
    if (r.IsKeyPressed(r.KEY_ENTER)) {
      world.gameState = "piano";
    }
  }

  if (world.gameState === "piano" && clickedListen()) {
    piano.state = "listen";
  }

  if (piano.state === "listen") {
    const isCurrentFinished =
      piano.currentNote === -1 || !r.IsSoundPlaying(piano.playlist[piano.currentNote]);

    if (isCurrentFinished) {
      piano.currentNote++;
      if (piano.currentNote < piano.playlist.length) {
        r.PlaySound(piano.playlist[piano.currentNote]);
      } else {
        piano.state = "active";
        piano.currentNote = -1;
      }
    }
  }
  if (r.IsKeyPressed(r.KEY_Q)) {
    piano.state = "active";
    world.gameState = "intro";
  }

  // make an object that contains function references to different updates based on game state
}

module.exports = { drawTexture, update, drawPianoGame };
