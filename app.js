/* ========== CURSOR ========== */
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
document.addEventListener('mousemove', e => {
    cur.style.left = e.clientX + 'px';
    cur.style.top = e.clientY + 'px';
    setTimeout(() => {
        ring.style.left = e.clientX + 'px';
        ring.style.top = e.clientY + 'px';
    }, 80);
});
document.querySelectorAll('a,button,input,label').forEach(el => {
    el.addEventListener('mouseenter', () => { ring.style.width = '54px'; ring.style.height = '54px'; ring.style.borderColor = 'rgba(0,212,255,0.9)'; });
    el.addEventListener('mouseleave', () => { ring.style.width = '36px'; ring.style.height = '36px'; ring.style.borderColor = 'rgba(0,212,255,0.5)'; });
});

/* ========== CANVAS ========== */
const cv = document.getElementById('bg-canvas'), cx = cv.getContext('2d');
let W, H, pts = [];
function rsz() { W = cv.width = window.innerWidth; H = cv.height = window.innerHeight; }
rsz(); window.addEventListener('resize', rsz);
function Pt() {
    this.x = Math.random() * W; this.y = Math.random() * H;
    this.vx = (Math.random() - .5) * .3; this.vy = (Math.random() - .5) * .3;
    this.r = Math.random() * 1.5 + .3; this.a = Math.random() * .6 + .1;
    this.c = Math.random() > .7 ? '#7c3aed' : '#00d4ff';
}
for (let i = 0; i < 100; i++) pts.push(new Pt());
function draw() {
    cx.clearRect(0, 0, W, H);
    pts.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0;
        cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        cx.fillStyle = p.c; cx.globalAlpha = p.a; cx.fill();
    });
    cx.globalAlpha = 1;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
        const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < 120) {
            cx.beginPath(); cx.moveTo(pts[i].x, pts[i].y); cx.lineTo(pts[j].x, pts[j].y);
            cx.strokeStyle = `rgba(0,212,255,${.08 * (1 - d / 120)})`; cx.lineWidth = .5; cx.stroke();
        }
    }
    requestAnimationFrame(draw);
}
draw();

/* ========== SPLASH ========== */
const greetings = [
    { w: 'Vanakkam', l: 'Tamil · வணக்கம்' },
    { w: 'Hello', l: 'English' },
    { w: 'Namaste', l: 'Hindi · नमस्ते' },
    { w: 'Bonjour', l: 'French' },
    { w: 'Hola', l: 'Spanish' },
    { w: 'Ciao', l: 'Italian' },
    { w: 'مرحبا', l: 'Arabic' },
    { w: 'こんにちは', l: 'Japanese' },
    { w: 'Olá', l: 'Portuguese' },
    { w: '안녕하세요', l: 'Korean' },
];

const greetWrap = document.getElementById('greetWrap');
const langInner = document.getElementById('langInner');
const splashFill = document.getElementById('splashFill');
const splashHint = document.getElementById('splashHint');

greetings.forEach((g, i) => {
    const el = document.createElement('div');
    el.className = 'greet-word'; el.id = 'gw' + i; el.textContent = g.w;
    greetWrap.appendChild(el);
});

let gIdx = 0;
const TOTAL = 5500;
const PER = TOTAL / greetings.length;

function showGreet(i) {
    document.querySelectorAll('.greet-word').forEach(el => el.classList.remove('active', 'exit'));
    document.getElementById('gw' + i).classList.add('active');
    langInner.textContent = greetings[i].l;
}
showGreet(0);

const gTimer = setInterval(() => {
    document.getElementById('gw' + gIdx).classList.add('exit');
    gIdx++;
    if (gIdx < greetings.length) { showGreet(gIdx); }
    else { clearInterval(gTimer); splashHint.style.display = 'block'; }
}, PER);

