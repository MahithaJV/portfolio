/* ==========================================================================
   Reusable Section & Component Renderers (Hydrated from js/data.js)
   ========================================================================== */

import {
  PROFILE,
  NAV_ITEMS,
  ABOUT,
  SKILL_CATEGORIES,
  CORE_CS_FOUNDATIONS,
  PROJECTS,
  MORE_REPOS,
  EXPERIENCES,
  CERTIFICATIONS,
  ACHIEVEMENTS,
  ACHIEVEMENTS_FOOTNOTE,
  EDUCATION,
  CODING_PROFILES,
} from './data.js';
import { icon } from './icons.js';
import { renderProjectMockup } from './mockups.js';

function toneClass(tone) {
  if (tone === 'emerald') return 'pill--emerald';
  if (tone === 'indigo') return 'pill--indigo';
  if (tone === 'amber') return 'pill--amber';
  return '';
}

function sectionHeader(num, label, title, subtitle = '', headingId = '') {
  const idAttr = headingId ? ` id="${headingId}"` : '';
  return `
    <div class="section-header" data-reveal>
      <span class="section-eyebrow"><span class="section-eyebrow-num">${num}</span>${label}</span>
      <h2 class="section-title"${idAttr}>${title}</h2>
      ${subtitle ? `<p class="section-subtitle">${subtitle}</p>` : ''}
    </div>
  `;
}

export function renderHeader() {
  const desktopLinks = NAV_ITEMS.map(
    (item) => `<a href="#${item.id}" class="nav-link${item.id === 'home' ? ' active' : ''}">${item.label}</a>`
  ).join('');

  const mobileLinks = NAV_ITEMS.map(
    (item, idx) => `
      <a href="#${item.id}" class="mobile-drawer-link" style="--i:${idx}">
        <span>${item.label}</span>
        <span class="num">0${idx + 1}</span>
      </a>`
  ).join('');

  return `
    <div class="nav-wrap">
      <header class="navbar" id="navbar">
        <a href="#home" class="nav-brand" aria-label="${PROFILE.fullName} — Home">
          <span class="nav-brand-mark">${PROFILE.monogram}</span>
          <span>${PROFILE.shortName}</span>
        </a>
        <nav class="nav-links-wrap" id="navLinksWrap" aria-label="Primary navigation">
          <span class="nav-indicator" id="navIndicator" aria-hidden="true"></span>
          ${desktopLinks}
        </nav>
        <div class="nav-actions">
          <a href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer" class="nav-resume-btn" aria-label="Open resume PDF">
            Resume
            ${icon('arrowUpRight')}
          </a>
          <button type="button" class="mobile-menu-btn" id="mobileMenuBtn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="mobileDrawer">
            <span class="mobile-menu-lines" aria-hidden="true"><span></span><span></span></span>
          </button>
        </div>
      </header>
    </div>

    <div class="mobile-drawer" id="mobileDrawer" aria-hidden="true">
      <nav class="mobile-drawer-links" aria-label="Mobile navigation">
        ${mobileLinks}
      </nav>
      <div class="mobile-drawer-footer">
        <a href="${PROFILE.resumeUrl}" download="Jangamrajupalli_Venkata_Mahitha_Resume.pdf" class="btn btn-primary btn-sm">
          ${icon('download')} Download Resume
        </a>
        <a href="${PROFILE.socials.github}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${icon('github')} GitHub
        </a>
        <a href="${PROFILE.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
          ${icon('linkedin')} LinkedIn
        </a>
      </div>
    </div>
  `;
}

