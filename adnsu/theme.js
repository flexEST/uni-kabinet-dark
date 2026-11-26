// ==UserScript==
// @name         ASOIU LMS Dark Theme
// @namespace    https://github.com/your-username/uni-kabinet-dark
// @version      0.1.0
// @description  Apply a dark theme to ASOIU LMS
// @match        *://*.asoiu.edu.az/*
// @match        *://lms.asoiu.edu.az/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
  const id = 'asoiu-lms-dark-theme';
  document.getElementById(id)?.remove();

  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    :root {
      color-scheme: dark;
      --bg-base: #0f131a;
      --bg-surface: #171c26;
      --bg-elevated: #1f2634;
      --border-subtle: #2b3446;
      --text-primary: #e6e9f0;
      --text-secondary: #9aa4b8;
      --accent-blue: #5b9bf8;
    }

    html,
    body,
    #root {
      background-color: var(--bg-base) !important;
      color: var(--text-primary) !important;
      min-height: 100vh;
    }

    /* Common React / Tailwind / UI library light surfaces */
    header,
    nav,
    aside,
    main,
    footer,
    section,
    article,
    .bg-white,
    .bg-gray-50,
    .bg-gray-100,
    .bg-slate-50,
    .bg-slate-100,
    .card,
    .panel,
    .modal-content,
    .ant-layout,
    .ant-layout-header,
    .ant-layout-sider,
    .ant-layout-content,
    .ant-card,
    .ant-table,
    .ant-table-container,
    .ant-modal-content,
    .ant-drawer-content,
    .MuiPaper-root,
    .MuiCard-root,
    .MuiAppBar-root {
      background-color: var(--bg-surface) !important;
      color: var(--text-primary) !important;
      border-color: var(--border-subtle) !important;
    }

    /* Typography */
    h1, h2, h3, h4, h5, h6,
    p, span, label, li, td, th,
    .text-gray-900,
    .text-gray-800,
    .text-gray-700,
    .text-slate-900,
    .text-slate-800,
    .text-black {
      color: var(--text-primary) !important;
    }

    .text-gray-500,
    .text-gray-600,
    .text-slate-500,
    .text-muted {
      color: var(--text-secondary) !important;
    }

    /* Links */
    a {
      color: #7ab0ff !important;
    }
    a:hover {
      color: #a8caff !important;
    }

    /* Inputs, selects, textareas */
    input,
    textarea,
    select,
    .ant-input,
    .ant-select-selector,
    .MuiInputBase-root {
      background-color: var(--bg-elevated) !important;
      color: #f3f5fa !important;
      border-color: #3a445c !important;
    }

    input::placeholder,
    textarea::placeholder {
      color: var(--text-secondary) !important;
    }

    input:focus,
    textarea:focus,
    select:focus {
      border-color: var(--accent-blue) !important;
      outline: none !important;
      box-shadow: 0 0 0 2px rgba(91, 155, 248, 0.25) !important;
    }

    /* Tables */
    table,
    thead,
    tbody,
    tr,
    th,
    td,
    .ant-table-thead > tr > th,
    .ant-table-tbody > tr > td {
      background-color: var(--bg-surface) !important;
      color: var(--text-primary) !important;
      border-color: var(--border-subtle) !important;
    }

    tbody tr:hover td,
    .ant-table-tbody > tr:hover > td {
      background-color: var(--bg-elevated) !important;
    }

    /* Dividers & borders */
    *,
    *::before,
    *::after {
      border-color: var(--border-subtle);
    }

    /* Keep images and icons intact */
    img,
    svg {
      filter: none;
    }
  `;

  (document.head || document.documentElement).appendChild(style);

  // Catch React components that apply inline white backgrounds dynamically
  const patchInlineLights = (root = document.body) => {
    if (!root) return;
    root.querySelectorAll('[style*="background"]').forEach((el) => {
      const bg = el.style.backgroundColor?.replace(/\s+/g, '').toLowerCase();
      if (bg === '#fff' || bg === '#ffffff' || bg === 'white' || bg === 'rgb(255,255,255)') {
        el.style.setProperty('background-color', '#171c26', 'important');
      }
    });
  };

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      for (const node of m.addedNodes) {
        if (node.nodeType === 1) patchInlineLights(node);
      }
    }
  });

  window.addEventListener('DOMContentLoaded', () => {
    patchInlineLights();
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