splashFill.style.transition = `width ${TOTAL}ms linear`;
setTimeout(() => { splashFill.style.width = '100%'; }, 50);
setTimeout(() => { splashHint.style.display = 'block'; }, TOTAL + 200);

function dismissSplash() {
    const sp = document.getElementById('splash');
    sp.classList.add('exit');
    document.body.classList.remove('locked');
    setTimeout(() => { sp.style.display = 'none'; }, 800);
}
document.getElementById('splash').addEventListener('click', dismissSplash);
setTimeout(dismissSplash, TOTAL + 2000);

/* ========== TOAST ========== */
function toast(msg, type = 'info', ico = 'ℹ') {
    const el = document.getElementById('toast');
    el.className = type; document.getElementById('tIcon').textContent = ico;
    document.getElementById('tMsg').textContent = msg;
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 3500);
}

/* ========== AUTH ========== */
const users = [{ email: 'demo@nexbank.io', password: 'Demo1234', name: 'Demo User' }];
let me = null;

function openAuth() { document.getElementById('auth-overlay').classList.add('open'); switchTab('login'); }
function closeAuth() { document.getElementById('auth-overlay').classList.remove('open'); }
document.getElementById('auth-overlay').addEventListener('click', function (e) { if (e.target === this) closeAuth(); });

function switchTab(t) {
    document.querySelectorAll('.auth-tab').forEach(b => b.classList.remove('on'));
    document.querySelectorAll('.auth-page').forEach(p => p.classList.remove('on'));
    const tb = document.querySelector(`.auth-tab[data-tab="${t}"]`);
    if (tb) tb.classList.add('on');
    document.getElementById('p-' + t).classList.add('on');
}

function tp(id, btn) {
    const i = document.getElementById(id);
    i.type = i.type === 'password' ? 'text' : 'password';
    btn.textContent = i.type === 'password' ? '👁' : '🙈';
}

function se(id, msg) {
    const i = document.getElementById(id), e = document.getElementById(id + 'E');
    if (i) i.classList.add('err'); if (e && msg) e.textContent = msg; if (e) e.classList.add('on');
}
function ce(id) {
    const i = document.getElementById(id), e = document.getElementById(id + 'E');
    if (i) i.classList.remove('err'); if (e) e.classList.remove('on');
}
function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

function setLoad(btnId, spinId, on) {
    const b = document.getElementById(btnId), s = document.getElementById(spinId);
    b.disabled = on; b.querySelector('.btn-txt').style.display = on ? 'none' : 'inline';
    s.style.display = on ? 'block' : 'none';
}

function doLogin() {
    let ok = true;
    const em = document.getElementById('lEmail').value.trim();
    const pw = document.getElementById('lPass').value;
    if (!isEmail(em)) { se('lEmail', 'Enter a valid email address'); ok = false; }
    if (!pw) { se('lPass', 'Password is required'); ok = false; }
    if (!ok) return;
    setLoad('lBtn', 'lSpin', true);
    setTimeout(() => {
        const u = users.find(u => u.email === em && u.password === pw);
        setLoad('lBtn', 'lSpin', false);
        if (u) { me = u; closeAuth(); onLogin(u); }
        else { se('lPass', 'Incorrect email or password'); toast('Login failed. Check credentials.', 'error', '✕'); }
    }, 1200);
}

function walletLogin(prov) {
    toast(`Connecting ${prov}...`, 'info', '⬡');
    setTimeout(() => {
        const u = { name: prov + ' User', email: 'wallet@nexbank.io', wallet: '0x' + Math.random().toString(16).slice(2, 14) };
        me = u; closeAuth(); onLogin(u, true);
    }, 1500);
}

