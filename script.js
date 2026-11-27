'use strict';

const MYTHS = [
    { emoji: '💧', title: 'Нужно пить ровно 8 стаканов воды в день', myth: 'Якобы каждому человеку необходимо выпивать 8 стаканов (2 литра) воды ежедневно, иначе будет обезвоживание.', fact: 'Потребность в воде индивидуальна и зависит от веса, активности, климата. Организм сам подаёт сигнал жажды. Вода также поступает из еды (овощей, фруктов, супов). Пей, когда хочешь пить — это лучший ориентир!' },
    { emoji: '❄️', title: 'От холода можно простудиться', myth: 'Если замёрзнуть или выйти на улицу без шапки — обязательно заболеешь.', fact: 'Простуду вызывают вирусы, а не холод. Холод лишь может ослабить иммунитет, но без вируса ты не заболеешь. Именно поэтому зимой люди болеют чаще — они больше времени проводят в закрытых помещениях, где вирусы легче передаются.' },
    { emoji: '🍬', title: 'Сахар делает детей гиперактивными', myth: 'Если ребёнок съест много сладкого, он станет неуправляемым и гиперактивным.', fact: 'Научные исследования не нашли связи между сахаром и гиперактивностью. Эффект, который замечают родители, часто связан с ожиданием (психологический эффект) или с общей атмосферой праздника, где обычно едят сладкое.' },
    { emoji: '📖', title: 'Чтение при тусклом свете портит зрение', myth: 'Если читать в темноте или при слабом свете, зрение необратимо ухудшится.', fact: 'Чтение при слабом свете вызывает временное напряжение глаз и усталость, но не приводит к постоянному ухудшению зрения. Глаза отдыхают после перерыва. Однако хороший свет делает чтение комфортнее и не перенапрягает глаза. Так что лучше читать при комфортном и в меру ярком свете.' },
    { emoji: '🧠', title: 'Мы используем только 10% мозга', myth: 'Якобы человек задействует лишь малую часть мозга, а остальное скрыто.', fact: 'Это миф! Мозг работает целиком, даже во сне. Разные области отвечают за разные функции. Мозг потребляет около 20% энергии организма — эволюция не позволила бы носить «ненужные» 90%.' },
    { emoji: '🍊', title: 'Витамин C лечит простуду', myth: 'Если есть много апельсинов или пить витамин C, простуда пройдёт быстрее.', fact: 'Витамин C не лечит простуду, но может немного сократить её длительность (на полдня) и облегчить симптомы. Для профилактики он почти бесполезен. Лучше — полноценное питание, сон и гигиена.' },
    { emoji: '👟', title: 'Нужно проходить 10 000 шагов в день', myth: 'Именно 10 000 шагов — золотой стандарт здоровья.', fact: 'Цифра 10 000 появилась как маркетинговый ход в 1960-х годах в Японии. Исследования показывают, что для здоровья достаточно 7000-8000 шагов. Даже 4000 шагов в день значительно снижают риск заболеваний. Ну и конечно не забываем про другие физические активности (спорт и зарядки по утрам).' },
    { emoji: '💉', title: 'Прививки вызывают аутизм', myth: 'Якобы вакцинация связана с развитием аутизма у детей.', fact: 'Это опасный миф, опровергнутый множеством исследований с участием миллионов детей. Статья, породившая миф, была признана фальшивкой и отозвана. Прививки спасают миллионы жизней ежегодно.' }
];

const QUIZ = [
    { q: 'Что на самом деле вызывает простуду?', opts: ['Холодная погода', 'Вирусы', 'Мокрые ноги', 'Сквозняк'], correct: 1 },
    { q: 'Сколько процентов мозга мы используем?', opts: ['10%', '25%', '50%', 'Почти 100%'], correct: 3 },
    { q: 'Сколько воды нужно пить в день?', opts: ['Ровно 8 стаканов', 'Столько, сколько просит организм', 'Только воду, ничего больше', 'Минимум 3 литра'], correct: 1 },
    { q: 'Какое минимальное количество шагов в день полезно для здоровья?', opts: ['10 000', '5 000', '4 000-7 000', '20 000'], correct: 2 },
    { q: 'Что лучше всего помогает при простуде?', opts: ['Только витамин C', 'Антибиотики', 'Сон, вода и время', 'Горячая ванна с лимоном'], correct: 2 }
];

