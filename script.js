// ── Language ─────────────────────────────────────────────────────────────────
// English is the default; the choice is remembered per browser.
const LANG_KEY = 'lang';
let currentLang = localStorage.getItem(LANG_KEY) === 'zh' ? 'zh' : 'en';

function t(key) {
    const dict = (typeof I18N !== 'undefined' && I18N[currentLang]) || {};
    return dict[key];
}

// Chinese content only overrides the keys it defines; the rest (publications,
// links, emails, ...) is inherited from the English config.
function activeConfig() {
    if (currentLang === 'zh' && typeof USER_CONFIG_ZH !== 'undefined') {
        return { ...USER_CONFIG, ...USER_CONFIG_ZH };
    }
    return USER_CONFIG;
}

function applyStaticStrings() {
    document.documentElement.setAttribute('lang', t('htmlLang'));

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const value = t(el.dataset.i18n);
        if (typeof value === 'string') el.textContent = value;
    });

    const langLabel = document.querySelector('.lang-label');
    if (langLabel) langLabel.textContent = t('langToggle');

    const langBtn = document.getElementById('langToggle');
    if (langBtn) langBtn.setAttribute('aria-label', t('langToggleAria'));

    updateThemeLabel();
}

// ── Small helpers ────────────────────────────────────────────────────────────
function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, ch => (
        { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
    ));
}

function formatCount(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n.toLocaleString('en-US') : value;
}

// Marks a link that leaves the site.
const ARROW_ICON = `<svg class="link-arrow" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 9l6-6M4 3h5v5"/></svg>`;

const PROFILE_LABELS = {
    scholar: 'Google Scholar',
    github: 'GitHub',
    researchgate: 'ResearchGate',
    orcid: 'ORCID',
    steam: 'Steam',
};

function profileEntries(cfg) {
    return Object.entries(cfg.links || {})
        .filter(([, url]) => url)
        .map(([key, url]) => ({ url, label: PROFILE_LABELS[key] || key }));
}

// ── Theme Toggle ─────────────────────────────────────────────────────────────
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

// The browser's own chrome follows the page ground.
const THEME_COLORS = { light: '#f7f6f2', dark: '#131416' };

function applyTheme(theme) {
    html.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme] || THEME_COLORS.light);
}

applyTheme(localStorage.getItem('theme') === 'dark' ? 'dark' : 'light');
updateThemeLabel();

function updateThemeLabel() {
    const label = document.querySelector('.theme-label');
    if (label) {
        label.textContent = html.getAttribute('data-theme') === 'dark' ? t('themeToLight') : t('themeToDark');
    }
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        html.classList.add('theme-transitioning');
        applyTheme(next);
        localStorage.setItem('theme', next);
        updateThemeLabel();
        setTimeout(() => html.classList.remove('theme-transitioning'), 320);
    });
}

// ── Mobile Menu ──────────────────────────────────────────────────────────────
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navLinks = document.querySelector('.nav-links');

function setMenuOpen(open) {
    if (!mobileMenuToggle || !navLinks) return;
    navLinks.classList.toggle('open', open);
    mobileMenuToggle.setAttribute('aria-expanded', String(open));
}

if (mobileMenuToggle && navLinks) {
    mobileMenuToggle.addEventListener('click', () => {
        setMenuOpen(!navLinks.classList.contains('open'));
    });
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navLinks.classList.contains('open')) {
            setMenuOpen(false);
            mobileMenuToggle.focus();
        }
    });
    document.addEventListener('click', e => {
        if (navLinks.classList.contains('open') && !e.target.closest('.navbar')) setMenuOpen(false);
    });
}

// ── Scroll State ─────────────────────────────────────────────────────────────
// The back-to-top button, the bar's cast shadow, and which section the nav
// marks as current.
const backToTop = document.getElementById('backToTop');
const navbar = document.querySelector('.navbar');

const sectionLinks = [...document.querySelectorAll('.nav-links a[href^="#"]')]
    .map(link => ({ link, section: document.getElementById(link.getAttribute('href').slice(1)) }))
    .filter(entry => entry.section);

function updateCurrentSection() {
    if (!sectionLinks.length) return;
    // Current is the last section whose top has passed a line a third of the
    // way down the viewport; at the very end of the page, it is the last one.
    const line = window.innerHeight * 0.33;
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    let current = sectionLinks[0];
    for (const entry of sectionLinks) {
        if (entry.section.getBoundingClientRect().top <= line) current = entry;
    }
    if (atEnd) current = sectionLinks[sectionLinks.length - 1];
    sectionLinks.forEach(entry => {
        if (entry === current) entry.link.setAttribute('aria-current', 'location');
        else entry.link.removeAttribute('aria-current');
    });
}

