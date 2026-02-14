// ==================== GLOBAL VARIABLES ====================
let currentAddProjectCommissionId = null;

// ==================== NAVIGATION ====================
function navigateTo(page, params = null) {
    window.scrollTo(0, 0);
    
    // Update active nav links
    document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('data-page') === page) {
            link.classList.add('active');
        }
    });

    switch(page) {
        case 'home':
            showHome();
            break;
        case 'commissions':
            showCommissions();
            break;
        case 'commission':
            showCommission(params);
            break;
        case 'projects':
            showAllProjects();
            break;
    }
}

// ==================== PAGE RENDERERS ====================
function showHome() {
    const app = document.getElementById('app');
    const totalProjects = Object.values(window.commissionsData.projects).flat().length;
    
    app.innerHTML = `
        <!-- Hero Section -->
        <section class="hero">
            <div class="hero-logo">CSI</div>
            <h1 class="hero-title">Welcome to CSI Club</h1>
            <p class="hero-subtitle">
                Computer Science & Innovation — Where creativity meets technology.<br>
                Join us to build the future through innovative projects and collaborative learning.
            </p>
            <div class="hero-buttons">
                <a href="#" class="btn btn-hero btn-hero-white" onclick="navigateTo('commissions')">Explore Commissions</a>
            </div>
        </section>

        <!-- Introduction Section -->
        <section class="section intro-section">
            <div class="intro-grid">
                <div class="intro-content">
                    <h2>Who We Are</h2>
                    <p>
                        Founded with a vision to bring together passionate computer science students, CSI Club has grown into a vibrant community of innovators, developers, and technology enthusiasts.
                    </p>
                    <p>
                        We believe that the best way to learn technology is by building real projects with real impact. That's why we organize hands-on workshops, hackathons, and collaborative projects.
                    </p>
                </div>
                <div class="intro-features">
                    <div class="intro-feature">
                        <div class="intro-feature-icon">🎯</div>
                        <h3>Our Mission</h3>
                        <p>Foster innovation and excellence in computer science through hands-on projects.</p>
                    </div>
                    <div class="intro-feature">
                        <div class="intro-feature-icon">👥</div>
                        <h3>Community</h3>
                        <p>Join a vibrant community of passionate developers and innovators.</p>
                    </div>
                    <div class="intro-feature">
                        <div class="intro-feature-icon">🚀</div>
                        <h3>Innovation</h3>
                        <p>Build cutting-edge projects that solve real-world problems.</p>
                    </div>
                    <div class="intro-feature">
                        <div class="intro-feature-icon">🎓</div>
                        <h3>Learning</h3>
                        <p>Gain practical skills through workshops and mentorship.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Stats Section -->
        <section class="section stats-section">
            <div class="stats-grid">
                <div class="stat-item">
                    <div class="stat-number">${commissions.length}</div>
                    <div class="stat-label">Commissions</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">${totalProjects}+</div>
                    <div class="stat-label">Projects</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">50+</div>
                    <div class="stat-label">Members</div>
                </div>
                <div class="stat-item">
                    <div class="stat-number">3</div>
                    <div class="stat-label">Years Active</div>
                </div>
            </div>
        </section>

        <!-- Commissions Section -->
        <section class="section commissions-section">
            <div class="section-header">
                <h2 class="section-title">Our Commissions</h2>
                <div class="section-divider"></div>
            </div>
            <div class="commissions-grid">
                ${commissions.map((commission, index) => `
                    <div class="commission-card" onclick="navigateTo('commission', '${commission.id}')" style="animation-delay: ${index * 100}ms">
                        <div class="commission-card-header" style="background: ${commission.color.bg};"></div>
                        <div class="commission-card-body">
                            <div class="commission-card-top">
                                <div class="commission-icon" style="background: ${commission.color.bg};">${commission.icon}</div>
                                <h3 class="commission-title">${commission.name}</h3>
                            </div>
                            <p class="commission-description">${commission.description}</p>
                            <span class="commission-link">
                                View Projects <i class="fas fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>

        <!-- CTA Section -->
        <section class="hero" style="padding: 4rem 1.5rem;">
            <h2 class="hero-title" style="font-size: 2rem;">Ready to Get Started?</h2>
            <p class="hero-subtitle">Join CSI Club today and start building amazing projects with passionate peers.</p>
            <div class="hero-buttons">
                <a href="#" class="btn btn-hero btn-hero-white" onclick="navigateTo('commissions')">Explore Our Work</a>
            </div>
        </section>
    `;
}

function showCommissions() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <section class="section commissions-section" style="padding-top: 6rem;">
            <div class="section-header">
                <h2 class="section-title">All Commissions</h2>
                <p class="hero-subtitle" style="color: var(--text-secondary);">Explore our technical divisions and discover their innovative projects.</p>
                <div class="section-divider"></div>
            </div>
            <div class="commissions-grid">
                ${commissions.map((commission, index) => `
                    <div class="commission-card" onclick="navigateTo('commission', '${commission.id}')" style="animation-delay: ${index * 100}ms">
                        <div class="commission-card-header" style="background: ${commission.color.bg};"></div>
                        <div class="commission-card-body">
                            <div class="commission-card-top">
                                <div class="commission-icon" style="background: ${commission.color.bg};">${commission.icon}</div>
                                <h3 class="commission-title">${commission.name}</h3>
                            </div>
                            <p class="commission-description">${commission.description}</p>
                            <span class="commission-link">
                                View Projects <i class="fas fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                `).join('')}
            </div>
        </section>
    `;
}


function showCommission(commissionId) {
    const commission = commissions.find(c => c.id === commissionId);
    // Use the live projects data from window.commissionsData
    const commissionProjects = window.commissionsData.projects[commissionId] || [];
    
    const app = document.getElementById('app');
    app.innerHTML = `
        <section class="section projects-section" style="padding-top: 6rem;">
            <div style="max-width: 1280px; margin: 0 auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 2rem;">
                    <a href="#" onclick="navigateTo('home'); event.preventDefault();" style="display: inline-flex; align-items: center; color: var(--text-secondary);">
                        <i class="fas fa-arrow-left" style="margin-right: 0.5rem;"></i> Back
                    </a>
                    <button class="btn btn-primary" onclick="openAddProjectForm('${commissionId}')">
                        <i class="fas fa-plus"></i> Add Project
                    </button>
                </div>
                
                <div style="background: var(--bg-secondary); border-radius: 1rem; padding: 2rem; margin-bottom: 2rem; display: flex; flex-wrap: wrap; align-items: center; gap: 1.5rem; border: 1px solid var(--border-color);">
                    <div class="commission-icon" style="background: ${commission.color.bg}; width: 64px; height: 64px; font-size: 2rem;">${commission.icon}</div>
                    <div>
                        <h1 style="font-size: 2rem; font-weight: 700; color: var(--text-primary); margin-bottom: 0.5rem;">${commission.name}</h1>
                        <p style="color: var(--text-secondary); max-width: 600px;">${commission.description}</p>
                    </div>
                </div>

                <div class="projects-grid">
                    ${commissionProjects.map((project) => `
                        <div class="project-card">
                            <div class="project-header">
                                <h3 class="project-title">${project.title}</h3>
                                <span class="project-status status-${project.status.toLowerCase().replace(' ', '')}">${project.status}</span>
                            </div>
                            <p class="project-description">${project.description}</p>
                            <div style="display: flex; gap: 0.5rem; margin-top: auto;">
                                <button class="btn-project" style="flex: 2;" onclick="showProject('${commissionId}', '${project.id}')">
                                    <i class="fas fa-eye"></i> Details
                                </button>
                                <button class="btn-project" style="flex: 1; background: var(--text-secondary);" onclick="openEditProjectForm('${commissionId}', '${project.id}')">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="btn-project" style="flex: 1; background: var(--accent-red);" onclick="handleDeleteProject('${commissionId}', '${project.id}')">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        </section>
    `;
}

// --- Add these new Form Management functions to app.js ---

function openAddProjectForm(commissionId) {
    document.getElementById('formModalTitle').textContent = 'Add New Project';
    document.getElementById('projectForm').reset();
    document.getElementById('formProjectId').value = '';
    document.getElementById('formCommissionId').value = commissionId;
    document.getElementById('projectFormModal').classList.add('active');
}

function openEditProjectForm(commissionId, projectId) {
    const project = window.commissionsData.projects[commissionId].find(p => p.id === projectId);
    if (!project) return;

    document.getElementById('formModalTitle').textContent = 'Edit Project';
    document.getElementById('formProjectId').value = project.id;
    document.getElementById('formCommissionId').value = commissionId;
    
    document.getElementById('projectTitleInput').value = project.title;
    document.getElementById('projectStatusInput').value = project.status;
    document.getElementById('projectDescInput').value = project.description;
    document.getElementById('projectTechInput').value = project.technologies.join(', ');
    document.getElementById('projectTeamInput').value = project.team.join(', ');

    document.getElementById('projectFormModal').classList.add('active');
}

function closeFormModal() {
    document.getElementById('projectFormModal').classList.remove('active');
}

function handleDeleteProject(commissionId, projectId) {
    if (window.commissionsData.deleteProject(commissionId, projectId)) {
        showNotification('Project deleted', 'info');
        showCommission(commissionId);
    }
}

// Handle Form Submission
document.getElementById('projectForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const commissionId = document.getElementById('formCommissionId').value;
    const projectId = document.getElementById('formProjectId').value;
    
    const projectData = {
        title: document.getElementById('projectTitleInput').value,
        status: document.getElementById('projectStatusInput').value,
        description: document.getElementById('projectDescInput').value,
        technologies: document.getElementById('projectTechInput').value,
        team: document.getElementById('projectTeamInput').value
    };

    if (projectId) {
        // Editing
        window.commissionsData.updateProject(commissionId, projectId, projectData);
        showNotification('Project updated successfully!', 'success');
    } else {
        // Adding
        window.commissionsData.addProject(commissionId, projectData);
        showNotification('Project added successfully!', 'success');
    }

    closeFormModal();
    showCommission(commissionId); // Refresh the view
});
function showAllProjects() {
    const allProjects = [];
    Object.keys(window.commissionsData.projects).forEach(commissionId => {
        window.commissionsData.projects[commissionId].forEach(project => {
            allProjects.push({ ...project, commissionId });
        });
    });

    const app = document.getElementById('app');
    app.innerHTML = `
        <section class="section projects-section" style="padding-top: 6rem;">
            <div style="max-width: 1280px; margin: 0 auto;">
                <a href="#" onclick="navigateTo('home'); event.preventDefault();" style="display: inline-flex; align-items: center; color: var(--text-secondary); margin-bottom: 2rem; transition: color var(--transition-fast);">
                    <i class="fas fa-arrow-left" style="margin-right: 0.5rem;"></i> Back to Home
                </a>

                <div class="section-header">
                    <h2 class="section-title">All Projects</h2>
                    <p class="hero-subtitle" style="color: var(--text-secondary);">Explore ${allProjects.length} innovative projects across all commissions</p>
                    <div class="section-divider"></div>
                </div>

                <div class="filter-buttons" style="margin-bottom: 2rem; justify-content: center;">
                    <button class="filter-btn active" onclick="filterProjects('all', this)">All</button>
                    <button class="filter-btn" onclick="filterProjects('Planned', this)">Planned</button>
                    <button class="filter-btn" onclick="filterProjects('In Progress', this)">In Progress</button>
                    <button class="filter-btn" onclick="filterProjects('Completed', this)">Completed</button>
                </div>

                <div class="projects-grid" id="allProjectsGrid">
                    ${allProjects.map((project, index) => {
                        const commission = commissions.find(c => c.id === project.commissionId);
                        return `
                            <div class="project-card" data-status="${project.status}" style="animation-delay: ${index * 100}ms">
                                <div class="project-commission">
                                    <span>${commission.icon}</span>
                                    <span>${commission.name}</span>
                                </div>
                                <div class="project-header">
                                    <h3 class="project-title">${project.title}</h3>
                                    <span class="project-status status-${project.status.toLowerCase().replace(' ', '')}">${project.status}</span>
                                </div>
                                <p class="project-description">${project.description}</p>
                                ${project.technologies && project.technologies.length > 0 ? `
                                    <div class="project-technologies">
                                        ${project.technologies.slice(0, 3).map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                                        ${project.technologies.length > 3 ? `<span class="tech-tag">+${project.technologies.length - 3} more</span>` : ''}
                                    </div>
                                ` : ''}
                                <button class="btn-project" onclick="showProject('${project.commissionId}', '${project.id}')">
                                    <i class="fas fa-eye"></i> View Details
                                </button>
                            </div>
                        `;
                    }).join('')}
                </div>
            </div>
        </section>
    `;
}

function filterProjects(status, button) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    document.querySelectorAll('#allProjectsGrid .project-card').forEach(card => {
        if (status === 'all' || card.getAttribute('data-status') === status) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ==================== PROJECT DETAIL MODAL ====================
function showProject(commissionId, projectId) {
    const project = window.commissionsData.projects[commissionId].find(p => p.id === projectId);
    const commission = commissions.find(c => c.id === commissionId);
    
    if (!project || !commission) return;
    
    document.getElementById('modalCommissionIcon').textContent = commission.icon;
    document.getElementById('modalCommissionName').textContent = commission.name;
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    
    // Technologies
    const techSection = document.getElementById('modalTechSection');
    const techContainer = document.getElementById('modalTechnologies');
    if (project.technologies && project.technologies.length > 0) {
        techContainer.innerHTML = project.technologies.map(tech => `<span class="modal-tech-tag">${tech}</span>`).join('');
        techSection.style.display = 'block';
    } else {
        techSection.style.display = 'none';
    }
    
    // Team
    const teamSection = document.getElementById('modalTeamSection');
    const teamContainer = document.getElementById('modalTeam');
    if (project.team && project.team.length > 0) {
        teamContainer.innerHTML = project.team.map(member => `
            <div class="modal-team-member">
                <div class="modal-team-avatar">${member.charAt(0)}</div>
                <span class="modal-team-name">${member}</span>
            </div>
        `).join('');
        teamSection.style.display = 'block';
    } else {
        teamSection.style.display = 'none';
    }
    
    // Screenshots
    const screenshotsSection = document.getElementById('modalScreenshotsSection');
    const screenshotsContainer = document.getElementById('modalScreenshots');
    if (project.screenshots && project.screenshots.length > 0) {
        screenshotsContainer.innerHTML = project.screenshots.map(src => `
            <div class="modal-screenshot">
                <img src="${src}" alt="Project screenshot" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
            </div>
        `).join('');
        screenshotsSection.style.display = 'block';
    } else {
        screenshotsSection.style.display = 'none';
    }
    
    // Demo link
    const demoSection = document.getElementById('modalDemoSection');
    const demoLink = document.getElementById('modalDemoLink');
    if (project.demo) {
        demoLink.href = project.demo;
        demoSection.style.display = 'block';
    } else {
        demoSection.style.display = 'none';
    }
    
    document.getElementById('projectModal').classList.add('active');
}

function closeModal() {
    document.getElementById('projectModal').classList.remove('active');
}

// Close modals when clicking outside
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        closeModal();
    }
});

