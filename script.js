function goToPhase2() {
    document.getElementById("phase1").classList.remove("active");
    document.getElementById("phase2").classList.add("active");

    // Iniciar countdown de 10 segundos
    let countdown = 10;
    const countdownElement = document.getElementById("countdown");

    const timer = setInterval(() => {
        countdown--;
        countdownElement.textContent = `Preparando sorpresa... ${countdown}`;

        if (countdown <= 0) {
            clearInterval(timer);
            goToPhase3();
        }
    }, 1000);
}
function createCurvedText() {
    const circleType = new CircleType(document.getElementById('curved-text-target'));
    
    circleType.radius(200); 
}

function goToPhase3() {
    document.getElementById("phase2").classList.remove("active");
    document.getElementById("phase3").classList.add("active");
}

// Abrir sobre
function openEnvelope() {
    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letter");
    const surpriseBtn = document.getElementById("surpriseBtn");
    const clickPrompt = document.getElementById("clickPrompt");

    envelope.src = "images/letter-open.jpg";
    envelope.style.transform = "scale(0.8)";
    envelope.style.opacity = "0.7";

    clickPrompt.style.display = "none";
    envelope.style.display = "none"; 

    
    setTimeout(() => {
        letter.classList.add("show");
        surpriseBtn.style.display = "block";
    }, 500);
}


function showFinalSurprise() {
    document.getElementById("finalSurprise").classList.add("show");
    createConfetti();
}


function closeSurprise() {
    document.getElementById("finalSurprise").classList.remove("show");

    const confetti = document.querySelectorAll(".confetti");
    confetti.forEach((c) => c.remove());
}


function createConfetti() {
    const colors = ["#ff6b6b", "#4ecdc4", "#45b7d1", "#96ceb4", "#ffeaa7", "#fd79a8"];

    for (let i = 0; i < 100; i++) {
        const confetti = document.createElement("div");
        confetti.className = "confetti";
        confetti.style.left = Math.random() * 100 + "%";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 3 + "s";
        confetti.style.animationDuration = Math.random() * 2 + 2 + "s";
        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}


function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.width = Math.random() * 5 + 5 + 'px';
        particle.style.height = particle.style.width;
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDelay = Math.random() * 6 + 's';
        particlesContainer.appendChild(particle);
    }
}

window.onload = () => {
    createParticles();
};