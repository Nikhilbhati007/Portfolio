document.addEventListener('DOMContentLoaded', () => {
    const CONFIG = window.PORTFOLIO_CONFIG || {};
    const DATA = window.PORTFOLIO_DATA || { featuredProjects: [], additionalProjects: [], blogs: [] };

    const escapeHtml = (value) => String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    /* ==========================================================================
       1. Theme Toggle System (Dark Primary)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const applyTheme = (theme) => {
        htmlElement.setAttribute('data-theme', theme);
        if (themeToggleBtn) {
            const nextLabel = theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
            themeToggleBtn.setAttribute('aria-label', nextLabel);
        }
    };

    const savedTheme = localStorage.getItem('portfolio-theme');
    applyTheme(savedTheme === 'light' ? 'light' : 'dark');

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = htmlElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            applyTheme(next);
            localStorage.setItem('portfolio-theme', next);
        });
    }

    /* ==========================================================================
       2. Mobile Navigation Drawer
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    const setMobileMenuState = (open) => {
        if (!mobileToggle || !navMenu) return;
        mobileToggle.classList.toggle('active', open);
        navMenu.classList.toggle('active', open);
        mobileToggle.setAttribute('aria-expanded', String(open));
        mobileToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    };

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('active');
            setMobileMenuState(!isOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => setMobileMenuState(false));
        });

        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && !navMenu.contains(e.target) && !mobileToggle.contains(e.target)) {
                setMobileMenuState(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                setMobileMenuState(false);
                mobileToggle.focus();
            }
        });
    }

    /* ==========================================================================
       2b. Hero Role Typing Animation
       ========================================================================== */
    const typingSpan = document.getElementById('typing-text');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (typingSpan && !prefersReducedMotion) {
        const roles = [
            'Software Engineer',
            'AI/ML Enthusiast',
            'Problem Solver',
            'Backend Developer'
        ];
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        const tickTyping = () => {
            const word = roles[roleIndex];
            if (isDeleting) {
                charIndex--;
                typingSpan.textContent = word.substring(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(tickTyping, 320);
                    return;
                }
                setTimeout(tickTyping, 48);
            } else {
                charIndex++;
                typingSpan.textContent = word.substring(0, charIndex);
                if (charIndex === word.length) {
                    isDeleting = true;
                    setTimeout(tickTyping, 1600);
                    return;
                }
                setTimeout(tickTyping, 95);
            }
        };

        setTimeout(tickTyping, 1400);
    }

    /* ==========================================================================
       3. Active Section Scroll Spy & Scroll Reveal
       ========================================================================== */
    const sections = document.querySelectorAll('main section[id]');

    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 140;
        let currentId = sections[0]?.id || 'home';

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                currentId = section.id;
            }
        });

        navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${currentId}`;
            link.classList.toggle('active', isMatch);
        });
    };

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    const revealElements = document.querySelectorAll('.scroll-reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('reveal-active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('reveal-active'));
    }

    /* ==========================================================================
       4. Experience & Achievements Accordion
       ========================================================================== */
    document.querySelectorAll('.btn-text-toggle').forEach((btn) => {
        btn.addEventListener('click', () => {
            const box = btn.closest('.timeline-box');
            const item = btn.closest('.timeline-item');
            const details = box?.querySelector('.timeline-expandable');
            if (!details || !item) return;

            const isExpanded = btn.getAttribute('aria-expanded') === 'true';
            btn.setAttribute('aria-expanded', String(!isExpanded));
            btn.innerHTML = isExpanded
                ? 'Show Details <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>'
                : 'Hide Details <i class="fa-solid fa-chevron-up" aria-hidden="true"></i>';
            details.classList.toggle('open', !isExpanded);
            item.classList.toggle('active-timeline-item', !isExpanded);
        });
    });

    /* ==========================================================================
       5. Modal System (Projects & Future Blog Articles)
       ========================================================================== */
    const detailModal = document.getElementById('detail-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalContent = document.getElementById('modal-content');
    let lastFocusedElement = null;

    const openModalWithHtml = (html, triggerEl) => {
        if (!detailModal || !modalContent) return;
        lastFocusedElement = triggerEl || document.activeElement;
        modalContent.innerHTML = html;
        detailModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        if (modalCloseBtn) modalCloseBtn.focus();
    };

    const closeModal = () => {
        if (!detailModal || !modalContent) return;
        detailModal.classList.add('hidden');
        document.body.style.overflow = '';
        modalContent.innerHTML = '';
        if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
            lastFocusedElement.focus();
        }
    };

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (detailModal) {
        detailModal.addEventListener('click', (e) => {
            if (e.target === detailModal) closeModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && detailModal && !detailModal.classList.contains('hidden')) {
            closeModal();
        }
    });

    /* ==========================================================================
       6. Projects Rendering & Category Filtering
       ========================================================================== */
    const projectsGrid = document.getElementById('projects-grid');
    const additionalGrid = document.getElementById('additional-projects-grid');
    const filterButtons = document.querySelectorAll('.project-filters .filter-btn');

    const renderFeaturedProjects = (filter = 'all') => {
        if (!projectsGrid) return;
        const projects = (DATA.featuredProjects || []).filter(
            (p) => filter === 'all' || p.categories.includes(filter)
        );

        projectsGrid.innerHTML = projects.map((project) => {
            const tagsHtml = project.techStack
                .map((tech) => `<span class="project-tag-badge">${escapeHtml(tech)}</span>`)
                .join('');

            const liveBtn = project.liveUrl
                ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link" aria-label="Open live site for ${escapeHtml(project.title)}">
                        <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live
                   </a>`
                : '';

            return `
                <article class="project-card surface-card">
                    <div class="project-banner ${escapeHtml(project.toneClass)}">
                        <div class="project-banner-top">
                            <span class="project-icon-badge"><i class="${escapeHtml(project.icon)}" aria-hidden="true"></i></span>
                            <span class="project-context-pill">${escapeHtml(project.context)}</span>
                        </div>
                        <span class="project-banner-label">${escapeHtml(project.categoryLabels.join(' · '))}</span>
                    </div>
                    <div class="project-card-body">
                        <div>
                            <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
                            <p class="project-card-excerpt">${escapeHtml(project.shortDescription)}</p>
                        </div>
                        <p class="project-problem"><strong>Problem:</strong> ${escapeHtml(project.problem)}</p>
                        <div class="project-tags">${tagsHtml}</div>
                        <div class="project-actions">
                            <button type="button" class="btn btn-secondary btn-sm read-project-btn" data-project-id="${escapeHtml(project.id)}">
                                Details
                            </button>
                            <div class="project-links-group">
                                ${liveBtn}
                                <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link" aria-label="View ${escapeHtml(project.title)} on GitHub">
                                    <i class="fa-brands fa-github" aria-hidden="true"></i> Code
                                </a>
                            </div>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        projectsGrid.querySelectorAll('.read-project-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                const project = DATA.featuredProjects.find((p) => p.id === btn.dataset.projectId);
                if (!project) return;

                const featuresList = project.features
                    .map((f) => `<li>${escapeHtml(f)}</li>`)
                    .join('');
                const techList = project.techStack
                    .map((t) => `<span class="project-tag-badge">${escapeHtml(t)}</span>`)
                    .join('');
                const liveLink = project.liveUrl
                    ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                            <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo
                       </a>`
                    : '';

                const html = `
                    <span class="modal-article-category">${escapeHtml(project.context)}</span>
                    <h2 class="modal-article-title" id="modal-title">${escapeHtml(project.title)} — ${escapeHtml(project.subtitle)}</h2>
                    <div class="modal-article-meta">
                        <span><i class="fa-solid fa-layer-group" aria-hidden="true"></i> ${escapeHtml(project.categoryLabels.join(' · '))}</span>
                    </div>
                    <div class="modal-article-content">
                        <p>${escapeHtml(project.shortDescription)}</p>
                        <h3>Problem Being Solved</h3>
                        <p>${escapeHtml(project.problem)}</p>
                        <h3>Key Features &amp; Implementation</h3>
                        <ul>${featuresList}</ul>
                        <h3>Technology Stack</h3>
                        <div class="project-tags">${techList}</div>
                        <div class="modal-links-footer">
                            <a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                                <i class="fa-brands fa-github" aria-hidden="true"></i> View Repository
                            </a>
                            ${liveLink}
                        </div>
                    </div>
                `;
                openModalWithHtml(html, btn);
            });
        });
    };

    const renderAdditionalProjects = () => {
        if (!additionalGrid) return;
        additionalGrid.innerHTML = (DATA.additionalProjects || []).map((item) => {
            const tags = item.techStack
                .map((t) => `<span class="project-tag-badge">${escapeHtml(t)}</span>`)
                .join('');
            const repoBtn = item.repoUrl
                ? `<a href="${escapeHtml(item.repoUrl)}" target="_blank" rel="noopener noreferrer" class="project-action-link" aria-label="View ${escapeHtml(item.title)} on GitHub">
                        <i class="fa-brands fa-github" aria-hidden="true"></i> Repo
                   </a>`
                : '';

            return `
                <article class="surface-card additional-card">
                    <div class="additional-card-top">
                        <h4>${escapeHtml(item.title)}</h4>
                        ${repoBtn}
                    </div>
                    <span class="project-banner-label">${escapeHtml(item.tag)}</span>
                    <p>${escapeHtml(item.description)}</p>
                    <div class="project-tags">${tags}</div>
                </article>
            `;
        }).join('');
    };

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            renderFeaturedProjects(btn.dataset.filter || 'all');
        });
    });

    renderFeaturedProjects('all');
    renderAdditionalProjects();

    /* ==========================================================================
       7. Dynamic Coding Profiles Dashboard (GitHub, LeetCode, CodeChef)
       ========================================================================== */
    const cpConfig = CONFIG.codingProfiles || {};
    const cacheTtl = cpConfig.cacheTtlMs || 30 * 60 * 1000;

    const fetchJsonWithCache = async (cacheKey, url, forceRefresh = false) => {
        if (!forceRefresh) {
            try {
                const cachedRaw = localStorage.getItem(cacheKey);
                if (cachedRaw) {
                    const cached = JSON.parse(cachedRaw);
                    if (cached && Date.now() - cached.timestamp < cacheTtl) {
                        return { data: cached.data, fromCache: true };
                    }
                }
            } catch {
                // Ignore malformed localStorage cache
            }
        }

        const response = await fetch(url, { headers: { Accept: 'application/json' } });
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }
        const data = await response.json();
        try {
            localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), data }));
        } catch {
            // Ignore storage quota errors
        }
        return { data, fromCache: false };
    };

    const loadGitHubProfile = async (forceRefresh = false) => {
        const container = document.getElementById('github-stats-body');
        if (!container) return;

        const username = cpConfig.githubUsername || 'Nikhilbhati007';
        const profileUrl = cpConfig.githubUrl || `https://github.com/${username}`;

        try {
            const [userRes, contribRes] = await Promise.all([
                fetchJsonWithCache(`gh-user-${username}`, `https://api.github.com/users/${encodeURIComponent(username)}`, forceRefresh),
                fetchJsonWithCache(`gh-contrib-${username}`, `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`, forceRefresh).catch(() => null)
            ]);

            const user = userRes.data;
            const contribData = contribRes?.data;
            const totalLastYear = contribData?.total?.lastYear;
            const contributions = Array.isArray(contribData?.contributions) ? contribData.contributions : [];

            const heatmapCells = contributions
                .slice(-364)
                .map((day) => {
                    const level = Math.min(4, Math.max(0, Number(day.level) || 0));
                    const title = `${Number(day.count) || 0} contribution(s) on ${day.date}`;
                    return `<span class="heatmap-cell" data-level="${level}" title="${escapeHtml(title)}"></span>`;
                })
                .join('');

            const heatmapHtml = contributions.length > 0
                ? `
                    <div class="heatmap-section">
                        <div class="heatmap-header">
                            <span class="heatmap-title">${typeof totalLastYear === 'number' ? `${totalLastYear.toLocaleString()} contributions in the last year` : 'Contribution Activity (Last 12 Months)'}</span>
                            <div class="heatmap-legend" aria-hidden="true">
                                <span>Less</span>
                                <span class="legend-cell" style="background: var(--heatmap-0);"></span>
                                <span class="legend-cell" style="background: var(--heatmap-1);"></span>
                                <span class="legend-cell" style="background: var(--heatmap-2);"></span>
                                <span class="legend-cell" style="background: var(--heatmap-3);"></span>
                                <span class="legend-cell" style="background: var(--heatmap-4);"></span>
                                <span>More</span>
                            </div>
                        </div>
                        <div class="heatmap-scroll">
                            <div class="heatmap-grid" role="img" aria-label="GitHub contribution heatmap for the past year">
                                ${heatmapCells}
                            </div>
                        </div>
                    </div>
                `
                : '';

            container.innerHTML = `
                <div class="stat-tiles">
                    <div class="stat-tile">
                        <span class="stat-tile-value">${Number(user.public_repos ?? 0)}</span>
                        <span class="stat-tile-label">Public Repositories</span>
                    </div>
                    <div class="stat-tile">
                        <span class="stat-tile-value">${Number(user.followers ?? 0)}</span>
                        <span class="stat-tile-label">Followers</span>
                    </div>
                    <div class="stat-tile">
                        <span class="stat-tile-value">${Number(user.following ?? 0)}</span>
                        <span class="stat-tile-label">Following</span>
                    </div>
                    ${typeof totalLastYear === 'number' ? `
                        <div class="stat-tile">
                            <span class="stat-tile-value">${totalLastYear.toLocaleString()}</span>
                            <span class="stat-tile-label">Yearly Contributions</span>
                        </div>
                    ` : ''}
                </div>
                ${heatmapHtml}
                <p class="coding-meta-note">Source: GitHub REST &amp; Contributions API${userRes.fromCache ? ' (cached)' : ''}</p>
            `;
        } catch {
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>Live GitHub telemetry is temporarily unavailable (rate limit or offline).</p>
                    <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                        Open GitHub Profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
        }
    };

    const loadLeetCodeProfile = async (forceRefresh = false) => {
        const container = document.getElementById('leetcode-stats-body');
        const handleLabel = document.getElementById('leetcode-handle-label');
        const profileLink = document.getElementById('leetcode-profile-link');
        const heroLeetcodeLink = document.getElementById('hero-leetcode-link');
        const heroCodeLeetcode = document.getElementById('hero-code-leetcode');
        if (!container) return;

        const username = (cpConfig.leetcodeUsername || '').trim();
        const profileUrl = cpConfig.leetcodeUrl || (username ? `https://leetcode.com/u/${encodeURIComponent(username)}/` : 'https://leetcode.com/');
        if (handleLabel) handleLabel.textContent = username || 'Not configured';
        if (profileLink) profileLink.href = profileUrl;
        if (heroLeetcodeLink) heroLeetcodeLink.href = profileUrl;

        if (!username) {
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>Configure your LeetCode username in <code>data.js</code> to load live statistics.</p>
                </div>
            `;
            return;
        }

        const profileEndpoints = [
            `https://alfa-leetcode-api.onrender.com/userProfile/${encodeURIComponent(username)}`,
            `https://leetcode-api-faisalshohag.vercel.app/${encodeURIComponent(username)}`
        ];

        let stats = null;
        let usedCache = false;

        for (const url of profileEndpoints) {
            try {
                const res = await fetchJsonWithCache(`lc-profile-${username}`, url, forceRefresh);
                const d = res.data;
                if (d && !d.errors && typeof d.totalSolved === 'number') {
                    stats = d;
                    usedCache = res.fromCache;
                    break;
                }
            } catch {
                // Try next public endpoint
            }
        }

        let contest = null;
        if (stats) {
            try {
                const contestRes = await fetchJsonWithCache(
                    `lc-contest-${username}`,
                    `https://alfa-leetcode-api.onrender.com/${encodeURIComponent(username)}/contest`,
                    forceRefresh
                );
                if (contestRes?.data && !contestRes.data.errors) {
                    contest = contestRes.data;
                }
            } catch {
                // Contest stats optional if endpoint fails
            }
        }

        if (stats) {
            const ratingValue = typeof contest?.contestRating === 'number' && contest.contestRating > 0
                ? Math.round(contest.contestRating)
                : (typeof stats.contestRating === 'number' && stats.contestRating > 0 ? Math.round(stats.contestRating) : null);

            const globalRankRaw = contest?.contestGlobalRanking || stats.ranking;
            const ranking = typeof globalRankRaw === 'number' && globalRankRaw > 0
                ? `#${globalRankRaw.toLocaleString()}`
                : null;

            if (heroCodeLeetcode) {
                heroCodeLeetcode.textContent = ratingValue
                    ? `'${stats.totalSolved} solved · ${ratingValue} rating'`
                    : `'${stats.totalSolved} solved'`;
            }

            container.innerHTML = `
                <div class="stat-tiles">
                    <div class="stat-tile">
                        <span class="stat-tile-value">${stats.totalSolved}</span>
                        <span class="stat-tile-label">Questions Solved</span>
                    </div>
                    ${ratingValue ? `
                        <div class="stat-tile">
                            <span class="stat-tile-value">${ratingValue}</span>
                            <span class="stat-tile-label">Contest Rating</span>
                        </div>
                    ` : ''}
                    <div class="stat-tile">
                        <span class="stat-tile-value diff-easy">${Number(stats.easySolved ?? 0)}</span>
                        <span class="stat-tile-label">Easy</span>
                    </div>
                    <div class="stat-tile">
                        <span class="stat-tile-value diff-medium">${Number(stats.mediumSolved ?? 0)}</span>
                        <span class="stat-tile-label">Medium</span>
                    </div>
                    <div class="stat-tile">
                        <span class="stat-tile-value diff-hard">${Number(stats.hardSolved ?? 0)}</span>
                        <span class="stat-tile-label">Hard</span>
                    </div>
                    ${ranking ? `
                        <div class="stat-tile">
                            <span class="stat-tile-value">${ranking}</span>
                            <span class="stat-tile-label">Global Ranking</span>
                        </div>
                    ` : ''}
                </div>
                <p class="coding-meta-note">Source: Public LeetCode API${usedCache ? ' (cached)' : ''}</p>
            `;
        } else {
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>Live LeetCode stats returned user not found for handle <strong>${escapeHtml(username)}</strong>. Update <code>leetcodeUsername</code> in <code>data.js</code> to your exact LeetCode username slug to display live rating and solved counts.</p>
                    <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                        View LeetCode Profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
        }
    };

    const loadCodeChefProfile = async (forceRefresh = false) => {
        const container = document.getElementById('codechef-stats-body');
        const handleLabel = document.getElementById('codechef-handle-label');
        const profileLink = document.getElementById('codechef-profile-link');
        if (!container) return;

        const handle = (cpConfig.codechefHandle || '').trim();
        const profileUrl = (cpConfig.codechefUrl || '').trim() || (handle ? `https://www.codechef.com/users/${encodeURIComponent(handle)}` : '');

        if (!handle && !profileUrl) {
            if (handleLabel) handleLabel.textContent = 'Profile URL not configured';
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>CodeChef profile URL is not configured yet. Set <code>codechefHandle</code> / <code>codechefUrl</code> in <code>data.js</code> to link your profile and fetch public rating data when available.</p>
                    <a href="https://www.codechef.com/" target="_blank" rel="noopener noreferrer" class="btn-link">
                        Visit CodeChef <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
            return;
        }

        if (handleLabel) handleLabel.textContent = handle || 'Configured profile';
        if (profileLink && profileUrl) {
            profileLink.href = profileUrl;
            profileLink.innerHTML = 'Profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>';
        }

        if (!handle) {
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>CodeChef does not expose an official public REST API. View verified contest history directly on CodeChef.</p>
                    <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                        Open CodeChef Profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
            return;
        }

        try {
            const res = await fetchJsonWithCache(`cc-profile-${handle}`, `https://codechef-api.vercel.app/handle/${encodeURIComponent(handle)}`, forceRefresh);
            const d = res.data;
            if (d && d.success !== false && d.currentRating) {
                container.innerHTML = `
                    <div class="stat-tiles">
                        <div class="stat-tile">
                            <span class="stat-tile-value">${escapeHtml(d.currentRating)}</span>
                            <span class="stat-tile-label">Current Rating</span>
                        </div>
                        ${d.highestRating ? `
                            <div class="stat-tile">
                                <span class="stat-tile-value">${escapeHtml(d.highestRating)}</span>
                                <span class="stat-tile-label">Highest Rating</span>
                            </div>
                        ` : ''}
                        ${d.stars ? `
                            <div class="stat-tile">
                                <span class="stat-tile-value">${escapeHtml(d.stars)}</span>
                                <span class="stat-tile-label">Star Rating</span>
                            </div>
                        ` : ''}
                        ${d.globalRank ? `
                            <div class="stat-tile">
                                <span class="stat-tile-value">#${Number(d.globalRank).toLocaleString()}</span>
                                <span class="stat-tile-label">Global Rank</span>
                            </div>
                        ` : ''}
                    </div>
                `;
                return;
            }
            throw new Error('Unavailable');
        } catch {
            container.innerHTML = `
                <div class="coding-fallback-box">
                    <p>Live CodeChef metrics are unavailable via public API. View contest ratings directly on your profile.</p>
                    <a href="${escapeHtml(profileUrl)}" target="_blank" rel="noopener noreferrer" class="btn-link">
                        Open CodeChef Profile <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
                    </a>
                </div>
            `;
        }
    };

    const loadAllCodingProfiles = (forceRefresh = false) => {
        loadGitHubProfile(forceRefresh);
        loadLeetCodeProfile(forceRefresh);
        loadCodeChefProfile(forceRefresh);
    };

    const refreshBtn = document.getElementById('refresh-coding-stats');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', () => {
            loadAllCodingProfiles(true);
        });
    }

    loadAllCodingProfiles(false);

    /* ==========================================================================
       8. Blogs Section (Authentic Empty State or Published Posts)
       ========================================================================== */
    const blogContainer = document.getElementById('blog-container');
    if (blogContainer) {
        const blogs = Array.isArray(DATA.blogs) ? DATA.blogs : [];
        if (blogs.length === 0) {
            blogContainer.innerHTML = `
                <div class="surface-card blogs-empty-state">
                    <div class="empty-state-icon"><i class="fa-regular fa-pen-to-square" aria-hidden="true"></i></div>
                    <h3>Technical articles and engineering insights coming soon.</h3>
                    <p>I am documenting notes from my machine learning experiments, backend architectures, and competitive programming practice. Planned write-ups include:</p>
                    <div class="planned-topics">
                        <span class="skill-badge">Grounded Vision-Language Pipelines</span>
                        <span class="skill-badge">Conformal Prediction in Real-World ML</span>
                        <span class="skill-badge">FastAPI &amp; PostgreSQL RLS Patterns</span>
                    </div>
                </div>
            `;
        } else {
            blogContainer.innerHTML = `
                <div class="blog-grid">
                    ${blogs.map((post) => `
                        <article class="surface-card blog-card">
                            <div class="blog-meta">
                                <span>${escapeHtml(post.date)}</span>
                                <span>${escapeHtml(post.category)}</span>
                            </div>
                            <h3>${escapeHtml(post.title)}</h3>
                            <p>${escapeHtml(post.excerpt)}</p>
                            <button type="button" class="btn-link read-blog-btn" data-blog-id="${escapeHtml(post.id)}">
                                Read More <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
                            </button>
                        </article>
                    `).join('')}
                </div>
            `;

            blogContainer.querySelectorAll('.read-blog-btn').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const post = blogs.find((b) => String(b.id) === String(btn.dataset.blogId));
                    if (!post) return;
                    const html = `
                        <span class="modal-article-category">${escapeHtml(post.category)}</span>
                        <h2 class="modal-article-title" id="modal-title">${escapeHtml(post.title)}</h2>
                        <div class="modal-article-meta">
                            <span>${escapeHtml(post.date)}</span>
                        </div>
                        <div class="modal-article-content">${post.contentHtml || `<p>${escapeHtml(post.excerpt)}</p>`}</div>
                    `;
                    openModalWithHtml(html, btn);
                });
            });
        }
    }

    /* ==========================================================================
       9. Contact Form Validation, Endpoint / Mailto Fallback & Copy Email
       ========================================================================== */
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const copyEmailStatus = document.getElementById('copy-email-status');
    const recipientEmail = CONFIG.email || 'nikhilbhati1827ai@gmail.com';

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(recipientEmail);
                if (copyEmailStatus) copyEmailStatus.textContent = 'Copied to clipboard.';
                setTimeout(() => {
                    if (copyEmailStatus) copyEmailStatus.textContent = '';
                }, 3000);
            } catch {
                if (copyEmailStatus) copyEmailStatus.textContent = recipientEmail;
            }
        });
    }

    const contactForm = document.getElementById('contact-form');
    const submitBtn = document.getElementById('submit-btn');
    const formFeedback = document.getElementById('form-feedback');
    const formMethodNote = document.getElementById('form-method-note');
    const formEndpoint = (CONFIG.contact?.formEndpoint || '').trim();

    if (formMethodNote) {
        formMethodNote.textContent = formEndpoint
            ? 'Messages are delivered directly via configured form service.'
            : 'Opens a pre-filled draft in your email client (mailto fallback).';
    }

    const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email).trim());

    const showFormFeedback = (type, message) => {
        if (!formFeedback) return;
        formFeedback.className = `form-feedback ${type === 'success' ? 'is-success' : 'is-error'}`;
        const iconClass = type === 'success' ? 'fa-solid fa-circle-check' : 'fa-solid fa-circle-exclamation';
        formFeedback.innerHTML = `<i class="${iconClass}" aria-hidden="true"></i><div>${escapeHtml(message)}</div>`;
    };

    if (contactForm && submitBtn) {
        const btnText = submitBtn.querySelector('.btn-text');
        const btnSpinner = submitBtn.querySelector('.spinner');
        const honeypot = document.getElementById('contact-company');

        const fields = [
            { input: document.getElementById('contact-name'), validate: (v) => v.length >= 2 },
            { input: document.getElementById('contact-email'), validate: (v) => validateEmail(v) },
            { input: document.getElementById('contact-subject'), validate: (v) => v.length >= 2 },
            { input: document.getElementById('contact-message'), validate: (v) => v.length >= 10 }
        ];

        const validateField = (field) => {
            const group = field.input?.closest('.input-group');
            if (!group || !field.input) return false;
            const ok = field.validate(field.input.value.trim());
            group.classList.toggle('invalid', !ok);
            return ok;
        };

        fields.forEach((field) => {
            field.input?.addEventListener('input', () => {
                if (field.input.closest('.input-group')?.classList.contains('invalid')) {
                    validateField(field);
                }
            });
        });

        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            if (honeypot && honeypot.value.trim() !== '') {
                return; // Ignore automated spam
            }

            const allValid = fields.map(validateField).every(Boolean);
            if (!allValid) {
                showFormFeedback('error', 'Please review the highlighted fields before sending.');
                return;
            }

            const name = fields[0].input.value.trim();
            const email = fields[1].input.value.trim();
            const subject = fields[2].input.value.trim();
            const message = fields[3].input.value.trim();

            if (!formEndpoint) {
                const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
                const mailtoUrl = `mailto:${encodeURIComponent(recipientEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                window.location.href = mailtoUrl;
                showFormFeedback('success', `Email draft opened for ${recipientEmail}. If your browser has no default mail app, use the Copy Email Address button.`);
                return;
            }

            submitBtn.disabled = true;
            btnText?.classList.add('hidden');
            btnSpinner?.classList.remove('hidden');

            try {
                const response = await fetch(formEndpoint, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                    body: JSON.stringify({ name, email, subject, message })
                });

                if (!response.ok) {
                    throw new Error(`HTTP ${response.status}`);
                }

                contactForm.reset();
                showFormFeedback('success', 'Your message has been sent successfully. Thank you for reaching out.');
            } catch {
                showFormFeedback('error', `Could not send via the form service right now. Please email ${recipientEmail} directly.`);
            } finally {
                submitBtn.disabled = false;
                btnText?.classList.remove('hidden');
                btnSpinner?.classList.add('hidden');
            }
        });
    }

    /* ==========================================================================
       10. Dynamic Copyright Year
       ========================================================================== */
    const currentYearSpan = document.getElementById('current-year');
    if (currentYearSpan) {
        currentYearSpan.textContent = String(new Date().getFullYear());
    }
});
