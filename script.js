document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', () => {
        console.log("Neural network handshake initiated...");
        alert("Neural Link Protocol Initialized. Check your console matrix.");
    });
});

const canvas = document.getElementById('matrix-canvas');
const ctx = canvas.getContext('2d');

// Resizing handle
function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// Binary / Hex characters for a cyborg theme
const alphabet = "01010101010101100XF9A7B4C";
const fontSize = 16;
const columns = canvas.width / fontSize;

const rainDrops = Array.from({ length: columns }).fill(canvas.height);

function drawMatrix() {
    // Semi-transparent black to create a trailing fade effect
    ctx.fillStyle = 'rgba(7, 7, 9, 0.05)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#00f2fe'; // Neon cyan drops
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
        const text = alphabet.charAt(Math.floor(Math.random() * alphabet.length));
        ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

        if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
            rainDrops[i] = 0;
        }
        rainDrops[i]++;
    }
}

// Seamless 30 FPS animation loop
setInterval(drawMatrix, 33);

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

document.querySelectorAll('nav a, .logo').forEach(element => {
    element.onmouseover = event => {  
        let iteration = 0;
        const originalText = event.target.innerText;
        clearInterval(event.target.interval);
        
        event.target.interval = setInterval(() => {
            event.target.innerText = event.target.innerText
                .split("")
                .map((letter, index) => {
                    if(index < iteration) {
                        return originalText[index]; // Keep original letter
                    }
                    return letters[Math.floor(Math.random() * 40)]; // Scramble remainder
                })
                .join("");
            
            if(iteration >= originalText.length){ 
                clearInterval(event.target.interval);
            }
            
            iteration += 1 / 3;
        }, 30);
    };
});