let scrollFrame = 0;

function updateScrollState() {
    scrollFrame = 0;
    const y = window.scrollY;
    if (backToTop) backToTop.classList.toggle('visible', y > 400);
    if (navbar) navbar.classList.toggle('scrolled', y > 24);
    updateCurrentSection();
}

function requestScrollUpdate() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScrollState);
}

window.addEventListener('scroll', requestScrollUpdate, { passive: true });
window.addEventListener('resize', requestScrollUpdate, { passive: true });
updateScrollState();

if (backToTop) {
    backToTop.addEventListener('click', () => {
        const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollTo({ top: 0, behavior: calm ? 'auto' : 'smooth' });
    });
}

// ── Config Population ────────────────────────────────────────────────────────
function renderAll() {
    const cfg = activeConfig();

    applyStaticStrings();
    populateSimpleFields(cfg);
    populateHeroBio(cfg);
    populateHeroStats(cfg);
    populateHeroLinks(cfg);
    populateHonors(cfg);
    populatePublications(cfg);
    populateKeyResearch(cfg);
    populateTalks(cfg);
    populateExperience(cfg);
    populateExpertise(cfg);
    populateHobbies(cfg);
    populateContact(cfg);
    applyScholarStats();
}

document.addEventListener('DOMContentLoaded', () => {
    if (typeof USER_CONFIG === 'undefined') return;

    renderAll();
    updateScrollState();
    fetchScholarStats(USER_CONFIG);

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'zh' ? 'en' : 'zh';
            localStorage.setItem(LANG_KEY, currentLang);
            renderAll();
            updateScrollState();
        });
    }
});

// "Zhilong Song (宋志龙)": the name in the other script is set small beside
// the main one rather than in brackets.
function renderName(el, name) {
    const match = String(name).match(/^(.*?)\s*[(（](.+?)[)）]\s*$/);
    if (match) {
        el.innerHTML = `${escapeHtml(match[1])} <span class="hero-name-alt">${escapeHtml(match[2])}</span>`;
    } else {
        el.textContent = name;
    }
}

function populateSimpleFields(cfg) {
    document.querySelectorAll('[data-config]').forEach(el => {
        const key = el.dataset.config;
        if (key === 'role_university') {
            el.textContent = t('roleUniversity')(cfg.role, cfg.university);
        } else if (key === 'name' && cfg.name) {
            renderName(el, cfg.name);
        } else if (cfg[key] !== undefined) {
            el.textContent = cfg[key];
        }
    });
    if (cfg.name) document.title = `${cfg.name} | ${t('pageTitleSuffix')}`;
    if (cfg.photo) {
        const av = document.querySelector('.image-placeholder, .hero-photo');
        if (av) {
            av.innerHTML = `<img src="${cfg.photo}" alt="${escapeHtml(cfg.name)}" width="512" height="512" decoding="async">`;
        }
    }
}

function populateHeroBio(cfg) {
    const el = document.getElementById('hero-bio');
    if (!el) return;
    let bioHtml = `<p>${cfg.bio}</p>`;
    if (cfg.bioExtra) bioHtml += `<p>${cfg.bioExtra}</p>`;
    if (cfg.bioExtra2) bioHtml += `<p>${cfg.bioExtra2}</p>`;
    el.innerHTML = bioHtml;
}

// The publication groups, in the order they are listed on the page.
const PUB_GROUPS = ['firstAuthor', 'correspondingAuthor', 'coFirstAuthor', 'coAuthor', 'conference'];

function countPublications(pubs) {
    return PUB_GROUPS.reduce((n, key) => n + (pubs?.[key]?.length || 0), 0);
}

function populateHeroStats(cfg) {
    const el = document.getElementById('hero-stats');
    if (!el || !cfg.stats) return;
    // Keep the publication count in step with the list itself rather than a
    // hand-maintained number; citations and h-index arrive from Google Scholar.
    const pubCount = countPublications(cfg.publications);
    el.innerHTML = cfg.stats.map(s => `
        <div class="stat">
            <dt class="stat-label">${s.label}</dt>
            <dd class="stat-number" ${s.id ? `id="${s.id}"` : ''}>${s.id === 'stat-pubs' && pubCount ? pubCount : s.value}</dd>
        </div>
    `).join('');
}