const BOT_REPLIES = [
    { q: '💧 Сколько воды мне пить?', a: 'Слушай свой организм! Жажда — лучший советчик. В среднем взрослому нужно 1.5-2 литра в день, но всё зависит от активности и погоды. Вода также содержится в фруктах и супах 🍉' },
    { q: '😴 Сколько нужно спать?', a: 'Подросткам — 8-10 часов, взрослым — 7-9 часов. Важно не только количество, но и качество: ложись и вставай в одно время, не сиди в телефоне перед сном 🌙' },
    { q: '🏃 Как начать заниматься спортом?', a: 'Начни с малого! 15-20 минут в день — уже отлично. Выбери то, что нравится: танцы, плавание, велосипед. Главное — регулярность, а не интенсивность 💪' },
    { q: '🍔 Что такое здоровое питание?', a: 'Это не диеты, а баланс! Ешь разноцветные овощи, белки (мясо, рыба, бобы), сложные углеводы (крупы). Меньше сахара и фастфуда, но без фанатизма — иногда можно и вкусняшку 🥗' },
    { q: '😰 Как бороться со стрессом?', a: 'Попробуй дыхательные упражнения (4-7-8), прогулки на свежем воздухе, хобби, общение с друзьями. Если стресс сильный — не бойся обратиться к психологу, это нормально 🧘' }
];

function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

const ThemeModule = (() => {
    const STORAGE_KEY = 'myths_theme_v1';
    function init() {
        const btn = document.getElementById('theme-toggle');
        const icon = document.getElementById('theme-icon');
        if (!btn) return;
        let saved = 'light';
        try { saved = localStorage.getItem(STORAGE_KEY) || 'light'; } catch (e) {}
        if (saved === 'dark') { document.body.classList.add('dark-theme'); if (icon) icon.textContent = '☀️'; }
        btn.addEventListener('click', () => {
            const isDark = document.body.classList.toggle('dark-theme');
            if (icon) icon.textContent = isDark ? '☀️' : '🌙';
            try { localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light'); } catch (e) {}
        });
    }
    return { init };
})();

const MythsModule = (() => {
    function isMobile() { return window.innerWidth <= 768; }

    function createMythCard(myth, index) {
        const article = document.createElement('article');
        article.className = 'myth-card reveal';
        article.dataset.index = index;
        article.tabIndex = 0;
        article.setAttribute('role', 'button');
        article.setAttribute('aria-label', `Миф: ${myth.title}. Нажми, чтобы узнать правду`);

        const inner = document.createElement('div');
        inner.className = 'myth-card__inner';

        const front = document.createElement('div');
        front.className = 'myth-card__face myth-card__front';
        front.innerHTML = `
            <span class="myth-card__badge">МИФ</span>
            <div class="myth-card__emoji" aria-hidden="true">${escapeHtml(myth.emoji)}</div>
            <h3 class="myth-card__title">${escapeHtml(myth.title)}</h3>
            <span class="myth-card__hint">Нажми, чтобы перевернуть ↻</span>
        `;

        const back = document.createElement('div');
        back.className = 'myth-card__face myth-card__back';
        back.innerHTML = `
            <div class="myth-card__back-header">
                <div class="myth-card__back-emoji" aria-hidden="true">${escapeHtml(myth.emoji)}</div>
                <div class="myth-card__back-title">Разоблачение!</div>
            </div>
            <div class="myth-card__back-content">
                <span class="myth-card__label myth-card__label--myth">❌ Миф</span>
                <p class="myth-card__text">${escapeHtml(myth.myth)}</p>
                <span class="myth-card__label myth-card__label--fact">✅ Реальность</span>
                <p class="myth-card__text"><strong>${escapeHtml(myth.fact)}</strong></p>
            </div>
            <div class="myth-card__close-hint">Нажми ещё раз, чтобы закрыть</div>
        `;

        inner.appendChild(front);
        inner.appendChild(back);
        article.appendChild(inner);
        return article;
    }

    function init() {
        const grid = document.getElementById('myths-grid');
        if (!grid) return;

        MYTHS.forEach((myth, i) => {
            grid.appendChild(createMythCard(myth, i));
        });

        grid.querySelectorAll('.myth-card').forEach(card => {
            const toggle = () => {
                if (isMobile()) {
                    openMythModal(parseInt(card.dataset.index, 10));
                } else {
                    grid.querySelectorAll('.myth-card.flipped').forEach(c => {
                        if (c !== card) c.classList.remove('flipped');
                    });
                    card.classList.toggle('flipped');
                }
            };
            card.addEventListener('click', toggle);
            card.addEventListener('keydown', e => {
                if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
            });
        });

        if (!isMobile()) {
            document.addEventListener('click', e => {
                if (!e.target.closest('.myth-card')) {
                    grid.querySelectorAll('.myth-card.flipped').forEach(c => c.classList.remove('flipped'));
                }
            });
        }

        const modal = document.getElementById('myth-modal');
        if (modal) {
            modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', closeMythModal));
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeMythModal();
            });
        }
    }

    function openMythModal(index) {
        const myth = MYTHS[index];
        if (!myth) return;
        const modal = document.getElementById('myth-modal');
        const body = document.getElementById('myth-modal-body');
        if (!modal || !body) return;

        body.innerHTML = `
            <div class="myth-modal__header">
                <div class="myth-modal__emoji">${escapeHtml(myth.emoji)}</div>
                <div class="myth-modal__title">${escapeHtml(myth.title)}</div>
            </div>
            <div class="myth-modal__section">
                <span class="myth-modal__label myth-modal__label--myth">❌ Миф</span>
                <p class="myth-modal__text">${escapeHtml(myth.myth)}</p>
            </div>
            <div class="myth-modal__section">
                <span class="myth-modal__label myth-modal__label--fact">✅ Реальность</span>
                <p class="myth-modal__text"><strong>${escapeHtml(myth.fact)}</strong></p>
            </div>
        `;

        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        const content = modal.querySelector('.myth-modal__content');
        if (content) content.scrollTop = 0;
    }

    function closeMythModal() {
        const modal = document.getElementById('myth-modal');
        if (!modal) return;
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    return { init };
})();

