let currentPage = 1;
const totalPages = 2;
let audioContext;
let isDarkMode = true;

// Animals yang mengikuti kursor
const animals = ['🐰', '🐼', '🦆', '😺', '🐻', '🦊'];
let animalElements = [];

// Inisialisasi hewan pengikut kursor
function initAnimals() {
    animals.forEach((animal, index) => {
        const el = document.createElement('div');
        el.className = 'animal';
        el.textContent = animal;
        el.style.left = '0px';
        el.style.top = '0px';
        document.body.appendChild(el);
        animalElements.push({
            element: el,
            x: 0,
            y: 0,
            delay: index * 20
        });
    });
}

// Animasi hewan mengikuti kursor
let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;

document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function updateAnimals() {
    animalElements.forEach((animal, index) => {
        setTimeout(() => {
            animal.x += (mouseX - animal.x) * 0.1;
            animal.y += (mouseY - animal.y) * 0.1;
            animal.element.style.left = animal.x + 'px';
            animal.element.style.top = animal.y + 'px';
        }, animal.delay);
    });
    requestAnimationFrame(updateAnimals);
}

// Navigasi Halaman
function goToPage(page) {
    if (page < 1 || page > totalPages) return;

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page' + page).classList.add('active');

    currentPage = page;
    updatePageIndicator();
    updateNavButtons();
    window.scrollTo(0, 0);
}

function goToNextPage() {
    if (currentPage < totalPages) {
        goToPage(currentPage + 1);
    }
}

function goToPreviousPage() {
    if (currentPage > 1) {
        goToPage(currentPage - 1);
    }
}

function updateNavButtons() {
    document.getElementById('prevBtn').disabled = currentPage === 1;
    document.getElementById('nextBtn').disabled = currentPage === totalPages;
}

function updatePageIndicator() {
    document.getElementById('pageNumber').textContent = `Halaman ${currentPage} / ${totalPages}`;
}

// Toggle Theme
function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');
}

// Efek Saat Galeri Diklik
function showMessage(message) {
    createConfetti();
    const outputBox = document.createElement('div');
    outputBox.style.position = 'fixed';
    outputBox.style.top = '50%';
    outputBox.style.left = '50%';
    outputBox.style.transform = 'translate(-50%, -50%)';
    outputBox.style.background = 'rgba(0, 0, 0, 0.8)';
    outputBox.style.color = 'white';
    outputBox.style.padding = '30px 50px';
    outputBox.style.borderRadius = '20px';
    outputBox.style.fontSize = '24px';
    outputBox.style.fontWeight = 'bold';
    outputBox.style.zIndex = '10000';
    outputBox.style.animation = 'slideDown 0.5s ease-out';
    outputBox.textContent = message;
    document.body.appendChild(outputBox);

    setTimeout(() => outputBox.remove(), 2000);
}

// Buka Hadiah
function openGift() {
    const messages = [
        '🎁 Hadiah: Indahmu apik, tersembunyi rapi',
        '🎁 Hadiah: Teman sejati tidak akan pergi!',
        '🎁 Hadiah: Hidup omkegams!',
        '🎁 Hadiah: tetaplah berbunga, kertas merah berduri!',
        '🎁 Hadiah: Di maafin gak?'
    ];
    const randomMessage = messages[Math.floor(Math.random() * messages.length)];
    showMessage(randomMessage);
}

// Hasil Interaktif
function showInteractiveResult(title, message) {
    const output = document.getElementById('outputBox');
    if (output) {
        output.textContent = title + ' - ' + message;
        output.style.animation = 'none';
        setTimeout(() => {
            output.style.animation = 'slideUp 0.5s ease-out';
        }, 10);
    } else {
        showMessage(title + '\n' + message);
    }
    createConfetti();
}