function populateHeroLinks(cfg) {
    const el = document.getElementById('hero-links');
    if (!el || !cfg.links) return;
    el.innerHTML = profileEntries(cfg).map(({ url, label }) => `
        <li><a href="${url}" target="_blank" rel="noopener noreferrer" class="hero-link-item"><span>${label}</span>${ARROW_ICON}</a></li>
    `).join('');
}

function populateHonors(cfg) {
    const el = document.getElementById('cfg-honors');
    if (!el || !cfg.honors) return;
    el.innerHTML = cfg.honors.map(h => `
        <div class="honor-item">
            <span class="honor-date">${h.date}</span>
            <div class="honor-content">
                <h3 class="honor-title">${h.url ? `<a href="${h.url}" target="_blank" rel="noopener">${h.title}</a>` : h.title}</h3>
                ${h.detail ? `<p class="honor-detail">${h.detail}</p>` : ''}
            </div>
        </div>
    `).join('');
}

function populatePublications(cfg) {
    const container = document.getElementById('cfg-publications');
    const summary = document.getElementById('pub-summary');
    if (!container || !cfg.publications) return;

    const pubs = cfg.publications;
    const totalCount = countPublications(pubs);

    if (summary) {
        summary.innerHTML = `
            <p class="pub-summary-text">
                <span>${t('pubTotal')(totalCount)}</span>
                <span>${t('citationsLabel')} <strong id="pub-citations">---</strong></span>
                <span>${t('hIndexLabel')} <strong id="pub-hindex">---</strong></span>
                <a href="https://scholar.google.com/citations?user=${cfg.scholarId}&hl" target="_blank" rel="noopener">${t('scholarProfile')}</a>
            </p>
        `;
    }

    function renderGroup(title, papers, count) {
        if (!papers || papers.length === 0) return '';
        return `
            <div class="pub-group">
                <h3 class="subhead pub-group-title">${title}<span class="subhead-note">${count}</span></h3>
                <ol class="publications-list">
                    ${papers.map(p => `
                        <li class="pub-card" data-year="${p.year}">
                            <span class="pub-num">${p.num}</span>
                            <p class="pub-text">${p.text} <a href="${p.url}" target="_blank" rel="noopener"><strong><em>${p.venue}</em></strong>, ${p.venueDetail}</a>.${p.note ? ` <span class="pub-note">(${p.note})</span>` : ''}</p>
                        </li>
                    `).join('')}
                </ol>
            </div>
        `;
    }

    const firstAuthor = pubs.firstAuthor || [];
    const preprints = firstAuthor.filter(p => /^arXiv/i.test(p.venue)).length;

    container.innerHTML =
        renderGroup(t('groupFirstAuthor'), pubs.firstAuthor, t('firstAuthorCount')(firstAuthor.length - preprints, preprints)) +
        renderGroup(t('groupCorrespondingAuthor'), pubs.correspondingAuthor, pubs.correspondingAuthor?.length || 0) +
        renderGroup(t('groupCoFirstAuthor'), pubs.coFirstAuthor, pubs.coFirstAuthor?.length || 0) +
        renderGroup(t('groupCoAuthor'), pubs.coAuthor, pubs.coAuthor?.length || 0) +
        renderGroup(t('groupConference'), pubs.conference, pubs.conference?.length || 0);
}

function populateKeyResearch(cfg) {
    const el = document.getElementById('cfg-key-research');
    if (!el || !cfg.keyResearch) return;
    el.innerHTML = cfg.keyResearch.map(r => `
        <article class="research-card">
            <a class="research-figure" href="${r.image}" target="_blank" rel="noopener" aria-label="${escapeHtml(`${t('figureLink')}: ${r.title}`)}">
                <img src="${r.image}" alt="" loading="lazy" decoding="async">
            </a>
            <div class="research-card-body">
                <h3 class="research-title"><a href="${r.url}" target="_blank" rel="noopener">${r.title}</a></h3>
                <p class="research-authors">${r.authors}</p>
                <p class="research-venue">${r.badge}</p>
                <details class="research-abstract">
                    <summary>${t('abstract')}</summary>
                    <p>${r.abstract}</p>
                </details>
            </div>
        </article>
    `).join('');
}

function populateTalks(cfg) {
    const el = document.getElementById('cfg-talks');
    if (!el || !cfg.talks) return;
    el.innerHTML = cfg.talks.map(talk => {
        // A talk may have a photo, an abstract page, both or neither.
        const links = [
            talk.photo ? `<a href="${talk.photo}" target="_blank" rel="noopener">${t('talkPhotoLink')}</a>` : '',
            talk.abstract ? `<a href="${talk.abstract}" target="_blank" rel="noopener">${t('talkAbstractLink')}</a>` : '',
        ].join('');
        return `
        <article class="talk-item">
            <span class="talk-date">${talk.date}</span>
            <div class="talk-info">
                <h3 class="talk-title">${talk.title}</h3>
                <p class="talk-location">${talk.location}</p>
                ${talk.topic ? `<p class="talk-topic">${talk.topic}</p>` : ''}
                ${links ? `<p class="talk-links">${links}</p>` : ''}
            </div>
        </article>
    `;
    }).join('');
}