const QuizModule = (() => {
    let current = 0, score = 0, answered = false;
    const $ = id => document.getElementById(id);

    function init() {
        if (!$('question-text')) return;
        $('total-q').textContent = QUIZ.length;
        load();
        $('restart-quiz').addEventListener('click', restart);
    }

    function load() {
        answered = false;
        const q = QUIZ[current];
        $('current-q').textContent = current + 1;
        $('question-text').textContent = q.q;
        const opts = $('options');
        opts.innerHTML = '';
        q.opts.forEach((text, i) => {
            const btn = document.createElement('button');
            btn.className = 'quiz__option';
            btn.textContent = text;
            btn.addEventListener('click', () => select(i));
            opts.appendChild(btn);
        });
        updateProgress();
    }

    function select(index) {
        if (answered) return;
        answered = true;
        const q = QUIZ[current];
        document.querySelectorAll('.quiz__option').forEach((opt, i) => {
            if (i === q.correct) opt.classList.add('correct');
            if (i === index && i !== q.correct) opt.classList.add('incorrect');
            opt.disabled = true;
        });
        if (index === q.correct) score++;
        setTimeout(() => { current++; current < QUIZ.length ? load() : showResult(); }, 1800);
    }

    function updateProgress() {
        const p = (current / QUIZ.length) * 100;
        document.querySelector('.quiz__progress-bar').style.width = p + '%';
    }

    function showResult() {
        document.querySelector('.quiz__progress-bar').style.width = '100%';
        document.querySelector('.quiz__progress').setAttribute('aria-valuenow', '100');
        document.querySelector('.quiz__question-container').classList.add('hidden');
        $('quiz-result').classList.remove('hidden');
        const pct = (score / QUIZ.length) * 100;
        let icon, title, text;
        if (pct >= 80) { icon = '🏆'; title = 'Ты настоящий эксперт!'; text = 'Ты отлично разбираешься в здоровье. Так держать!'; }
        else if (pct >= 60) { icon = '👍'; title = 'Хороший результат!'; text = 'Ты знаешь многое, но есть что повторить.'; }
        else { icon = '📚'; title = 'Есть куда расти!'; text = 'Перечитай мифы выше и попробуй снова.'; }
        $('result-icon').textContent = icon;
        $('result-title').textContent = title;
        $('result-text').textContent = text;
        $('result-score').textContent = `Твой результат: ${score} из ${QUIZ.length}`;
    }

    function restart() {
        current = 0; score = 0;
        $('quiz-result').classList.add('hidden');
        document.querySelector('.quiz__question-container').classList.remove('hidden');
        load();
    }
    return { init };
})();

