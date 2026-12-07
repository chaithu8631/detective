const r = require("raylib");

function drawTexture({ texture, pos }) {
  r.DrawTextureEx(texture, pos, 0.0, 0.5, r.WHITE);
}

// ADD OVERLAP FUNCTION SO HE DOESN"T MOVE ON TO OBJECTS

function isOverlappingExit(detective) {
  return r.CheckCollisionRecs(
    { x: detective.pos.x, y: detective.pos.y, width: 100, height: 100 },
    { x: 650, y: 180, width: 90, height: 134 },
  );
}

function isOverlappingPiano(detective, piano) {
  return detective.pos.x <= piano.boundary.x && detective.pos.y <= piano.boundary.y;
}

function isOverlappingComputer(detective, computer) {
  return detective.pos.x >= computer.boundary.x;
}

function update(detective) {
  const { pos, boundary } = detective;

  if (pos.y > boundary.top && r.IsKeyDown(r.KEY_UP)) {
    detective.pos.y -= detective.speed;
  }
  if (pos.y < boundary.bottom && r.IsKeyDown(r.KEY_DOWN)) {
    detective.pos.y += detective.speed;
  }
  if (pos.x > boundary.left && r.IsKeyDown(r.KEY_LEFT)) {
    detective.pos.x -= detective.speed;
  }
  if (pos.x < boundary.right && r.IsKeyDown(r.KEY_RIGHT)) {
    detective.pos.x += detective.speed;
  }
}

module.exports = {
  drawTexture,
  update,
  isOverlappingPiano,
  isOverlappingComputer,
  isOverlappingExit,
};
