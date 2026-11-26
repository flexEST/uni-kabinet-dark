// ==UserScript==
// @name         AZMIU Dark Theme
// @namespace    azmiu-dark
// @version      2.0
// @description  Dark theme for kabinet.azmiu.edu.az — table fixed
// @match        https://kabinet.azmiu.edu.az/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const css = `
        /* ============================================================
           BASE — backgrounds, sidebar, topbar, panels
           ============================================================ */
        html, body, #wrapper, #page-wrapper, #page-inner {
            background: #0d1117 !important;
            color: #c9d1d9 !important;
        }

        /* Sidebar */
        .navbar-side, .page-sidebar, .sidebar-collapse, .menu_ul, #main-menu {
            background: #161b22 !important;
            border-right: 1px solid #30363d !important;
        }
        .navbar-side a, .page-sidebar a, .menu_ul a, #main-menu a {
            color: #c9d1d9 !important;
            background: transparent !important;
        }
        .navbar-side a:hover, .menu_ul a:hover, #main-menu a:hover {
            background: #21262d !important;
            color: #ffffff !important;
        }
        .navbar-side .active-menu, #main-menu .active-menu {
            background: #c90000 !important;
            color: #ffffff !important;
        }

        /* Top navbar */
        .navbar-cls-top, .navbar-default {
            background: #161b22 !important;
            border-bottom: 1px solid #30363d !important;
            color: #c9d1d9 !important;
        }
        .navbar-cls-top a, .top-menu a,
        .navbar-cls-top span, .navbar-cls-top div {
            color: #c9d1d9 !important;
        }

        /* Panels / portlets / cards */
        .portlet, .panel, .well, .card, .box {
            background: #161b22 !important;
            border: 1px solid #30363d !important;
            color: #c9d1d9 !important;
        }
        .portlet-title, .panel-heading {
            background: #1c2128 !important;
            border-bottom: 1px solid #30363d !important;
            color: #ffffff !important;
        }
        .portlet-body, .panel-body {
            background: #161b22 !important;
            color: #c9d1d9 !important;
        }

        /* ============================================================
           TABLE — force dark background + white text everywhere
           ============================================================ */
        /* Every table on the page, regardless of class */
        table,
        table.table,
        table.bordered,
        .portlet-body table,
        .table-responsive table {
            background: #0d1117 !important;
            color: #e6edf3 !important;
            border-color: #30363d !important;
        }

        /* Cells — override ANY inline style */
        table td,
        table th,
        table.table td,
        table.table th,
        .portlet-body table td,
        .portlet-body table th {
            background: #0d1117 !important;
            color: #e6edf3 !important;
            border-color: #30363d !important;
        }

        /* Header cells */
        table thead th,
        table thead td,
        table th[scope="col"] {
            background: #161b22 !important;
            color: #ffffff !important;
            border-color: #30363d !important;
            font-weight: 600 !important;
        }

        /* Rows */
        table tbody tr {
            background: #0d1117 !important;
            color: #e6edf3 !important;
        }
        table tbody tr:hover {
            background: #161b22 !important;
        }

        /* Zebra striping (kept subtle) */
        table.table-striped tbody tr:nth-of-type(odd) {
            background: #10151c !important;
        }

        /* ============================================================
           STRONG OVERRIDE for the timetable's inline-styled <td>
           ============================================================ */
        /* Neutralize inline background-color on day cells */
        table td[style*="background-color:#4d4d4d"],
        table td[style*="background-color: #4d4d4d"] {
            background-color: #1c2128 !important;
            color: #ffffff !important;
        }

        /* Neutralize inline gray time cells */
        table td[style*="background-color:#bbb"],
        table td[style*="background-color: #bbb"] {
            background-color: #21262d !important;
            color: #e6edf3 !important;
        }

        /* Subject cells — plain dark */
        table td hr {
            border-top: 1px solid #30363d !important;
        }

        /* Generic belt-and-braces for any leftover inline bg */
        table td[style] {
            background-color: #0d1117 !important;
            color: #e6edf3 !important;
        }
        table td[style*="#4d4d4d"] {
            background-color: #1c2128 !important;
        }
        table td[style*="#bbb"] {
            background-color: #21262d !important;
        }

        /* ============================================================
           TEXT — global
           ============================================================ */
        h1, h2, h3, h4, h5, h6,
        .page-header, .page-title,
        p, span, div, label {
            color: inherit;
        }
        a { color: #58a6ff !important; }
        a:hover { color: #79c0ff !important; }

        /* ============================================================
           Forms
           ============================================================ */
        input, select, textarea {
            background: #0d1117 !important;
            color: #e6edf3 !important;
            border: 1px solid #30363d !important;
        }
        input::placeholder, textarea::placeholder {
            color: #6e7681 !important;
        }

        /* ============================================================
           Modals
           ============================================================ */
        .modal-content {
            background: #161b22 !important;
            color: #e6edf3 !important;
            border: 1px solid #30363d !important;
        }
        .modal-header, .modal-footer {
            border-color: #30363d !important;
        }

        /* ============================================================
           Dropdowns
           ============================================================ */
        .dropdown-menu {
            background: #161b22 !important;
            border: 1px solid #30363d !important;
        }
        .dropdown-menu > li > a {
            color: #e6edf3 !important;
        }
        .dropdown-menu > li > a:hover {
            background: #21262d !important;
            color: #ffffff !important;
        }

        /* ============================================================
           Scrollbar
           ============================================================ */
        ::-webkit-scrollbar { width: 10px; height: 10px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #30363d; border-radius: 5px; }
        ::-webkit-scrollbar-thumb:hover { background: #484f58; }
    `;

    const inject = () => {
        if (document.getElementById('azmiu-dark-theme')) return;
        const style = document.createElement('style');
        style.id = 'azmiu-dark-theme';
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
        console.log('✅ Dark theme applied (v2 — table fixed).');
    };

    inject();

    // Re-inject if the page content changes (Metronic AJAX navigation)
    new MutationObserver(inject).observe(document.documentElement, {
        childList: true,
        subtree: true
    });
})();
