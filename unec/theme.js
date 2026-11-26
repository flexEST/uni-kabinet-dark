// ==UserScript==
// @name         UNEC Kabinet Dark Theme
// @namespace    https://github.com/your-username/uni-kabinet-dark
// @version      0.1.0
// @description  Apply a dark theme to the student kabinet portal
// @match        *://*/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  const id = 'unec-dark-theme';
  document.getElementById(id)?.remove();

  const style = document.createElement('style');
  style.id = id;
  style.textContent = `
    :root {
      color-scheme: dark;
    }

    html,
    body,
    .container-fluid,
    .jumbotron {
      background-color: #12151c !important;
      color: #e6e9f0 !important;
    }

    .login-left-part,
    .login-right-part,
    .leftright,
    .modal-content,
    .modal-header,
    .modal-body {
      background-color: #181c26 !important;
      color: #e6e9f0 !important;
      border-color: #2a3142 !important;
    }

    h1, h2, h3, h4, h5, h6, p, span, label, .modal-title {
      color: #e6e9f0 !important;
    }

    .login-right-part div[style*="color: red"],
    .login-right-part div[style*="color: red"] h5 {
      color: #ff7b7b !important;
    }

    a,
    .lang-panel-login ul li a {
      color: #7ab0ff !important;
    }

    a:hover,
    .lang-panel-login ul li a:hover {
      color: #a8caff !important;
    }

    input,
    input.user-l,
    input.password-l,
    .form-control {
      background-color: #222836 !important;
      color: #f3f5fa !important;
      border: 1px solid #3a445c !important;
    }

    input::placeholder {
      color: #9aa3b8 !important;
    }

    input:focus,
    .form-control:focus {
      background-color: #262d3d !important;
      border-color: #5b9bf8 !important;
      outline: none !important;
      box-shadow: 0 0 0 2px rgba(91, 155, 248, 0.25) !important;
    }

    .btn-primary {
      background-color: #2b6cb0 !important;
      border-color: #2c5282 !important;
      color: #ffffff !important;
    }

    .btn-primary:hover {
      background-color: #3182ce !important;
      border-color: #2b6cb0 !important;
    }

    img[src*="unec-logo"],
    img[src*="edumanlog"],
    img[src*="info.png"] {
      filter: brightness(0.95) contrast(1.05);
    }
  `;

  (document.head || document.documentElement).appendChild(style);
})();
