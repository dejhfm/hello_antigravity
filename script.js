const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];
const numStars = 200; // Reduced count for a cleaner look
const mouse = { x: null, y: null, radius: 150 }; // Mouse interaction radius

// Resize handling
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    initStars(); // Re-initialize to fill new space
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Clear mouse position when leaving window to stop interaction
window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
});

// Star class
class Star {
    constructor(x, y, vx, vy, size, color) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.size = size;
        this.baseX = x; // Remember original position if we wanted to return, but here we drift
        this.baseY = y;
        this.density = (Math.random() * 30) + 1;
        this.color = color;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }

    update() {
        // Normal movement
        this.x += this.vx;
        this.y += this.vy;

        // Mouse interaction
        if (mouse.x != null) {
            let dx = mouse.x - this.x;
            let dy = mouse.y - this.y;
            let distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < mouse.radius) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const maxDistance = mouse.radius;
                const force = (maxDistance - distance) / maxDistance;
                const directionX = forceDirectionX * force * this.density;
                const directionY = forceDirectionY * force * this.density;

                this.x -= directionX;
                this.y -= directionY;
            }
        }

        // Screen wrap
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
    }
}

function initStars() {
    stars = [];
    for (let i = 0; i < numStars; i++) {
        let size = Math.random() * 2;
        let x = Math.random() * width;
        let y = Math.random() * height;
        let vx = (Math.random() - 0.5) * 0.5; // Slow drift velocity
        let vy = (Math.random() - 0.5) * 0.5;
        let color = 'rgba(255, 255, 255, ' + (Math.random() * 0.5 + 0.5) + ')';
        stars.push(new Star(x, y, vx, vy, size, color));
    }
}

// Animation loop
function animate() {
    ctx.clearRect(0, 0, width, height);

    // Optional: Draw background if not set in CSS, but CSS handles it.
    // ctx.fillStyle = 'black';
    // ctx.fillRect(0,0, width, height);

    stars.forEach(star => {
        star.draw();
        star.update();
    });

    requestAnimationFrame(animate);
}

// Initial setup
width = window.innerWidth;
height = window.innerHeight;
canvas.width = width;
canvas.height = height;
initStars();
animate();