const GameModule = (() => {
    const STORAGE_KEY = 'myths_game_record_v1';
    const GAME_TIME = 40;

    const STATEMENTS = [
        { text: 'Кофе умеренными порциями не обезвоживает организм', emoji: '☕', isMyth: false },
        { text: 'Холодный душ укрепляет иммунитет', emoji: '🚿', isMyth: false },
        { text: 'Молоко обязательно для крепких костей', emoji: '🥛', isMyth: true },
        { text: 'Стресс может вызывать появление седых волос', emoji: '😰', isMyth: false },
        { text: 'Шоколад напрямую вызывает прыщи', emoji: '🍫', isMyth: true },
        { text: 'Мозг не чувствует боли (нет болевых рецепторов)', emoji: '🧠', isMyth: false },
        { text: 'Сердце бьётся около 100 000 раз в день', emoji: '❤️', isMyth: false },
        { text: 'Желудок обновляет слой слизи каждые 3-4 дня', emoji: '🫃', isMyth: false },
        { text: 'Человек теряет около 600 000 частиц кожи в час', emoji: '🧬', isMyth: false },
        { text: 'Смех снижает уровень кортизола (гормона стресса)', emoji: '😄', isMyth: false },
        { text: 'Прогулка после еды улучшает пищеварение', emoji: '🚶', isMyth: false },
        { text: 'Горячая ванна перед сном улучшает качество сна', emoji: '🛁', isMyth: false },
        { text: 'Зевота заразительна', emoji: '🥱', isMyth: false },
        { text: 'Музыка снижает тревожность', emoji: '🎵', isMyth: false },
        { text: 'Объятия высвобождают окситоцин (гормон привязанности)', emoji: '🤗', isMyth: false },
        { text: 'Солнечный свет помогает вырабатывать витамин D', emoji: '☀️', isMyth: false },
        { text: 'Мёд помогает при кашле лучше некоторых сиропов', emoji: '🍯', isMyth: false },
        { text: 'Витамин D можно получить только из солнца', emoji: '💊', isMyth: true },
        { text: 'Бананы богаты калием', emoji: '🍌', isMyth: false },
        { text: 'Зелёный чай значительно ускоряет метаболизм', emoji: '🍵', isMyth: true },
        { text: 'Нужно пить ровно 8 стаканов воды в день', emoji: '💧', isMyth: true },
        { text: 'Простуду вызывают вирусы, а не холод', emoji: '🦠', isMyth: false },
        { text: 'Сахар делает детей гиперактивными', emoji: '🍬', isMyth: true },
        { text: 'Мозг работает целиком, даже во сне', emoji: '🧠', isMyth: false },
        { text: 'Чтение при тусклом свете портит зрение', emoji: '📖', isMyth: true },
        { text: 'Витамин C немного сокращает длительность простуды', emoji: '🍊', isMyth: false },
        { text: '10 000 шагов — обязательная норма для всех', emoji: '👟', isMyth: true },
        { text: 'Прививки не вызывают аутизм', emoji: '💉', isMyth: false },
        { text: 'Нужно спать 7-9 часов для восстановления', emoji: '😴', isMyth: false },
        { text: 'Обезвоживание на 2% ухудшает концентрацию', emoji: '💦', isMyth: false },
        { text: 'Холод напрямую вызывает простуду', emoji: '❄️', isMyth: true },
        { text: '30 минут активности в день снижают риск депрессии', emoji: '🏃', isMyth: false },
        { text: 'Мозг использует только 10% своих возможностей', emoji: '⚡', isMyth: true },
        { text: 'Разноцветная тарелка = больше витаминов', emoji: '🥗', isMyth: false },
        { text: 'Антибиотики лечат вирусную простуду', emoji: '💊', isMyth: true },
        { text: 'Медитация помогает бороться со стрессом', emoji: '🧘', isMyth: false },
        { text: 'Нельзя есть после 18:00', emoji: '🍽️', isMyth: true },
        { text: 'Регулярные осмотры у врача спасают жизни', emoji: '🩺', isMyth: false },
        { text: 'Натуральные продукты всегда безопаснее аптечных', emoji: '🌿', isMyth: true },
        { text: 'Сон очищает мозг от токсинов', emoji: '🌙', isMyth: false }
    ];

    let questions = [];
    let currentIndex = 0;
    let score = 0;
    let correct = 0;
    let wrong = 0;
    let timeLeft = GAME_TIME;
    let timerId = null;
    let isPlaying = false;

    const $ = id => document.getElementById(id);

    function shuffle(arr) {
        const a = [...arr];
        for (let i = a.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [a[i], a[j]] = [a[j], a[i]];
        }
        return a;
    }

    function getBestScore() {
        try { return parseInt(localStorage.getItem(STORAGE_KEY) || '0', 10); } catch (e) { return 0; }
    }

    function saveBestScore(s) {
        try { localStorage.setItem(STORAGE_KEY, String(s)); } catch (e) {}
    }

    function showScreen(id) {
        ['game-start', 'game-play', 'game-result'].forEach(s => { $(s).classList.add('hidden'); });
        $(id).classList.remove('hidden');
    }

    function startGame() {
        questions = shuffle(STATEMENTS).slice(0, 15);
        currentIndex = 0;
        score = 0;
        correct = 0;
        wrong = 0;
        timeLeft = GAME_TIME;
        isPlaying = true;

        $('game-score').textContent = '0';
        $('game-timer').textContent = GAME_TIME;
        $('game-timer').classList.remove('danger');
        $('game-timer-bar').style.width = '100%';

        showScreen('game-play');
        showQuestion();
        startTimer();
    }

    function showQuestion() {
        if (currentIndex >= questions.length) { endGame(); return; }
        const q = questions[currentIndex];
        const card = $('game-card');
        card.classList.remove('correct', 'wrong');
        void card.offsetWidth;
        $('game-card-emoji').textContent = q.emoji;
        $('game-card-text').textContent = q.text;
        $('game-progress').textContent = `${currentIndex + 1}/${questions.length}`;
        $('game-btn-myth').disabled = false;
        $('game-btn-fact').disabled = false;
    }

    function handleAnswer(userSaysMyth) {
        if (!isPlaying) return;
        const q = questions[currentIndex];
        const isCorrect = userSaysMyth === q.isMyth;
        const card = $('game-card');
        $('game-btn-myth').disabled = true;
        $('game-btn-fact').disabled = true;

        if (isCorrect) {
            score += 10;
            correct++;
            card.classList.add('correct');
        } else {
            score = Math.max(0, score - 5);
            wrong++;
            card.classList.add('wrong');
        }

        $('game-score').textContent = score;
        setTimeout(() => { currentIndex++; showQuestion(); }, 600);
    }

    function startTimer() {
        clearInterval(timerId);
        timerId = setInterval(() => {
            timeLeft--;
            $('game-timer').textContent = timeLeft;
            const percent = (timeLeft / GAME_TIME) * 100;
            $('game-timer-bar').style.width = percent + '%';
            if (timeLeft <= 10) $('game-timer').classList.add('danger');
            if (timeLeft <= 0) endGame();
        }, 1000);
    }

    function getRank(s) {
        if (s >= 120) return { icon: '🏆', name: 'Разрушитель мифов' };
        if (s >= 80)  return { icon: '🥇', name: 'Эксперт здоровья' };
        if (s >= 50)  return { icon: '🥈', name: 'Знаток фактов' };
        if (s >= 20)  return { icon: '🥉', name: 'Начинающий исследователь' };
        return { icon: '📚', name: 'Новичок' };
    }

    function endGame() {
        isPlaying = false;
        clearInterval(timerId);
        const best = getBestScore();
        const isNewRecord = score > best;
        if (isNewRecord) saveBestScore(score);
        const finalBest = Math.max(best, score);
        const rank = getRank(score);

        $('game-result-icon').textContent = rank.icon;
        $('game-result-title').textContent = isNewRecord ? '🎉 Новый рекорд!' : 'Игра окончена!';
        $('game-result-score').textContent = score + ' очков';
        $('game-result-rank').textContent = `Твоё звание: ${rank.name}`;
        $('game-correct').textContent = correct;
        $('game-wrong').textContent = wrong;
        $('game-best').textContent = finalBest;
        showScreen('game-result');
    }

    function init() {
        $('game-best-score').textContent = getBestScore();
        $('game-start-btn').addEventListener('click', startGame);
        $('game-restart-btn').addEventListener('click', () => { $('game-best-score').textContent = getBestScore(); showScreen('game-start'); });
        $('game-btn-myth').addEventListener('click', () => handleAnswer(true));
        $('game-btn-fact').addEventListener('click', () => handleAnswer(false));

        document.addEventListener('keydown', e => {
            if (!isPlaying) return;
            if (e.key === 'ArrowLeft' || e.key === '1') handleAnswer(true);
            if (e.key === 'ArrowRight' || e.key === '2') handleAnswer(false);
        });
    }
    return { init };
})();

