/* ==========================================================================
   App Bootstrap & Interactive Controllers
   ========================================================================== */

import { PROJECTS, PROFILE } from './data.js';
import { icon } from './icons.js';
import { renderProjectMockup, bindMockupInteractions } from './mockups.js';
import {
  renderHeader,
  renderHero,
  renderAbout,
  renderSkills,
  renderProjects,
  renderExperience,
  renderCertifications,
  renderAchievements,
  renderEducation,
  renderCodingProfiles,
  renderContact,
  renderFooter,
} from './render.js';
import {
  initScrollProgress,
  initScrollReveals,
  initSpotlightCards,
  initCustomCursor,
  initCountUps,
  initNavigation,
} from './animations.js';

function showToast(message) {
  const toast = document.getElementById('toast');
  const text = document.getElementById('toastText');
  if (!toast || !text) return;
  text.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function initMobileMenu() {
  const btn = document.getElementById('mobileMenuBtn');
  const drawer = document.getElementById('mobileDrawer');
  if (!btn || !drawer) return;

  const setOpen = (open) => {
    btn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
  };

  btn.addEventListener('click', () => {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) setOpen(false);
  });
}

function initSkillFilters() {
  const buttons = document.querySelectorAll('[data-skill-filter]');
  const cards = document.querySelectorAll('[data-skill-card]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.skillFilter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('active', active);
        b.setAttribute('aria-selected', String(active));
      });
      cards.forEach((card) => {
        const show = target === 'all' || card.dataset.skillCard === target;
        card.classList.toggle('is-hidden', !show);
        if (show) card.classList.add('is-visible');
      });
    });
  });
}

function initProjectModal() {
  const backdrop = document.getElementById('projectModal');
  const panel = document.getElementById('projectModalContent');
  if (!backdrop || !panel) return;

  let lastFocused = null;

  const close = () => {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
    backdrop.removeAttribute('aria-labelledby');
    document.body.classList.remove('modal-open');
    if (lastFocused) lastFocused.focus();
  };

  const open = (projectId) => {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    lastFocused = document.activeElement;

    const liveBtn = project.liveUrl
      ? `<a href="${project.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
          ${project.liveLabel} ${icon('arrowUpRight')}
        </a>`
      : `<span class="btn btn-disabled-soon btn-sm">${icon('clock')} Live Demo Coming Soon</span>`;

    panel.innerHTML = `
      <div class="modal-header">
        <div>
          <span class="pill pill--mono" style="margin-bottom:8px;">Project ${project.index} · ${project.badge}</span>
          <h2 class="modal-title" id="projectModalTitle">${project.title}</h2>
        </div>
        <button type="button" class="modal-close" data-close-modal aria-label="Close project details">
          ${icon('close')}
        </button>
      </div>
      <div class="modal-body">
        <div class="modal-preview">
          ${renderProjectMockup(project.mockupType, true)}
        </div>
        <div>
          <div class="modal-section-label">Overview & Impact</div>
          <p style="font-size:0.94rem;line-height:1.7;color:var(--text-secondary);">${project.shortDesc}</p>
          <p style="margin-top:8px;font-size:0.88rem;line-height:1.65;color:var(--text-primary);">${project.impact}</p>
        </div>
        <div>
          <div class="modal-section-label">Key Features</div>
          <ul class="modal-features">
            ${project.features.map((f) => `<li>${icon('check')}<span>${f}</span></li>`).join('')}
          </ul>
        </div>
        <div>
          <div class="modal-section-label">Technologies Used</div>
          <div class="project-stack">
            ${project.tech.map((t) => `<span class="pill pill--mono">${t}</span>`).join('')}
          </div>
        </div>
        <div class="modal-footer">
          ${liveBtn}
          <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">
            ${icon('github')} View Repository
          </a>
        </div>
      </div>
    `;

    bindMockupInteractions(panel);
    panel.querySelector('[data-close-modal]')?.addEventListener('click', close);

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    backdrop.setAttribute('aria-labelledby', 'projectModalTitle');
    document.body.classList.add('modal-open');
    panel.querySelector('[data-close-modal]')?.focus();
  };

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-open-project]');
    if (trigger) {
      open(trigger.dataset.openProject);
      return;
    }
    if (e.target.closest('[data-soon-btn]')) {
      showToast('Live demo link not deployed yet — editable in js/data.js');
    }
  });

  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) close();
  });
}

