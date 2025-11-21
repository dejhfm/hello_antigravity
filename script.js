const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

let width, height;
let stars = [];
const numStars = 800;
const speed = 0.05; // Base speed factor

// Resize handling
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
    // Re-center stars if needed, but for this effect, we just let them flow
}

window.addEventListener('resize', resize);
resize();

// Star class
class Star {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = (Math.random() - 0.5) * width * 2; // Spread wider than screen
        this.y = (Math.random() - 0.5) * height * 2;
        this.z = Math.random() * width; // Depth
        this.pz = this.z; // Previous z for trail effect
    }

    update() {
        this.z -= speed * 200; // Move closer

        if (this.z <= 0) {
            this.reset();
            this.z = width;
            this.pz = this.z;
        }
    }

    draw() {
        // Perspective projection
        const x = (this.x / this.z) * width + width / 2;
        const y = (this.y / this.z) * height + height / 2;

        const size = (1 - this.z / width) * 3; // Stars get bigger as they get closer

        // Trail effect (optional, but looks cool)
        const px = (this.x / this.pz) * width + width / 2;
        const py = (this.y / this.pz) * height + height / 2;

        this.pz = this.z;

        if (x >= 0 && x <= width && y >= 0 && y <= height) {
            const alpha = (1 - this.z / width);
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.lineWidth = size;
            ctx.moveTo(px, py);
            ctx.lineTo(x, y);
            ctx.stroke();

            // Draw the head of the star
            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
            ctx.arc(x, y, size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
    }
}

// Initialize stars
for (let i = 0; i < numStars; i++) {
    stars.push(new Star());
}

// Animation loop
function animate() {
    // Clear with a slight fade for trails (optional, but we're doing manual trails)
    ctx.fillStyle = 'rgba(0, 0, 0, 1)';
    ctx.fillRect(0, 0, width, height);

    stars.forEach(star => {
        star.update();
        star.draw();
    });

    requestAnimationFrame(animate);
}

animate();
