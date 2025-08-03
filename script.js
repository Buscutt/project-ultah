document.addEventListener('DOMContentLoaded', function() {

    // --- VARIABEL UTAMA ---
    const loginScreen = document.getElementById('login-screen');
    const desktopScreen = document.getElementById('desktop-screen');
    const backgroundMusic = document.getElementById('background-music');
    let isShuttingDown = false; // Flag untuk mencegah shutdown ganda

    // --- FUNGSI LOGIN ---
document.getElementById('login-button').addEventListener('click', () => {
    loginScreen.classList.remove('active');
    desktopScreen.classList.add('active');
});


    // --- FUNGSI BUKA JENDELA APLIKASI ---
document.querySelectorAll('.icon').forEach(icon => {
    icon.addEventListener('click', () => {
        const windowId = icon.getAttribute('data-window');
        document.getElementById(windowId).classList.add('active');

        // TAMBAHKAN INI: Jika yang dibuka adalah spotify, putar musiknya
        if (windowId === 'spotify-window') {
            backgroundMusic.play();
        }
    });
});

// --- FUNGSI TUTUP JENDELA APLIKASI ---
document.querySelectorAll('.close-btn').forEach(button => {
    button.addEventListener('click', () => {
        const windowId = button.getAttribute('data-window');
        document.getElementById(windowId).classList.remove('active');

        // TAMBAHKAN INI: Jika yang ditutup adalah spotify, hentikan musiknya
        if (windowId === 'spotify-window') {
            backgroundMusic.pause();
            backgroundMusic.currentTime = 0; // Reset lagu ke awal
        }
    });
});


    // --- APLIKASI MESSAGE ---
    document.getElementById('envelope').addEventListener('click', function() {
        this.classList.add('hidden');
        document.getElementById('letter').classList.remove('hidden');
    });

    // --- APLIKASI GALLERY (SWIPER) ---
    var swiper = new Swiper('.swiper-container', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });

    // --- APLIKASI PAINT ---
const canvas = document.getElementById('paint-canvas');
const ctx = canvas.getContext('2d');
const colorPicker = document.getElementById('color-picker');
let painting = false;

// Fungsi untuk mengatur ukuran canvas sesuai ukuran elemennya
function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}

// Panggil resize saat ukuran window browser berubah
window.addEventListener('resize', resizeCanvas);
// Panggil juga saat pertama kali, tapi kita akan memanggilnya lagi saat window dibuka
resizeCanvas(); 

function getPosition(e) {
    // METODE BARU: Menggunakan getBoundingClientRect() agar lebih akurat
    const rect = canvas.getBoundingClientRect();
    if (e.touches) {
        // Untuk layar sentuh (mobile)
        return {
            x: e.touches[0].clientX - rect.left,
            y: e.touches[0].clientY - rect.top
        };
    } else {
        // Untuk mouse (desktop)
        return {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
        };
    }
}

function startPosition(e) {
    e.preventDefault(); // Mencegah aksi default browser seperti scroll
    painting = true;
    const { x, y } = getPosition(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
}

function endPosition(e) {
    e.preventDefault();
    painting = false;
    ctx.beginPath(); // Memulai path baru agar tidak bersambung
}

function draw(e) {
    if (!painting) return;
    e.preventDefault();
    
    const { x, y } = getPosition(e);

    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.strokeStyle = colorPicker.value;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath(); // Di-reset lagi
    ctx.moveTo(x, y); // Pindahkan titik awal ke posisi terakhir
}

// Event listeners untuk mouse
canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mouseup', endPosition);
canvas.addEventListener('mousemove', draw);
// Event listeners untuk touch (mobile)
canvas.addEventListener('touchstart', startPosition);
canvas.addEventListener('touchend', endPosition);
canvas.addEventListener('touchmove', draw);

document.getElementById('clear-canvas').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
});


    // --- FUNGSI SHUTDOWN & PESAN TERAKHIR ---
    document.getElementById('shutdown-btn').addEventListener('click', () => {
        if (isShuttingDown) return; // Jika sudah proses, jangan lakukan lagi
        isShuttingDown = true;

        desktopScreen.classList.remove('active');
        document.getElementById('shutdown-screen').classList.add('active');

        setTimeout(() => {
            document.getElementById('shutdown-screen').classList.remove('active');
            document.getElementById('final-message-screen').classList.add('active');
            
            const finalMessageElement = document.getElementById('final-message');
            const message = "I Love You!!"; // GANTI INI: Pesan terakhir Anda
            let i = 0;
            finalMessageElement.innerHTML = ''; // Kosongkan dulu

            const typingEffect = setInterval(() => {
                if (i < message.length) {
                    finalMessageElement.innerHTML += message.charAt(i);
                    i++;
                } else {
                    clearInterval(typingEffect);
                }
            }, 150);
        }, 3000); // Tunggu 3 detik
    });
});
