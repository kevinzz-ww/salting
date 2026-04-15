// Data Pertanyaan Salting
const saltingQuestions = [
    {
        query: "1. Kamu tahu gak bedanya kamu sama jarum jam? 🙈",
        options: ["Gak tau", "Apa tuhh?"],
        answer: "Kalau jam muterin angka, kalau kamu muterin pikiranku... 🕒💖"
    },
    {
        query: "2. Aku mau laporin kamu ke polisi! 🚓",
        options: ["Loh, kenapa?", "Kok gitu??"],
        answer: "Soalnya kamu udah mencuri hatiku tanpa izin... 😜💖"
    },
    {
        query: "3. Boleh pinjam flashdisk gak? 💻",
        options: ["Buat apa?", "Nih, mau nyimpen apa emangnya?"],
        answer: "Aku mau transfer hatiku ke kamu... ✨"
    },
    {
        query: "4. Coba tebak, di dunia ini ada 3 hal yang gak bisa dihitung... 🌌",
        options: ["Coba kasih tau", "Pasti gombal nih"],
        answer: "Bintang di langit, pasir di pantai, sama cintaku ke kamu... 💕"
    },
    {
        query: "5. Katanya bidadari itu cuma mitos lho... 👼",
        options: ["Terus?", "Emang iya kan?"],
        answer: "Tapi kok sekarang di depanku ada bidadari yang lagi baca tulisan ini ya? 🥺"
    }
];

// Data Pertanyaan Pacaran (5 basa basi, 2 merasuk)
const pacaranQuestions = [
    {
        query: "1. Hai... lagi apa nih? Keliatannya asik banget bacanya... 👀",
        options: ["Lagi baca tulisan ini!", "Lagi mikirin sesuatu..."],
        getAnswer: (opt) => opt === "Lagi baca tulisan ini!" ? "Fokus banget sih bacanya, gemes deh! 🥰" : "Hayo mikirin siapa tuh? Mikirin aku ya? 😜"
    },
    {
        query: "2. Kalau weekend gini biasanya kamu suka jalan-jalan atau di rumah aja? 🏡",
        options: ["Jalan-jalan doong", "Di rumah aja, mager"],
        getAnswer: (opt) => opt === "Jalan-jalan doong"
            ? "Wah, asik banget! Nanti jalan-jalannya sama aku yaa 🚗💨"
            : "Sama dong! Kalo gitu nanti kubawain jajan ke rumah yaa, kita nonton bareng 🍕❤️"
    },
    {
        query: "3. Btw, dari kemarin aku kepikiran sesuatu nih... 🤔",
        options: ["Kepikiran apa tuh?", "Hmm.. pasti mikirin aku ya?"],
        getAnswer: (opt) => "Iya bener... kepikiran kamu terus dari kemarin 🥺"
    },
    {
        query: "4. Kamu ngerasa gak sih kalau kita tuh makin lama makin nyambung? 🔗",
        options: ["Iya sih ngerasa", "Masa sih?"],
        getAnswer: (opt) => opt === "Iya sih ngerasa" ? "Tuh kan... emang frekuensi kita udah sama kayaknya! ✨" : "Kamu mungkin belum nyadar aja, tapi kita tuh cocok banget tau! 💘"
    },
    {
        query: "5. Kalau misalkan ada orang yang naksir berat sama kamu, kamu bakal ngapain? 😳",
        options: ["Lihat-lihat dulu orangnya", "Gatau dehh, bingung"],
        getAnswer: (opt) => "Kalau orangnya lucu, baik, dan sayang sama kamu, boleh dong dikasih kesempatan? 😉"
    },
    {
        query: "6. Aku gatau sejak kapan, tapi aku ngerasa nyaman banget dan seneng bahas apapun sama kamu... 🥺",
        options: ["Sama... aku juga", "Bisa aja ih gombalnya"],
        getAnswer: (opt) => "Serius tau! Kamu tuh spesial banget buat aku... 💖"
    },
    {
        query: "7. Dan sejujurnya, orang yang naksir berat sama kamu itu... Aku. Kamu mau gak jadi pacarku? 💐",
        options: [] // Special case for final question
    }
];

// State
let saltingIndex = 0;
let pacaranIndex = 0;

// Referensi DOM
const pages = {
    home: document.getElementById('home-page'),
    salting: document.getElementById('salting-page'),
    pacaran: document.getElementById('pacaran-page'),
    result: document.getElementById('result-page')
};

function showPage(pageId) {
    Object.values(pages).forEach(page => {
        page.classList.remove('active');
        page.classList.remove('fade-in');
    });
    pages[pageId].classList.add('active');
    pages[pageId].classList.add('fade-in');
}

// --- LOGIKA TEST SALTING ---
function startSalting() {
    saltingIndex = 0;
    updateSaltingUI();
    showPage('salting');
}

function updateSaltingUI() {
    const currentQ = saltingQuestions[saltingIndex];
    document.getElementById('salting-question').textContent = currentQ.query;
    document.getElementById('salting-answer').style.display = 'none';
    document.getElementById('salting-next-container').style.display = 'none';

    const optionsContainer = document.getElementById('salting-options');
    optionsContainer.style.display = 'flex';
    optionsContainer.innerHTML = '';

    currentQ.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.textContent = opt;
        btn.onclick = () => showSaltingAnswer(currentQ.answer);
        optionsContainer.appendChild(btn);
    });

    const progress = ((saltingIndex) / saltingQuestions.length) * 100;
    document.getElementById('salting-progress').style.width = progress + '%';
}

