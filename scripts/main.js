//const gameRect = document.querySelector('.game-rect');
let minY = 0;
const hero = document.querySelector(".hero");
let y = hero.offsetTop;
let maxY = hero.offsetTop;
let offset = 3;
let isSpacePressed = false;

document.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    isSpacePressed = true;
  }
});

document.addEventListener("keyup", (e) => {
  if (e.code === "Space") {
    isSpacePressed = false;
  }
});

function update() {
  if (isSpacePressed && y - offset >= minY) {
    y -= offset;
  }
  else if (!isSpacePressed && y + offset <= maxY)
  {
    y += offset;
  }
  hero.style.top = `${y}px`;
  
  // Запускаем следующий кадр
  requestAnimationFrame(update);
}

// Запускаем цикл
update();

function createObstacle()
{
  const obstacle = document.createElement("div");
  const types = ["cactus", "rock"];
  const randomType = types[Math.floor(Math.random() * types.length)];
  obstacle.classList.add("obstacle", randomType);
  document.querySelector(".game-rect").appendChild(obstacle);
  //
}
