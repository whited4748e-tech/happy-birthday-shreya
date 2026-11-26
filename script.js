let targetName = "SHREYA";
let targetDate = "1";
let animationFrameId;

function switchPage(hideId, showId) {
    document.getElementById(hideId).classList.remove('active');
    document.getElementById(showId).classList.add('active');
}

// Page 1 Key Verification Action
function verifyKey() {
    const inputField = document.getElementById('passwordKey');
    const errorDiv = document.getElementById('errorMessage');
    
    if (inputField.value === targetName) {
        errorDiv.style.display = "none";
        // Secret matches -> Forward to Calendar View
        switchPage('page1', 'page2');
    } else {
        errorDiv.style.display = "block";
        inputField.value = "";
        inputField.focus();
    }
}

// // Calendar Date Click Action
// function goToCelebration(1) {
//     const wishTitle = document.getElementById('birthdayWish');
//     wishTitle.innerHTML = `Happy Birthday,<br><span style="color: #ff4757;">${targetName}</span>!`;
    // Change this number to Shreya's actual birthday date
// function goToCelebration(day)
    const birthdayDate = 1; 

// Inside your date click function:
function handleDateClick(clickedDate) {
  if (Number(clickedDate) === birthdayDate) {
    // Keep your existing code here that opens the celebration page!
    goToCelebration(); 
  } else {
    // Show an error for any other date
    alert("❌ Oops! That is not your precious day! Try again.");
  }
}

    switchPage('page2', 'page3');
    burstPoppers();
}

function resetApp() {
    cancelAnimationFrame(animationFrameId);
    const canvas = document.getElementById('popperCanvas');
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    document.getElementById('passwordKey').value = "";
    document.getElementById('errorMessage').style.display = "none";
    
    switchPage('page3', 'page1');
}

/* --- DUAL EDGE POPPERS PHYSICS SYSTEM --- */
function burstPoppers() {
    const canvas = document.getElementById('popperCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];
    const colors = ['#ff4757', '#ff9f43', '#00d2d3', '#54a0ff', '#1dd1a1', '#feca57', '#ff6b6b'];

    function createBurst(originX, originY, baseAngle) {
        for (let i = 0; i < 80; i++) {
            const angle = baseAngle + (Math.random() * 0.6 - 0.3); 
            const speed = Math.random() * 16 + 12; 
            
            particles.push({
                x: originX,
                y: originY,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                radius: Math.random() * 5 + 3,
                color: colors[Math.floor(Math.random() * colors.length)],
                alpha: 1,
                decay: Math.random() * 0.012 + 0.008
            });
        }
    }

    createBurst(0, canvas.height, -Math.PI / 4);
    createBurst(canvas.width, canvas.height, -3 * Math.PI / 4);

    function update() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach((p, idx) => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.38; 
            p.alpha -= p.decay; 
            
            if (p.alpha <= 0) {
                particles.splice(idx, 1);
                return;
            }
            
            ctx.save();
            ctx.globalAlpha = p.alpha;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.shadowBlur = 6;
            ctx.shadowColor = p.color;
            ctx.fill();
            ctx.restore();
        });

        if (particles.length > 0) {
            animationFrameId = requestAnimationFrame(update);
        }
    }
    
    update();
}

window.addEventListener('resize', () => {
    const canvas = document.getElementById('popperCanvas');
    if(canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
});