// Close modals with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== MOBILE MENU ====================
document.addEventListener('DOMContentLoaded', function() {
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            mobileMenu.classList.toggle('active');
            this.querySelector('i').classList.toggle('fa-bars');
            this.querySelector('i').classList.toggle('fa-times');
        });
    }
    
    // Close mobile menu when clicking nav link
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            const icon = mobileToggle.querySelector('i');
            icon.classList.add('fa-bars');
            icon.classList.remove('fa-times');
        });
    });
});

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    navigateTo('home');
});
function updateNavAuth() {
    const session = localStorage.getItem('csi_session') === 'true'; // Assuming SESSION_KEY is 'csi_session'
    const authLinks = document.querySelectorAll('.auth-link, .nav-btn, .nav-separator');
    
    // This is a simple toggle. If logged in, you could replace the 
    // "Sign In" link with a "Log Out" link dynamically here.
    if (session) {
        const joinBtn = document.querySelector('.nav-btn');
        if(joinBtn) {
            joinBtn.innerHTML = '<i class="fas fa-sign-out-alt"></i> Logout';
            joinBtn.onclick = () => {
                localStorage.removeItem('csi_session');
                localStorage.removeItem('csi_currentUser');
                window.location.reload();
            };
            joinBtn.href = "#";
        }
        // Hide Sign in link
        const signInLink = document.querySelector('.auth-link');
        if(signInLink) signInLink.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', updateNavAuth);