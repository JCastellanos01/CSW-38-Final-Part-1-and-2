
function updateClock() {
    let time = new Date();
    document.getElementById("time").textContent = time.toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);

const canvas = document.getElementById("ball");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let ballX = canvas.width / 2;
let ballY = canvas.height / 2;
let radius = 16;
let dx = 3;
let dy = 2;

function ballLoop() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.beginPath();
    ctx.arc(ballX, ballY, radius, 0, Math.PI * 2);
    ctx.fillStyle = "#008000";
    ctx.fill();
    ctx.closePath();

    ballX += dx;
    ballY += dy;

    if (ballX + radius > canvas.width || ballX - radius < 0) {
        dx *= -1;
    }
    if (ballY + radius > canvas.height || ballY - radius < 0) {
        dy *= -1;
    }
    requestAnimationFrame(ballLoop);
}
ballLoop();
