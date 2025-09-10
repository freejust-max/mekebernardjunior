// ===== UTIL =====
const $ = (sel, root=document) => root.querySelector(sel);

// ===== AVATAR: upload + persistence =====
const photoInput = document.getElementById('photoInput');
const img = document.getElementById('profilePhoto');
const navAvatar = document.getElementById('navAvatar');

function applyPhoto(src){
    if(src){ img.src = src; navAvatar.src = src; }
}

// Restore from localStorage if exists, otherwise generate initials avatar
(function initAvatar(){
    const saved = localStorage.getItem('profilePhoto');
    if(saved){
    applyPhoto(saved);
    return;
    }
    // Avatar par défaut avec initiales MBJ
    const initials = 'MBJ';
    const canvas = document.createElement('canvas');
    const size = 256; canvas.width = size; canvas.height = size; const ctx = canvas.getContext('2d');
    const grad = ctx.createLinearGradient(0,0,size,size);
    grad.addColorStop(0,'#1f2937');
    grad.addColorStop(1,'#0b1324');
    ctx.fillStyle = grad; ctx.fillRect(0,0,size,size);
    ctx.fillStyle = '#2a3342'; ctx.beginPath(); ctx.arc(size/2,size/2,size/2-6,0,Math.PI*2); ctx.fill();
    ctx.fillStyle = '#e7ecf3';
    ctx.font = 'bold 120px Inter, system-ui, Arial';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(initials, size/2, size/2);
    const data = canvas.toDataURL('image/png');
    applyPhoto(data);
})();

photoInput.addEventListener('change', (e)=>{
    const file = e.target.files && e.target.files[0];
    if(!file) return;
    const reader = new FileReader();
    reader.onload = () => {
    const data = String(reader.result);
    localStorage.setItem('profilePhoto', data);
    applyPhoto(data);
    };
    reader.readAsDataURL(file);
});

// ===== CONTACT FORM (mailto fallback) =====
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const trap = document.getElementById('company').value.trim();

    if(trap){ return; } // bot
    if(!name || !email || !message){
    status.textContent = 'Veuillez remplir tous les champs.';
    return;
    }
    // Basic email pattern check
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
    status.textContent = "L'adresse e-mail n'est pas valide.";
    return;
    }
    const subject = encodeURIComponent('Nouveau message depuis le portfolio');
    const body = encodeURIComponent(`Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    const mailto = `mailto:mekebernardjunior932@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailto;
    status.textContent = "Ouverture de votre application d'e-mail… Si rien ne se passe, écrivez-moi directement : mekebernardjunior932@gmail.com";
    form.reset();
});

// ===== YEAR =====
document.getElementById('year').textContent = new Date().getFullYear();
