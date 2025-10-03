const loginForm = document.getElementById('loginForm');
const qrSection = document.getElementById('qrcodeSection');
const qrImg = document.getElementById('qrcode-img');
let token = '';

loginForm.addEventListener('submit', async e => {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    const res = await fetch('/api/login', {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify({ username, password })
    });

    if (res.ok) {
        const data = await res.json();
        token = data.token;
        loginForm.style.display = 'none';
        qrSection.style.display = 'block';
        gerarQRCode();
        setInterval(gerarQRCode, 60000); // Atualiza a cada 60s
    } else {
        alert('Usuário ou senha incorretos');
    }
});

async function gerarQRCode() {
    const res = await fetch(`/api/gerar-qrcode?token=${token}`);
    if (res.ok) {
        const blob = await res.blob();
        qrImg.src = URL.createObjectURL(blob);
    } else {
        alert('Erro ao gerar QR code. Faça login novamente.');
    }
}