const GalleryModule = (() => {
    function init() {
        const items = document.querySelectorAll('.gallery__item');
        const lightbox = document.getElementById('lightbox');
        if (!items.length || !lightbox) return;
        const img = document.getElementById('lightbox-img');
        const title = document.getElementById('lightbox-title');
        const fact = document.getElementById('lightbox-fact');

        items.forEach(item => {
            const picture = item.querySelector('img');
            picture.addEventListener('error', () => item.classList.add('no-img'));
            item.addEventListener('click', () => {
                if (!item.classList.contains('no-img')) {
                    img.src = picture.src;
                    img.alt = picture.alt;
                    img.classList.remove('hidden');
                } else {
                    img.classList.add('hidden');
                }
                title.textContent = item.dataset.title;
                fact.textContent = item.dataset.fact;
                lightbox.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            });
        });
        const close = () => { lightbox.classList.add('hidden'); document.body.style.overflow = ''; };
        lightbox.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
        document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.classList.contains('hidden')) close(); });
    }
    return { init };
})();

const PrivacyModule = (() => {
    function init() {
        const link = document.getElementById('privacy-link');
        const modal = document.getElementById('privacy-modal');
        if (!link || !modal) return;

        link.addEventListener('click', e => {
            e.preventDefault();
            modal.classList.remove('hidden');
            document.body.style.overflow = 'hidden';
        });

        modal.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', () => {
            modal.classList.add('hidden');
            document.body.style.overflow = '';
        }));

        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
                modal.classList.add('hidden');
                document.body.style.overflow = '';
            }
        });
    }
    return { init };
})();