function showSaltingAnswer(answerText) {
    document.getElementById('salting-options').style.display = 'none';
    const answerEl = document.getElementById('salting-answer');
    answerEl.textContent = answerText;
    answerEl.style.display = 'block';
    answerEl.classList.add('bounce');

    document.getElementById('salting-next-container').style.display = 'flex';
}

function nextSalting() {
    saltingIndex++;
    if (saltingIndex < saltingQuestions.length) {
        updateSaltingUI();
    } else {
        showResult("Cieee Salting Yaaa! 😚💘", "Mukanya udah merah tuh, gak usah ngelak lagiii hihihi!");
    }
}

// --- LOGIKA TEST PACARAN ---
function startPacaran() {
    pacaranIndex = 0;
    updatePacaranUI();
    showPage('pacaran');
}

function updatePacaranUI() {
    const currentQ = pacaranQuestions[pacaranIndex];
    document.getElementById('pacaran-question').textContent = currentQ.query;
    document.getElementById('pacaran-answer').style.display = 'none';
    document.getElementById('pacaran-next-container').style.display = 'none';

    const progress = ((pacaranIndex) / pacaranQuestions.length) * 100;
    document.getElementById('pacaran-progress').style.width = progress + '%';

    const optionsContainer = document.getElementById('pacaran-options');
    optionsContainer.style.display = 'flex';
    optionsContainer.innerHTML = ''; // Bersihkan opsi sebelumnya

    // Jika masih di pertanyaan biasa
    if (pacaranIndex < pacaranQuestions.length - 1) {
        currentQ.options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-secondary';
            btn.textContent = opt;
            btn.onclick = () => showPacaranAnswer(currentQ.getAnswer(opt));
            optionsContainer.appendChild(btn);
        });
    } else {
        // Pertanyaan terakhir (nembak)
        const btnBeneran = document.createElement('button');
        btnBeneran.className = 'btn btn-primary bounce';
        btnBeneran.textContent = 'Mau! 😍';
        btnBeneran.onclick = () => showResult("YAYYY!! 🎉💖", "Akhirnya jadian! Nanti Kita jalan jalan Yaww!");

        const btnGak = document.createElement('button');
        btnGak.id = 'btn-run';
        btnGak.className = 'btn btn-secondary btn-runaway';
        btnGak.textContent = 'Gak Mau 😜';
        btnGak.onmouseover = moveButton;
        btnGak.onclick = moveButton; // untuk di hape biar loncat pas di klik

        optionsContainer.style.flexDirection = 'row';
        optionsContainer.style.justifyContent = 'center';

        optionsContainer.appendChild(btnBeneran);
        optionsContainer.appendChild(btnGak);
    }
}

function showPacaranAnswer(answerText) {
    document.getElementById('pacaran-options').style.display = 'none';
    const answerEl = document.getElementById('pacaran-answer');
    answerEl.textContent = answerText;
    answerEl.style.display = 'block';
    answerEl.classList.add('bounce');

    document.getElementById('pacaran-next-container').style.display = 'flex';
}

function nextPacaran() {
    pacaranIndex++;
    if (pacaranIndex < pacaranQuestions.length) {
        updatePacaranUI();
    }
}

function moveButton(e) {
    const btn = document.getElementById('btn-run');
    // Ambil ukuran window dan kurangi ukuran tombol biar gak keluar batas
    const maxX = window.innerWidth - btn.offsetWidth - 50;
    const maxY = window.innerHeight - btn.offsetHeight - 50;

    // Set posisi random
    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    btn.style.position = 'fixed';
    btn.style.left = randomX + 'px';
    btn.style.top = randomY + 'px';
}

// --- LOGIKA HASIL & UMUM ---
function showResult(title, desc) {
    document.getElementById('result-title').textContent = title;
    document.getElementById('result-desc').textContent = desc;
    showPage('result');
    spawnManyEmojis();
}

function goHome() {
    showPage('home');
}

// --- LOGIKA EMOJI LOVE BETERBANGAN ---
document.addEventListener('click', (e) => {
    // Abaikan jika yang diklik adalah tombol lari
    if (e.target.id === 'btn-run') return;
    spawnEmoji(e.clientX, e.clientY);
});

function spawnEmoji(x, y) {
    const emojis = ['💖', '💕', '💘', '😍', '✨', '🥰'];
    const emojiStr = emojis[Math.floor(Math.random() * emojis.length)];

    const emoji = document.createElement('div');
    emoji.className = 'floating-emoji';
    emoji.textContent = emojiStr;
    emoji.style.left = (x - 15) + 'px'; // tengahin sedikit
    emoji.style.top = (y - 15) + 'px';

    document.getElementById('emoji-container').appendChild(emoji);

    // Hapus element setelah animasi selesai (2 detik)
    setTimeout(() => {
        emoji.remove();
    }, 2000);
}

function spawnManyEmojis() {
    for (let i = 0; i < 30; i++) {
        setTimeout(() => {
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * window.innerHeight;
            spawnEmoji(x, y);
        }, i * 100);
    }
}
