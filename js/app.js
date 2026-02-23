/* ---- js/app.js ---- */
document.addEventListener('DOMContentLoaded', () => {
    // --- State & DOM Elements ---
    const state = {
        currentRoute: 'home',
        theme: 'dark' // default
    };

    const elements = {
        navbar: document.getElementById('navbar'),
        navLinks: document.querySelectorAll('.nav-link[data-route]'),
        mobileMenuBtn: document.getElementById('mobileMenuBtn'),
        mobileMenu: document.getElementById('mobileMenu'),
        themeToggle: document.getElementById('themeToggle'),
        appContainer: document.getElementById('app-container'),
        modalOverlay: document.getElementById('modal-overlay'),
        footerLinks: document.querySelectorAll('.footer a[data-route]')
    };

    // --- Initialization ---
    init();

    function init() {
        // Setup Event Listeners
        setupNavigation();
        setupThemeToggle();
        setupMobileMenu();

        // Initial Render
        navigateTo(state.currentRoute);
    }

    // --- Navigation & Routing ---
    function setupNavigation() {
        const allRouters = [...elements.navLinks, ...elements.footerLinks];

        allRouters.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const route = e.currentTarget.getAttribute('data-route');
                if (route) {
                    navigateTo(route);
                    if (elements.mobileMenu.classList.contains('open')) {
                        elements.mobileMenu.classList.remove('open');
                    }
                }
            });
        });
    }

    function navigateTo(route) {
        if (state.currentRoute === route && elements.appContainer.innerHTML.trim() !== '') return;

        state.currentRoute = route;
        updateNavActiveState(route);

        // Transition effect
        elements.appContainer.classList.remove('loaded');

        setTimeout(() => {
            renderView(route);
            // Slight delay for smooth fade in
            setTimeout(() => {
                elements.appContainer.classList.add('loaded');
            }, 50);
        }, 300); // Matches CSS transition duration
    }

    function updateNavActiveState(route) {
        elements.navLinks.forEach(link => {
            if (link.getAttribute('data-route') === route) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // --- Theme Management ---
    function setupThemeToggle() {
        elements.themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-theme');
            const icon = elements.themeToggle.querySelector('i');
            if (document.body.classList.contains('dark-theme')) {
                icon.className = 'ph ph-sun';
            } else {
                icon.className = 'ph ph-moon';
            }
        });
    }

    function setupMobileMenu() {
        elements.mobileMenuBtn.addEventListener('click', () => {
            elements.mobileMenu.classList.toggle('open');
            const icon = elements.mobileMenuBtn.querySelector('i');
            if (elements.mobileMenu.classList.contains('open')) {
                icon.className = 'ph ph-x';
            } else {
                icon.className = 'ph ph-list';
            }
        });
    }

    // --- View Rendering ---
    function renderView(route) {
        let html = '';
        switch (route) {
            case 'home':
                html = renderHome();
                break;
            case 'jobs':
                html = renderJobs();
                break;
            case 'preparation':
                html = renderPreparation();
                break;
            case 'companies':
                html = renderCompanies();
                break;
            default:
                html = renderHome();
        }
        elements.appContainer.innerHTML = html;
        attachViewSpecificListeners(route);
    }

    // --- Specific Views ---
    function renderHome() {
        return `
            <section class="section hero" style="padding-top: 8rem; text-align: center;">
                <h1 class="section-title text-gradient" style="font-size: 3.5rem; margin-bottom: 1.5rem;">Accelerate Your Career Journey</h1>
                <p class="section-subtitle" style="font-size: 1.25rem; margin-bottom: 2.5rem; max-width: 700px; margin-inline: auto;">
                    Discover premium tech jobs, master coding interviews, and prepare for top company hiring processes all in one place.
                </p>
                <div style="display: flex; gap: 1rem; justify-content: center; margin-bottom: 4rem;">
                    <button class="btn btn-primary" style="padding: 1rem 2rem; font-size: 1.1rem;" onclick="document.querySelector('[data-route=jobs]').click()">Find Jobs <i class="ph ph-arrow-right"></i></button>
                    <button class="btn btn-outline" style="padding: 1rem 2rem; font-size: 1.1rem;" onclick="document.querySelector('[data-route=preparation]').click()">Start Preparing</button>
                </div>

                <!-- Stats/Highlights Banner -->
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 2rem; max-width: 900px; margin: 0 auto; padding: 2rem; background: var(--bg-surface); border-radius: 16px; border: 1px solid var(--border-color); box-shadow: 0 10px 40px rgba(0,0,0,0.1);">
                    <div>
                        <div class="text-accent" style="font-size: 2.5rem; font-weight: 800; font-family: var(--font-heading);">10k+</div>
                        <div style="color: var(--text-secondary);">Active Jobs</div>
                    </div>
                    <div>
                        <div class="text-accent" style="font-size: 2.5rem; font-weight: 800; font-family: var(--font-heading);">500+</div>
                        <div style="color: var(--text-secondary);">DSA Problems</div>
                    </div>
                    <div>
                        <div class="text-accent" style="font-size: 2.5rem; font-weight: 800; font-family: var(--font-heading);">50+</div>
                        <div style="color: var(--text-secondary);">Company Profiles</div>
                    </div>
                </div>
            </section>
            
            <section class="section pt-0">
                <div class="section-header">
                    <h2 class="section-title">Featured Opportunities</h2>
                    <p class="section-subtitle">Top curated roles for developers and engineers.</p>
                </div>
                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 1.5rem;">
                    ${window.MockData.jobs.slice(0, 3).map(job => createJobCardHTML(job)).join('')}
                </div>
                <div style="text-align: center; margin-top: 3rem;">
                    <button class="btn btn-outline" onclick="document.querySelector('[data-route=jobs]').click()">View All Jobs <i class="ph ph-arrow-right"></i></button>
                </div>
            </section>
        `;
    }

    function renderJobs() {
        return `
            <section class="section" style="padding-top: 4rem;">
                <div class="section-header" style="text-align: left; display: flex; justify-content: space-between; align-items: flex-end; flex-wrap: wrap; gap: 1rem;">
                    <div>
                        <h1 class="section-title" style="margin-bottom: 0.5rem;">Explore Jobs</h1>
                        <p class="section-subtitle" style="margin: 0;">Find your next big opportunity.</p>
                    </div>
                    <div style="display: flex; gap: 1rem; width: 100%; max-width: 400px;">
                        <input type="text" id="jobSearchInput" placeholder="Search role, company..." style="width: 100%; padding: 0.75rem 1rem; border-radius: 999px; border: 1px solid var(--border-color); background: var(--bg-surface); color: var(--text-primary); outline: none;" onkeyup="filterJobs(this.value)">
                    </div>
                </div>

                <div id="jobListContainer" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 1.5rem;">
                    ${window.MockData.jobs.map(job => createJobCardHTML(job)).join('')}
                </div>
            </section>
        `;
    }

    function renderPreparation() {
        return `
            <section class="section" style="padding-top: 4rem;">
                <div class="section-header">
                    <h1 class="section-title">Preparation Hub</h1>
                    <p class="section-subtitle">Structured materials to crack any interview.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 2rem;">
                    ${window.MockData.preparation.categories.map(cat => `
                        <div class="card" style="border-top: 4px solid var(--accent-primary);">
                            <div style="font-size: 2.5rem; color: var(--accent-primary); margin-bottom: 1rem;">
                                <i class="ph ${cat.icon}"></i>
                            </div>
                            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">${cat.title}</h3>
                            <ul style="color: var(--text-secondary); margin-bottom: 1.5rem; padding-left: 1rem; list-style-type: disc;">
                                ${cat.topics.slice(0, 3).map(t => `<li style="margin-bottom: 0.25rem;">${t}</li>`).join('')}
                                ${cat.topics.length > 3 ? `<li>and more...</li>` : ''}
                            </ul>
                            <button class="btn btn-outline" style="width: 100%;">Start Practicing</button>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    function renderCompanies() {
        return `
            <section class="section" style="padding-top: 4rem;">
                <div class="section-header">
                    <h1 class="section-title">Company Profiles</h1>
                    <p class="section-subtitle">Hiring processes, exam patterns, and eligibility criteria.</p>
                </div>

                <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(350px, 1fr)); gap: 2rem;">
                    ${window.MockData.companies.map(comp => `
                        <div class="card">
                            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
                                <img src="${comp.logo}" alt="${comp.name}" style="width: 48px; height: 48px; border-radius: 8px; background: white; padding: 4px;">
                                <div>
                                    <h3 style="font-size: 1.2rem; margin-bottom: 0.2rem;">${comp.name}</h3>
                                    <span style="color: var(--text-muted); font-size: 0.9rem;">${comp.industry}</span>
                                </div>
                            </div>
                            <div>
                                <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-size: 1rem;">Eligibility</h4>
                                <p style="color: var(--text-secondary); font-size: 0.95rem; margin-bottom: 1rem;">${comp.hiringProcess.eligibility}</p>
                                
                                <h4 style="color: var(--text-primary); margin-bottom: 0.5rem; font-size: 1rem;">Rounds</h4>
                                <ul style="list-style: none; padding: 0;">
                                    ${comp.hiringProcess.rounds.map((r, i) => `
                                        <li style="display: flex; gap: 0.75rem; margin-bottom: 0.75rem; color: var(--text-secondary); font-size: 0.9rem;">
                                            <div style="min-width: 24px; height: 24px; border-radius: 50%; background: var(--bg-elevated); color: var(--accent-primary); display: flex; align-items: center; justify-content: center; font-weight: bold; font-size: 0.8rem;">${i + 1}</div>
                                            <div>
                                                <strong style="color: var(--text-primary); display: block;">${r.name}</strong>
                                                ${r.details}
                                            </div>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </section>
        `;
    }

    // --- Helper HTML Generators ---
    function createJobCardHTML(job) {
        return `
            <div class="card job-card" style="display: flex; flex-direction: column;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 1rem;">
                    <div style="display: flex; gap: 1rem; align-items: center;">
                        <img src="${job.logo}" alt="${job.company}" style="width: 48px; height: 48px; border-radius: 8px; background: white; padding: 4px;">
                        <div>
                            <h3 style="font-size: 1.1rem; margin-bottom: 0.2rem;">${job.title}</h3>
                            <div style="color: var(--text-secondary); font-size: 0.9rem;">${job.company}</div>
                        </div>
                    </div>
                </div>
                
                <div style="display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem;">
                    <span style="background: var(--bg-elevated); padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.8rem; color: var(--text-secondary); display: flex; align-items: center; gap: 0.25rem;"><i class="ph ph-map-pin"></i> ${job.location}</span>
                    <span style="background: var(--bg-elevated); padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.8rem; color: var(--text-secondary); display: flex; align-items: center; gap: 0.25rem;"><i class="ph ph-briefcase"></i> ${job.experience}</span>
                    <span style="background: rgba(99, 102, 241, 0.1); color: var(--accent-primary); padding: 0.25rem 0.75rem; border-radius: 999px; font-size: 0.8rem; font-weight: 500; display: flex; align-items: center; gap: 0.25rem;"><i class="ph ph-currency-inr"></i> ${job.salary}</span>
                </div>
                
                <div style="display: flex; gap: 0.5rem; margin-bottom: 1.5rem; flex-wrap: wrap;">
                    ${job.tags.map(tag => `<span style="font-size: 0.75rem; padding: 0.1rem 0.5rem; border: 1px solid var(--border-color); border-radius: 4px; color: var(--text-muted);">${tag}</span>`).join('')}
                </div>

                <div style="margin-top: auto; display: flex; justify-content: space-between; align-items: center; border-top: 1px solid var(--border-color); padding-top: 1rem;">
                    <span style="color: var(--text-muted); font-size: 0.8rem;"><i class="ph ph-clock"></i> ${job.postedAt}</span>
                    <button class="btn btn-primary" style="padding: 0.4rem 1rem; font-size: 0.85rem;" onclick="showJobDetails('${job.id}')">Apply Now</button>
                </div>
            </div>
        `;
    }

    // --- Specific View Listeners & Logic ---
    function attachViewSpecificListeners(route) {
        // Expose filter function globally so inline onkeyup works
        window.filterJobs = (query) => {
            if (route !== 'jobs') return;
            const searchLower = query.toLowerCase();
            const container = document.getElementById('jobListContainer');
            if (!container) return;

            const filtered = window.MockData.jobs.filter(job =>
                job.title.toLowerCase().includes(searchLower) ||
                job.company.toLowerCase().includes(searchLower) ||
                job.tags.some(t => t.toLowerCase().includes(searchLower))
            );

            if (filtered.length === 0) {
                container.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 3rem;">No jobs found matching your search.</div>`;
            } else {
                container.innerHTML = filtered.map(job => createJobCardHTML(job)).join('');
            }
        };

        window.showJobDetails = (jobId) => {
            const job = window.MockData.jobs.find(j => j.id === jobId);
            if (!job) return;

            elements.modalOverlay.innerHTML = `
                <div class="card" style="width: 90%; max-width: 600px; position: relative; max-height: 90vh; overflow-y: auto;">
                    <button class="btn btn-outline" style="position: absolute; top: 1rem; right: 1rem; padding: 0.5rem; border: none;" onclick="document.getElementById('modal-overlay').classList.add('hidden')">
                        <i class="ph ph-x" style="font-size: 1.25rem;"></i>
                    </button>
                    
                    <div style="display: flex; gap: 1rem; align-items: center; margin-bottom: 1.5rem;">
                        <img src="${job.logo}" alt="${job.company}" style="width: 64px; height: 64px; border-radius: 12px; background: white; padding: 4px;">
                        <div>
                            <h2 style="font-size: 1.5rem; margin-bottom: 0.25rem;">${job.title}</h2>
                            <div style="color: var(--accent-primary); font-size: 1.1rem; font-weight: 500;">${job.company}</div>
                        </div>
                    </div>
                    
                    <div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border-color);">
                        <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);"><i class="ph ph-map-pin"></i> ${job.location}</span>
                        <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);"><i class="ph ph-briefcase"></i> ${job.experience}</span>
                        <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);"><i class="ph ph-currency-inr"></i> ${job.salary}</span>
                        <span style="display: flex; align-items: center; gap: 0.5rem; color: var(--text-secondary);"><i class="ph ph-clock"></i> ${job.type}</span>
                    </div>
                    
                    <div style="margin-bottom: 2rem;">
                        <h4 style="margin-bottom: 0.75rem; font-size: 1.1rem;">Job Description</h4>
                        <p style="color: var(--text-secondary); line-height: 1.7;">${job.description}</p>
                    </div>
                    
                    <button class="btn btn-primary" style="width: 100%; padding: 1rem; font-size: 1.1rem;" onclick="alert('Application submitted for ${job.title} at ${job.company}'); document.getElementById('modal-overlay').classList.add('hidden');">Submit Application</button>
                </div>
            `;

            elements.modalOverlay.style.display = 'flex';
            elements.modalOverlay.style.alignItems = 'center';
            elements.modalOverlay.style.justifyContent = 'center';
            elements.modalOverlay.style.position = 'fixed';
            elements.modalOverlay.style.top = '0';
            elements.modalOverlay.style.left = '0';
            elements.modalOverlay.style.width = '100%';
            elements.modalOverlay.style.height = '100%';
            elements.modalOverlay.style.background = 'rgba(0,0,0,0.7)';
            elements.modalOverlay.style.backdropFilter = 'blur(5px)';
            elements.modalOverlay.style.zIndex = '1000';
            elements.modalOverlay.classList.remove('hidden');
        };
    }
});