function populateExperience(cfg) {
    const el = document.getElementById('cfg-experience');
    if (!el) return;
    const edu = cfg.education || [];
    const exp = cfg.experience || [];

    const column = (title, items, heading) => !items.length ? '' : `
        <div class="exp-column">
            <h3 class="subhead">${title}</h3>
            ${items.map(e => `
                <div class="exp-item">
                    <p class="exp-period">${e.period}</p>
                    <h4 class="exp-title">${e[heading]}</h4>
                    <p class="exp-org">${e.institution}</p>
                </div>
            `).join('')}
        </div>
    `;

    el.innerHTML = column(t('workExperience'), exp, 'role') + column(t('education'), edu, 'degree');
}

function populateExpertise(cfg) {
    const el = document.getElementById('cfg-expertise');
    if (!el || !cfg.expertise) return;
    el.innerHTML = cfg.expertise.map(cat => `
        <div class="expertise-category">
            <h3 class="subhead">${cat.category}</h3>
            ${cat.items.map(item => `
                <div class="expertise-item">
                    <h4 class="expertise-label">${item.label}</h4>
                    <p class="expertise-desc">${item.desc}</p>
                </div>
            `).join('')}
        </div>
    `).join('');
}

function populateHobbies(cfg) {
    const el = document.getElementById('cfg-hobbies');
    if (!el || !cfg.hobbies) return;
    el.innerHTML = cfg.hobbies.map(h => `
        <article class="hobby-card">
            <h3 class="subhead hobby-name">${h.name}</h3>
            <div class="hobby-desc">${h.description.replace(/<br\s*\/?>\s*<br\s*\/?>/gi, '<span class="para-break"></span>')}</div>
        </article>
    `).join('');
}

function populateContact(cfg) {
    const el = document.getElementById('contact-links');
    if (!el) return;

    const emails = cfg.emails || [];
    const profiles = profileEntries(cfg);
    let groups = '';

    if (emails.length) {
        groups += `
            <div class="contact-group">
                <h3 class="subhead">${t('contactEmail')}</h3>
                <ul class="contact-list">
                    ${emails.map(em => `<li><a href="mailto:${em}" class="contact-item"><span>${em}</span></a></li>`).join('')}
                </ul>
            </div>
        `;
    }

    if (profiles.length) {
        groups += `
            <div class="contact-group">
                <h3 class="subhead">${t('contactProfiles')}</h3>
                <ul class="contact-list">
                    ${profiles.map(({ url, label }) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer" class="contact-item"><span>${label}</span>${ARROW_ICON}</a></li>`).join('')}
                </ul>
            </div>
        `;
    }

    el.innerHTML = groups;
}

// ── Google Scholar Stats ─────────────────────────────────────────────────────
// Cached so the numbers can be re-applied after a language switch re-renders
// the sections that host them.
let scholarStats = null;

function applyScholarStats() {
    if (!scholarStats) return;
    const citations = formatCount(scholarStats.citations);
    const hIndex = scholarStats.hIndex;

    // Hero stats
    const citEl = document.getElementById('stat-citations');
    if (citEl) citEl.textContent = citations;

    const hEl = document.getElementById('stat-hindex');
    if (hEl) hEl.textContent = hIndex;

    // Bio inline
    const bioCit = document.getElementById('total_citations_bio');
    if (bioCit) bioCit.textContent = t('citationsInline')(citations);

    const bioH = document.getElementById('h_index_intro');
    if (bioH) bioH.textContent = hIndex;

    // Publications summary
    const pubCit = document.getElementById('pub-citations');
    if (pubCit) pubCit.textContent = citations;

    const pubH = document.getElementById('pub-hindex');
    if (pubH) pubH.textContent = hIndex;
}

function fetchScholarStats(cfg) {
    if (!cfg.scholarStatsUrl) return;

    fetch(cfg.scholarStatsUrl)
        .then(res => res.json())
        .then(data => {
            scholarStats = {
                citations: data.citedby || data.citations || 0,
                hIndex: data.hindex || data.h_index || 0,
            };
            applyScholarStats();
        })
        .catch(() => {
            // Silently fail - static fallback values remain
        });
}
