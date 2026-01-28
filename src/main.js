import './style.css';
import { createIcons, icons } from 'lucide/dist/cjs/lucide.js';
import { profile, techStack, achievements, projects, publications } from './data.js';

const app = document.querySelector('#app');

// --- Component Renderers ---

const renderNav = () => `
  <nav>
    <div class="logo">
      <i data-lucide="zap"></i> ${profile.name.split(' ')[0]}
    </div>
    <div class="nav-links">
      <div class="nav-item active" data-page="home">Home</div>
      <div class="nav-item" data-page="projects">Projects</div>
      <div class="nav-item" data-page="achievements">Achievements</div>
      <div class="nav-item" data-page="contact">Contact</div>
    </div>
  </nav>
`;

const renderHero = () => `
  <section class="section active" id="home">
    <div class="hero">
      <div class="profile-img-container">
        <img src="${profile.avatar}" alt="${profile.name}" class="profile-img" />
      </div>
      <h1>${profile.role}</h1>
      <p class="role">${profile.name}</p>
      <p class="bio">${profile.bio}</p>
      
      <div class="cta-group">
        <a href="${profile.social.github}" target="_blank" class="btn btn-primary">
          <i data-lucide="github"></i> GitHub
        </a>
        <a href="${profile.social.linkedin}" target="_blank" class="btn btn-outline">
          <i data-lucide="linkedin"></i> Connect
        </a>
      </div>

      <div style="margin-top: 4rem;">
        <h3 style="margin-bottom: 1.5rem; color: var(--text-muted);">Tech Arsenal</h3>
        <div class="tags" style="justify-content: center;">
          ${techStack.map(tech => `
            <div class="tag" style="padding: 0.5rem 1rem; display: flex; align-items: center; gap: 0.5rem;">
              <i data-lucide="${tech.icon}" width="16"></i> ${tech.name}
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </section>
`;

const renderProjects = () => `
  <section class="section" id="projects">
    <h2>Featured Projects</h2>
    <div class="grid">
      ${projects.map(project => `
        <div class="card">
          <div class="card-icon">
            <i data-lucide="folder-git-2"></i>
          </div>
          <h3>${project.title}</h3>
          <p>${project.description}</p>
          <div class="tags">
            ${project.tech.map(t => `<span class="tag">${t}</span>`).join('')}
          </div>
          <div style="margin-top: 1.5rem; display: flex; gap: 1rem;">
            <a href="${project.link}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.8rem;">View</a>
            <a href="${project.github}" class="btn btn-outline" style="padding: 0.5rem 1rem; font-size: 0.8rem;">
              <i data-lucide="github" width="16"></i> Code
            </a>
          </div>
        </div>
      `).join('')}
    </div>
  </section>
`;

// --- Modal Logic ---

const renderModal = () => `
  <div class="modal-overlay" id="imageModal">
    <div class="modal-content">
      <button class="modal-close">&times;</button>
      <img src="" alt="Certificate" class="modal-image" id="modalImage">
    </div>
  </div>