export function renderHero() {
  const leetcodeEl = PROFILE.socials.leetcode
    ? `<a href="${PROFILE.socials.leetcode}" target="_blank" rel="noopener noreferrer" class="hero-social-link">${icon('leetcode')} LeetCode</a>`
    : `<a href="#coding-profiles" class="hero-social-link">${icon('leetcode')} LeetCode</a>`;

  return `
    <section class="hero" id="home" aria-label="Introduction">
      <div class="container">
        <div class="hero-inner">
          <div class="hero-content">
            <div class="hero-status hero-stagger" style="--d:40ms">
              <span class="hero-status-dot" aria-hidden="true"></span>
              <span>${PROFILE.statusText}</span>
            </div>

            <h1 class="hero-title hero-stagger" style="--d:100ms">
              <span class="hero-title-subtle">Jangamrajupalli</span>
              Venkata Mahitha
            </h1>

            <div class="hero-role-row hero-stagger" style="--d:170ms">
              <span>${PROFILE.roleParts[0]}</span>
              <span class="hero-role-sep" aria-hidden="true">|</span>
              <span>${PROFILE.roleParts[1]}</span>
            </div>

            <p class="hero-intro hero-stagger" style="--d:240ms">${PROFILE.intro}</p>

            <div class="hero-edu hero-stagger" style="--d:300ms">
              ${icon('cap')}
              <span><strong>IIIT Pune</strong> · Pre-final year B.Tech CSE · Graduating 2028</span>
            </div>

            <div class="hero-cta-row hero-stagger" style="--d:360ms">
              <a href="#projects" class="btn btn-primary">
                View Projects ${icon('arrowRight')}
              </a>
              <a href="${PROFILE.resumeUrl}" download="Jangamrajupalli_Venkata_Mahitha_Resume.pdf" class="btn btn-secondary">
                ${icon('download')} Download Resume
              </a>
              <a href="#contact" class="btn btn-ghost">
                Contact Me
              </a>
            </div>

            <div class="hero-socials hero-stagger" style="--d:420ms">
              <a href="${PROFILE.socials.github}" target="_blank" rel="noopener noreferrer" class="hero-social-link">
                ${icon('github')} GitHub
              </a>
              <a href="${PROFILE.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="hero-social-link">
                ${icon('linkedin')} LinkedIn
              </a>
              ${leetcodeEl}
            </div>
          </div>

          <aside class="hero-visual hero-stagger" style="--d:260ms" aria-label="Profile card">
            <div class="portrait-card card">
              <div class="portrait-ring">
                <img src="${PROFILE.portraitImg}" alt="Portrait of ${PROFILE.fullName}" width="196" height="196" />
              </div>
              <div class="portrait-meta">
                <span class="portrait-name">${PROFILE.shortName}</span>
                <span class="portrait-loc">${icon('pin')} ${PROFILE.location}</span>
              </div>
              <div class="portrait-stats">
                ${PROFILE.quickStats
                  .map(
                    (s) => `
                  <div class="portrait-stat">
                    <strong>${s.value}</strong>
                    <span>${s.label}</span>
                  </div>`
                  )
                  .join('')}
              </div>
            </div>
          </aside>
        </div>
      </div>

      <div class="hero-scroll-cue" aria-hidden="true">
        <span>Scroll</span>
        <span class="hero-scroll-cue-line"></span>
      </div>
    </section>
  `;
}

