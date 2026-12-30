/* ==========================================================================
   Interactive UI Preview Mockups for Project Cards
   (Illustrative interface previews — zero fabricated user metrics)
   ========================================================================== */

import { icon } from './icons.js';

let mockupSeq = 0;

function renderKisanMockup(interactive = true) {
  const gradId = `kisanGrad-${++mockupSeq}`;
  const tabsId = interactive ? 'data-mk-tabs' : '';
  return `
    <div class="mockup-frame">
      <div class="mockup-chrome">
        <div class="mockup-dots"><span></span><span></span><span></span></div>
        <div class="mockup-url">kisa-ndeep.vercel.app</div>
        <span class="dot-live" title="Live deployment"></span>
      </div>
      <div class="mockup-stage mockup-kisan" ${tabsId}>
        <div class="mk-top">
          <div class="mk-brand">
            <span class="mk-brand-icon">${icon('leaf')}</span>
            <span>KISANdeep</span>
          </div>
          <div class="mk-tabs" role="tablist" aria-label="KISANdeep preview views">
            <button type="button" class="mk-tab active" data-mk-tab="crop" role="tab" aria-selected="true">Crop AI</button>
            <button type="button" class="mk-tab" data-mk-tab="safety" role="tab" aria-selected="false">Safety</button>
            <button type="button" class="mk-tab" data-mk-tab="schemes" role="tab" aria-selected="false">Schemes</button>
          </div>
        </div>

        <div class="mk-panel" data-mk-panel="crop">
          <div class="mk-grid">
            <div class="mk-box">
              <span class="mk-label">ML Recommendation Engine</span>
              <span class="mk-title">Soil & Climate Advisor</span>
              <span class="mk-sub">Evaluates location, soil parameters, and seasonal weather inputs via FastAPI + Scikit-learn.</span>
              <div class="mk-chip-row">
                <span class="mk-chip mk-chip--green">Pre-sowing</span>
                <span class="mk-chip">During</span>
                <span class="mk-chip">Post-harvest</span>
              </div>
            </div>
            <div class="mk-box">
              <span class="mk-label">Weather Integration</span>
              <span class="mk-title">OpenWeatherMap API</span>
              <svg class="mk-wave" viewBox="0 0 180 44" fill="none" aria-hidden="true">
                <path d="M2 34 C 24 10, 48 10, 72 24 S 122 36, 146 16 S 170 10, 178 14" stroke="rgba(110,231,183,0.75)" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M2 34 C 24 10, 48 10, 72 24 S 122 36, 146 16 S 170 10, 178 14 L 178 44 L 2 44 Z" fill="url(#${gradId})"/>
                <defs>
                  <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stop-color="rgba(110,231,183,0.22)"/>
                    <stop offset="1" stop-color="rgba(110,231,183,0)"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <div class="mk-flow-steps">
            <span class="mk-step active">1. Location</span>
            <span class="mk-step active">2. Soil Inputs</span>
            <span class="mk-step">3. Crop Plan</span>
          </div>
        </div>

        <div class="mk-panel" data-mk-panel="safety" hidden>
          <div class="mk-grid">
            <div class="mk-box">
              <span class="mk-label">Farm Safety Module</span>
              <span class="mk-title">Geofenced Safe-Zone Tracking</span>
              <span class="mk-sub">Monitors real-time weather conditions paired with boundary tracking for field safety awareness.</span>
              <div class="mk-chip-row">
                <span class="mk-chip mk-chip--green">Weather Analytics</span>
                <span class="mk-chip">Geofence</span>
              </div>
            </div>
            <div class="mk-box">
              <span class="mk-label">Active Pipeline</span>
              <span class="mk-title">React + FastAPI</span>
              <span class="mk-sub">Live dashboard updates powered by structured REST endpoints.</span>
              <div class="mk-chip-row">
                <span class="mk-chip">JSON API</span>
                <span class="mk-chip">Pandas</span>
              </div>
            </div>
          </div>
        </div>

        <div class="mk-panel" data-mk-panel="schemes" hidden>
          <div class="mk-grid">
            <div class="mk-box">
              <span class="mk-label">Government Schemes Hub</span>
              <span class="mk-title">Policy & Subsidy Discovery</span>
              <span class="mk-sub">Filters relevant agricultural schemes and benefits based on farmer profile and location.</span>
              <div class="mk-chip-row">
                <span class="mk-chip mk-chip--green">Profile-matched</span>
                <span class="mk-chip">Regional</span>
              </div>
            </div>
            <div class="mk-box">
              <span class="mk-label">Cultivation Lifecycle</span>
              <span class="mk-title">Guided Support</span>
              <span class="mk-sub">Unified hub linking advisory tools with eligible support programs.</span>
              <div class="mk-chip-row">
                <span class="mk-chip">Subsidies</span>
                <span class="mk-chip">Advisory</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="mockup-note">
        <span>Illustrative UI preview</span>
        <span>React · FastAPI · Scikit-learn</span>
      </div>
    </div>
  `;
}