`;

const setupModal = () => {
  const modal = document.getElementById('imageModal');
  const modalImg = document.getElementById('modalImage');
  const closeBtn = document.querySelector('.modal-close');
  const triggers = document.querySelectorAll('.view-certificate-btn');

  const openModal = (imgSrc) => {
    modalImg.src = imgSrc;
    modal.classList.add('active');
  };

  const closeModal = () => {
    modal.classList.remove('active');
    setTimeout(() => {
      modalImg.src = '';
    }, 300);
  };

  triggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const imgSrc = trigger.getAttribute('data-image');
      if (imgSrc) openModal(imgSrc);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
};

// --- Updated Renderers with Modal Triggers ---


const renderAchievements = () => `
  <section class="section" id="achievements">
    <h2>Achievements & Awards</h2>
    <div class="grid">
      ${achievements.map(item => `
        <div class="card ${item.image ? 'clickable-card' : ''}">
          <div class="card-icon" style="color: var(--accent); background: rgba(236, 72, 153, 0.1);">
            <i data-lucide="${item.icon}"></i>
          </div>
          <span style="font-size: 0.8rem; color: var(--primary); font-weight: 600;">${item.date}</span>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          ${item.image ? `
            <button class="btn btn-outline view-certificate-btn" data-image="${item.image}" style="margin-top: 1rem; font-size: 0.8rem; padding: 0.5rem 1rem;">
              <i data-lucide="eye" width="16"></i> View Certificate
            </button>
          ` : ''}
        </div>
      `).join('')}

      <!-- Research & Publications Section -->
       <div style="grid-column: 1 / -1; margin-top: 3rem;">
        <h2 style="font-size: 2rem; margin-bottom: 2rem;">Research & Publications</h2>
        <div style="display: grid; gap: 2rem;">
          ${publications.map(pub => `
            <div class="card ${pub.image ? 'clickable-card' : ''}" style="display: grid; grid-template-columns: 1fr; gap: 2rem; border-color: var(--primary);">
              <div>
                <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;">
                   <div class="card-icon" style="margin:0; background: rgba(99, 102, 241, 0.2);">
                      <i data-lucide="book-open"></i>
                   </div>
                   <div>
                      <span style="font-size: 0.8rem; color: var(--accent); font-weight: 600;">${pub.date}</span>
                      <h3 style="margin: 0; font-size: 1.5rem;">${pub.title}</h3>
                      <p style="color: var(--text-muted); font-size: 0.9rem;">${pub.journal}</p>
                   </div>
                </div>
                
                <p style="line-height: 1.8; color: var(--text-muted); margin-bottom: 1.5rem;">
                  ${pub.description}
                </p>

                <div style="display: flex; gap: 1rem;">
                   ${pub.image ? `
                    <button class="btn btn-primary view-certificate-btn" data-image="${pub.image}">
                      <i data-lucide="eye"></i> View Publication
                    </button>
                  ` : ''}
                  <a href="${pub.link}" target="_blank" class="btn btn-outline">
                    <i data-lucide="external-link"></i> Read Online
                  </a>
                </div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
      
      <!-- Tech Stack Detailed View -->
      <div class="card" style="grid-column: 1 / -1; margin-top: 2rem;">
        <h3>Technical Proficiency</h3>
        <div class="grid" style="grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 1rem; margin-top: 1rem;">
          ${techStack.map(tech => `
            <div style="display: flex; flex-direction: column; align-items: center; padding: 1rem; background: rgba(255,255,255,0.03); border-radius: 8px;">
              <i data-lucide="${tech.icon}" style="margin-bottom: 0.5rem; color: var(--text-muted);"></i>
              <strong style="color: var(--text-main);">${tech.name}</strong>
              <span style="font-size: 0.7rem; color: var(--text-muted);">${tech.level}</span>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  </section>
`;

const renderContact = () => `
  <section class="section" id="contact">
    <div class="hero">
      <h2>Let's Create Together</h2>
      <p class="bio">Open for collaborations and new opportunities.</p>
      
      <div class="grid" style="max-width: 600px; margin: 2rem auto;">
        <a href="${profile.social.email}" class="card" style="text-decoration: none; text-align: center; display: block;">
          <div class="card-icon" style="margin: 0 auto 1rem;">
            <i data-lucide="mail"></i>
          </div>
          <h3>Email Me</h3>
          <p>Get in touch directly</p>
        </a>
        <a href="${profile.social.linkedin}" class="card" style="text-decoration: none; text-align: center; display: block;">
          <div class="card-icon" style="margin: 0 auto 1rem;">
            <i data-lucide="linkedin"></i>
          </div>
          <h3>LinkedIn</h3>
          <p>Professional network</p>
        </a>
        <a href="${profile.social.github}" class="card" style="text-decoration: none; text-align: center; display: block;">
          <div class="card-icon" style="margin: 0 auto 1rem;">
            <i data-lucide="github"></i>
          </div>
          <h3>GitHub</h3>
          <p>Check out my code</p>
        </a>
      </div>
    </div>
  </section>
`;

const renderBackground = () => `
  <div class="background-blobs">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
    <div class="blob blob-3"></div>
  </div>
`;

// --- Main Init ---

const init = () => {
  app.innerHTML = `
    ${renderBackground()}
    ${renderNav()}
    <main>
      ${renderHero()}
      ${renderProjects()}
      ${renderAchievements()}
      ${renderContact()}
    </main>
    ${renderModal()}
    <footer style="text-align: center; padding: 2rem; color: var(--text-muted); font-size: 0.8rem;">
      &copy; ${new Date().getFullYear()} ${profile.name}. Crafted with code.
    </footer>
  `;

  // Initialize Icons
  createIcons({ icons });

  // Event Listeners
  setupNavigation();
  setupModal();
};

const setupNavigation = () => {
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      // Update Nav
      navItems.forEach(nav => nav.classList.remove('active'));
      item.classList.add('active');

      // Update Section
      const page = item.getAttribute('data-page');

      // Hide all current sections
      sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
      });

      // Show new section with animation
      const targetSection = document.getElementById(page);
      if (targetSection) {
        targetSection.style.display = 'block';
        // Small timeout to allow display:block to apply before adding class for animation
        setTimeout(() => {
          targetSection.classList.add('active');
        }, 10);
      }

      // Re-trigger icon animation if needed or scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
};

init();