export function renderAbout() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="about" aria-labelledby="about-heading">
      <div class="container">
        ${sectionHeader(
          '01',
          'About',
          'Building intelligent software with strong CS fundamentals.',
          'An authentic snapshot of my academic journey, technical focus, and how I learn.',
          'about-heading'
        )}

        <div class="about-bento">
          <div class="card about-story" data-reveal>
            <span class="pill pill--indigo pill--mono about-journey-tag">${ABOUT.journeyBadge}</span>
            ${ABOUT.paragraphs.map((p) => `<p>${p}</p>`).join('')}
            <div class="about-languages">
              <span>Languages:</span>
              ${PROFILE.spokenLanguages.map((l) => `<span class="pill">${l}</span>`).join('')}
            </div>
          </div>

          <figure class="card about-photo-card" data-reveal style="--reveal-delay:100ms">
            <img src="${PROFILE.codingImg}" alt="Mahitha working on her laptop during a lecture session" loading="lazy" />
            <figcaption class="about-photo-caption">
              <strong>Focused on hands-on learning</strong>
              <span>B.Tech CSE · IIIT Pune</span>
            </figcaption>
          </figure>

          <div class="about-highlights">
            ${ABOUT.highlights
              .map(
                (h, idx) => `
              <div class="card highlight-card" data-reveal style="--reveal-delay:${idx * 60}ms">
                <div class="highlight-icon">${icon(h.icon)}</div>
                <h3>${h.title}</h3>
                <p>${h.desc}</p>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderSkills() {
  const filters = [
    { id: 'all', label: 'All', count: SKILL_CATEGORIES.length },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, label: c.title, count: c.skills.length })),
  ];

  return `
    <div class="section-divider"></div>
    <section class="section" id="skills" aria-labelledby="skills-heading">
      <div class="container">
        ${sectionHeader(
          '02',
          'Skills',
          'Technical stack & engineering toolkit.',
          'Organized by layer—no arbitrary percentage bars, just the tools I build and solve problems with.',
          'skills-heading'
        )}

        <div class="skills-filter-bar" role="tablist" aria-label="Filter skills by category" data-reveal>
          ${filters
            .map(
              (f, i) => `
            <button type="button" class="filter-btn${i === 0 ? ' active' : ''}" data-skill-filter="${f.id}" role="tab" aria-selected="${i === 0}">
              <span>${f.label}</span>
              <span class="filter-count">${f.count}</span>
            </button>`
            )
            .join('')}
        </div>

        <div class="skills-grid" id="skillsGrid">
          ${SKILL_CATEGORIES.map(
            (cat, idx) => `
            <article class="card skill-card" data-skill-card="${cat.id}" data-reveal style="--reveal-delay:${idx * 55}ms">
              <div class="skill-card-head">
                <div class="skill-card-icon">${icon(cat.icon)}</div>
                <div>
                  <h3 class="skill-card-title">${cat.title}</h3>
                  <p class="skill-card-desc">${cat.subtitle}</p>
                </div>
              </div>
              <div class="skill-chips">
                ${cat.skills
                  .map(
                    (skill) => `
                  <span class="skill-chip">
                    <span class="skill-chip-dot" aria-hidden="true"></span>
                    ${skill}
                  </span>`
                  )
                  .join('')}
              </div>
            </article>`
          ).join('')}
        </div>

        <div class="card skills-core-strip" data-reveal style="--reveal-delay:120ms">
          <span class="skills-core-label">Core CS & Ecosystem</span>
          ${CORE_CS_FOUNDATIONS.map((item) => `<span class="pill">${item}</span>`).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderProjects() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="projects" aria-labelledby="projects-heading">
      <div class="container">
        ${sectionHeader(
          '03',
          'Projects',
          'Selected builds across AI/ML, GenAI & full-stack.',
          'Interactive previews, architecture highlights, and source links for my featured work.',
          'projects-heading'
        )}

        <div class="projects-grid">
          ${PROJECTS.map((project, idx) => {
            const liveAction = project.liveUrl
              ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                  ${project.liveLabel} ${icon('arrowUpRight')}
                </a>`
              : `<button type="button" class="btn btn-disabled-soon btn-sm" data-soon-btn title="Live deployment URL can be added in js/data.js">
                  ${icon('clock')} ${project.liveLabel}
                </button>`;

            return `
              <article class="card project-card${project.featured ? ' project-card--featured' : ''}" data-reveal style="--reveal-delay:${idx * 80}ms">
                ${renderProjectMockup(project.mockupType, true)}
                <div class="project-body">
                  <div class="project-meta-top">
                    <span class="pill ${toneClass(project.badgeTone)}">${project.badgeTone === 'emerald' ? '<span class="dot-live" aria-hidden="true"></span>' : ''}${project.badge}</span>
                    <span class="project-index">${project.index}</span>
                  </div>
                  <h3 class="project-title">${project.title}</h3>
                  <p class="project-desc">${project.shortDesc}</p>
                  <ul class="project-highlights">
                    ${project.features
                      .slice(0, project.featured ? 4 : 3)
                      .map((feat) => `<li>${icon('check')}<span>${feat}</span></li>`)
                      .join('')}
                  </ul>
                  <div class="project-stack">
                    ${project.tech.map((t) => `<span class="pill pill--mono">${t}</span>`).join('')}
                  </div>
                  <div class="project-actions">
                    ${liveAction}
                    <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                      ${icon('github')} Code
                    </a>
                    <button type="button" class="btn btn-ghost btn-sm" data-open-project="${project.id}">
                      ${icon('expand')} Details
                    </button>
                  </div>
                </div>
              </article>`;
          }).join('')}
        </div>

        <div class="card more-repos-strip" data-reveal>
          <div class="more-repos-left">
            <strong>More public repositories on GitHub</strong>
            <span>Explore additional experiments, hackathon repos, and coursework code.</span>
          </div>
          <div class="more-repos-links">
            ${MORE_REPOS.map(
              (repo) => `
              <a href="${repo.url}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost btn-sm">
                ${icon('github')} ${repo.name}
              </a>`
            ).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderExperience() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="experience" aria-labelledby="experience-heading">
      <div class="container">
        ${sectionHeader(
          '04',
          'Experience',
          'Hackathons & Experiences.',
          'Open-source programs, national hackathons, and campus leadership roles.',
          'experience-heading'
        )}

        <div class="timeline">
          ${EXPERIENCES.map(
            (exp, idx) => `
            <article class="timeline-item" data-reveal style="--reveal-delay:${idx * 55}ms">
              <span class="timeline-dot" aria-hidden="true"></span>
              <div class="card timeline-card">
                <div class="timeline-head">
                  <div class="timeline-title-wrap">
                    <h3 class="timeline-title">${exp.title}</h3>
                    <span class="timeline-role">${exp.role}</span>
                  </div>
                  <div class="timeline-meta">
                    <span class="pill pill--mono">${exp.year}</span>
                    <span class="pill ${toneClass(exp.tone)}">${exp.status}</span>
                  </div>
                </div>
                <p class="timeline-desc">${exp.desc}</p>
              </div>
            </article>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderCertifications() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="certifications" aria-labelledby="certifications-heading">
      <div class="container">
        ${sectionHeader(
          '05',
          'Certifications',
          'Continuous learning & verified coursework.',
          'Formal certifications preserved from my academic resume.',
          'certifications-heading'
        )}

        <div class="certs-grid">
          ${CERTIFICATIONS.map(
            (cert, idx) => `
            <article class="card cert-card" data-reveal style="--reveal-delay:${idx * 70}ms">
              <div class="cert-top">
                <div class="cert-icon">${icon('award')}</div>
                <span class="pill pill--emerald">${cert.status}</span>
              </div>
              <div>
                <h3 class="cert-title">${cert.title}</h3>
                <p class="cert-issuer">${cert.issuer} · ${cert.category}</p>
              </div>
              <p class="cert-desc">${cert.desc}</p>
              ${
                cert.credentialUrl
                  ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm" style="width:fit-content;">
                      View Credential ${icon('arrowUpRight')}
                    </a>`
                  : ''
              }
            </article>`
          ).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderAchievements() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="achievements" aria-labelledby="achievements-heading">
      <div class="container">
        ${sectionHeader(
          '06',
          'Achievements',
          'Competitive programming & hackathon milestones.',
          'Actual verified highlights from my coding journey and team competitions.',
          'achievements-heading'
        )}

        <div class="achievements-grid">
          ${ACHIEVEMENTS.map(
            (a, idx) => `
            <article class="card achievement-card" data-reveal style="--reveal-delay:${idx * 55}ms">
              <div class="achievement-icon">${icon(a.icon)}</div>
              <div class="achievement-value"${
                a.countTo !== null
                  ? ` data-count-to="${a.countTo}" data-suffix="${a.suffix || ''}"`
                  : ''
              }>${a.value}</div>
              <div class="achievement-label">${a.label}</div>
              <p class="achievement-desc">${a.desc}</p>
            </article>`
          ).join('')}
        </div>
        <p class="achievements-note" data-reveal>${ACHIEVEMENTS_FOOTNOTE}</p>
      </div>
    </section>
  `;
}

export function renderEducation() {
  const { primary, secondary } = EDUCATION;
  return `
    <div class="section-divider"></div>
    <section class="section" id="education" aria-labelledby="education-heading">
      <div class="container">
        ${sectionHeader(
          '07',
          'Education',
          'Academic background.',
          'Strong foundations in computer science, mathematics, and engineering.',
          'education-heading'
        )}

        <div class="edu-grid">
          <article class="card edu-card edu-card--primary" data-reveal>
            <div class="edu-main">
              <span class="pill pill--indigo pill--mono" style="width:fit-content;">${primary.period}</span>
              <h3 class="edu-school">${primary.school}</h3>
              <p class="edu-degree">${primary.degree}</p>
              <p class="edu-desc">${primary.desc}</p>
            </div>
            <div class="edu-score-box">
              <strong>${primary.score}</strong>
              <span>${primary.scoreLabel}</span>
            </div>
          </article>

          <div class="edu-secondary-row">
            ${secondary
              .map(
                (item, idx) => `
              <article class="card edu-card" data-reveal style="--reveal-delay:${idx * 70}ms">
                <h3 class="edu-school">${item.school}</h3>
                <p class="edu-degree">${item.degree}</p>
                <div class="edu-meta-line">
                  <span>${item.period}</span>
                  <span class="pill pill--mono">${item.score}</span>
                </div>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderCodingProfiles() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="coding-profiles" aria-labelledby="profiles-heading">
      <div class="container">
        ${sectionHeader(
          '08',
          'Coding Profiles',
          'Where I code, ship & practice.',
          'Connect with me across GitHub and competitive programming platforms.',
          'profiles-heading'
        )}

        <div class="profiles-grid">
          ${CODING_PROFILES.map((p, idx) => {
            if (p.url) {
              return `
                <a href="${p.url}" target="_blank" rel="noopener noreferrer" class="card profile-card" data-reveal style="--reveal-delay:${idx * 50}ms">
                  <div class="profile-card-top">
                    <div class="profile-icon">${icon(p.icon)}</div>
                    <span class="profile-arrow">${icon('arrowUpRight')}</span>
                  </div>
                  <div>
                    <div class="profile-name">${p.name}</div>
                    <div class="profile-stat">${p.stat}</div>
                  </div>
                  <div class="profile-handle">${p.handle}</div>
                </a>`;
            }

            return `
              <div class="card profile-card profile-card--pending" data-reveal style="--reveal-delay:${idx * 50}ms" title="Add your ${p.name} URL inside js/data.js">
                <div class="profile-card-top">
                  <div class="profile-icon">${icon(p.icon)}</div>
                  <span class="pill pill--mono" style="font-size:0.62rem;padding:2px 7px;">Link soon</span>
                </div>
                <div>
                  <div class="profile-name">${p.name}</div>
                  <div class="profile-stat">${p.stat}</div>
                </div>
                <div class="profile-handle" style="color:var(--text-dim);">${p.handle}</div>
              </div>`;
          }).join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderContact() {
  return `
    <div class="section-divider"></div>
    <section class="section" id="contact" aria-labelledby="contact-heading">
      <div class="container">
        ${sectionHeader(
          '09',
          'Contact',
          'Let’s build something meaningful together.',
          'I’m actively looking for Software Engineering and AI/ML internship opportunities, hackathon collaborations, and interesting technical conversations.',
          'contact-heading'
        )}

        <div class="contact-layout">
          <div class="card contact-info-card" data-reveal>
            <div>
              <h3>Get in touch</h3>
              <p style="margin-top:6px;">Reach out directly via email or LinkedIn, or send a message using the form. I typically reply quickly.</p>
            </div>

            <div class="contact-list">
              <div class="contact-item">
                <a href="mailto:${PROFILE.email}" class="contact-item-left">
                  <span class="contact-item-icon">${icon('mail')}</span>
                  <span style="min-width:0;">
                    <span class="contact-item-label">Email</span>
                    <span class="contact-item-val">${PROFILE.email}</span>
                  </span>
                </a>
                <button type="button" class="copy-mini-btn" id="copyEmailBtn" data-copy="${PROFILE.email}">Copy</button>
              </div>

              <a href="${PROFILE.phoneHref}" class="contact-item">
                <span class="contact-item-left">
                  <span class="contact-item-icon">${icon('phone')}</span>
                  <span>
                    <span class="contact-item-label">Phone</span>
                    <span class="contact-item-val">${PROFILE.phone}</span>
                  </span>
                </span>
                <span style="color:var(--text-dim);width:15px;height:15px;display:inline-flex;">${icon('arrowUpRight')}</span>
              </a>

              <a href="${PROFILE.socials.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-item">
                <span class="contact-item-left">
                  <span class="contact-item-icon">${icon('linkedin')}</span>
                  <span>
                    <span class="contact-item-label">LinkedIn</span>
                    <span class="contact-item-val">mahitha-jv</span>
                  </span>
                </span>
                <span style="color:var(--text-dim);width:15px;height:15px;display:inline-flex;">${icon('arrowUpRight')}</span>
              </a>

              <a href="${PROFILE.socials.github}" target="_blank" rel="noopener noreferrer" class="contact-item">
                <span class="contact-item-left">
                  <span class="contact-item-icon">${icon('github')}</span>
                  <span>
                    <span class="contact-item-label">GitHub</span>
                    <span class="contact-item-val">@MahithaJV</span>
                  </span>
                </span>
                <span style="color:var(--text-dim);width:15px;height:15px;display:inline-flex;">${icon('arrowUpRight')}</span>
              </a>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:10px;">
              <a href="${PROFILE.resumeUrl}" download="Jangamrajupalli_Venkata_Mahitha_Resume.pdf" class="btn btn-primary btn-sm">
                ${icon('download')} Download Resume
              </a>
              <a href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
                View PDF ${icon('arrowUpRight')}
              </a>
            </div>
          </div>

          <div class="card contact-form-card" id="contactFormCard" data-reveal style="--reveal-delay:80ms">
            <form id="contactForm" novalidate>
              <div class="form-grid">
                <div class="field" data-field="name">
                  <label for="cf-name">Name</label>
                  <input type="text" id="cf-name" name="name" autocomplete="name" placeholder="Your name" required />
                  <span class="field-error" aria-live="polite"></span>
                </div>

                <div class="field" data-field="email">
                  <label for="cf-email">Email</label>
                  <input type="email" id="cf-email" name="email" autocomplete="email" placeholder="you@example.com" required />
                  <span class="field-error" aria-live="polite"></span>
                </div>

                <div class="field field--full" data-field="subject">
                  <label for="cf-subject">Subject</label>
                  <input type="text" id="cf-subject" name="subject" placeholder="Opportunity, collaboration, or question" required />
                  <span class="field-error" aria-live="polite"></span>
                </div>

                <div class="field field--full" data-field="message">
                  <label for="cf-message">Message</label>
                  <textarea id="cf-message" name="message" placeholder="Write your message here…" required></textarea>
                  <span class="field-error" aria-live="polite"></span>
                </div>
              </div>

              <input type="text" name="_honey" tabindex="-1" autocomplete="off" style="display:none" aria-hidden="true" />
              <input type="hidden" name="_template" value="table" />

              <div class="form-status" id="formStatus" role="alert"></div>

              <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;">
                <button type="submit" class="btn btn-primary" id="submitBtn">
                  ${icon('send')}
                  <span>Send Message</span>
                </button>
                <span style="font-size:0.76rem;color:var(--text-dim);">Delivered securely via FormSubmit</span>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function renderFooter() {
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-inner">
          <div class="footer-brand">
            <strong>${PROFILE.fullName}</strong>
            <span>AI/ML Engineer · Software Developer · IIIT Pune ’28</span>
          </div>

          <div class="footer-links">
            <a href="${PROFILE.socials.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="${PROFILE.socials.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:${PROFILE.email}">Email</a>
            <a href="${PROFILE.resumeUrl}" target="_blank" rel="noopener noreferrer">Resume</a>
            <span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-dim);">© ${new Date().getFullYear()}</span>
            <a href="#home" class="back-to-top" aria-label="Back to top">${icon('arrowUp')}</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