const ChatbotModule = (() => {
    let isOpen = false;
    function init() {
        const trigger = document.getElementById('chatbot-trigger');
        const window_ = document.getElementById('chatbot-window');
        const replies = document.getElementById('chatbot-replies');
        if (!trigger) return;
        replies.innerHTML = BOT_REPLIES.map((r, i) => `<button class="chatbot__quick-reply" data-index="${i}">${escapeHtml(r.q)}</button>`).join('');
        trigger.addEventListener('click', () => {
            isOpen = !isOpen;
            window_.classList.toggle('active', isOpen);
            trigger.classList.toggle('active', isOpen);
            trigger.textContent = isOpen ? '✕' : '?';
            trigger.setAttribute('aria-expanded', isOpen);
        });
        replies.addEventListener('click', e => {
            const btn = e.target.closest('.chatbot__quick-reply');
            if (!btn) return;
            handleReply(BOT_REPLIES[parseInt(btn.dataset.index, 10)]);
        });
    }
    function handleReply(reply) {
        const messages = document.getElementById('chatbot-messages');
        const userMsg = document.createElement('div');
        userMsg.className = 'chatbot__message chatbot__message--user';
        const userBubble = document.createElement('div');
        userBubble.className = 'chatbot__bubble';
        userBubble.textContent = reply.q;
        userMsg.appendChild(userBubble);
        messages.appendChild(userMsg);
        setTimeout(() => {
            const botMsg = document.createElement('div');
            botMsg.className = 'chatbot__message chatbot__message--bot';
            const botBubble = document.createElement('div');
            botBubble.className = 'chatbot__bubble';
            botBubble.textContent = reply.a;
            botMsg.appendChild(botBubble);
            messages.appendChild(botMsg);
            messages.scrollTop = messages.scrollHeight;
        }, 500);
        messages.scrollTop = messages.scrollHeight;
    }
    return { init };
})();

const RevealModule = (() => {
    function init() {
        const items = document.querySelectorAll('.reveal');
        if (!items.length) return;
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } });
        }, { threshold: 0.15 });
        items.forEach(item => observer.observe(item));
    }
    return { init };
})();

const MenuModule = (() => {
    function init() {
        const toggle = document.querySelector('.nav__toggle');
        const list = document.querySelector('.nav__list');
        if (!toggle || !list) return;
        toggle.addEventListener('click', () => {
            const expanded = list.classList.toggle('active');
            toggle.classList.toggle('active');
            toggle.setAttribute('aria-expanded', expanded);
        });
        list.querySelectorAll('a').forEach(a => {
            a.addEventListener('click', () => {
                list.classList.remove('active');
                toggle.classList.remove('active');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }
    return { init };
})();

document.addEventListener('DOMContentLoaded', () => {
    ThemeModule.init();
    MythsModule.init();
    QuizModule.init();
    GameModule.init();
    GalleryModule.init();
    PrivacyModule.init();
    ChatbotModule.init();
    RevealModule.init();
    MenuModule.init();
});