// Efek Hujan
function makeRain() {
    const rainContainer = document.createElement('div');
    rainContainer.className = 'rain-container';
    document.body.appendChild(rainContainer);

    function createRaindrop() {
        const raindrop = document.createElement('div');
        raindrop.className = 'raindrop';
        raindrop.style.left = Math.random() * window.innerWidth + 'px';
        
        const duration = 0.5 + Math.random() * 0.5;
        raindrop.style.animation = `rainfall ${duration}s linear forwards`;
        
        rainContainer.appendChild(raindrop);

        setTimeout(() => raindrop.remove(), duration * 1000);
    }

    // Buat hujan selama 5 detik
    const rainInterval = setInterval(createRaindrop, 50);
    
    setTimeout(() => {
        clearInterval(rainInterval);
        setTimeout(() => rainContainer.remove(), 3000);
    }, 5000);

    showInteractiveResult('🌧️ HUJAN MAAF!', 'Rain berkah itu dari langit!');
}

// Efek Pelangi
function makeRainbow() {
    const rainbowContainer = document.createElement('div');
    rainbowContainer.className = 'rainbow-container';

    const rainbow = document.createElement('div');
    rainbow.className = 'rainbow';
    const colors = ['#ff4b5c', '#ff9a56', '#fff789', '#62d2a2', '#5b93ff', '#b878ff'];

    colors.forEach(color => {
        const band = document.createElement('div');
        band.style.background = color;
        rainbow.appendChild(band);
    });

    rainbowContainer.appendChild(rainbow);
    document.body.appendChild(rainbowContainer);

    setTimeout(() => {
        rainbowContainer.remove();
    }, 4000);

    showInteractiveResult('🌈 KATUMBIRI!', 'hidup kamu semoga selalu berwarna!');
}

// Efek Salju
function makeSnow() {
    for (let i = 0; i < 50; i++) {
        const snowflake = document.createElement('div');
        snowflake.textContent = '❄️';
        snowflake.style.position = 'fixed';
        snowflake.style.left = Math.random() * window.innerWidth + 'px';
        snowflake.style.top = '-20px';
        snowflake.style.fontSize = '20px';
        snowflake.style.zIndex = '9000';
        snowflake.style.animation = `snowfall ${3 + Math.random() * 2}s linear forwards`;
        document.body.appendChild(snowflake);

        setTimeout(() => snowflake.remove(), 5000);
    }
    const style = document.createElement('style');
    style.textContent = `
        @keyframes snowfall {
            to {
                transform: translateY(${window.innerHeight}px);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    showInteractiveResult('❄️ SALJU MAAF!', 'Jangan dingin-dingin sikap nya yah!');
}

// Efek Konfeti
function createConfetti() {
    const confettiPieces = ['🎉', '🎊', '🎈', '💕', '⭐', '✨'];
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.textContent = confettiPieces[Math.floor(Math.random() * confettiPieces.length)];
        confetti.style.left = Math.random() * window.innerWidth + 'px';
        confetti.style.top = '-20px';
        confetti.style.fontSize = '24px';
        confetti.style.animation = `fall ${2 + Math.random()}s linear forwards`;
        document.body.appendChild(confetti);

        setTimeout(() => confetti.remove(), 2500);
    }

    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(${window.innerHeight}px) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
}

// Muat Video dari Link
function loadVideo() {
    const url = document.getElementById('videoUrl').value.trim();
    const preview = document.getElementById('videoPreview');

    if (!url) {
        showMessage('Masukkan link videonya dulu!');
        return;
    }

    let embedHtml = '';
    const youtubeId = getYouTubeVideoId(url);
    const videoMatch = url.match(/\.(mp4|webm|ogg)$/i);

    if (youtubeId) {
        embedHtml = `
            <iframe src="https://www.youtube.com/embed/${youtubeId}?rel=0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowfullscreen></iframe>
        `;
    } else if (videoMatch) {
        const videoType = videoMatch[1].toLowerCase();
        embedHtml = `
            <video controls playsinline>
                <source src="${url}" type="video/${videoType}" />
                Browser kamu tidak support tag video.
            </video>
        `;
    } else {
        showMessage('Link tidak dikenali. Gunakan YouTube atau file MP4/WebM/OGG.');
        return;
    }

    preview.innerHTML = embedHtml;
    createConfetti();
}

function getYouTubeVideoId(url) {
    const regex = /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
    const match = url.match(regex);
    return match ? match[1] : null;
}

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
    initAnimals();
    updateAnimals();
    updateNavButtons();
    updatePageIndicator();

    // Keyboard Navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') goToPreviousPage();
        if (e.key === 'ArrowRight') goToNextPage();
    });
});