function renderLostFoundMockup(interactive = true) {
  const attr = interactive ? 'data-lf-filter-box' : '';
  return `
    <div class="mockup-frame">
      <div class="mockup-chrome">
        <div class="mockup-dots"><span></span><span></span><span></span></div>
        <div class="mockup-url">lostandfounditems.onrender.com</div>
        <span class="dot-live" title="Live deployment"></span>
      </div>
      <div class="mockup-stage mockup-lost" ${attr}>
        <div class="lf-toolbar">
          <div class="lf-search">
            <span style="width:12px;height:12px;display:inline-flex;">${icon('search')}</span>
            <span>Search campus items…</span>
          </div>
          <div class="lf-filters">
            <button type="button" class="lf-filter active" data-lf-btn="all">All</button>
            <button type="button" class="lf-filter" data-lf-btn="lost">Lost</button>
            <button type="button" class="lf-filter" data-lf-btn="found">Found</button>
          </div>
        </div>
        <div class="lf-list">
          <div class="lf-item" data-lf-kind="lost">
            <div class="lf-item-left">
              <span class="lf-badge-dot lf-badge-dot--lost">!</span>
              <div style="min-width:0;">
                <div class="lf-item-title">Student ID Card</div>
                <div class="lf-item-meta">Report flow · Item details & contact</div>
              </div>
            </div>
            <span class="lf-tag lf-tag--lost">Lost</span>
          </div>
          <div class="lf-item" data-lf-kind="found">
            <div class="lf-item-left">
              <span class="lf-badge-dot lf-badge-dot--found">✓</span>
              <div style="min-width:0;">
                <div class="lf-item-title">Wireless Earbuds Case</div>
                <div class="lf-item-meta">Submitted via campus feed</div>
              </div>
            </div>
            <span class="lf-tag lf-tag--found">Found</span>
          </div>
          <div class="lf-item" data-lf-kind="found">
            <div class="lf-item-left">
              <span class="lf-badge-dot lf-badge-dot--found">✓</span>
              <div style="min-width:0;">
                <div class="lf-item-title">Notebook & Calculator</div>
                <div class="lf-item-meta">Centralized recovery listing</div>
              </div>
            </div>
            <span class="lf-tag lf-tag--found">Found</span>
          </div>
        </div>
      </div>
      <div class="mockup-note">
        <span>Illustrative UI preview</span>
        <span>Campus Recovery Flow</span>
      </div>
    </div>
  `;
}

function renderColdMailMockup() {
  return `
    <div class="mockup-frame">
      <div class="mockup-chrome">
        <div class="mockup-dots"><span></span><span></span><span></span></div>
        <div class="mockup-url">cold-mail-generator · local / streamlit</div>
        <span class="pill pill--mono" style="font-size:0.56rem;padding:1px 6px;">Soon</span>
      </div>
      <div class="mockup-stage mockup-mail">
        <div class="cm-pipeline">
          <div class="cm-node active">
            <span class="cm-node-k">01</span>
            <span class="cm-node-v">Scrape</span>
          </div>
          <div class="cm-node active">
            <span class="cm-node-k">02</span>
            <span class="cm-node-v">Parse</span>
          </div>
          <div class="cm-node active">
            <span class="cm-node-k">03</span>
            <span class="cm-node-v">ChromaDB</span>
          </div>
          <div class="cm-node active">
            <span class="cm-node-k">04</span>
            <span class="cm-node-v">Groq LLM</span>
          </div>
        </div>
        <div class="cm-email">
          <div class="cm-email-head">
            <span>Generated Outreach Draft</span>
            <span>Streamlit UI</span>
          </div>
          <div class="cm-email-line"><strong>Source:</strong> Public careers page URL → structured role & skills</div>
          <div class="cm-email-line"><strong>Match:</strong> Semantic vector lookup attaches relevant portfolio projects</div>
          <div class="cm-email-line"><strong>Output:</strong> Concise, personalized B2B cold email ready to send</div>
          <div class="cm-match">
            <span>●</span>
            <span>LangChain + ChromaDB + Groq Pipeline</span>
          </div>
        </div>
      </div>
      <div class="mockup-note">
        <span>Illustrative UI preview</span>
        <span>Python · LangChain · ChromaDB</span>
      </div>
    </div>
  `;
}

export function renderProjectMockup(type, interactive = true) {
  switch (type) {
    case 'kisandeep':
      return renderKisanMockup(interactive);
    case 'lostfound':
      return renderLostFoundMockup(interactive);
    case 'coldmail':
      return renderColdMailMockup();
    default:
      return '';
  }
}

export function bindMockupInteractions(root = document) {
  root.querySelectorAll('[data-mk-tabs]').forEach((stage) => {
    const buttons = stage.querySelectorAll('[data-mk-tab]');
    const panels = stage.querySelectorAll('[data-mk-panel]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const target = btn.dataset.mkTab;
        buttons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        panels.forEach((p) => {
          p.hidden = p.dataset.mkPanel !== target;
        });
      });
    });
  });

  root.querySelectorAll('[data-lf-filter-box]').forEach((stage) => {
    const buttons = stage.querySelectorAll('[data-lf-btn]');
    const items = stage.querySelectorAll('[data-lf-kind]');
    buttons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const filter = btn.dataset.lfBtn;
        buttons.forEach((b) => b.classList.toggle('active', b === btn));
        items.forEach((item) => {
          item.style.display = filter === 'all' || item.dataset.lfKind === filter ? 'flex' : 'none';
        });
      });
    });
  });
}