function doReg() {
    let ok = true;
    const nm = document.getElementById('rName').value.trim();
    const em = document.getElementById('rEmail').value.trim();
    const pw = document.getElementById('rPass').value;
    const pw2 = document.getElementById('rPass2').value;
    const tc = document.getElementById('terms').checked;
    if (!nm) { se('rName', 'Name is required'); ok = false; }
    if (!isEmail(em)) { se('rEmail', 'Enter a valid email'); ok = false; }
    if (pw.length < 8) { se('rPass', 'Minimum 8 characters required'); ok = false; }
    if (pw !== pw2) { se('rPass2', 'Passwords do not match'); ok = false; }
    if (!tc) { document.getElementById('termsE').classList.add('on'); ok = false; }
    else { document.getElementById('termsE').classList.remove('on'); }
    if (!ok) return;
    if (users.find(u => u.email === em)) { se('rEmail', 'Account already exists'); return; }
    setLoad('rBtn', 'rSpin', true);
    setTimeout(() => {
        const u = { email: em, password: pw, name: nm }; users.push(u); me = u;
        setLoad('rBtn', 'rSpin', false); closeAuth(); onLogin(u);
        toast('Account created! Welcome to NexBank. 🎉', 'success', '✓');
    }, 1500);
}

function doForgot() {
    const em = document.getElementById('fEmail').value.trim();
    if (!isEmail(em)) { se('fEmail', 'Enter a valid email'); return; }
    setLoad('fBtn', 'fSpin', true);
    setTimeout(() => {
        setLoad('fBtn', 'fSpin', false);
        toast('Reset link sent! Check your inbox.', 'success', '✉');
        switchTab('login');
    }, 1300);
}

function onLogin(u, isWallet = false) {
    document.getElementById('db-banner').classList.add('on');
    document.getElementById('mainNav').classList.add('shifted');
    const ini = u.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    document.getElementById('dbAv').textContent = ini;
    document.getElementById('dbNm').textContent = u.name;
    document.getElementById('dbWal').textContent = u.wallet || (isWallet ? u.wallet : '0x' + Math.random().toString(16).slice(2, 14) + '...');
    toast(`Welcome back, ${u.name.split(' ')[0]}! 🎉`, 'success', '✓');
}

function logout() {
    me = null;
    document.getElementById('db-banner').classList.remove('on');
    document.getElementById('mainNav').classList.remove('shifted');
    toast('You have been logged out.', 'info', '⬡');
}

function reqLogin() {
    if (!me) { toast('Sign in to send transfers', 'error', '🔒'); openAuth(); }
    else { toast('Transfer initiated! Processing on-chain...', 'success', '⚡'); }
}

function chkStr() {
    const pw = document.getElementById('rPass').value;
    const segs = [document.getElementById('ss1'), document.getElementById('ss2'), document.getElementById('ss3'), document.getElementById('ss4')];
    const lbl = document.getElementById('sLbl');
    let s = 0;
    if (pw.length >= 8) s++; if (/[A-Z]/.test(pw)) s++; if (/[0-9]/.test(pw)) s++; if (/[^A-Za-z0-9]/.test(pw)) s++;
    const cols = ['#ff4d6d', '#ff9500', '#f59e0b', '#10b981'], labs = ['Weak', 'Fair', 'Strong', 'Very Strong'];
    segs.forEach((seg, i) => { seg.style.background = i < s ? cols[s - 1] : 'var(--border)'; });
    lbl.textContent = pw.length > 0 ? labs[s - 1] || '' : '';
    lbl.style.color = s > 0 ? cols[s - 1] : 'var(--muted)';
}

/* ========== MISC ========== */
function updBal() {
    const a = parseFloat(document.getElementById('sendAmt').value) || 0;
    document.getElementById('balAmt').textContent = '$' + Math.max(0, 10000 - a).toLocaleString('en-US', { minimumFractionDigits: 2 });
}
function go(sel) { document.querySelector(sel).scrollIntoView({ behavior: 'smooth' }); }

const obs = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
        if (e.isIntersecting) { setTimeout(() => e.target.classList.add('in'), i * 80); obs.unobserve(e.target); }
    });
}, { threshold: .1 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
