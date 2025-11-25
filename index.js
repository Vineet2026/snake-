const box = document.querySelector(".box");
const startButton = document.querySelector(".START");
const model = document.querySelector(".model");
const gameover = document.querySelector(".gameover");
const restartButton = document.querySelector(".restart");
const quitButton = document.querySelector(".quit");
const blockheight = 30;
const blockwidth = 30;
const cols = Math.floor(box.clientWidth / blockwidth);
const rows = Math.floor(box.clientHeight / blockheight);
const totalblocks = cols * rows;
let food = {
  x: Math.floor(Math.random() * rows),
  y: Math.floor(Math.random() * cols),
};
const blocks = [];
const snake = [
  { x: 1, y: 3 },
  { x: 1, y: 4 },
  { x: 1, y: 5 },
];
let direction = "right";

for (let row = 0; row < rows; row++) {
  for (let col = 0; col < cols; col++) {
    const block = document.createElement("div");
    // block.classList.add("block");
    box.appendChild(block);
    // block.innerText = row + "," + col;
    blocks[`${row},${col}`] = block;
  }
}

function render() {
  blocks[`${food.x},${food.y}`].classList.add("food");
  snake.forEach((segment) => {
    blocks[`${segment.x},${segment.y}`].classList.add("fill");
  });
}

let intervalId = setInterval(() => {
  let head = null;
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "up") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }
  if (head.x < 0 || head.x >= rows || head.y < 0 || head.y >= cols) {
    gameover.style.display = "flex";
    clearInterval(intervalId);
   
    return;
  }
  if (head.x === food.x && head.y === food.y) {
    blocks[`${food.x},${food.y}`].classList.remove("food");
    food = {
      x: Math.floor(Math.random() * rows),
      y: Math.floor(Math.random() * cols),
    };
    snake.unshift(head);
  } else {
  }
  snake.forEach((segment) => {
    blocks[`${segment.x},${segment.y}`].classList.remove("fill");
  });
  snake.unshift(head);
  snake.pop();
  startButton.addEventListener("click", () => {
    intervalId = setInterval(() => {
      model.style.display = "none";
      render();
    });
  });
  
}, 200);



restartButton.addEventListener("click", () => {
  restartGame();
});

function restartGame() {
  gameover.style.display = "none";
  
}
quitButton.addEventListener("click", () => {
  window.location.reload();
});

addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    direction = "left";
  } else if (event.key === "ArrowRight") {
    direction = "right";
  } else if (event.key === "ArrowDown") {
    direction = "down";
  } else if (event.key === "ArrowUp") {
    direction = "up";
  } else if (event.key === "d") {
    direction = "right";
  } else if (event.key === "s") {
    direction = "down";
  } else if (event.key === "w") {
    direction = "up";
  } else if (event.key === "a") {
    direction = "left";
  }
});
