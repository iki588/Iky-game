let currentLevel = parseInt(localStorage.getItem('animal_lv')) || 0;
let score = parseInt(localStorage.getItem('animal_sc')) || 0;
let hints = localStorage.getItem('animal_hint') === null ? 3 : parseInt(localStorage.getItem('animal_hint'));
let lives = 3;

function init() {
    if (currentLevel >= questions.length) {
        document.getElementById('question-text').innerText = "TAMAT! Kamu hebat!";
        return;
    }
    const q = questions[currentLevel];
    document.getElementById('level-display').innerText = currentLevel + 1;
    document.getElementById('score').innerText = score;
    document.getElementById('hint-display').innerText = hints;
    document.getElementById('lives-container').innerText = "❤️".repeat(lives);
    document.getElementById('question-text').innerText = q.q;

    // Slots
    const slots = document.getElementById('answer-slots');
    slots.innerHTML = '';
    [...q.a].forEach(c => {
        const s = document.createElement('div');
        s.className = 'slot';
        if(c === ' ') s.style.opacity = '0';
        slots.appendChild(s);
    });

    // Options
    const opts = document.getElementById('options-container');
    opts.innerHTML = '';
    [...q.opts].sort(() => Math.random() - 0.5).forEach(o => {
        const b = document.createElement('button');
        b.className = 'btn-option';
        b.innerText = o;
        b.onclick = () => check(o);
        opts.appendChild(b);
    });
}

function check(val) {
    const q = questions[currentLevel];
    if (val === q.a) {
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        score += 10;
        currentLevel++;
        if (currentLevel % 10 === 0) hints++;
        save();
        showFeedback("BENAR!", true);
        setTimeout(() => { hideFeedback(); init(); }, 1500);
    } else {
        lives--;
        document.getElementById('lives-container').innerText = "❤️".repeat(lives);
        showFeedback("SALAH!", false);
        if (lives <= 0) {
            setTimeout(() => { 
                alert(`Game Over! Ulangi Level ${currentLevel + 1}`);
                lives = 3; 
                hideFeedback();
                init(); 
            }, 500);
        } else {
            setTimeout(hideFeedback, 1000);
        }
    }
}

document.getElementById('btn-hint').onclick = () => {
    if (hints > 0) {
        hints--;
        save();
        check(questions[currentLevel].a);
    }
};

function save() {
    localStorage.setItem('animal_lv', currentLevel);
    localStorage.setItem('animal_sc', score);
    localStorage.setItem('animal_hint', hints);
}

function showFeedback(txt, win) {
    const f = document.getElementById('feedback-msg');
    f.innerText = txt;
    f.style.color = win ? '#55efc4' : '#ff7675';
    f.classList.remove('hidden');
}

function hideFeedback() { document.getElementById('feedback-msg').classList.add('hidden'); }

init();