const r = require("raylib");

function drawTexture(texture) {
  r.DrawTextureEx(texture, { x: -43, y: 0 }, 0.0, 0.68, r.WHITE);
}

module.exports = { drawTexture };
