// Edebiyat Dünyası - Ana Uygulama
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.content-section');
    const themeBtn = document.getElementById('theme-btn');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    const closeBtn = document.querySelector('.close-btn');

    // Quiz State
    let currentQuestion = 0;
    let score = 0;
    let shuffledQuestions = [];

    // Initialize App
    init();

    function init() {
        loadStats();
        loadFeaturedAuthors();
        loadDailyPoem();
        loadYazarlar();
        loadEserler();
        loadSiirler();
        loadTerimler();
        setupEventListeners();
        loadTheme();
    }

    // Event Listeners
    function setupEventListeners() {
        // Navigation
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const section = btn.dataset.section;
                navigateToSection(section);
            });
        });

        // Theme Toggle
        themeBtn.addEventListener('click', toggleTheme);

        // Search
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') performSearch();
        });

        // Modal Close
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Filters
        document.getElementById('donem-filter').addEventListener('change', filterYazarlar);
        document.getElementById('tur-filter').addEventListener('change', filterEserler);

        // Alphabet Filter
        document.querySelectorAll('.letter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.letter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                filterTerimler(btn.dataset.letter);
            });
        });

        // Quiz Buttons
        document.getElementById('start-quiz-btn').addEventListener('click', startQuiz);
        document.getElementById('restart-quiz-btn').addEventListener('click', restartQuiz);
        document.getElementById('next-btn').addEventListener('click', nextQuestion);
    }

    // Navigation
    function navigateToSection(sectionId) {
        navButtons.forEach(btn => {
            btn.classList.toggle('active', btn.dataset.section === sectionId);
        });
        sections.forEach(section => {
            section.classList.toggle('active', section.id === sectionId);
        });
    }

    // Theme
    function toggleTheme() {
        const isDark = document.body.hasAttribute('data-theme');
        if (isDark) {
            document.body.removeAttribute('data-theme');
            themeBtn.textContent = '🌙 Karanlık Mod';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.setAttribute('data-theme', 'dark');
            themeBtn.textContent = '☀️ Aydınlık Mod';
            localStorage.setItem('theme', 'dark');
        }
    }

    function loadTheme() {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.setAttribute('data-theme', 'dark');
            themeBtn.textContent = '☀️ Aydınlık Mod';
        }
    }

    // Stats
    function loadStats() {
        animateNumber('yazar-sayisi', yazarlar.length);
        animateNumber('eser-sayisi', eserler.length);
        animateNumber('siir-sayisi', siirler.length);
        animateNumber('terim-sayisi', terimler.length);
    }

    function animateNumber(elementId, target) {
        const element = document.getElementById(elementId);
        let current = 0;
        const increment = Math.ceil(target / 30);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = current;
        }, 50);
    }

    // Featured Authors
    function loadFeaturedAuthors() {
        const container = document.getElementById('featured-authors');
        const featured = yazarlar.slice(0, 4);
        container.innerHTML = featured.map(yazar => createYazarCard(yazar)).join('');
    }

    // Daily Poem
    function loadDailyPoem() {
        const container = document.getElementById('daily-poem');
        const randomIndex = Math.floor(Math.random() * siirler.length);
        const siir = siirler[randomIndex];
        const excerpt = siir.metin.split('\n').slice(0, 4).join('\n');

        container.innerHTML = `
            <h4>${siir.baslik}</h4>
            <p class="author">— ${siir.sair}</p>
            <p class="excerpt">${excerpt}...</p>
        `;
        container.onclick = () => showSiirDetail(siir);
    }

    // Load Yazarlar
    function loadYazarlar(filter = '') {
        const container = document.getElementById('yazarlar-list');
        let filteredYazarlar = yazarlar;

        if (filter) {
            filteredYazarlar = yazarlar.filter(y => y.donem === filter);
        }

        container.innerHTML = filteredYazarlar.map(yazar => createYazarCard(yazar)).join('');
    }

    function filterYazarlar() {
        const filter = document.getElementById('donem-filter').value;
        loadYazarlar(filter);
    }

    function createYazarCard(yazar) {
        return `
            <div class="card" onclick="showYazarDetail(${yazar.id})">
                <div class="card-header">
                    <h3>${yazar.resim} ${yazar.ad}</h3>
                    <p class="subtitle">${yazar.dogum} - ${yazar.olum}</p>
                </div>
                <div class="card-body">
                    <p>${yazar.kisaOzet}</p>
                    <div class="card-meta">
                        <span class="card-tag">${getDonemlabel(yazar.donem)}</span>
                        <span>${yazar.onemliEserler.length} eser</span>
                    </div>
                </div>
            </div>
        `;
    }

    function getDonemlabel(donem) {
        const labels = {
            'tanzimat': 'Tanzimat',
            'serveti-funun': 'Servet-i Fünun',
            'milli': 'Milli Edebiyat',
            'cumhuriyet': 'Cumhuriyet',
            'cagdas': 'Çağdaş'
        };
        return labels[donem] || donem;
    }

    // Global function for onclick
    window.showYazarDetail = function(id) {
        const yazar = yazarlar.find(y => y.id === id);
        if (!yazar) return;

        modalBody.innerHTML = `
            <h2>${yazar.resim} ${yazar.ad}</h2>
            <p class="subtitle">${yazar.dogum} - ${yazar.olum} | ${getDonemlabel(yazar.donem)}</p>
            <div class="biography">
                <p>${yazar.biyografi}</p>
            </div>
            <h3>Önemli Eserleri</h3>
            <ul class="works-list">
                ${yazar.onemliEserler.map(eser => `<li>${eser}</li>`).join('')}
            </ul>
        `;
        openModal();
    };

    // Load Eserler
    function loadEserler(filter = '') {
        const container = document.getElementById('eserler-list');
        let filteredEserler = eserler;

        if (filter) {
            filteredEserler = eserler.filter(e => e.tur === filter);
        }

        container.innerHTML = filteredEserler.map(eser => createEserCard(eser)).join('');
    }

    function filterEserler() {
        const filter = document.getElementById('tur-filter').value;
        loadEserler(filter);
    }

    function createEserCard(eser) {
        return `
            <div class="card" onclick="showEserDetail(${eser.id})">
                <div class="card-header">
                    <h3>${eser.ad}</h3>
                    <p class="subtitle">${eser.yazar} (${eser.yil})</p>
                </div>
                <div class="card-body">
                    <p>${eser.ozet.substring(0, 120)}...</p>
                    <div class="card-meta">
                        <span class="card-tag">${getTurLabel(eser.tur)}</span>
                    </div>
                </div>
            </div>
        `;
    }

    function getTurLabel(tur) {
        const labels = {
            'roman': 'Roman',
            'oyku': 'Öykü',
            'siir': 'Şiir',
            'deneme': 'Deneme',
            'tiyatro': 'Tiyatro'
        };
        return labels[tur] || tur;
    }

    window.showEserDetail = function(id) {
        const eser = eserler.find(e => e.id === id);
        if (!eser) return;

        modalBody.innerHTML = `
            <h2>${eser.ad}</h2>
            <p class="subtitle">${eser.yazar} | ${eser.yil} | ${getTurLabel(eser.tur)}</p>
            <div class="summary">
                <h3>Özet</h3>
                <p>${eser.ozet}</p>
            </div>
            <div class="info-grid">
                <div class="info-item">
                    <span class="info-label">Konular</span>
                    <span class="info-value">${eser.konular.join(', ')}</span>
                </div>
                <div class="info-item">
                    <span class="info-label">Önemi</span>
                    <span class="info-value">${eser.onem}</span>
                </div>
            </div>
        `;
        openModal();
    };

    // Load Şiirler
    function loadSiirler() {
        const container = document.getElementById('siirler-list');
        container.innerHTML = siirler.map(siir => createSiirCard(siir)).join('');
    }

    function createSiirCard(siir) {
        const excerpt = siir.metin.split('\n').slice(0, 4).join('\n');
        return `
            <div class="poem-card" onclick="showSiirDetail(${JSON.stringify(siir).replace(/"/g, '&quot;')})">
                <h4>${siir.baslik}</h4>
                <p class="author">— ${siir.sair}</p>
                <p class="excerpt">${excerpt}...</p>
            </div>
        `;
    }

    window.showSiirDetail = function(siir) {
        if (typeof siir === 'string') {
            siir = JSON.parse(siir);
        }

        modalBody.innerHTML = `
            <h2>${siir.baslik}</h2>
            <p class="subtitle">— ${siir.sair}</p>
            <div class="poem-full">${siir.metin}</div>
        `;
        openModal();
    };

    // Load Terimler
    function loadTerimler(letter = '') {
        const container = document.getElementById('terimler-list');
        let filteredTerimler = terimler;

        if (letter) {
            filteredTerimler = terimler.filter(t => t.terim.toUpperCase().startsWith(letter.toUpperCase()));
        }

        container.innerHTML = filteredTerimler.map(terim => `
            <div class="term-card">
                <h4>${terim.terim}</h4>
                <p>${terim.tanim}</p>
            </div>
        `).join('');
    }

    function filterTerimler(letter) {
        loadTerimler(letter);
    }

    // Search
    function performSearch() {
        const query = searchInput.value.toLowerCase().trim();
        if (!query) return;

        const results = [];

        // Search in authors
        yazarlar.forEach(yazar => {
            if (yazar.ad.toLowerCase().includes(query) ||
                yazar.biyografi.toLowerCase().includes(query)) {
                results.push({
                    type: 'Yazar',
                    title: yazar.ad,
                    desc: yazar.kisaOzet,
                    data: yazar,
                    action: () => showYazarDetail(yazar.id)
                });
            }
        });

        // Search in works
        eserler.forEach(eser => {
            if (eser.ad.toLowerCase().includes(query) ||
                eser.yazar.toLowerCase().includes(query) ||
                eser.ozet.toLowerCase().includes(query)) {
                results.push({
                    type: 'Eser',
                    title: eser.ad,
                    desc: `${eser.yazar} - ${eser.ozet.substring(0, 80)}...`,
                    data: eser,
                    action: () => showEserDetail(eser.id)
                });
            }
        });

        // Search in poems
        siirler.forEach(siir => {
            if (siir.baslik.toLowerCase().includes(query) ||
                siir.sair.toLowerCase().includes(query) ||
                siir.metin.toLowerCase().includes(query)) {
                results.push({
                    type: 'Şiir',
                    title: siir.baslik,
                    desc: `${siir.sair} - ${siir.metin.substring(0, 80)}...`,
                    data: siir,
                    action: () => showSiirDetail(siir)
                });
            }
        });

        // Search in terms
        terimler.forEach(terim => {
            if (terim.terim.toLowerCase().includes(query) ||
                terim.tanim.toLowerCase().includes(query)) {
                results.push({
                    type: 'Terim',
                    title: terim.terim,
                    desc: terim.tanim,
                    data: terim,
                    action: null
                });
            }
        });

        displaySearchResults(results, query);
    }

    function displaySearchResults(results, query) {
        navigateToSection('search-results');
        const container = document.getElementById('results-container');

        if (results.length === 0) {
            container.innerHTML = `<div class="no-results">
                "${query}" için sonuç bulunamadı.
            </div>`;
            return;
        }

        container.innerHTML = `
            <p style="margin-bottom: 20px; color: var(--text-secondary);">
                "${query}" için ${results.length} sonuç bulundu
            </p>
            ${results.map((result, index) => `
                <div class="result-item" ${result.action ? `onclick="searchResultClick(${index})"` : ''}>
                    <span class="result-type">${result.type}</span>
                    <div class="result-title">${result.title}</div>
                    <div class="result-desc">${result.desc}</div>
                </div>
            `).join('')}
        `;

        // Store results for click handling
        window.searchResults = results;
    }

    window.searchResultClick = function(index) {
        if (window.searchResults && window.searchResults[index] && window.searchResults[index].action) {
            window.searchResults[index].action();
        }
    };

    // Quiz Functions
    function startQuiz() {
        currentQuestion = 0;
        score = 0;
        shuffledQuestions = [...quizSorular].sort(() => Math.random() - 0.5).slice(0, 10);

        document.getElementById('quiz-start').classList.add('hidden');
        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-content').classList.remove('hidden');
        document.getElementById('total-q').textContent = shuffledQuestions.length;

        showQuestion();
    }

    function showQuestion() {
        const question = shuffledQuestions[currentQuestion];
        document.getElementById('current-q').textContent = currentQuestion + 1;
        document.getElementById('score').textContent = score;
        document.getElementById('question-area').textContent = question.soru;

        const optionsArea = document.getElementById('options-area');
        optionsArea.innerHTML = question.secenekler.map((secenek, index) => `
            <button class="option-btn" onclick="selectAnswer(${index})">${secenek}</button>
        `).join('');

        document.getElementById('next-btn').classList.add('hidden');
    }

    window.selectAnswer = function(index) {
        const question = shuffledQuestions[currentQuestion];
        const buttons = document.querySelectorAll('.option-btn');

        buttons.forEach((btn, i) => {
            btn.classList.add('disabled');
            if (i === question.dogru) {
                btn.classList.add('correct');
            } else if (i === index && index !== question.dogru) {
                btn.classList.add('wrong');
            }
        });

        if (index === question.dogru) {
            score++;
            document.getElementById('score').textContent = score;
        }

        document.getElementById('next-btn').classList.remove('hidden');
    };

    function nextQuestion() {
        currentQuestion++;

        if (currentQuestion >= shuffledQuestions.length) {
            endQuiz();
        } else {
            showQuestion();
        }
    }

    function endQuiz() {
        document.getElementById('quiz-content').classList.add('hidden');
        document.getElementById('quiz-result').classList.remove('hidden');
        document.getElementById('final-score').textContent = `${score}/${shuffledQuestions.length}`;
    }

    function restartQuiz() {
        document.getElementById('quiz-result').classList.add('hidden');
        document.getElementById('quiz-start').classList.remove('hidden');
    }

    // Modal Functions
    function openModal() {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
            closeModal();
        }
    });
});