function initCopyEmail() {
  const btn = document.getElementById('copyEmailBtn');
  if (!btn) return;

  btn.addEventListener('click', async () => {
    const value = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      btn.textContent = 'Copied';
      showToast('Email copied to clipboard');
      setTimeout(() => {
        btn.textContent = 'Copy';
      }, 2000);
    } catch {
      showToast(`Email: ${value}`);
    }
  });
}

function initContactForm() {
  const bindForm = () => {
    const form = document.getElementById('contactForm');
    const card = document.getElementById('contactFormCard');
    if (!form || !card) return;

    const status = document.getElementById('formStatus');
    const submitBtn = document.getElementById('submitBtn');
    const originalHTML = submitBtn.innerHTML;

    const setFieldError = (name, msg) => {
      const wrap = form.querySelector(`[data-field="${name}"]`);
      if (!wrap) return;
      wrap.classList.toggle('has-error', Boolean(msg));
      const err = wrap.querySelector('.field-error');
      if (err) err.textContent = msg || '';
    };

    const validate = () => {
      let valid = true;
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      if (name.length < 2) {
        setFieldError('name', 'Please enter your name.');
        valid = false;
      } else setFieldError('name', '');

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('email', 'Please enter a valid email address.');
        valid = false;
      } else setFieldError('email', '');

      if (subject.length < 3) {
        setFieldError('subject', 'Please add a short subject.');
        valid = false;
      } else setFieldError('subject', '');

      if (message.length < 10) {
        setFieldError('message', 'Message should be at least 10 characters.');
        valid = false;
      } else setFieldError('message', '');

      return valid;
    };

    ['name', 'email', 'subject', 'message'].forEach((field) => {
      form[field].addEventListener('input', () => setFieldError(field, ''));
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      status.className = 'form-status';
      status.textContent = '';

      if (!validate()) return;

      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Sending…</span>';

      const data = Object.fromEntries(new FormData(form).entries());

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(data),
        });
        const result = await res.json();

        if (res.ok && String(result.success) === 'true') {
          const savedFormHTML = card.innerHTML;
          card.innerHTML = `
            <div class="form-success">
              <div class="form-success-icon">${icon('check')}</div>
              <h3>Message Sent</h3>
              <p>Thanks for reaching out! I’ve received your message and will get back to you soon.</p>
              <button type="button" class="btn btn-secondary btn-sm" id="sendAnotherBtn">Send another message</button>
            </div>
          `;
          document.getElementById('sendAnotherBtn')?.addEventListener('click', () => {
            card.innerHTML = savedFormHTML;
            bindForm();
          });
        } else {
          throw new Error(result.message || 'Submission failed');
        }
      } catch (err) {
        console.error('Contact form error:', err);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalHTML;
        status.className = 'form-status error';
        status.textContent = `Could not send right now. Please try again or email me directly at ${PROFILE.email}.`;
      }
    });
  };

  bindForm();
}

function mountApp() {
  const headerSlot = document.getElementById('site-header');
  const mainSlot = document.getElementById('main-content');
  const footerSlot = document.getElementById('site-footer');

  headerSlot.innerHTML = renderHeader();
  mainSlot.innerHTML = [
    renderHero(),
    renderAbout(),
    renderSkills(),
    renderProjects(),
    renderExperience(),
    renderCertifications(),
    renderAchievements(),
    renderEducation(),
    renderCodingProfiles(),
    renderContact(),
  ].join('');
  footerSlot.innerHTML = renderFooter();

  bindMockupInteractions(mainSlot);
  initScrollProgress();
  initNavigation();
  initMobileMenu();
  initSkillFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
  initSpotlightCards();
  initCustomCursor();
  initScrollReveals();
  initCountUps();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountApp);
} else {
  mountApp();
}
