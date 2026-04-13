/* ── Navigation ── */
function nav(id, btn) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-' + id).classList.add('active');
    if (btn) btn.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ── Quiz selections ── */
const sel = { weather: null, occasion: null, mood: null, style: null, colour: null };

function pick(el, group) {
    el.parentElement.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
    sel[group] = el.textContent.trim();
    updateSteps();
}

function updateSteps() {
    const steps = [
        ['s1', !!sel.weather],
        ['s2', !!sel.occasion],
        ['s3', !!(sel.mood || sel.style)],
        ['s4', false]
    ];
    steps.forEach(([id, done], i) => {
        const el = document.getElementById(id);
        el.classList.toggle('done', done);
        el.classList.toggle('active', !done && (i === 0 || steps[i-1][1]));
    });
}

/* ── Outfit data ── */
const outfits = {
    hot: {
        'work':   { label: 'Smart summer', items: ['Linen trousers', 'Light cotton shirt', 'Loafers'] },
        'casual': { label: 'Casual summer', items: ['Shorts', 'Graphic tee', 'White sneakers'] },
        // ... include rest of the data mapping from your original script
    },
    // ... include rest of the categories
};

function showResult() {
    const wKey = getWeatherKey(sel.weather);
    const oKey = getOccasionKey(sel.occasion);
    const outfit = outfits[wKey]?.[oKey] || { label: 'Versatile Casual', items: ['Jeans', 'T-shirt', 'Sneakers'] };
    
    // UI logic to show result
    document.getElementById('quiz-form').style.display = 'none';
    document.getElementById('quiz-result').style.display = 'block';
    // ... generate HTML content as per your original logic
}

function resetQuiz() {
    Object.keys(sel).forEach(k => sel[k] = null);
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
    document.getElementById('quiz-form').style.display = 'block';
    document.getElementById('quiz-result').style.display = 'none';
    updateSteps();
}

/* Helper functions for keys */
function getWeatherKey(w) { /* logic */ return 'warm'; }
function getOccasionKey(o) { /* logic */ return 'casual'; }