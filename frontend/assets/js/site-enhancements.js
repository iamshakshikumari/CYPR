(function () {
  // Immediate theme initialization to prevent content flash (defaults to dark)
  const savedTheme = localStorage.getItem('cypr_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  const API_BASE = window.CYPR_TECH_API_BASE || '';

  // Inject Refined Premium Styles
  const style = document.createElement('style');
  style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@900&display=swap');

    /* ── GLOBAL THEME VARIABLE OVERRIDES ── */
    html[data-theme="light"] {
      --logo-fill: #e05a00; /* Burnt Orange matching brand logo */
      --logo-glow-color: rgba(224, 90, 0, 0.15);
      --bg: #f8fafc; /* Crisp slate white background */
      --bg2: #f1f5f9;
      --bg3: #e2e8f0;
      --bg4: #cbd5e1;
      --surface: #ffffff;
      --surface2: #f8fafc;
      --surface3: #f1f5f9;
      --card: #ffffff;
      --card2: #f8fafc;
      --border: #e2e8f0; /* Soft gray borders */
      --border2: #cbd5e1;
      --border-bright: #e2e8f0;
      --accent: #e05a00; /* Sleek brand orange */
      --accent2: #f97316;
      --accent3: #ef4444;
      --accent-dim: rgba(224, 90, 0, 0.08);
      --lime: #e05a00;
      --lime2: #f97316;
      --lime-dim: rgba(224, 90, 0, 0.08);
      --lime-glow: rgba(224, 90, 0, 0.15);
      --green: #00b85c;
      --green-dim: rgba(0, 184, 92, 0.12);
      --red: #ef4444;
      --red-dim: rgba(239, 68, 68, 0.10);
      --amber: #f59e0b;
      --amber-dim: rgba(245, 158, 11, 0.08);
      --warn: #f59e0b;
      --warn-dim: rgba(245, 158, 11, 0.08);
      --blue: #f97316;
      --text: #0f172a; /* Slate 900 */
      --text2: #334155; /* Slate 700 */
      --text3: #64748b; /* Slate 500 */
      --text-dim: #475569;
      --text-muted: #64748b;
      --shadow: rgba(15, 23, 42, 0.04);
      --shadow-lg: 0 10px 30px rgba(15, 23, 42, 0.06);
      --nav-bg: rgba(248, 250, 252, 0.95);
    }
    html[data-theme="dark"] {
      --logo-fill: #e05a00; /* Burnt Orange matching brand logo */
      --logo-glow-color: rgba(224, 90, 0, 0.4);
      --bg: #0a0a0a; /* Premium deep black matching logo background */
      --bg2: #120e0c; /* Deep warm black/charcoal */
      --bg3: #1c1613;
      --bg4: #2b201a;
      --surface: rgba(18, 14, 12, 0.65);
      --surface2: rgba(28, 22, 19, 0.85);
      --surface3: #1c1613;
      --card: rgba(18, 14, 12, 0.65);
      --card2: rgba(28, 22, 19, 0.85);
      --border: #1c1613;
      --border2: #2b201a;
      --border-bright: #3a2d24;
      --accent: #e05a00; /* Burnt Orange */
      --accent2: #f97316;
      --accent3: #ff4444;
      --accent-dim: rgba(224, 90, 0, 0.12);
      --lime: #e05a00;
      --lime2: #f97316;
      --lime-dim: rgba(224, 90, 0, 0.12);
      --lime-glow: rgba(224, 90, 0, 0.25);
      --green: #00b85c; /* Brand matching safe green */
      --green-dim: rgba(0, 184, 92, 0.12);
      --red: #f87171;
      --red-dim: rgba(248, 113, 113, 0.1);
      --amber: #fbbf24;
      --amber-dim: rgba(251, 191, 36, 0.1);
      --warn: #fbbf24;
      --warn-dim: rgba(251, 191, 36, 0.1);
      --blue: #f97316;
      --text: #f5f2f0;
      --text2: #b5adab;
      --text3: #7d7573;
      --text-dim: #b5adab;
      --text-muted: #7d7573;
      --shadow: rgba(0, 0, 0, 0.60);
      --shadow-lg: 0 10px 40px rgba(0, 0, 0, 0.60);
      --nav-bg: rgba(10, 10, 10, 0.85);
    }

    html, body {
      max-width: 100vw !important;
      overflow-x: hidden !important;
      background: var(--bg) !important;
      color: var(--text) !important;
    }

    /* Global smooth theme transition */
    body, .sidebar, .topbar, .card, .glass-card, .btn, .input-field, .st-chart-icon, .t7-item, .stat-tile, .cm-theme-toggle {
      transition: background-color 0.25s cubic-bezier(0.4, 0, 0.2, 1),
                  border-color 0.25s cubic-bezier(0.4, 0, 0.2, 1),
                  color 0.25s cubic-bezier(0.4, 0, 0.2, 1),
                  box-shadow 0.25s cubic-bezier(0.4, 0, 0.2, 1),
                  transform 0.2s ease !important;
    }

    /* Core Layout Elements Overrides */
    .topbar {
      background: var(--bg) !important;
      border-bottom: none !important;
    }

    .sb-logo-icon svg {
      color: var(--bg) !important;
    }

    .sb-item.active {
      color: var(--lime) !important;
      background: var(--lime-dim) !important;
      border-color: var(--lime-glow) !important;
    }
    .sb-item.active svg, .sb-item.active span {
      color: var(--lime) !important;
    }

    /* Form & inputs premium styling */
    .input-field:focus,
    .fg input:focus,
    .fg textarea:focus,
    .fg select:focus,
    .search-input:focus {
      border-color: var(--lime) !important;
      box-shadow: 0 0 0 3px var(--lime-glow) !important;
      background: var(--bg) !important;
    }

    /* ── OVERRIDE BROWSER AUTOFILL WHITE BOXES IN DARK/LIGHT MODE ── */
    input:-webkit-autofill,
    input:-webkit-autofill:hover, 
    input:-webkit-autofill:focus,
    input:-webkit-autofill:active,
    textarea:-webkit-autofill,
    textarea:-webkit-autofill:hover,
    textarea:-webkit-autofill:focus,
    select:-webkit-autofill,
    select:-webkit-autofill:hover,
    select:-webkit-autofill:focus {
      -webkit-text-fill-color: var(--text) !important;
      -webkit-box-shadow: 0 0 0px 1000px var(--surface2) inset !important;
      box-shadow: 0 0 0px 1000px var(--surface2) inset !important;
      transition: background-color 5000s ease-in-out 0s !important;
      color: var(--text) !important;
    }

    /* Dynamic line accents top of cards */
    .glass-card::before,
    .card::before,
    .info-panel::before,
    .terminal::before,
    .testi-card::before {
      background: linear-gradient(90deg, transparent, var(--border-bright), transparent) !important;
    }

    .navbar::after {
      background: linear-gradient(90deg, transparent, var(--lime-glow), transparent) !important;
    }

    /* Speedometer & Gauge svg overrides */
    .score-card svg circle:first-of-type {
      stroke: var(--border) !important;
    }
    .score-card svg circle#ringArc {
      transition: stroke 0.8s ease, stroke-dashoffset 1.6s cubic-bezier(.4, 0, .2, 1), filter 0.8s ease !important;
    }

    /* Logs list styling */
    .log-dot.lime {
      background: var(--lime-dim) !important;
      border-color: var(--lime-glow) !important;
    }
    .log-dot.lime svg {
      color: var(--lime) !important;
    }
    .log-dot.red {
      background: var(--red-dim) !important;
      border-color: rgba(239, 68, 68, 0.25) !important;
    }
    .log-dot.red svg {
      color: var(--red) !important;
    }
    .log-dot.amber {
      background: var(--amber-dim) !important;
      border-color: rgba(245, 158, 11, 0.25) !important;
    }
    .log-dot.amber svg {
      color: var(--amber) !important;
    }
    .log-dot.blue {
      background: var(--blue-dim) !important;
      border-color: rgba(249, 115, 22, 0.25) !important;
    }
    .log-dot.blue svg {
      color: var(--blue) !important;
    }
    .log-tag.safe {
      color: var(--bg) !important;
      background: var(--lime) !important;
    }
    .log-tag.danger {
      color: #ffffff !important;
      background: var(--red) !important;
    }
    .log-tag.warning {
      color: #ffffff !important;
      background: var(--amber) !important;
    }
    .log-tag.info {
      color: #ffffff !important;
      background: var(--blue) !important;
    }

    /* ── URL CHECK PAGE SCANNER ALIGNMENTS ── */
    .scan-toggle-wrapper {
      background: var(--bg3) !important;
      border: 1px solid var(--border) !important;
    }
    .scan-toggle-title {
      color: var(--text) !important;
    }
    .scan-toggle-sub {
      color: var(--text3) !important;
    }
    .scan-slider {
      background: var(--bg4) !important;
      border-color: var(--border2) !important;
    }
    .scan-slider::before {
      background: var(--text3) !important;
    }
    .scan-toggle-switch input:checked + .scan-slider {
      background: var(--lime) !important;
      border-color: var(--lime) !important;
      box-shadow: 0 0 10px var(--lime-glow) !important;
    }
    .scan-toggle-switch input:checked + .scan-slider::before {
      background: var(--bg) !important;
    }
    .btn-scan {
      background: var(--lime) !important;
      color: var(--bg) !important;
      box-shadow: 0 4px 12px var(--lime-glow) !important;
    }
    .btn-scan:hover {
      background: var(--lime2) !important;
      color: var(--bg) !important;
      box-shadow: 0 8px 20px var(--lime-glow) !important;
    }
    .badge-safe {
      color: var(--bg) !important;
      background: var(--lime) !important;
    }

    /* Buttons global dynamic support */
    .btn-primary,
    .btn-accent,
    .btn-submit,
    .nav-pill {
      background: var(--lime) !important;
      color: var(--bg) !important;
      box-shadow: 0 4px 12px var(--lime-glow) !important;
    }
    .btn-primary:hover,
    .btn-accent:hover,
    .btn-submit:hover,
    .nav-pill:hover {
      background: var(--lime2) !important;
      box-shadow: 0 8px 20px var(--lime-glow) !important;
      color: var(--bg) !important;
    }
    .btn-ghost {
      color: var(--lime) !important;
      border-color: var(--border2) !important;
      background: transparent !important;
    }
    .btn-ghost:hover {
      border-color: var(--lime) !important;
      background: var(--lime-dim) !important;
      color: var(--lime2) !important;
    }

    /* Header text highlights landing pages */
    .hero h1 span,
    .hero h1 .line3 {
      background: linear-gradient(135deg, var(--lime), var(--lime2)) !important;
      -webkit-background-clip: text !important;
      -webkit-text-fill-color: transparent !important;
      background-clip: text !important;
    }

    /* User Profile avatar global supports */
    .tb-avatar, .id-avatar, .modal-av {
      background: linear-gradient(135deg, var(--lime), var(--lime2)) !important;
      border-color: var(--lime-glow) !important;
      color: var(--bg) !important;
    }

    .cm-logo-slot{width:34px;height:34px;display:inline-grid;place-items:center;flex-shrink:0;border-radius:9px;border:1px solid var(--lime-glow) !important;background:var(--lime-dim) !important;overflow:hidden}
    .cm-logo-slot img{width:100%;height:100%;object-fit:contain;padding:4px}
    .cm-logo-slot span{color:var(--lime) !important;font:800 .68rem 'JetBrains Mono',monospace;letter-spacing:.04em}
    .nav-logo::before, .logo::before, .auth-brand::before { display: none !important; }

    /* ── REDESIGNED GITHUB-STYLE TWO-TIER NAVBAR ── */
    .navbar {
      display: none !important; /* Hide old navbar completely in favor of modern cm-header */
    }
    .cm-header-container {
      display: flex;
      flex-direction: column;
      position: fixed;
      top: 0; left: 0; right: 0;
      z-index: 999;
      background: var(--nav-bg) !important;
      backdrop-filter: blur(24px);
      -webkit-backdrop-filter: blur(24px);
      border-bottom: 1px solid var(--border);
      width: 100%;
      box-sizing: border-box;
      transition: background-color 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease !important;
    }
    /* Transparent state at the top ONLY for landing/public pages with hero video when not scrolled */
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) {
      background: transparent !important;
      border-bottom-color: rgba(255, 255, 255, 0.15) !important;
      box-shadow: none !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) .cm-nav-logo span {
      color: #ffffff !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container.scrolled .cm-nav-logo span {
      color: #0f172a !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) .cm-nav-tab {
      color: rgba(255, 255, 255, 0.85) !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) .cm-nav-tab svg {
      color: rgba(255, 255, 255, 0.65) !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container.scrolled .cm-nav-tab {
      color: var(--text2) !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container.scrolled .cm-nav-tab svg {
      color: var(--text3) !important;
    }
    
    /* Guest/Auth buttons at the top in light theme for hero video pages */
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) .cm-btn-ghost {
      color: #ffffff !important;
      border-color: rgba(255, 255, 255, 0.35) !important;
      background: transparent !important;
    }
    html[data-theme="light"] body.has-hero-video .cm-header-container:not(.scrolled) .cm-btn-ghost:hover {
      background: rgba(255, 255, 255, 0.1) !important;
      border-color: #ffffff !important;
      color: #ffffff !important;
    }
    .cm-top-tier {
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 52px;
      padding: 0 24px;
      gap: 16px;
    }
    .cm-left-group {
      display: flex;
      align-items: center;
      gap: 16px;
      flex: 1;
      justify-content: flex-start;
      min-width: 0;
    }
    .cm-nav-logo {
      display: flex;
      align-items: center;
      gap: 8px;
      text-decoration: none !important;
    }
    .cm-context-path {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.8rem;
      font-weight: 500;
      color: var(--text2);
      display: flex;
      align-items: center;
      gap: 6px;
      user-select: none;
    }
    .cm-context-path .sep {
      color: var(--text3);
      font-weight: 300;
    }
    .cm-context-path .repo {
      font-weight: 700;
      color: var(--text);
    }
    
    /* Logo text default — theme-aware via var(--text), hero overrides below */

    /* Ultra-Premium Glassmorphic Search Bar */
    .cm-nav-search-container {
      position: relative;
      width: 100%;
      max-width: 260px;
      height: 32px;
      display: flex;
      align-items: center;
      border-radius: 999px !important;
      padding: 0 32px 0 14px !important;
      box-sizing: border-box !important;
      transition: all 0.2s ease !important;
      margin: 0 auto;
      flex-shrink: 1;
    }
    
    /* Dark Mode Search Bar Styling */
    html[data-theme="dark"] .cm-nav-search-container {
      background: rgba(255, 255, 255, 0.08) !important;
      border: 1px solid rgba(255, 255, 255, 0.18) !important;
    }
    html[data-theme="dark"] .cm-nav-search-container:focus-within,
    html[data-theme="dark"] .cm-nav-search-container:hover {
      background: rgba(255, 255, 255, 0.14) !important;
      border-color: var(--accent, #e05a00) !important;
      box-shadow: 0 0 0 3px rgba(224, 90, 0, 0.25) !important;
    }
    html[data-theme="dark"] .cm-nav-search-container input {
      color: #ffffff !important;
    }
    html[data-theme="dark"] .cm-nav-search-container input::placeholder {
      color: rgba(255, 255, 255, 0.65) !important;
    }
    html[data-theme="dark"] .cm-nav-search-icon {
      color: rgba(255, 255, 255, 0.65) !important;
    }

    /* Light Mode Search Bar Styling */
    html[data-theme="light"] .cm-nav-search-container {
      background: rgba(255, 255, 255, 0.95) !important;
      border: 1px solid rgba(0, 0, 0, 0.15) !important;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08) !important;
    }
    html[data-theme="light"] .cm-nav-search-container:focus-within,
    html[data-theme="light"] .cm-nav-search-container:hover {
      background: #ffffff !important;
      border-color: var(--accent, #e05a00) !important;
      box-shadow: 0 0 0 3px rgba(224, 90, 0, 0.15) !important;
    }
    html[data-theme="light"] .cm-nav-search-container input {
      color: #0f172a !important;
    }
    html[data-theme="light"] .cm-nav-search-container input::placeholder {
      color: #64748b !important;
    }
    html[data-theme="light"] .cm-nav-search-icon {
      color: #64748b !important;
    }

    .cm-nav-search-container input {
      width: 100% !important;
      background: transparent !important;
      border: none !important;
      border-radius: 0 !important;
      padding: 0 !important;
      font-family: var(--font, sans-serif) !important;
      font-size: 0.78rem !important;
      font-weight: 500 !important;
      outline: none !important;
      box-shadow: none !important;
    }
    .cm-nav-search-icon {
      position: absolute;
      right: 10px;
      left: auto;
      top: 50%;
      transform: translateY(-50%);
      width: 14px;
      height: 14px;
      pointer-events: none;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: color 0.2s ease;
    }
    .cm-nav-search-container:focus-within .cm-nav-search-icon {
      color: var(--accent, #e05a00) !important;
    }
    .cm-nav-search-icon svg {
      width: 100%;
      height: 100%;
      stroke-width: 2.2;
    }
    .cm-nav-search-kbd {
      display: none !important;
    }
    
    .cm-right-group {
      display: flex;
      align-items: center;
      gap: 14px;
      flex: 1;
      justify-content: flex-end;
      min-width: 0;
    }
    .cm-icon-btn {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      border: 1px solid var(--border) !important;
      background: var(--bg2) !important;
      color: var(--text2) !important;
      display: inline-grid;
      place-items: center;
      cursor: pointer;
      position: relative;
      transition: all 0.2s ease;
      box-sizing: border-box;
      padding: 0 !important;
    }
    .cm-icon-btn:hover {
      color: var(--lime) !important;
      border-color: var(--lime) !important;
      background: var(--lime-dim) !important;
    }
    .cm-icon-btn svg {
      width: 14px;
      height: 14px;
      stroke: currentColor;
    }
    .cm-icon-badge {
      position: absolute;
      top: 7px;
      right: 7px;
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--accent3, var(--red));
      border: 1px solid var(--bg);
    }
    
    /* Plus Quick Action Dropdown */
    .cm-plus-dropdown {
      position: relative;
      display: inline-block;
    }
    .cm-plus-trigger {
      width: 32px;
      height: 32px;
      border-radius: 6px;
      border: 1px solid var(--border) !important;
      background: var(--bg2) !important;
      color: var(--text2) !important;
      display: inline-grid;
      place-items: center;
      cursor: pointer;
      font-size: 1.1rem;
      font-weight: 500;
      transition: all 0.2s ease;
      box-sizing: border-box;
      padding: 0 !important;
    }
    .cm-plus-trigger:hover {
      color: var(--lime) !important;
      border-color: var(--lime) !important;
      background: var(--lime-dim) !important;
    }
    .cm-plus-menu {
      position: absolute;
      top: calc(100% + 8px);
      right: 0;
      width: 220px;
      background: var(--bg2) !important;
      border: 1px solid var(--border) !important;
      border-radius: 10px;
      padding: 6px;
      box-shadow: var(--shadow-lg) !important;
      display: none;
      flex-direction: column;
      gap: 4px;
      z-index: 9999;
      transform: translateY(-10px);
      opacity: 0;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .cm-plus-menu.open {
      display: flex;
      transform: translateY(0);
      opacity: 1;
    }
    .cm-plus-header {
      font-family: var(--mono, monospace);
      font-size: 0.58rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text3);
      padding: 6px 10px 4px;
      border-bottom: 1px solid var(--border);
      margin-bottom: 4px;
      text-align: left;
    }
    .cm-plus-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 6px;
      font-size: 0.78rem;
      color: var(--text2) !important;
      text-decoration: none !important;
      transition: all 0.15s ease;
      cursor: pointer;
      text-align: left;
    }
    .cm-plus-item:hover {
      background: var(--bg3) !important;
      color: var(--lime) !important;
    }
    .cm-plus-item svg {
      width: 14px;
      height: 14px;
      color: var(--text3);
    }
    .cm-plus-item:hover svg {
      color: var(--lime);
    }
    
    /* Second Tier (Sub-navigation tabs bar) */
    .cm-bottom-tier {
      display: flex;
      align-items: center;
      height: 38px;
      border-top: none !important;
      background: var(--bg) !important;
      padding: 0 24px;
      overflow-x: auto;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .cm-bottom-tier::-webkit-scrollbar {
      display: none;
    }
    .cm-nav-tabs {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      gap: 36px;
    }
    .cm-nav-tab {
      display: flex;
      align-items: center;
      gap: 6px;
      height: 100%;
      padding: 0 16px;
      color: var(--text2) !important;
      font-family: var(--font);
      font-size: 0.8rem;
      font-weight: 500;
      text-decoration: none !important;
      border-bottom: 2px solid transparent;
      transition: all 0.2s ease;
      white-space: nowrap;
      cursor: pointer;
    }
    .cm-nav-tab svg {
      width: 14px;
      height: 14px;
      color: var(--text3);
      transition: color 0.2s ease;
    }
    .cm-nav-tab:hover {
      color: var(--text) !important;
      background: rgba(255, 255, 255, 0.04);
    }
    html[data-theme="light"] .cm-nav-tab:hover {
      background: rgba(0, 0, 0, 0.03);
    }
    .cm-nav-tab:hover svg {
      color: var(--text2);
    }
    .cm-nav-tab.active {
      color: var(--text) !important;
      font-weight: 600;
      border-bottom: 1.5px solid var(--lime) !important;
      border-radius: 1px 1px 0 0;
    }
    .cm-nav-tab.active svg {
      color: var(--lime) !important;
    }
    
    /* Interactive Pills */
    .cm-promo-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 6px 14px;
      background: var(--lime-dim) !important;
      border: 1px solid var(--lime-glow) !important;
      border-radius: 999px;
      color: var(--lime) !important;
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      box-shadow: 0 0 15px var(--lime-glow) !important;
      transition: all 0.25s ease;
      cursor: pointer;
      animation: cm-pulse-glow 2.5s infinite;
      text-decoration: none !important;
    }
    .cm-promo-pill:hover {
      transform: translateY(-1px);
      box-shadow: 0 0 25px var(--lime-glow) !important;
      border-color: var(--lime) !important;
    }
    
    .cm-btn-accent {
      background: var(--lime) !important;
      color: var(--bg) !important;
      border-radius: 999px !important;
      font-family: 'JetBrains Mono', monospace !important;
      font-size: 0.68rem !important;
      font-weight: 700 !important;
      letter-spacing: 0.06em !important;
      text-transform: uppercase !important;
      padding: 8px 18px !important;
      transition: all 0.2s ease !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      border: none !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }
    .cm-btn-accent:hover {
      background: var(--lime2) !important;
      box-shadow: 0 0 20px var(--lime-glow) !important;
      transform: translateY(-1px) !important;
    }
    
    .cm-btn-ghost {
      color: var(--text2) !important;
      border: 1px solid var(--border2) !important;
      background: var(--bg) !important;
      border-radius: 999px !important;
      font-family: 'JetBrains Mono', monospace !important;
      font-size: 0.68rem !important;
      font-weight: 700 !important;
      letter-spacing: 0.06em !important;
      text-transform: uppercase !important;
      padding: 8px 18px !important;
      transition: all 0.2s ease !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      cursor: pointer !important;
      text-decoration: none !important;
    }
    .cm-btn-ghost:hover {
      border-color: var(--lime) !important;
      background: var(--bg3) !important;
      color: var(--lime) !important;
    }
    
    .cm-credit-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      height: 32px;
      padding: 0 12px;
      border: 1px solid var(--border2) !important;
      border-radius: 999px;
      background: var(--bg2) !important;
      color: var(--text2) !important;
      font: 700 .68rem 'JetBrains Mono',monospace;
      letter-spacing: .06em;
      text-transform: uppercase;
      white-space: nowrap;
      cursor: pointer;
      box-shadow: none !important;
      transition: all 0.2s ease;
      text-decoration: none !important;
    }
    .cm-credit-pill::before {
      content: '';
      width: 6px;
      height: 6px;
      border-radius: 50%;
      background: var(--text3);
      box-shadow: none;
    }
    .cm-credit-pill:hover {
      border-color: var(--accent) !important;
      color: var(--text) !important;
      background: var(--bg3) !important;
    }
    .cm-credit-pill.low {
      border-color: rgba(239, 68, 68, 0.4) !important;
      color: var(--red, #ef4444) !important;
      background: var(--red-dim, rgba(239, 68, 68, 0.08)) !important;
      box-shadow: 0 0 12px var(--red-dim) !important;
    }
    .cm-credit-pill.low::before {
      background: var(--red, #ef4444) !important;
      box-shadow: 0 0 8px var(--red) !important;
    }

    /* ── USER MENU & DROPDOWN ── */
    .cm-user-menu {
      position: relative;
      display: inline-block;
    }
    .cm-user-trigger {
      cursor: pointer;
      display: flex;
      align-items: center;
      padding: 2px;
      border-radius: 50%;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    .cm-user-trigger:hover {
      transform: scale(1.05);
    }
    .cm-avatar-small {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--accent), var(--accent2)) !important;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 700;
      font-size: 0.85rem;
      color: #ffffff !important;
      border: 2px solid var(--surface) !important;
      box-shadow: 0 0 0 1.5px var(--border-bright), 0 2px 8px rgba(0,0,0,0.12) !important;
      transition: all 0.2s ease;
      overflow: hidden;
    }
    .cm-avatar-small img {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
    }
    .cm-avatar-small:hover {
      box-shadow: 0 0 0 2px var(--accent), 0 4px 12px var(--lime-glow) !important;
    }
    .cm-dropdown-menu {
      position: absolute;
      top: calc(100% + 10px);
      right: 0;
      width: 230px;
      background: var(--bg2, #120e0c) !important;
      backdrop-filter: none !important;
      -webkit-backdrop-filter: none !important;
      border: 1px solid var(--border2, #2b201a) !important;
      border-radius: 14px;
      padding: 6px;
      box-shadow: 0 16px 40px -8px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255, 255, 255, 0.05) !important;
      display: flex;
      flex-direction: column;
      gap: 2px;
      z-index: 999999 !important;
      transform: translateY(-8px) scale(0.96);
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
      transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.2s ease;
      box-sizing: border-box;
    }
    .cm-dropdown-menu.open,
    .cm-user-menu.active .cm-dropdown-menu,
    .tb-user.active .cm-dropdown-menu {
      display: flex !important;
      transform: translateY(0) scale(1) !important;
      opacity: 1 !important;
      pointer-events: auto !important;
      visibility: visible !important;
    }
    .cm-dropdown-header {
      padding: 10px 12px 8px 12px;
      border-bottom: 1px solid var(--border) !important;
      margin-bottom: 4px;
      text-align: left;
    }
    .cm-dropdown-header .name {
      font-weight: 700;
      font-size: 0.88rem;
      color: var(--text) !important;
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      line-height: 1.3;
    }
    .cm-dropdown-header .email {
      font-family: 'JetBrains Mono', monospace, sans-serif;
      font-size: 0.7rem;
      color: var(--text3) !important;
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      margin-top: 2px;
    }
    .cm-dropdown-item {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.82rem;
      font-weight: 500;
      color: var(--text2) !important;
      transition: all 0.15s ease;
      cursor: pointer;
      text-decoration: none !important;
      box-sizing: border-box;
    }
    .cm-dropdown-item svg {
      width: 17px !important;
      height: 17px !important;
      min-width: 17px !important;
      min-height: 17px !important;
      flex-shrink: 0 !important;
      color: var(--text3) !important;
      transition: color 0.15s ease, transform 0.15s ease;
    }
    .cm-dropdown-item:hover {
      background: var(--accent-dim) !important;
      color: var(--accent) !important;
    }
    .cm-dropdown-item:hover svg {
      color: var(--accent) !important;
      transform: translateX(2px);
    }
    .cm-dropdown-divider {
      height: 1px;
      background: var(--border) !important;
      margin: 4px 4px;
    }
    .cm-dropdown-item.logout {
      color: var(--red, #ef4444) !important;
    }
    .cm-dropdown-item.logout svg {
      color: var(--red, #ef4444) !important;
    }
    .cm-dropdown-item.logout:hover {
      background: var(--red-dim, rgba(239, 68, 68, 0.1)) !important;
      color: var(--red, #ef4444) !important;
    }
    .cm-dropdown-item.logout:hover svg {
      color: var(--red, #ef4444) !important;
      transform: translateX(2px);
    }

    /* ── HAMBURGER & MOBILE MENU ── */
    .cm-hamburger-btn {
      display: none;
      flex-direction: column;
      gap: 4px;
      width: 34px;
      height: 34px;
      background: var(--bg2) !important;
      border: 1px solid var(--border) !important;
      border-radius: 6px;
      padding: 8px;
      cursor: pointer;
      justify-content: center;
      box-sizing: border-box;
    }
    .cm-hamburger-btn span {
      display: block;
      width: 100%;
      height: 2px;
      background: var(--text2) !important;
      border-radius: 2px;
      transition: all 0.25s ease;
    }
    .cm-hamburger-btn.open span:nth-child(1) {
      transform: translateY(6px) rotate(45deg);
    }
    .cm-hamburger-btn.open span:nth-child(2) {
      opacity: 0;
    }
    .cm-hamburger-btn.open span:nth-child(3) {
      transform: translateY(-6px) rotate(-45deg);
    }

    /* Mobile Drawer */
    .cm-mobile-drawer {
      position: fixed;
      top: 52px;
      left: 0;
      right: 0;
      height: calc(100vh - 52px);
      background: var(--bg2) !important;
      backdrop-filter: blur(20px);
      border-top: 1px solid var(--border) !important;
      z-index: 998;
      padding: 24px;
      display: none;
      flex-direction: column;
      gap: 20px;
      opacity: 0;
      transform: translateY(-10px);
      transition: all 0.3s ease;
    }
    .cm-mobile-drawer.open {
      display: flex;
      opacity: 1;
      transform: translateY(0);
    }
    .cm-mobile-links {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .cm-mobile-links a {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.85rem;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--text2) !important;
      padding: 12px 16px;
      border-radius: 8px;
      border: 1px solid transparent;
      transition: all 0.2s;
      text-decoration: none !important;
      text-align: left;
    }
    .cm-mobile-links a:hover, .cm-mobile-links a.active {
      color: var(--lime) !important;
      background: var(--lime-dim) !important;
      border-color: var(--lime-glow) !important;
    }
    .cm-mobile-actions {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-top: auto;
      padding-bottom: 40px;
      border-top: 1px solid var(--border) !important;
      padding-top: 20px;
    }

    /* ── PREMIUM site-footer & footer Overhaul ── */
    .site-footer, .footer {
      border-top: 1px solid var(--border) !important;
      background: linear-gradient(180deg, var(--bg2) 0%, var(--bg) 100%) !important;
      padding: 70px 40px 120px !important;
      font-family: var(--font, sans-serif);
      color: var(--text2) !important;
      box-sizing: border-box !important;
      width: 100% !important;
      position: relative !important;
      overflow: hidden !important;
    }
    html[data-theme="light"] {
      --footer-watermark-stroke: rgba(0, 0, 0, 0.05);
      --footer-accent-color: var(--lime);
      --footer-glow: rgba(224, 90, 0, 0.1);
    }
    html[data-theme="dark"] {
      --footer-watermark-stroke: rgba(224, 90, 0, 0.08);
      --footer-accent-color: var(--lime);
      --footer-glow: rgba(224, 90, 0, 0.2);
    }
    .cm-footer-top-row {
      display: flex !important;
      justify-content: space-between !important;
      align-items: flex-start !important;
      flex-wrap: wrap !important;
      gap: 28px !important;
      max-width: 1200px !important;
      margin: 0 auto 40px auto !important;
    }
    .cm-footer-logo-desc {
      display: flex !important;
      flex-direction: column !important;
      gap: 16px !important;
    }
    .cm-footer-logo-desc p {
      font-size: 0.85rem !important;
      color: var(--text2) !important;
      max-width: 440px !important;
      line-height: 1.75 !important;
      margin: 0 !important;
      opacity: 0.85 !important;
    }
    .footer-logo {
      transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
      width: fit-content !important;
    }
    .footer-logo:hover {
      transform: scale(1.04) !important;
    }
    .cm-footer-socials {
      display: flex !important;
      gap: 12px !important;
      margin-top: 6px !important;
    }
    .cm-footer-social-btn {
      width: 40px !important;
      height: 40px !important;
      display: inline-grid !important;
      place-items: center !important;
      border-radius: 10px !important;
      border: 1px solid var(--border) !important;
      background: rgba(255, 255, 255, 0.01) !important;
      backdrop-filter: blur(4px) !important;
      -webkit-backdrop-filter: blur(4px) !important;
      color: var(--text2) !important;
      transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1) !important;
      text-decoration: none !important;
    }
    .cm-footer-social-btn:hover {
      background: var(--lime-dim) !important;
      border-color: var(--footer-accent-color) !important;
      color: var(--footer-accent-color) !important;
      transform: translateY(-3px) !important;
      box-shadow: 0 4px 15px var(--footer-glow) !important;
    }
    .cm-footer-social-btn svg {
      width: 16px !important;
      height: 16px !important;
      stroke: currentColor !important;
      fill: none !important;
    }
    .cm-footer-divider {
      border: none !important;
      height: 1px !important;
      background: linear-gradient(90deg, transparent 0%, var(--border) 50%, transparent 100%) !important;
      max-width: 1200px !important;
      margin: 0 auto 40px auto !important;
      opacity: 0.6 !important;
    }
    .cm-footer-cols {
      display: grid !important;
      grid-template-columns: repeat(4, 1fr) !important;
      gap: 40px !important;
      margin-bottom: 50px !important;
      max-width: 1200px !important;
      margin-left: auto !important;
      margin-right: auto !important;
      text-align: left !important;
    }
    .cm-footer-col {
      display: flex !important;
      flex-direction: column !important;
      gap: 18px !important;
    }
    .cm-footer-col h3 {
      font-family: var(--mono, monospace) !important;
      font-size: 0.72rem !important;
      font-weight: 700 !important;
      text-transform: uppercase !important;
      letter-spacing: 0.08em !important;
      color: var(--text) !important;
      margin: 0 !important;
      position: relative !important;
      padding-left: 12px !important;
    }
    .cm-footer-col h3::before {
      content: '' !important;
      position: absolute !important;
      left: 0 !important;
      top: 50% !important;
      transform: translateY(-50%) !important;
      width: 3px !important;
      height: 10px !important;
      background: var(--footer-accent-color) !important;
      border-radius: 2px !important;
      transition: height 0.3s ease !important;
    }
    .cm-footer-col:hover h3::before {
      height: 14px !important;
    }
    .cm-footer-links {
      display: flex !important;
      flex-direction: column !important;
      gap: 12px !important;
    }
    .cm-footer-links a {
      font-size: 0.82rem !important;
      color: var(--text2) !important;
      text-decoration: none !important;
      transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1) !important;
      width: fit-content !important;
      opacity: 0.85 !important;
    }
    .cm-footer-links a:hover {
      color: var(--lime) !important;
      transform: translateX(4px) !important;
      opacity: 1 !important;
    }
    .cm-footer-bottom-row {
      border-top: 1px solid var(--border) !important;
      padding-top: 24px !important;
      margin-top: 24px !important;
      display: flex !important;
      justify-content: space-between !important;
      align-items: center !important;
      max-width: 1200px !important;
      margin-left: auto !important;
      margin-right: auto !important;
      flex-wrap: wrap !important;
      gap: 16px !important;
      position: relative !important;
      z-index: 2 !important;
    }
    .cm-footer-copy {
      font-size: 0.78rem !important;
      color: var(--text3) !important;
    }
    .cm-footer-precision {
      font-size: 0.78rem !important;
      color: var(--text2) !important;
      font-weight: 700 !important;
      letter-spacing: 0.02em !important;
    }
    .cm-footer-watermark {
      position: absolute !important;
      top: 42% !important;
      left: 50% !important;
      transform: translate(-50%, -50%) !important;
      font-family: 'Orbitron', 'Montserrat', sans-serif !important;
      font-size: 13vw !important;
      font-weight: 900 !important;
      letter-spacing: 0.15em !important;
      color: transparent !important;
      -webkit-text-stroke: 1px var(--footer-watermark-stroke) !important;
      pointer-events: none !important;
      user-select: none !important;
      z-index: 0 !important;
      text-align: center !important;
      width: 100% !important;
      opacity: 0.65 !important;
    }
    @media (max-width: 900px) {
      .cm-footer-cols {
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 30px !important;
      }
      .cm-footer-top-row {
        flex-direction: column !important;
        align-items: flex-start !important;
      }
    }
    @media (max-width: 600px) {
      .site-footer, .footer {
        padding: 32px 16px 60px !important;
        background: linear-gradient(180deg, var(--bg2) 0%, var(--bg) 100%) !important;
      }
      .cm-footer-top-row {
        flex-direction: column !important;
        align-items: center !important;
        text-align: center !important;
        gap: 16px !important;
        margin-bottom: 24px !important;
        width: 100% !important;
      }
      .cm-footer-logo-desc {
        align-items: center !important;
        text-align: center !important;
        width: 100% !important;
      }
      .footer-logo {
        margin: 0 auto !important;
      }
      .cm-footer-logo-desc p {
        font-size: 0.82rem !important;
        line-height: 1.5 !important;
        text-align: center !important;
        margin: 0 auto !important;
      }
      .cm-footer-socials {
        justify-content: center !important;
        margin: 0 auto !important;
        width: 100% !important;
      }
      .cm-footer-cols {
        display: grid !important;
        grid-template-columns: repeat(2, 1fr) !important;
        gap: 24px 16px !important;
        margin-bottom: 28px !important;
      }
      .cm-footer-col {
        background: transparent !important;
        border: none !important;
        border-radius: 0 !important;
        padding: 0 !important;
        gap: 12px !important;
        box-shadow: none !important;
      }
      .cm-footer-col h3 {
        font-size: 0.72rem !important;
        letter-spacing: 0.08em !important;
        color: var(--text) !important;
        padding-left: 10px !important;
      }
      .cm-footer-col h3::before {
        width: 3px !important;
        height: 10px !important;
        border-radius: 2px !important;
        background: var(--accent, #e05a00) !important;
      }
      .cm-footer-links {
        gap: 8px !important;
      }
      .cm-footer-links a {
        font-size: 0.8rem !important;
        color: var(--text2) !important;
        opacity: 0.85 !important;
        padding: 0 !important;
      }
      .cm-footer-links a:hover {
        color: var(--lime) !important;
        opacity: 1 !important;
      }
      .cm-footer-bottom-row {
        flex-direction: column !important;
        text-align: center !important;
        align-items: center !important;
        gap: 10px !important;
        padding-top: 18px !important;
        border-top: 1px solid var(--border) !important;
      }
      .cm-footer-copy, .cm-footer-precision {
        font-size: 0.74rem !important;
      }
      .cm-footer-watermark {
        font-size: 18vw !important;
        bottom: -20px !important;
        opacity: 0.7 !important;
      }
    }

    /* ── SIDEBAR PROFILE CARD ── */
    .cm-sidebar-profile {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px;
      margin: 14px;
      background: var(--bg) !important;
      border: 1px solid var(--border) !important;
      border-radius: 12px;
      margin-top: auto;
      transition: all 0.2s ease;
    }
    .cm-sidebar-profile:hover {
      border-color: var(--lime-glow) !important;
      background: var(--lime-dim) !important;
    }
    .cm-sidebar-avatar {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--lime), var(--lime2)) !important;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: 0.85rem;
      color: var(--bg) !important;
      border: 1px solid var(--lime-glow) !important;
      flex-shrink: 0;
      overflow: hidden;
    }
    .cm-sidebar-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .cm-sidebar-info {
      display: flex;
      flex-direction: column;
      min-width: 0;
    }
    .cm-sidebar-name {
      font-size: 0.8rem;
      font-weight: 700;
      color: var(--text) !important;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .cm-sidebar-score {
      font-family: 'JetBrains Mono', monospace;
      font-size: 0.65rem;
      color: var(--text3) !important;
      margin-top: 2px;
    }
    .cm-sidebar-score span {
      color: var(--green) !important;
      font-weight: 700;
    }

    /* ── AI BUDDY OVERRIDES & LAUNCHER ── */
    .cm-ai-launch{position:fixed;right:22px;bottom:22px;z-index:700;display:inline-flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;background:var(--lime) !important;color:var(--bg) !important;border:1px solid var(--lime-glow) !important;padding:0 !important;box-shadow:0 10px 30px var(--lime-glow);cursor:pointer;transition:transform 0.2s ease, background 0.2s ease;}
    .cm-ai-launch:hover{background:var(--lime2) !important;transform:scale(1.08);box-shadow:0 12px 35px var(--lime-glow)}
    .cm-ai-panel{position:fixed;right:22px;bottom:82px;z-index:701;width:min(420px,calc(100vw - 28px));display:none;overflow:hidden;border:1px solid var(--border) !important;border-radius:16px;background:var(--bg) !important;box-shadow:0 15px 45px rgba(0,0,0,.15)}
    .cm-ai-panel.open{display:block}
    .cm-ai-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 16px;border-bottom:1px solid var(--border) !important;background:var(--bg2) !important}
    .cm-ai-head strong{display:block;color:var(--text) !important}
    .cm-ai-head span{display:block;margin-top:2px;color:var(--text3) !important;font:600 .62rem 'JetBrains Mono',monospace;letter-spacing:.08em;text-transform:uppercase}
    .cm-ai-close{width:34px;height:34px;border:1px solid var(--border) !important;border-radius:999px;background:var(--bg) !important;color:var(--text) !important;cursor:pointer}
    .cm-ai-body{display:grid;gap:12px;padding:14px}
    .cm-ai-log{display:grid;gap:10px;max-height:310px;overflow:auto}
    .cm-ai-msg{padding:10px 12px;border:1px solid var(--border) !important;border-radius:12px;background:var(--bg2) !important;color:var(--text2) !important;font:.88rem 'Outfit',sans-serif;line-height:1.55;white-space:pre-wrap}
    .cm-ai-msg.user{justify-self:end;max-width:88%;border-color:var(--lime-glow) !important;background:var(--lime-dim) !important;color:var(--lime) !important}
    .cm-ai-form{display:flex;gap:8px}
    .cm-ai-form input{flex:1;min-width:0;min-height:42px;padding:11px 12px;border:1px solid var(--border) !important;border-radius:12px;background:var(--bg) !important;color:var(--text) !important;font:.88rem 'Outfit',sans-serif;outline:none}
    .cm-ai-form input:focus{border-color:var(--lime) !important;box-shadow:0 0 0 3px var(--lime-glow)}
    .cm-ai-form button{min-height:42px;padding:10px 14px;border:0;border-radius:999px;background:var(--lime) !important;color:var(--bg) !important;font:800 .7rem 'JetBrains Mono',monospace;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}

    @media (max-width: 768px) {
      .cm-ai-launch {
        left: 18px !important;
        right: auto !important;
        bottom: 18px !important;
      }
      .cm-ai-panel {
        left: 14px !important;
        right: auto !important;
        bottom: 74px !important;
        width: calc(100vw - 28px) !important;
      }
      .cm-ai-bubble {
        left: 18px !important;
        right: auto !important;
        bottom: 74px !important;
      }
    }

    /* ── AMBIENT GLOW BACKDROP FOR DARK MODE ACROSS ALL PAGES ── */
    html[data-theme="dark"],
    html[data-theme="dark"] body {
      background-color: #0b0f14 !important;
      background-image: 
        radial-gradient(circle at 12% 88%, rgba(224, 90, 0, 0.15) 0%, rgba(224, 90, 0, 0.04) 35%, transparent 60%),
        radial-gradient(circle at 88% 12%, rgba(16, 185, 129, 0.08) 0%, rgba(16, 185, 129, 0.02) 35%, transparent 55%),
        radial-gradient(circle at 50% 0%, rgba(249, 115, 22, 0.06) 0%, transparent 45%) !important;
      background-attachment: fixed !important;
      background-repeat: no-repeat !important;
      background-size: cover !important;
    }

    /* ── DUAL THEME TOGGLE SYSTEM ── */
    .cm-theme-toggle {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      border: 1px solid var(--border) !important;
      background: var(--bg2) !important;
      color: var(--text2) !important;
      display: inline-grid !important;
      place-items: center;
      cursor: pointer;
      transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
      overflow: hidden;
      flex-shrink: 0;
      padding: 0 !important;
      box-shadow: 0 2px 5px rgba(0,0,0,0.05);
    }
    .cm-theme-toggle:hover {
      color: var(--lime) !important;
      border-color: var(--lime) !important;
      background: var(--lime-dim) !important;
      transform: scale(1.05);
      box-shadow: 0 0 12px var(--lime-glow);
    }
    .cm-header-container:not(.scrolled) .cm-theme-toggle {
      color: #ffffff !important;
      border-color: rgba(255, 255, 255, 0.25) !important;
      background: rgba(255, 255, 255, 0.08) !important;
      box-shadow: none !important;
    }
    .cm-header-container:not(.scrolled) .cm-theme-toggle:hover {
      background: rgba(255, 255, 255, 0.2) !important;
      border-color: #ffffff !important;
      color: #ffffff !important;
      box-shadow: 0 0 12px rgba(255, 255, 255, 0.2) !important;
    }
    .cm-theme-toggle svg {
      width: 16px;
      height: 16px;
      transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s;
      position: absolute;
      stroke: currentColor;
    }
    html[data-theme="light"] .cm-theme-toggle .sun-icon {
      opacity: 1;
      transform: rotate(0) scale(1);
    }
    html[data-theme="light"] .cm-theme-toggle .moon-icon {
      opacity: 0;
      transform: rotate(90deg) scale(0);
    }
    html[data-theme="dark"] .cm-theme-toggle .sun-icon {
      opacity: 0;
      transform: rotate(-90deg) scale(0);
    }
    html[data-theme="dark"] .cm-theme-toggle .moon-icon {
      opacity: 1;
      transform: rotate(0) scale(1);
    }

    @keyframes cm-pulse-glow {
      0%, 100% { box-shadow: 0 0 10px var(--lime-glow); }
      50% { box-shadow: 0 0 20px var(--lime-glow); }
    }

    @media(max-width:900px){
      .cm-header-container {
        display: flex !important;
        flex-direction: column !important;
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        right: 0 !important;
        z-index: 9999 !important;
        background: var(--bg2) !important;
        border-bottom: 1px solid var(--border) !important;
        backdrop-filter: blur(20px) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08) !important;
      }

      /* Layer 1 (Control Bar) - Fluid 100% width fit for all mobile screen sizes */
      .cm-top-tier {
        height: 48px !important;
        padding: 0 10px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: space-between !important;
        gap: 6px !important;
        max-width: 100vw !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
      }

      .cm-left-group {
        display: flex !important;
        align-items: center !important;
        gap: 6px !important;
        flex: 0 0 auto !important;
        min-width: 0 !important;
      }

      .cm-right-group {
        display: flex !important;
        align-items: center !important;
        gap: 8px !important;
        flex: 0 0 auto !important;
        min-width: 0 !important;
      }

      .cm-nav-logo span, .cm-nav-logo {
        font-family: 'Orbitron', 'Outfit', sans-serif !important;
        font-size: 1.1rem !important;
        font-weight: 900 !important;
        color: var(--text) !important;
        letter-spacing: 0.5px !important;
        flex-shrink: 0 !important;
      }

      /* Mobile Search Container matching exact desktop visual appearance */
      .cm-nav-search-container {
        display: flex !important;
        position: relative !important;
        width: 100% !important;
        flex: 1 1 auto !important;
        min-width: 70px !important;
        max-width: 170px !important;
        height: 30px !important;
        border-radius: 999px !important;
        border: 1px solid var(--border2, rgba(255, 255, 255, 0.15)) !important;
        background: var(--bg3, rgba(255, 255, 255, 0.05)) !important;
        align-items: center !important;
        padding: 0 28px 0 10px !important;
        margin: 0 4px !important;
        box-sizing: border-box !important;
        flex-shrink: 1 !important;
        overflow: hidden !important;
      }
      .cm-nav-search-container input {
        width: 100% !important;
        background: transparent !important;
        border: none !important;
        color: var(--text) !important;
        font-family: var(--font, sans-serif) !important;
        font-size: 0.76rem !important;
        font-weight: 500 !important;
        padding: 0 !important;
        outline: none !important;
      }
      .cm-nav-search-container input::placeholder {
        color: var(--text3, rgba(140, 140, 150, 0.7)) !important;
        font-weight: 400 !important;
      }
      .cm-nav-search-icon {
        position: absolute !important;
        right: 9px !important;
        left: auto !important;
        top: 50% !important;
        transform: translateY(-50%) !important;
        display: flex !important;
        align-items: center !important;
        pointer-events: none !important;
      }
      .cm-nav-search-icon svg {
        width: 13px !important;
        height: 13px !important;
        color: var(--text3) !important;
        stroke-width: 2.2 !important;
      }
      .cm-nav-search-kbd {
        display: none !important;
      }

      /* Right Group Icons */
      .cm-right-group {
        display: flex !important;
        align-items: center !important;
        gap: 14px !important;
      }

      /* Theme Toggle Button */
      .cm-theme-toggle {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: transparent !important;
        border: none !important;
        padding: 0 !important;
        width: 22px !important;
        height: 22px !important;
        color: var(--text) !important;
        cursor: pointer !important;
      }
      .cm-theme-toggle svg {
        width: 18px !important;
        height: 18px !important;
        stroke-width: 2.2 !important;
      }

      /* Notification Bell */
      .tb-bell {
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        background: transparent !important;
        border: none !important;
        padding: 0 !important;
        width: 22px !important;
        height: 22px !important;
        color: var(--text) !important;
        position: relative !important;
        cursor: pointer !important;
      }
      .tb-bell svg {
        width: 18px !important;
        height: 18px !important;
        stroke-width: 2.2 !important;
      }
      .tb-bell-badge {
        position: absolute !important;
        top: -2px !important;
        right: -3px !important;
        width: 12px !important;
        height: 12px !important;
        background: #ff3b30 !important;
        color: #ffffff !important;
        border-radius: 50% !important;
        font-size: 0.55rem !important;
        font-weight: 800 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        border: 1px solid var(--bg2) !important;
      }

      /* User Profile Avatar & Dropdown Menu */
      .cm-user-menu {
        display: flex !important;
        align-items: center !important;
        position: relative !important;
      }
      .cm-user-trigger {
        cursor: pointer !important;
        display: flex !important;
        align-items: center !important;
        padding: 2px !important;
        user-select: none !important;
        -webkit-tap-highlight-color: transparent !important;
      }
      .cm-avatar-small {
        width: 26px !important;
        height: 26px !important;
        border-radius: 50% !important;
        background: var(--text) !important;
        color: var(--bg) !important;
        font-size: 0.75rem !important;
        font-weight: 800 !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        cursor: pointer !important;
        border: none !important;
      }
      .cm-dropdown-menu {
        position: absolute;
        top: calc(100% + 8px);
        right: 0;
        width: 230px;
        background: var(--bg2, #120e0c) !important;
        border: 1px solid var(--border2, #2b201a) !important;
        border-radius: 14px;
        padding: 8px 0;
        box-shadow: 0 16px 40px rgba(0, 0, 0, 0.5);
        z-index: 100000;
        display: none;
        flex-direction: column;
        backdrop-filter: none !important;
        -webkit-backdrop-filter: none !important;
      }
      .cm-user-menu.active .cm-dropdown-menu,
      .tb-user.active .cm-dropdown-menu,
      .tb-user .cm-dropdown-menu.open {
        display: flex !important;
        opacity: 1 !important;
        pointer-events: auto !important;
        visibility: visible !important;
        transform: translateY(0) scale(1) !important;
      }
      .cm-dropdown-header {
        padding: 10px 14px;
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .cm-dropdown-header .name {
        font-size: 0.88rem;
        font-weight: 800;
        color: var(--text) !important;
      }
      .cm-dropdown-header .email {
        font-size: 0.74rem;
        color: var(--text3) !important;
        font-family: var(--mono, monospace);
      }
      .cm-dropdown-divider {
        height: 1px;
        background: var(--border);
        margin: 6px 0;
      }
      .cm-dropdown-item {
        display: flex;
        align-items: center;
        gap: 10px;
        padding: 9px 14px;
        font-size: 0.82rem;
        font-weight: 600;
        color: var(--text2) !important;
        text-decoration: none;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .cm-dropdown-item svg {
        width: 16px;
        height: 16px;
        stroke: currentColor;
      }
      .cm-dropdown-item:hover {
        background: var(--lime-dim, rgba(224, 90, 0, 0.1)) !important;
        color: var(--lime, #e05a00) !important;
      }
      .cm-dropdown-item.logout {
        color: #ef4444 !important;
        cursor: pointer;
      }
      .cm-dropdown-item.logout:hover {
        background: rgba(239, 68, 68, 0.1) !important;
      }

      @media (max-width: 900px) {
        .cm-dropdown-menu {
          position: fixed !important;
          top: 52px !important;
          right: 10px !important;
          left: auto !important;
          width: min(250px, calc(100vw - 20px)) !important;
          z-index: 100001 !important;
        }
      }

      /* Hide extra desktop elements & hamburger on mobile matching user screenshot */
      .cm-right-group > *:not(.cm-theme-toggle):not(.tb-bell):not(.cm-user-menu) {
        display: none !important;
      }
      .cm-left-group > *:not(.cm-nav-logo) {
        display: none !important;
      }
      .cm-hamburger-btn {
        display: none !important;
      }

      /* Tier 2 Sub-Nav Bar (Restored Spacious Tab Bar) */
      .cm-bottom-tier {
        display: flex !important;
        height: 40px !important;
        background: var(--bg2) !important;
        border-top: none !important;
        padding: 0 12px !important;
        align-items: center !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        scrollbar-width: none !important;
        -ms-overflow-style: none !important;
      }
      .cm-bottom-tier::-webkit-scrollbar {
        display: none !important;
      }
      .cm-nav-tabs {
        display: flex !important;
        flex-direction: row !important;
        flex-wrap: nowrap !important;
        gap: 10px !important;
        align-items: center !important;
        justify-content: flex-start !important;
        white-space: nowrap !important;
        padding-right: 14px !important;
      }
      .cm-nav-tab {
        padding: 8px 12px !important;
        font-size: 0.8rem !important;
        font-weight: 600 !important;
        border-radius: 0 !important;
        background: transparent !important;
        border: none !important;
        border-bottom: 2.5px solid transparent !important;
        color: var(--text2) !important;
        flex-shrink: 0 !important;
        display: inline-flex !important;
        align-items: center !important;
        gap: 6px !important;
        text-decoration: none !important;
        box-sizing: border-box !important;
      }
      .cm-nav-tab svg {
        display: inline-block !important;
        width: 14px !important;
        height: 14px !important;
        color: var(--text3) !important;
      }
      .cm-nav-tab.active {
        color: var(--accent, #e05a00) !important;
        background: transparent !important;
        border: none !important;
        border-bottom: 1.5px solid var(--accent, #e05a00) !important;
        border-radius: 1px 1px 0 0 !important;
        font-weight: 700 !important;
      }
      .cm-nav-tab.active svg {
        color: var(--accent, #e05a00) !important;
      }

      body {
        padding-top: 84px !important;
      }

      .cm-mobile-drawer {
        top: 84px !important;
        height: calc(100dvh - 84px) !important;
      }
      
      .cm-ai-launch{right:14px;bottom:14px}
      .cm-ai-panel{right:14px;bottom:72px}
    }

    @media(max-width:480px){
      .cm-top-tier {
        padding: 0 6px !important;
        gap: 4px !important;
      }
      .cm-nav-logo span, .cm-nav-logo {
        font-size: 0.98rem !important;
      }
      .cm-nav-search-container {
        max-width: 125px !important;
        min-width: 60px !important;
        padding: 0 24px 0 8px !important;
      }
      .cm-right-group {
        gap: 6px !important;
      }
      .cm-nav-tabs {
        gap: 10px !important;
      }
    }

    /* ── DASHBOARD SHELL & SIDEBAR FOR WRAPPED PUBLIC PAGES ── */
    .shell {
      display: flex;
      min-height: 100vh;
    }
    .sidebar {
      display: none !important;
    }
    .sb-logo {
      padding: 20px 20px 18px;
      display: flex;
      align-items: center;
      gap: 9px;
      border-bottom: 1px solid var(--border);
      text-decoration: none;
    }
    .sb-logo-icon {
      width: 30px;
      height: 30px;
      background: var(--lime);
      border-radius: 7px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .sb-logo-text {
      font-size: 1.05rem;
      font-weight: 800;
      letter-spacing: .02em;
      color: var(--text);
    }
    .sb-nav {
      flex: 1;
      padding: 14px 10px;
      display: flex;
      flex-direction: column;
      gap: 2px;
      overflow-y: auto;
    }
    .sb-item {
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: .875rem;
      font-weight: 500;
      color: var(--text3);
      transition: all .18s;
      border: 1px solid transparent;
      text-decoration: none;
    }
    .sb-item svg {
      width: 17px;
      height: 17px;
      flex-shrink: 0;
    }
    .sb-item:hover {
      color: var(--text2);
      background: var(--bg3);
    }
    .sb-item.active {
      color: var(--lime) !important;
      background: var(--lime-dim) !important;
      border-color: var(--lime-glow) !important;
    }
    .sb-item.active svg, .sb-item.active span {
      color: var(--lime) !important;
    }
    .sb-bottom {
      padding: 10px;
      border-top: 1px solid var(--border);
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .sb-logout {
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 10px 12px;
      border-radius: 8px;
      font-size: .875rem;
      font-weight: 500;
      color: var(--text3);
      transition: all .18s;
      text-decoration: none;
      cursor: pointer;
    }
    .sb-logout:hover {
      color: var(--red);
      background: var(--red-dim);
    }
    .sb-logout svg {
      width: 17px;
      height: 17px;
    }
    .sb-overlay {
      display: none;
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,.7);
      z-index: 199;
      pointer-events: none !important;
    }
    .sb-overlay.open {
      display: block;
      pointer-events: auto !important;
    }
    .main-area {
      flex: 1;
      margin-left: 0 !important;
      display: flex;
      flex-direction: column;
      min-height: 100vh;
    }
    .topbar {
      display: none !important;
    }
    .tb-left {
      display: flex !important;
      align-items: center !important;
      gap: 14px;
    }
    .tb-hamburger {
      display: none;
      flex-direction: column;
      gap: 4px;
      width: 32px;
      height: 32px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 7px;
      padding: 8px;
      cursor: pointer;
      box-sizing: border-box;
    }
    .tb-hamburger span {
      display: block;
      width: 100%;
      height: 2px;
      background: var(--text2);
      border-radius: 2px;
    }
    .tb-right {
      display: flex !important;
      align-items: center !important;
      gap: 12px;
    }
    .tb-user {
      display: flex !important;
      align-items: center !important;
      gap: 10px;
      padding: 5px 5px 5px 12px;
      background: var(--bg3);
      border: 1px solid var(--border);
      border-radius: 100px;
      cursor: pointer;
      position: relative;
      transition: border-color .18s;
      box-sizing: border-box;
    }
    .tb-user:hover {
      border-color: var(--border2);
    }
    .tb-user-info {
      text-align: right;
    }
    .tb-user-name {
      font-size: .82rem;
      font-weight: 600;
      line-height: 1.2;
    }
    .tb-user-plan {
      font-family: var(--mono);
      font-size: .6rem;
      color: var(--text3);
    }
    .tb-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: linear-gradient(135deg, var(--lime), #44ff88);
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 800;
      font-size: .88rem;
      color: #0a0a0a;
      overflow: hidden;
      flex-shrink: 0;
      border: 1.5px solid rgba(200, 255, 0, .3);
    }
    .tb-avatar img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .page {
      flex: 1;
      display: flex;
      flex-direction: column;
      min-height: calc(100vh - 60px);
    }
    .page-content {
      flex: 1;
      padding: 28px 28px 48px;
      overflow-y: auto;
      box-sizing: border-box;
    }
    
    /* ── MOBILE RESPONSIVENESS OVERRIDES ── */
    @media(max-width:900px) {
      .main-area {
        margin-left: 0 !important;
      }
      .sidebar {
        transform: translateX(-100%);
      }
      .sidebar.open {
        transform: translateX(0);
      }
      .tb-hamburger {
        display: flex !important;
      }
      .tb-search {
        display: none !important;
      }
    }

    /* ── BREADCRUMB & GREET ── */
    .tb-breadcrumb {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: .82rem;
      color: var(--text3);
      font-family: var(--mono);
    }
    .tb-breadcrumb .sep {
      color: var(--border2);
    }
    .tb-breadcrumb .current {
      color: var(--text2);
    }
    .tb-greet {
      font-size: .95rem;
      font-weight: 700;
      white-space: nowrap;
    }
    .tb-greet span {
      color: var(--lime);
    }
    .tb-date {
      font-family: var(--mono);
      font-size: .6rem;
      color: var(--text3);
      margin-top: 1px;
    }

    /* ── SPOTLIGHT SEARCH RESULTS PANEL ── */
    .tb-search {
      position: relative;
    }
    .tb-search-results {
      position: absolute;
      top: calc(100% + 8px);
      left: 0;
      right: 0;
      background: var(--bg2) !important;
      border: 1px solid var(--border) !important;
      border-radius: 12px;
      box-shadow: var(--shadow-lg) !important;
      max-height: 380px;
      overflow-y: auto;
      z-index: 9999;
      display: none;
      flex-direction: column;
      padding: 8px;
      gap: 4px;
    }
    .tb-search-results.open {
      display: flex;
    }
    .tb-search-group {
      font-family: var(--mono);
      font-size: 0.6rem;
      text-transform: uppercase;
      letter-spacing: 0.1em;
      color: var(--text3);
      padding: 6px 10px 2px;
      text-align: left;
    }
    .tb-search-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      border-radius: 8px;
      font-size: 0.8rem;
      color: var(--text2) !important;
      cursor: pointer;
      transition: all 0.15s;
      text-align: left;
      text-decoration: none !important;
    }
    .tb-search-item:hover, .tb-search-item.selected {
      background: var(--bg3) !important;
      color: var(--lime) !important;
    }
    .tb-search-item .title {
      font-weight: 600;
    }
    .tb-search-item .desc {
      font-size: 0.72rem;
      color: var(--text3);
      margin-left: 8px;
    }
    .tb-search-item .badge {
      font-family: var(--mono);
      font-size: 0.58rem;
      padding: 2px 6px;
      border-radius: 4px;
      background: var(--lime-dim);
      color: var(--lime);
      border: 1px solid var(--lime-glow);
    }
    .tb-search-empty {
      padding: 12px;
      text-align: center;
      font-size: 0.8rem;
      color: var(--text3);
    }

    /* ── SETTINGS PAGE TAB SWITCHER ── */
    .cm-settings-tabs {
      display: flex;
      gap: 8px;
      margin-bottom: 24px;
      border-bottom: 1px solid var(--border);
      padding-bottom: 12px;
    }
    .cm-settings-tab-btn {
      padding: 10px 20px;
      border-radius: 8px;
      font-family: var(--mono);
      font-size: 0.78rem;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--text2);
      border: 1px solid transparent;
      transition: all 0.2s;
    }
    .cm-settings-tab-btn:hover {
      color: var(--text);
      background: var(--bg3);
    }
    .cm-settings-tab-btn.active {
      color: var(--lime) !important;
      background: var(--lime-dim) !important;
      border-color: var(--lime-glow) !important;
    }
    
    /* Avatar selection grid */
    .avatar-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(68px, 1fr));
      gap: 12px;
      margin-top: 10px;
    }
    .avatar-option {
      aspect-ratio: 1;
      border-radius: 12px;
      border: 2px solid var(--border);
      background: var(--bg3);
      cursor: pointer;
      overflow: hidden;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      padding: 4px;
    }
    .avatar-option:hover {
      transform: scale(1.05);
      border-color: var(--border2);
    }
    .avatar-option.selected {
      border-color: var(--lime) !important;
      background: var(--lime-dim) !important;
      box-shadow: 0 0 12px var(--lime-glow);
    }
    .avatar-option svg, .avatar-option img {
      width: 100%;
      height: 100%;
      object-fit: contain;
    }

    /* Pinned tools badges */
    .pin-badge {
      cursor: pointer;
      font-size: 1rem;
      transition: transform 0.15s;
    }
    .pin-badge:hover {
      transform: scale(1.2);
    }
  `;
  document.head.appendChild(style);

  // Toggle Theme Action with global persistent storage support
  function toggleThemeAction() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('cypr_theme', newTheme);
    showToast(newTheme === 'dark' ? 'Theme switched to Dark Mode successfully.' : 'Theme switched to Light Mode successfully.');
  }


  // Multi-tab Session Expiration & Logout Synchronization
  window.addEventListener('storage', function(e) {
    if (['cm_session_token', 'userId', 'cypr_user_id'].includes(e.key) && !e.newValue) {
      if (window.CYPR_AUTH) window.CYPR_AUTH.clearSession();
      const protectedPages = ['home.html', 'dashboard.html', 'profile.html', 'settings.html', 'activity-logs.html', 'admin.html', 'malwareanalysis.html', 'url-check.html', 'password-check.html'];
      const pageName = window.location.pathname.substring(window.location.pathname.lastIndexOf('/') + 1);
      if (protectedPages.includes(pageName)) {
        window.location.href = 'login.html?session_expired=true';
      } else {
        window.location.reload();
      }
    }
  });

  function readUserId() {
    if (window.CYPR_AUTH && !window.CYPR_AUTH.validateSession()) {
      return null;
    }
    const params = new URLSearchParams(window.location.search);
    return params.get('id') ||
           sessionStorage.getItem('userId') ||
           localStorage.getItem('userId') ||
           sessionStorage.getItem('cypr_user_id') ||
           localStorage.getItem('cypr_user_id') ||
           sessionStorage.getItem('cm_session_token') ||
           localStorage.getItem('cm_session_token');
  }

  function creditValue(profile) {
    return profile?.credits ?? profile?.dailyCredits ?? profile?.remainingCredits ?? profile?.creditBalance ?? profile?.creditsLeft;
  }

  // Check if link is active
  function isActive(page) {
    return window.location.pathname.endsWith(page) ? 'active' : '';
  }

  // Handle Logout
  function handleSignOut(e) {
    if (e) e.preventDefault();
    if (window.CYPR_AUTH) {
      window.CYPR_AUTH.clearSession();
    } else {
      ['userId', 'cypr_user_id', 'userName', 'userEmail',
        'cm_user_name', 'cm_user_email', 'cm_user_initials', 'cm_user_avatar',
        'cm_user_credits', 'cm_user_subscription', 'cm_user_score', 'cypr_notifications',
        'cm_session_created_at', 'cm_last_activity', 'cm_remember_me'
      ].forEach(k => { localStorage.removeItem(k); sessionStorage.removeItem(k); });
    }
    showToast("🔒 Logged out securely. Stay safe!");
    setTimeout(() => {
      window.location.href = 'index.html?logout=true';
    }, 1000);
  }

  // Brand logo helper (preserves authentication page branding layout)
  function enhanceLogo() {
    // 1. Rebrand page titles
    if (document.title && document.title.includes('CYPR Tech')) {
      document.title = document.title.replace(/CYPR Tech/g, 'CYPR Tech');
    }

    // 2. Rebrand text copy in body
    const replaceText = (el) => {
      if (el.nodeType === Node.TEXT_NODE) {
        if (el.nodeValue.includes('CYPR Tech')) {
          el.nodeValue = el.nodeValue.replace(/CYPR Tech/g, 'CYPR');
        }
      } else {
        // Skip script and style tags
        if (el.tagName !== 'SCRIPT' && el.tagName !== 'STYLE') {
          el.childNodes.forEach(replaceText);
        }
      }
    };

    const mainArea = document.querySelector('.main-area') || document.body;
    if (mainArea) {
      replaceText(mainArea);
    }

    // 3. Define the premium, futuristic reactive SVG logo component for "CYPR" (used in footer)
    const logoSvg = `
      <svg class="cypr-logo" viewBox="0 0 100 32" xmlns="http://www.w3.org/2000/svg" style="height: 28px; width: auto; overflow: visible; display: inline-block; vertical-align: middle;">
        <!-- Futuristic Geometric Icon Prefix matching brand banner -->
        <polygon points="12,4 4,16 12,28 20,16" fill="#e05a00" style="transition: fill 0.25s ease; filter: drop-shadow(0 0 3px var(--logo-glow-color));" />
        <polygon points="12,6.5 6,16 12,25.5 18,16" fill="var(--text)" style="transition: fill 0.25s ease;" />
        <polygon points="12,8.5 8,16 12,23.5 16,16" fill="var(--bg)" style="transition: fill 0.25s ease;" />
        <!-- CYPR Futuristic Text -->
        <text x="28" y="22" font-family="'Orbitron', 'Outfit', sans-serif" font-weight="900" font-size="16" letter-spacing="1" fill="var(--text)" style="transition: fill 0.25s ease; filter: drop-shadow(0 0 4px var(--logo-glow-color));">CYPR</text>
      </svg>
    `;

    // 4. Inject logo SVG into all branding classes
    const logoElements = document.querySelectorAll('.nav-logo, .logo, .auth-brand, .sb-logo, .footer-logo, .cm-nav-logo');
    logoElements.forEach((el) => {
      if (el.classList.contains('footer-logo')) {
        el.innerHTML = logoSvg;
      } else {
        el.innerHTML = `<span style="font-family: 'Orbitron', 'Outfit', sans-serif; font-weight: 900; font-size: 20px; letter-spacing: 0.5px; color: var(--text); transition: color 0.25s ease; display: inline-block; vertical-align: middle;">CYPR</span>`;
      }

      // Clean up classes/structure that are obsolete
      el.className = el.className.replace(/\b(has-logo)\b/g, '');
      if (el.tagName === 'A') {
        el.href = readUserId() ? 'home.html' : 'index.html';
      }
    });
  }

  // Dynamic public header implementation (GitHub-Style Two-Tier Navbar)
  async function enhancePublicHeader() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const forceGuestHeader = ['terms.html', 'privacy.html'].some(page => currentPage.includes(page));

    // Check if we already injected our header wrapper
    let headerContainer = document.querySelector('.cm-header-container');
    if (headerContainer) return;

    // Build the dynamic header wrapper
    headerContainer = document.createElement('div');
    headerContainer.className = 'cm-header-container scrolled';

    // ── Tier 1: Control Bar ──
    const topTier = document.createElement('div');
    topTier.className = 'cm-top-tier';

    // Left Identity
    const leftGroup = document.createElement('div');
    leftGroup.className = 'cm-left-group';

    // Hamburger Mobile Button (created here, to be appended to bottomTier in Tier 2 later)
    const hamBtn = document.createElement('button');
    hamBtn.className = 'cm-hamburger-btn';
    hamBtn.setAttribute('aria-label', 'Toggle Navigation');
    hamBtn.innerHTML = '<span></span><span></span><span></span>';

    // Brand logo link
    const logoLink = document.createElement('a');
    logoLink.href = (readUserId() && !forceGuestHeader) ? 'home.html' : 'index.html';
    logoLink.className = 'cm-nav-logo';
    logoLink.innerHTML = `
      <div class="cm-logo-slot"><img src="assets/favicon.png" alt="CYPR" onerror="this.style.display='none'"></div>
      <span style="font:800 1.05rem var(--font); letter-spacing:-0.03em; color:var(--text);">CYPR</span>
    `;
    leftGroup.appendChild(logoLink);
    topTier.appendChild(leftGroup);

    // Center Search box — hidden on index.html for non-logged-in users, shown everywhere else
    const isIndexPage = currentPage === 'index.html' || currentPage === '';
    const isLoggedIn = !!readUserId();
    if (!forceGuestHeader && !(isIndexPage && !isLoggedIn)) {
      const searchContainer = document.createElement('div');
      searchContainer.className = 'cm-nav-search-container';
      const isMobile = window.innerWidth <= 580;
      searchContainer.innerHTML = `
        <span class="cm-nav-search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
        </span>
        <input id="searchBox" placeholder="${isMobile ? 'Search...' : 'Type / to search...'}" autocomplete="off">
        <div class="cm-nav-search-kbd">/</div>
      `;
      topTier.appendChild(searchContainer);

      window.addEventListener('resize', () => {
        const sb = document.getElementById('searchBox');
        if (sb) {
          sb.placeholder = window.innerWidth <= 580 ? 'Search...' : 'Type / to search...';
        }
      });
    }

    // Right Actions Block
    const rightGroup = document.createElement('div');
    rightGroup.className = 'cm-right-group';
    topTier.appendChild(rightGroup);

    headerContainer.appendChild(topTier);

    // ── Tier 2: Tabs Sub-Navigation Bar ──
    const bottomTier = document.createElement('div');
    bottomTier.className = 'cm-bottom-tier';

    const userId = forceGuestHeader ? null : readUserId();
    const settingsTabHtml = userId ? `
      <a href="profile.html" class="cm-nav-tab ${isActive('profile.html')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
        Profile & Settings
      </a>
    ` : '';

    const mobileSettingsLinkHtml = userId ? `<a href="settings.html" class="${isActive('settings.html')}">Settings</a>` : '';
    const userEmail = (window.CYPR_AUTH ? window.CYPR_AUTH.getItem('cm_user_email') : localStorage.getItem('cm_user_email')) || '';
    const isAdmin = window.CYPR_AUTH ? window.CYPR_AUTH.isAdmin() : (userEmail === 'admin@cypr.local');
    const mobileAdminLinkHtml = (userId && isAdmin) ? `<a href="admin.html" class="${isActive('admin.html')}" style="color:var(--accent);font-weight:600;">Admin Panel</a>` : '';

    const homeTabHtml = userId ? `
      <a href="home.html" class="cm-nav-tab ${isActive('home.html')}"> 
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
          <polyline points="9 22 9 12 15 12 15 22"/>
      </svg>
      Home 
      </a>
    ` : '';

    const activityTabHtml = userId ? `
      <a href="activity-logs.html" class="cm-nav-tab ${isActive('activity-logs.html')}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 1 0 3-6.7"/>
        <path d="M3 3v6h6"/>
        <path d="M12 7v5l3 3"/>
    </svg>
    Activity
      </a>
    ` : '';

    const navTabs = document.createElement('div');
    navTabs.className = 'cm-nav-tabs';
    navTabs.innerHTML = `
      ${homeTabHtml}
      <a href="tools.html" class="cm-nav-tab ${isActive('tools.html')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
        Tools
      </a>
      ${activityTabHtml}
      <a href="pricing.html" class="cm-nav-tab ${isActive('pricing.html')}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
        <path d="M6 15h4"/>
    </svg>
    Pricing
      </a>
      <a href="cyber-news.html" class="cm-nav-tab ${isActive('cyber-news.html')}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 11a9 9 0 0 1 9 9"/>
        <path d="M4 4a16 16 0 0 1 16 16"/>
        <circle cx="5" cy="19" r="1"/>
    </svg>
    News
</a>
      <a href="aboutus.html" class="cm-nav-tab ${isActive('aboutus.html')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4m0-4h.01"/></svg>
        About Us
      </a>
      <a href="contactus.html" class="cm-nav-tab ${isActive('contactus.html')}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        Contact
      </a>
      ${settingsTabHtml}
    `;
    bottomTier.appendChild(navTabs);
    bottomTier.appendChild(hamBtn);
    headerContainer.appendChild(bottomTier);

    // Swap and hide static navbar or prepend to body
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.style.display = 'none';
      navbar.parentNode.insertBefore(headerContainer, navbar);
    } else {
      document.body.insertBefore(headerContainer, document.body.firstChild);
    }

    // Apply offset margin to the page layout so that content starts below the 90px header
    document.body.style.paddingTop = '92px';

    // Build Mobile Drawer
    let drawer = document.querySelector('.cm-mobile-drawer');
    if (!drawer) {
      drawer = document.createElement('div');
      drawer.className = 'cm-mobile-drawer';
      document.body.appendChild(drawer);
    }
    drawer.innerHTML = `
      <div class="cm-mobile-links">
        ${userId ? `<a href="home.html" class="${isActive('home.html')}">Home</a>` : ''}
        <a href="tools.html" class="${isActive('tools.html')}">Tools</a>
        ${userId ? `<a href="activity-logs.html" class="${isActive('activity-logs.html')}">Activity</a>` : ''}
        <a href="pricing.html" class="${isActive('pricing.html')}">Pricing</a>
        <a href="cyber-news.html" class="${isActive('cyber-news.html')}">Cyber News</a>
        <a href="aboutus.html" class="${isActive('aboutus.html')}">About Us</a>
        <a href="contactus.html" class="${isActive('contactus.html')}">Contact</a>
        ${mobileAdminLinkHtml}
        ${mobileSettingsLinkHtml}
      </div>
      <div class="cm-mobile-actions"></div>
    `;

    const mobActions = drawer.querySelector('.cm-mobile-actions');

    // Toggle drawer event
    hamBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      hamBtn.classList.toggle('open');
      drawer.classList.toggle('open');
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!headerContainer.contains(e.target) && !drawer.contains(e.target)) {
        hamBtn.classList.remove('open');
        drawer.classList.remove('open');
      }
    });

    // Setup global keystroke listener to trigger focus on Searchbox
    document.addEventListener('keydown', (e) => {
      const searchBox = document.getElementById('searchBox');
      if (!searchBox) return;
      const activeTag = (document.activeElement ? document.activeElement.tagName : '').toUpperCase();
      const targetTag = (e.target ? e.target.tagName : '').toUpperCase();
      if (['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(activeTag) || ['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(targetTag) || (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }
      if (e.key === '/' && document.activeElement !== searchBox) {
        e.preventDefault();
        searchBox.focus();
        searchBox.select();
      }
    });

    // Inject dynamic Theme Toggle into top tier
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'cm-theme-toggle';
    toggleBtn.setAttribute('aria-label', 'Toggle Theme');
    toggleBtn.type = 'button';
    toggleBtn.innerHTML = `
      <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
      <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
    `;
    toggleBtn.addEventListener('click', toggleThemeAction);

    if (!userId) {
      // Guest state
      rightGroup.innerHTML = `
        <a href="login.html" class="cm-btn-ghost">Sign In</a>
        <a href="signup.html" class="cm-btn-accent">Get Started</a>
      `;
      rightGroup.appendChild(toggleBtn);
      rightGroup.appendChild(hamBtn);

      mobActions.innerHTML = `
        <a href="login.html" class="cm-btn-ghost" style="width:100%;margin-bottom:8px;">Sign In</a>
        <a href="signup.html" class="cm-btn-accent" style="width:100%">Get Started</a>
      `;

      const mobToggleBtn = document.createElement('button');
      mobToggleBtn.className = 'cm-theme-toggle';
      mobToggleBtn.setAttribute('aria-label', 'Toggle Theme');
      mobToggleBtn.type = 'button';
      mobToggleBtn.innerHTML = toggleBtn.innerHTML;
      mobToggleBtn.addEventListener('click', toggleThemeAction);
      mobActions.appendChild(mobToggleBtn);
    } else {
      // Logged in state
      rightGroup.innerHTML = `
        <!-- Plus Dropdown -->
        <div class="cm-plus-dropdown">
          <button class="cm-plus-trigger" id="plusDropdownTrigger" title="Quick Scan">+</button>
          <div class="cm-plus-menu" id="plusDropdownMenu">
            <div class="cm-plus-header">Quick Analysis</div>
            <a href="url-check.html" class="cm-plus-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              Scan URL Phishing
            </a>
            <a href="password-check.html" class="cm-plus-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              Test Password Strength
            </a>
            <a href="malwareanalysis.html" class="cm-plus-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              Analyze Malware File
            </a>
          </div>
        </div>

        <!-- Book Resources Link -->
        <a href="cyber-news.html" class="cm-icon-btn" title="Advisories & News">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
        </a>

        <!-- Alerts Bell -->
        <button class="cm-icon-btn tb-bell" id="alertsBellTrigger" title="No Alerts">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>
          <div class="cm-icon-badge tb-bell-badge"></div>
        </button>

        <span class="cm-credit-pill">Credits: ...</span>
        <a href="dashboard.html" class="cm-btn-accent">Dashboard</a>

        <!-- User Profile Dropdown -->
<div class="cm-user-menu">
  <div class="cm-user-trigger">
    <div class="cm-avatar-small">?</div>
  </div>

  <div class="cm-dropdown-menu">

    <!-- Profile Header -->
    <a href="profile.html" class="cm-dropdown-header" style="text-decoration:none;">
      <span class="name">Loading Profile...</span>
      <span class="email">...</span>
    </a>

    <div class="cm-dropdown-divider"></div>

    <a href="profile.html" class="cm-dropdown-item active-profile-item" style="font-weight:700;color:var(--accent);">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
      <span>My Profile</span>
    </a>

    <!-- Main -->
    <a href="dashboard.html" class="cm-dropdown-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1.5"/>
        <rect x="14" y="3" width="7" height="5" rx="1.5"/>
        <rect x="14" y="12" width="7" height="9" rx="1.5"/>
        <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      </svg>
      <span>Dashboard</span>
    </a>

    <a href="activity-logs.html" class="cm-dropdown-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12a9 9 0 1 0 3-6.7"/>
        <path d="M3 3v6h6"/>
        <path d="M12 7v5l3 3"/>
      </svg>
      <span>Activity</span>
    </a>

    <a href="pricing.html" class="cm-dropdown-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="2" y="5" width="20" height="14" rx="2"/>
        <path d="M2 10h20"/>
        <path d="M6 15h4"/>
      </svg>
      <span>Billing & Credits</span>
    </a>

    ${isAdmin ? `
    <a href="admin.html" class="cm-dropdown-item admin-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/>
        <path d="M9 12l2 2 4-4"/>
      </svg>
      <span>Admin Panel</span>
    </a>
    ` : ''}

    <div class="cm-dropdown-divider"></div>

    <!-- Settings -->
    <a href="settings.html" class="cm-dropdown-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="3"/>
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82A1.65 1.65 0 0 0 3.09 13H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82A1.65 1.65 0 0 0 20.91 11H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
      </svg>
      <span>Settings</span>
    </a>

    <a href="contactus.html" class="cm-dropdown-item">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M9 9h.01"/>
        <path d="M15 9h.01"/>
        <path d="M8 13a5 5 0 0 1 8 0"/>
      </svg>
      <span>Help & Support</span>
    </a>

    <div class="cm-dropdown-divider"></div>

    <!-- Logout -->
    <div class="cm-dropdown-item logout">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        <path d="M16 17l5-5-5-5"/>
        <path d="M21 12H9"/>
      </svg>
      <span>Sign Out</span>
    </div>

  </div>
</div>
        </div>
      `;

      rightGroup.insertBefore(toggleBtn, rightGroup.querySelector('.cm-credit-pill'));

      mobActions.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;padding:12px;background:rgba(255,255,255,0.02);border-radius:100px;border:1px solid rgba(255,255,255,0.06);margin-bottom:8px;">
          <span class="cm-credit-pill" style="min-height:30px">Credits: ...</span>
          <span style="font-family:'JetBrains Mono',monospace;font-size:0.65rem;color:var(--text-muted);text-transform:uppercase;margin-right:8px;">Logged In</span>
        </div>
        <a href="dashboard.html" class="cm-btn-accent" style="width:100%;margin-bottom:8px;">Dashboard</a>
        ${isAdmin ? '<a href="admin.html" class="cm-btn-ghost" style="width:100%;margin-bottom:8px;color:var(--accent);border-color:rgba(249,115,22,0.3)">🔑 Admin Panel</a>' : ''}
        <a href="settings.html" class="cm-btn-ghost" style="width:100%;margin-bottom:8px;">Settings</a>
        <a href="#" class="cm-btn-ghost logout" style="width:100%;color:#ff5555;border-color:rgba(255,85,85,0.2)">🔒 Sign Out</a>
      `;

      const mobToggleBtn = document.createElement('button');
      mobToggleBtn.className = 'cm-theme-toggle';
      mobToggleBtn.setAttribute('aria-label', 'Toggle Theme');
      mobToggleBtn.type = 'button';
      mobToggleBtn.innerHTML = toggleBtn.innerHTML;
      mobToggleBtn.addEventListener('click', toggleThemeAction);
      mobActions.appendChild(mobToggleBtn);

      // Plus dropdown trigger binding
      const plusTrigger = rightGroup.querySelector('#plusDropdownTrigger');
      const plusMenu = rightGroup.querySelector('#plusDropdownMenu');
      if (plusTrigger && plusMenu) {
        plusTrigger.addEventListener('click', (e) => {
          e.stopPropagation();
          plusMenu.classList.toggle('open');
        });
        document.addEventListener('click', () => plusMenu.classList.remove('open'));
      }

      // Alerts bell integrated with notifications.js

      // User profile trigger dropdown binding
      const userMenuEl = rightGroup.querySelector('.cm-user-menu');
      const trigger = rightGroup.querySelector('.cm-user-trigger');
      if (trigger && userMenuEl) {
        trigger.addEventListener('click', (e) => {
          e.stopPropagation();
          userMenuEl.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
          if (!userMenuEl.contains(e.target)) {
            userMenuEl.classList.remove('active');
          }
        });
      }

      // Logout triggers
      [rightGroup, mobActions].forEach(container => {
        const loBtn = container.querySelector('.logout');
        if (loBtn) loBtn.addEventListener('click', handleSignOut);
      });

      // Load Profile & credits dynamically
      try {
        const response = await fetch(`${API_BASE}/api/user/me/profile`, {
          headers: {
            'Authorization': 'Bearer ' + localStorage.getItem('cm_session_token')
          }
        });
        if (response.ok) {
          const d = await response.json();
          const name = d.name || 'User';
          const email = d.email || 'user@example.com';
          const init = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
          const credits = creditValue(d);

          localStorage.setItem('cm_user_name', name);
          localStorage.setItem('cm_user_email', email);
          localStorage.setItem('cm_user_initials', init);
          localStorage.setItem('cm_user_credits', credits == null ? 'Active' : credits);
          const avatarUrl = d.avatarSrc || d.profilePicUrl || '';
          if (avatarUrl) {
            localStorage.setItem('cm_user_avatar', avatarUrl);
          } else {
            localStorage.removeItem('cm_user_avatar');
          }
          localStorage.setItem('cm_user_subscription', d.subscriptionType || 'FREE');

          // Update header pills
          const pills = document.querySelectorAll('.cm-credit-pill');
          pills.forEach(pill => {
            pill.textContent = credits == null ? 'Credits: Active' : `Credits: ${credits}`;
            pill.href = 'pricing.html';
            if (credits !== null && credits <= 5) {
              pill.classList.add('low');
            }
          });

          // Update profile dropdown elements
          const nameEl = rightGroup.querySelector('.cm-dropdown-header .name');
          const emailEl = rightGroup.querySelector('.cm-dropdown-header .email');
          const avatarEl = rightGroup.querySelector('.cm-avatar-small');

          if (nameEl) nameEl.textContent = name;
          if (emailEl) emailEl.textContent = email;
          const avatarUrlForHeader = d.avatarSrc || d.profilePicUrl || '';
          if (avatarEl) {
            if (avatarUrlForHeader) {
              avatarEl.innerHTML = `<img src="${avatarUrlForHeader}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
            } else {
              avatarEl.textContent = init;
            }
          }
        }
      } catch (err) {
        console.warn("Public Header Profile Load Fail:", err);
        const pills = document.querySelectorAll('.cm-credit-pill');
        pills.forEach(p => p.textContent = 'Credits: --');
      }

      // Explicit Mobile & Desktop Click/Tap Handler for User Profile Avatar Dropdown
      const userMenu = rightGroup.querySelector('.cm-user-menu');
      const userTrigger = rightGroup.querySelector('.cm-user-trigger');
      if (userMenu && userTrigger) {
        let lastUserMenuToggle = 0;
        const toggleDropdown = (e) => {
          const now = Date.now();
          if (now - lastUserMenuToggle < 300) {
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
            return;
          }
          lastUserMenuToggle = now;
          if (e.cancelable) e.preventDefault();
          e.stopPropagation();
          userMenu.classList.toggle('active');
        };

        userTrigger.addEventListener('click', toggleDropdown);
        userTrigger.addEventListener('touchend', toggleDropdown);

        document.addEventListener('click', (e) => {
          if (!userMenu.contains(e.target)) {
            userMenu.classList.remove('active');
          }
        });

        document.addEventListener('touchend', (e) => {
          if (!userMenu.contains(e.target)) {
            userMenu.classList.remove('active');
          }
        });
      }

      // Logout handler
      const logoutBtns = rightGroup.querySelectorAll('.logout');
      logoutBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
          e.preventDefault();
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = 'login.html';
        });
      });
    }

    // Set up search box spotlight hooks inside navbar
    setupSpotlightSearch();

    // Scroll state sync for header styling over hero section
    const hasHeroVideo = document.querySelector('.hero-video-container') !== null;
    if (hasHeroVideo) {
      document.body.classList.add('has-hero-video');
      const handleScroll = () => {
        if (window.scrollY > 50) {
          headerContainer.classList.add('scrolled');
        } else {
          headerContainer.classList.remove('scrolled');
        }
      };
      window.addEventListener('scroll', handleScroll);
      handleScroll();
    } else {
      headerContainer.classList.add('scrolled');
    }
  }

  // Dynamic premium footer implementation
  function enhancePublicFooter() {
    let footerEl = document.querySelector('.site-footer') || document.querySelector('.footer') || document.querySelector('footer');
    if (!footerEl) {
      footerEl = document.createElement('footer');
      footerEl.className = 'site-footer';
      const mainArea = document.querySelector('.main-area') || document.body;
      mainArea.appendChild(footerEl);
    } else if (document.querySelector('.cm-footer-cols')) {
      return;
    }

    // Define SVGs for socials
    const githubLogo = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>`;
    const twitterLogo = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`;
    const linkedinLogo = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>`;
    const mailLogo = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`;

    const container = document.createElement('div');
    container.style.width = '100%';

    container.innerHTML = `
      <!-- Top Row: Logo & Socials -->
      <div class="cm-footer-top-row">
        <div class="cm-footer-logo-desc">
          <div class="footer-logo">
            <svg class="cypr-logo" viewBox="0 0 100 32" xmlns="http://www.w3.org/2000/svg" style="height: 52px; width: auto; overflow: visible; display: inline-block; vertical-align: middle;">
              <!-- Futuristic Geometric Icon Prefix matching brand banner -->
              <polygon points="12,4 4,16 12,28 20,16" fill="#e05a00" style="transition: fill 0.25s ease; filter: drop-shadow(0 0 3px var(--logo-glow-color));" />
              <polygon points="12,6.5 6,16 12,25.5 18,16" fill="var(--text)" style="transition: fill 0.25s ease;" />
              <polygon points="12,8.5 8,16 12,23.5 16,16" fill="var(--bg)" style="transition: fill 0.25s ease;" />
              <!-- CYPR Futuristic Text -->
              <text x="28" y="22" font-family="'Orbitron', 'Outfit', sans-serif" font-weight="900" font-size="16" letter-spacing="1" fill="var(--text)" style="transition: fill 0.25s ease; filter: drop-shadow(0 0 4px var(--logo-glow-color));">CYPR</text>
            </svg>
          </div>
          <p>Enterprise-grade cybersecurity protection for organizations that refuse to compromise on digital safety.</p>
        </div>
        <div class="cm-footer-socials">
          <a class="cm-footer-social-btn" href="https://github.com/iamvineetupadhyay/CYPR-TECH" target="_blank" aria-label="GitHub">
            ${githubLogo}
          </a>
          <a class="cm-footer-social-btn" href="https://twitter.com" target="_blank" aria-label="Twitter">
            ${twitterLogo}
          </a>
          <a class="cm-footer-social-btn" href="https://linkedin.com" target="_blank" aria-label="LinkedIn">
            ${linkedinLogo}
          </a>
          <a class="cm-footer-social-btn" href="mailto:support@cypr.local" aria-label="Email">
            ${mailLogo}
          </a>
        </div>
      </div>

      <!-- Divider Line -->
      <hr class="cm-footer-divider">

      <!-- Column Links -->
      <div class="cm-footer-cols">
        <!-- Product -->
        <div class="cm-footer-col">
          <h3>Product</h3>
          <div class="cm-footer-links">
            <a href="tools.html">Platform</a>
            <a href="cyber-news.html">Threat Intel</a>
            <a href="malwareanalysis.html">Cloud Armor</a>
            <a href="signup.html">API Access</a>
            <a href="pricing.html">Pricing</a>
          </div>
        </div>

        <!-- Company -->
        <div class="cm-footer-col">
          <h3>Company</h3>
          <div class="cm-footer-links">
            <a href="aboutus.html">About</a>
            <a href="#">Careers</a>
            <a href="cyber-news.html">Blog</a>
            <a href="#">Press Kit</a>
            <a href="contactus.html">Contact</a>
          </div>
        </div>

        <!-- Resources -->
        <div class="cm-footer-col">
          <h3>Resources</h3>
          <div class="cm-footer-links">
            <a href="#">Documentation</a>
            <a href="#">Security Guides</a>
            <a href="activity-logs.html">Status Page</a>
            <a href="#">Community</a>
            <a href="#">Changelog</a>
          </div>
        </div>

        <!-- Legal -->
        <div class="cm-footer-col">
          <h3>Legal</h3>
          <div class="cm-footer-links">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Service</a>
            <a href="#">Cookie Policy</a>
            <a href="#">GDPR</a>
            <a href="#">SOC 2</a>
          </div>
        </div>
      </div>

      <!-- Bottom copyright row -->
      <div class="cm-footer-bottom-row">
        <div class="cm-footer-copy">© 2026 CYPR Technologies. All rights reserved.</div>
        <div class="cm-footer-precision">Built with precision. Protected by design.</div>
      </div>

      <!-- Giant subtle watermark -->
      <div class="cm-footer-watermark">CYPR</div>
    `;

    footerEl.innerHTML = '';
    footerEl.className = 'site-footer';
    footerEl.appendChild(container);
  }

  // Helper: Sync VirusTotal scan mode toggle with topbar engine indicator
  function syncScannerPill() {
    const toggle = document.getElementById('scanModeToggle');
    if (!toggle) return;

    const topbar = document.querySelector('.topbar');
    if (!topbar) return;

    let enginePill = topbar.querySelector('#enginePill');
    if (!enginePill) {
      enginePill = document.createElement('div');
      enginePill.id = 'enginePill';
      enginePill.className = 'cm-promo-pill';
      enginePill.style.marginRight = '12px';
      enginePill.style.animation = 'none';
      enginePill.style.cursor = 'default';
      const tbRight = topbar.querySelector('.tb-right');
      if (tbRight) {
        tbRight.insertBefore(enginePill, tbRight.firstChild);
      }
    }

    function updatePill() {
      if (toggle.checked) {
        enginePill.textContent = '🚀 Powered by VirusTotal';
        enginePill.style.color = '#f97316';
        enginePill.style.borderColor = 'rgba(249, 115, 22, 0.4)';
        enginePill.style.background = 'rgba(249, 115, 22, 0.08)';
      } else {
        enginePill.textContent = '⚡ Powered by VAJRA';
        enginePill.style.color = 'var(--lime)';
        enginePill.style.borderColor = 'var(--lime-glow)';
        enginePill.style.background = 'var(--lime-dim)';
      }
    }

    toggle.addEventListener('change', updatePill);
    updatePill();
  }

  // Spotlight Search Logic
  let cachedActivities = [];
  async function loadSearchActivities(userId) {
    if (!userId) return;
    try {
      const response = await fetch(`${API_BASE}/api/user/me/activity`, {
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem('cm_session_token')
        }
      });
      if (response.ok) {
        cachedActivities = await response.json();
      }
    } catch (err) {
      console.warn("Failed to load search activities:", err);
    }
  }

  function setupSpotlightSearch() {
    const searchBox = document.getElementById('searchBox');
    if (!searchBox) return;

    let resultsPanel = searchBox.parentNode.querySelector('.tb-search-results');
    if (!resultsPanel) {
      resultsPanel = document.createElement('div');
      resultsPanel.className = 'tb-search-results';
      searchBox.parentNode.appendChild(resultsPanel);
    }

    const userId = readUserId();
    loadSearchActivities(userId);

    document.addEventListener('keydown', (e) => {
      const activeTag = (document.activeElement ? document.activeElement.tagName : '').toUpperCase();
      const targetTag = (e.target ? e.target.tagName : '').toUpperCase();
      if (['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(activeTag) || ['INPUT', 'TEXTAREA', 'SELECT', 'OPTION'].includes(targetTag) || (document.activeElement && document.activeElement.isContentEditable)) {
        return;
      }
      if ((e.key === '/' && document.activeElement !== searchBox) ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        searchBox.focus();
        searchBox.select();
      }
    });

    searchBox.addEventListener('focus', () => {
      renderSearchResults(searchBox.value);
    });

    searchBox.addEventListener('input', () => {
      renderSearchResults(searchBox.value);
    });

    document.addEventListener('click', (e) => {
      if (!searchBox.parentNode.contains(e.target)) {
        resultsPanel.classList.remove('open');
      }
    });

    searchBox.addEventListener('keydown', (e) => {
      const items = Array.from(resultsPanel.querySelectorAll('.tb-search-item'));
      if (items.length === 0) return;

      const selectedIndex = items.findIndex(item => item.classList.contains('selected'));

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (selectedIndex >= 0) items[selectedIndex].classList.remove('selected');
        const nextIndex = (selectedIndex + 1) % items.length;
        items[nextIndex].classList.add('selected');
        items[nextIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (selectedIndex >= 0) items[selectedIndex].classList.remove('selected');
        const prevIndex = (selectedIndex - 1 + items.length) % items.length;
        items[prevIndex].classList.add('selected');
        items[prevIndex].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (selectedIndex >= 0) {
          items[selectedIndex].click();
        } else {
          items[0].click();
        }
      } else if (e.key === 'Escape') {
        searchBox.blur();
        resultsPanel.classList.remove('open');
      }
    });

    function renderSearchResults(query) {
      const q = query.toLowerCase().trim();
      resultsPanel.innerHTML = '';

      const staticTargets = [
        { title: 'URL Scanner', desc: 'Scan links for phishing/malware', url: 'url-check.html', category: 'Tool' },
        { title: 'Password Check', desc: 'Verify password complexity & strength', url: 'password-check.html', category: 'Tool' },
        { title: 'Malware Scanner', desc: 'Scan files for malware using VAJRA heuristics', url: 'malwareanalysis.html', category: 'Tool' },
        { title: 'Activity Logs', desc: 'View past scans and status history', url: 'activity-logs.html', category: 'Tool' },
        { title: 'Home / Stats', desc: 'Your security dashboard overview', url: 'home.html', category: 'Portal' },
        { title: 'Dashboard Tools', desc: 'Discover and pin widgets', url: 'dashboard.html', category: 'Portal' },
        { title: 'Account Settings', desc: 'Update profile details & avatar', url: 'settings.html', category: 'Settings' },
        { title: 'Support & FAQs', desc: 'Submit help tickets & read FAQs', url: 'settings.html#support', category: 'Settings' },
        { title: 'Cyber News Feed', desc: 'Latest real-time advisory threat news', url: 'cyber-news.html', category: 'Intel' },
        { title: 'Pricing Plans', desc: 'Buy credits and upgrade subscription', url: 'pricing.html', category: 'Billing' },
      ];

      const matches = [];
      staticTargets.forEach(t => {
        if (t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q) || t.category.toLowerCase().includes(q)) {
          matches.push(t);
        }
      });

      cachedActivities.forEach(a => {
        const inputData = a.scannedItem || a.inputData || '';
        const status = a.status || '';
        const type = a.type || 'Scan';
        if (inputData.toLowerCase().includes(q) || status.toLowerCase().includes(q) || type.toLowerCase().includes(q)) {
          matches.push({
            title: inputData.length > 25 ? inputData.slice(0, 25) + '...' : inputData,
            desc: `Status: ${status} (Scanned: ${new Date(a.scannedAt).toLocaleDateString()})`,
            url: type.toLowerCase().includes('pass') ? 'password-check.html' : 'url-check.html',
            category: 'Past Scan'
          });
        }
      });

      if (matches.length === 0) {
        resultsPanel.innerHTML = '<div class="tb-search-empty">No results matching your query.</div>';
      } else {
        const categories = {};
        matches.slice(0, 8).forEach(item => {
          if (!categories[item.category]) categories[item.category] = [];
          categories[item.category].push(item);
        });

        Object.keys(categories).forEach(cat => {
          const groupHeader = document.createElement('div');
          groupHeader.className = 'tb-search-group';
          groupHeader.textContent = cat;
          resultsPanel.appendChild(groupHeader);

          categories[cat].forEach((item, idx) => {
            const row = document.createElement('a');
            row.href = item.url;
            row.className = 'tb-search-item';
            row.innerHTML = `
              <div>
                <span class="title">${item.title}</span>
                <span class="desc">${item.desc}</span>
              </div>
              <span class="badge">${item.category}</span>
            `;
            row.addEventListener('mousedown', (e) => {
              e.preventDefault();
            });
            row.addEventListener('click', () => {
              window.location.href = item.url;
            });
            resultsPanel.appendChild(row);
          });
        });
      }

      resultsPanel.classList.add('open');
    }
  }

  // Dynamic dashboard enhancement (topbar + sidebar)
  async function enhanceDashboardUI() {
    const sidebar = document.querySelector('.sidebar');
    const topbar = document.querySelector('.topbar');
    const userId = readUserId();

    if (!userId) return;

    // 1. Rebuild Sidebar Nav dynamically to include all essential pages and highlight active page
    if (sidebar) {
      const sbNav = sidebar.querySelector('.sb-nav');
      if (sbNav) {
        sbNav.innerHTML = `
          <a class="sb-item ${isActive('home.html')}" href="home.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span>Home</span>
          </a>
          <a class="sb-item ${isActive('dashboard.html')}" href="dashboard.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            <span>Dashboard</span>
          </a>
          <a class="sb-item ${isActive('url-check.html')}" href="url-check.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <span>URL Scanner</span>
          </a>
          <a class="sb-item ${isActive('password-check.html')}" href="password-check.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            <span>Password Check</span>
          </a>
          <a class="sb-item ${isActive('malwareanalysis.html')}" href="malwareanalysis.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Malware Scanner</span>
          </a>
          <a class="sb-item ${isActive('activity-logs.html')}" href="activity-logs.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>
            <span>Activity Logs</span>
          </a>
          <a class="sb-item ${isActive('cyber-news.html')}" href="cyber-news.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="M16 8h2m-2 4h2M6 8h6v8H6z"/></svg>
            <span>News</span>
          </a>
          <a class="sb-item ${isActive('pricing.html')}" href="pricing.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M12 8v8m-4-4h8"/></svg>
            <span>Pricing</span>
          </a>
          <a class="sb-item ${isActive('contactus.html')}" href="contactus.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            <span>Contact Us</span>
          </a>
          <a class="sb-item" href="#" onclick="showToast('Vault — Coming Soon')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>Family Vault</span>
          </a>
        `;
      }

      // Rebuild Sidebar Profile & Bottom Nav cleanly (No credit or name overlap)
      let sbProfile = sidebar.querySelector('.cm-sidebar-profile');
      if (!sbProfile) {
        sbProfile = document.createElement('div');
        sbProfile.className = 'cm-sidebar-profile';
        sbProfile.innerHTML = `
          <div class="cm-sidebar-avatar" id="sbAvatar">?</div>
          <div class="cm-sidebar-info">
            <span class="cm-sidebar-name" id="sbName">User</span>
            <span class="cm-sidebar-score">Safe Score: <span id="sbScore">...</span></span>
          </div>
        `;
        sidebar.insertBefore(sbProfile, sidebar.querySelector('.sb-bottom'));
      }

      const sbBottom = sidebar.querySelector('.sb-bottom');
      if (sbBottom) {
        sbBottom.innerHTML = `
          <a class="sb-item ${isActive('settings.html')}" href="settings.html">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/></svg>
            <span>Settings</span>
          </a>
          <a class="sb-logout" href="#">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
            <span>Secure Log Out</span>
          </a>
        `;
        const logoutBtn = sbBottom.querySelector('.sb-logout');
        if (logoutBtn) {
          logoutBtn.addEventListener('click', handleSignOut);
        }
      }
    }

    // 2. Uniform Topbar Breadcrumbs & Spotlight Search Standardization
    if (topbar) {
      const pageFile = window.location.pathname.split('/').pop() || 'index.html';
      const isMainHomeOrDash = pageFile.includes('home.html') || pageFile.includes('dashboard.html');

      if (!isMainHomeOrDash) {
        const greet = topbar.querySelector('.tb-greet');
        if (greet) greet.style.display = 'none';
        const tbDate = topbar.querySelector('.tb-date');
        if (tbDate) tbDate.style.display = 'none';

        if (!topbar.querySelector('.tb-breadcrumb')) {
          const breadcrumb = document.createElement('div');
          breadcrumb.className = 'tb-breadcrumb';

          let displayTitle = 'Overview';
          if (pageFile.includes('url-check.html')) displayTitle = 'URL Scanner';
          else if (pageFile.includes('password-check.html')) displayTitle = 'Password Check';
          else if (pageFile.includes('malwareanalysis.html')) displayTitle = 'Malware Scanner';
          else if (pageFile.includes('activity-logs.html')) displayTitle = 'Activity Logs';
          else if (pageFile.includes('settings.html')) displayTitle = 'Account Settings';
          else if (pageFile.includes('tools.html')) displayTitle = 'Tools';
          else if (pageFile.includes('pricing.html')) displayTitle = 'Pricing';
          else if (pageFile.includes('cyber-news.html')) displayTitle = 'Cyber News';
          else if (pageFile.includes('aboutus.html')) displayTitle = 'About Us';
          else if (pageFile.includes('contactus.html')) displayTitle = 'Contact Us';

          breadcrumb.innerHTML = `
            <span class="sep">Portal</span>
            <span class="sep">›</span>
            <span class="current">${displayTitle}</span>
          `;
          const tbLeft = topbar.querySelector('.tb-left');
          if (tbLeft) {
            tbLeft.appendChild(breadcrumb);
          }
        }
      }

      // Ensure search bar exists on all dashboard topbars
      if (!topbar.querySelector('#searchBox')) {
        let tbCenter = topbar.querySelector('.tb-center');
        if (!tbCenter) {
          tbCenter = document.createElement('div');
          tbCenter.className = 'tb-center';
          const tbRight = topbar.querySelector('.tb-right');
          if (tbRight) {
            topbar.insertBefore(tbCenter, tbRight);
          } else {
            topbar.appendChild(tbCenter);
          }
        }
        tbCenter.innerHTML = `
          <div class="tb-search" style="position:relative;width:100%;max-width:380px;">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="position:absolute;left:12px;top:50%;transform:translateY(-50%);width:13px;height:13px;color:var(--text3);"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            <input id="searchBox" placeholder="Spotlight search (/ or ⌘K)" style="width:100%;background:var(--bg3);border:1px solid var(--border);border-radius:100px;padding:7px 14px 7px 32px;font-family:var(--mono);font-size:.72rem;color:var(--text);outline:none;transition:border-color .18s;">
            <div class="tb-search-kbd" style="position:absolute;right:10px;top:50%;transform:translateY(-50%);font-family:var(--mono);font-size:.55rem;color:var(--text3);background:var(--bg4);border:1px solid var(--border);padding:2px 6px;border-radius:4px;">/</div>
          </div>
        `;
      }

      setupSpotlightSearch();
      syncScannerPill();

      // Topbar Credits Pill & Premium Profile Dropdown
      const tbRight = topbar.querySelector('.tb-right');
      if (tbRight && !document.querySelector('.tb-right .cm-credit-pill')) {
        const creditPill = document.createElement('a');
        creditPill.href = 'pricing.html';
        creditPill.className = 'cm-credit-pill';
        creditPill.textContent = 'Credits: ...';
        tbRight.insertBefore(creditPill, tbRight.firstChild);
      }

      if (tbRight && !tbRight.querySelector('.cm-theme-toggle')) {
        const tbThemeToggle = document.createElement('button');
        tbThemeToggle.className = 'cm-theme-toggle';
        tbThemeToggle.setAttribute('aria-label', 'Toggle Theme');
        tbThemeToggle.type = 'button';
        tbThemeToggle.innerHTML = `
          <svg class="sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>
          <svg class="moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
        `;
        tbThemeToggle.addEventListener('click', toggleThemeAction);

        const tbUser = tbRight.querySelector('.tb-user');
        const tbBell = tbRight.querySelector('.tb-bell');
        if (tbUser) tbRight.insertBefore(tbThemeToggle, tbUser);
        else if (tbBell) tbRight.insertBefore(tbThemeToggle, tbBell);
        else tbRight.appendChild(tbThemeToggle);
      }

      const tbUser = topbar.querySelector('.tb-user');
      if (tbUser) {
        tbUser.style.position = 'relative';
        tbUser.style.cursor = 'pointer';

        if (tbUser.hasAttribute('href')) tbUser.removeAttribute('href');
        if (tbUser.hasAttribute('onclick')) tbUser.removeAttribute('onclick');

        if (!tbUser.querySelector('.cm-dropdown-menu')) {
          const ddMenu = document.createElement('div');
          ddMenu.className = 'cm-dropdown-menu';
          const userEmail = (window.CYPR_AUTH ? window.CYPR_AUTH.getItem('cm_user_email') : localStorage.getItem('cm_user_email')) || '';
          const userName = (window.CYPR_AUTH ? window.CYPR_AUTH.getItem('cm_user_name') : localStorage.getItem('cm_user_name')) || 'User';
          const isAdmin = window.CYPR_AUTH ? window.CYPR_AUTH.isAdmin() : (userEmail === 'admin@cypr.local');

          ddMenu.innerHTML = `
            <div class="cm-dropdown-header">
              <span class="name" id="ddName">${userName}</span>
              <span class="email" id="ddEmail">${userEmail || '...'}</span>
            </div>
            <div class="cm-dropdown-divider"></div>
            <a href="dashboard.html" class="cm-dropdown-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                <rect x="14" y="3" width="7" height="5" rx="1.5"/>
                <rect x="14" y="12" width="7" height="9" rx="1.5"/>
                <rect x="3" y="14" width="7" height="7" rx="1.5"/>
              </svg>
              <span>Dashboard</span>
            </a>
            <a href="activity-logs.html" class="cm-dropdown-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M3 12a9 9 0 1 0 3-6.7"/>
                <path d="M3 3v6h6"/>
                <path d="M12 7v5l3 3"/>
              </svg>
              <span>Activity</span>
            </a>
            <a href="pricing.html" class="cm-dropdown-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="5" width="20" height="14" rx="2"/>
                <path d="M2 10h20"/>
                <path d="M6 15h4"/>
              </svg>
              <span>Billing & Credits</span>
            </a>
            ${isAdmin ? `
            <a href="admin.html" class="cm-dropdown-item admin-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2l7 4v6c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6l7-4z"/>
                <path d="M9 12l2 2 4-4"/>
              </svg>
              <span>Admin Panel</span>
            </a>
            ` : ''}
            <div class="cm-dropdown-divider"></div>
            <a href="settings.html" class="cm-dropdown-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="3"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82A1.65 1.65 0 0 0 3.09 13H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33A1.65 1.65 0 0 0 10 3.09V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82A1.65 1.65 0 0 0 20.91 11H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
              </svg>
              <span>Settings</span>
            </a>
            <a href="contactus.html" class="cm-dropdown-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <path d="M9 9h.01"/>
                <path d="M15 9h.01"/>
                <path d="M8 13a5 5 0 0 1 8 0"/>
              </svg>
              <span>Help & Support</span>
            </a>
            <div class="cm-dropdown-divider"></div>
            <div class="cm-dropdown-item logout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                <path d="M16 17l5-5-5-5"/>
                <path d="M21 12H9"/>
              </svg>
              <span>Sign Out</span>
            </div>
          `;
          tbUser.appendChild(ddMenu);

          let lastTbUserToggle = 0;
          const toggleTbUserDropdown = (e) => {
            if (ddMenu.contains(e.target)) return;
            const now = Date.now();
            if (now - lastTbUserToggle < 300) {
              if (e.cancelable) e.preventDefault();
              e.stopPropagation();
              return;
            }
            lastTbUserToggle = now;
            if (e.cancelable) e.preventDefault();
            e.stopPropagation();
            const isOpen = ddMenu.classList.contains('open');
            if (isOpen) {
              ddMenu.classList.remove('open');
              tbUser.classList.remove('active');
            } else {
              ddMenu.classList.add('open');
              tbUser.classList.add('active');
            }
          };

          tbUser.addEventListener('click', toggleTbUserDropdown);
          tbUser.addEventListener('touchend', toggleTbUserDropdown);

          // Bind directly to avatar child elements as well in case child stops propagation
          ['#tbAvatar', '#tbName', '.tb-avatar', '.tb-user-name', '.tb-user-info'].forEach(selector => {
            const childEl = tbUser.querySelector(selector);
            if (childEl) {
              childEl.addEventListener('click', toggleTbUserDropdown);
              childEl.addEventListener('touchend', toggleTbUserDropdown);
            }
          });

          const logoutBtn = ddMenu.querySelector('.logout');
          if (logoutBtn) logoutBtn.addEventListener('click', handleSignOut);

          const closeMenuOnOutsideClick = (e) => {
            if (!tbUser.contains(e.target)) {
              ddMenu.classList.remove('open');
              tbUser.classList.remove('active');
            }
          };
          document.addEventListener('click', closeMenuOnOutsideClick);
          document.addEventListener('touchend', closeMenuOnOutsideClick);
        }
      }
    }

    // 3. Load profile data and populate ALL placeholders (sidebar + topbar + dropdown)
    try {
      const response = await fetch(`${API_BASE}/api/user/me/profile`, {
        headers: {
          'Authorization': 'Bearer ' + localStorage.getItem('cm_session_token')
        }
      });
      if (response.ok) {
        const d = await response.json();
        const name = d.name || 'User';
        const email = d.email || 'user@example.com';
        const init = name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);
        const credits = creditValue(d);
        const score = d.safeScore != null ? d.safeScore : '—';

        localStorage.setItem('cm_user_name', name);
        localStorage.setItem('cm_user_email', email);
        localStorage.setItem('cm_user_initials', init);
        localStorage.setItem('cm_user_credits', credits == null ? 'Active' : credits);
        localStorage.setItem('cm_user_score', score);
        if (d.avatarSrc) {
          localStorage.setItem('cm_user_avatar', d.avatarSrc);
        } else {
          localStorage.removeItem('cm_user_avatar');
        }

        const tbPill = document.querySelector('.tb-right .cm-credit-pill');
        if (tbPill) {
          tbPill.textContent = credits == null ? 'Credits: Active' : `Credits: ${credits}`;
          if (credits !== null && credits <= 5) tbPill.classList.add('low');
        }

        const sbN = document.getElementById('sbName');
        const sbA = document.getElementById('sbAvatar');
        const sbS = document.getElementById('sbScore');
        if (sbN) sbN.textContent = name;
        if (sbA) {
          if (d.avatarSrc) {
            sbA.innerHTML = `<img src="${d.avatarSrc}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
          } else {
            sbA.textContent = init;
          }
        }
        const tbAvatar = document.getElementById('tbAvatar');
        if (tbAvatar) {
          if (d.avatarSrc) {
            tbAvatar.innerHTML = `<img src="${d.avatarSrc}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
          } else {
            tbAvatar.textContent = init;
          }
        }
        if (sbS) sbS.textContent = score;

        ['sbName2', 'welcomeName'].forEach(id => {
          const el = document.getElementById(id);
          if (el) el.textContent = name;
        });
        const sbAvatar2 = document.getElementById('sbAvatar2');
        if (sbAvatar2) {
          if (d.avatarSrc) {
            sbAvatar2.innerHTML = `<img src="${d.avatarSrc}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
          } else {
            sbAvatar2.textContent = init;
          }
        }
        const ddAvatar = document.querySelector('.tb-user .cm-avatar-small');
        if (ddAvatar && d.avatarSrc) {
          ddAvatar.innerHTML = `<img src="${d.avatarSrc}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
        }
        const sbScore2 = document.getElementById('sbScore2');
        if (sbScore2) sbScore2.textContent = score;

        const ddName = document.getElementById('ddName');
        const ddEmail = document.getElementById('ddEmail');
        if (ddName) ddName.textContent = name;
        if (ddEmail) ddEmail.textContent = email;
      }
    } catch (err) {
      console.warn("Dashboard Header Load Fail:", err);
    }
  }

  // Handle logout check on load
  function checkLogoutAlert() {
    const params = new URLSearchParams(window.location.search);
    if (params.get('logout') === 'true') {
      // Clear URL params without reload
      const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
      window.history.replaceState({ path: cleanUrl }, '', cleanUrl);
      setTimeout(() => {
        showToast("🔒 Logged out securely. Stay safe!");
      }, 500);
    }
  }

  function pageContext() {
    const main = document.querySelector('main') || document.body;
    return {
      title: document.title,
      url: location.href,
      page: location.pathname.split('/').pop() || 'index.html',
      text: (main.innerText || '').replace(/\s+/g, ' ').slice(0, 4200)
    };
  }

  function localExpertAnswer(question) {
    const q = question.toLowerCase();
    if (q.includes('credit')) return 'Credits paid plan me daily reset hote hain. Advanced online link check 1 credit use karta hai; local checks 0 credit use karte hain. Login ke baad header me current credits dikhenge.';
    if (q.includes('phishing') || q.includes('link')) return 'Suspicious link check karne ke liye Tools > Phishing Site Check open karo. Unknown sender, misspelled domain, urgency, shortened URLs, aur login forms ko extra caution se verify karo.';
    if (q.includes('password')) return 'Strong password 14+ characters, unique, random, aur password manager generated hona chahiye. Reused password sabse bada risk hai.';
    if (q.includes('news')) return 'Cyber News page RSS sources se latest stories laata hai. Har story ka CYPR Tech AI summary article page par milega, aur original publisher ke liye Visit Original Site button rahega.';
    return 'Main CYPR Tech AI Buddy hoon. Is page ke context ke basis par help kar sakta hoon: tools, credits, phishing, password safety, news summaries, aur general cybersecurity guidance.';
  }

  async function askBuddy(question) {
    const payload = {
      question,
      mode: 'site_rag_cybersecurity_expert',
      context: pageContext()
    };
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 2800);
      const response = await fetch(`${API_BASE}/api/ai/buddy-chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeout);
      if (!response.ok) throw new Error('AI Buddy endpoint unavailable');
      const data = await response.json();
      return data.answer || localExpertAnswer(question);
    } catch (error) {
      return localExpertAnswer(question);
    }
  }

  // Floating speech bubble for AI Buddy
  function showChatbotSpeechBubble(launch) {
    if (localStorage.getItem('cm_buddy_welcome_shown')) return;

    const bubble = document.createElement('div');
    bubble.className = 'cm-ai-bubble';
    bubble.style.cssText = 'position:fixed;right:22px;bottom:80px;z-index:702;background:var(--bg2);border:1px solid var(--lime);border-radius:12px;padding:10px 14px;font-size:0.75rem;color:var(--text);box-shadow:var(--shadow-lg);max-width:200px;font-family:var(--font);animation:fadeUp .4s ease;';
    bubble.innerHTML = `
      <div style="font-weight:700;color:var(--lime);margin-bottom:4px;">🤖 CYPR Tech AI</div>
      Need help scanning a link or strengthening your password? Ask me!
      <div class="cm-bubble-close" style="position:absolute;top:4px;right:6px;cursor:pointer;font-weight:800;color:var(--text3);font-size:0.7rem;">×</div>
    `;
    document.body.appendChild(bubble);

    const closeBtn = bubble.querySelector('.cm-bubble-close');
    closeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      bubble.remove();
      localStorage.setItem('cm_buddy_welcome_shown', 'true');
    });

    launch.addEventListener('click', () => {
      bubble.remove();
      localStorage.setItem('cm_buddy_welcome_shown', 'true');
    });

    setTimeout(() => {
      if (bubble.parentNode) {
        bubble.style.opacity = '0';
        bubble.style.transition = 'opacity .4s';
        setTimeout(() => bubble.remove(), 400);
      }
    }, 8000);
  }

  function installAiBuddy() {
    if (document.getElementById('cmAiBuddy')) return;
    const panel = document.createElement('section');
    panel.className = 'cm-ai-panel';
    panel.id = 'cmAiBuddy';
    panel.innerHTML = `
      <div class="cm-ai-head">
        <div style="display:flex;align-items:center;gap:10px;">
          <svg viewBox="0 0 512 512" width="22" height="22" fill="currentColor" style="color:var(--lime);">
            <path fill-rule="evenodd" clip-rule="evenodd" d="M235 70C110 70 10 160 10 270C10 325 35 375 75 412C45 450 15 478 12 481C6 487 5 496 10 503C13 507 18 510 24 510C48 510 115 490 162 460C185 467 210 470 235 470C360 470 460 380 460 270C460 160 360 70 235 70ZM165 240C182 240 195 253 195 270C195 287 182 300 165 300C148 300 135 287 135 270C135 253 148 240 165 240ZM305 240C322 240 335 253 335 270C335 287 322 300 305 300C288 300 275 287 275 270C275 253 288 240 305 240Z"/>
            <path d="M395 25C395 70 350 115 305 115C350 115 395 160 395 205C395 160 440 115 485 115C440 115 395 70 395 25Z"/>
          </svg>
          <div><strong>AI Buddy</strong><span>Cybersecurity Expert · Site RAG</span></div>
        </div>
        <button class="cm-ai-close" type="button" aria-label="Close AI Buddy">×</button>
      </div>
      <div class="cm-ai-body">
        <div class="cm-ai-log">
          <div class="cm-ai-msg">Namaste. Main CYPR Tech AI Buddy hoon. Site ke current page context se help kar sakta hoon.</div>
        </div>
        <form class="cm-ai-form">
          <input autocomplete="off" placeholder="Ask cybersecurity help...">
          <button type="submit">Ask</button>
        </form>
        <div style="font-size:0.65rem;color:var(--text3);text-align:center;margin-top:6px;padding-top:6px;border-top:1px solid var(--border);">
          <a href="https://www.flaticon.com/free-icons/chat-ai" title="chat ai icons" target="_blank" rel="noopener" style="color:var(--text3);text-decoration:underline;">Chat ai icons created by FACH - Flaticon</a>
        </div>
      </div>
    `;
    const launch = document.createElement('button');
    launch.className = 'cm-ai-launch';
    launch.type = 'button';
    launch.setAttribute('aria-label', 'Open AI Buddy');
    launch.innerHTML = `
      <svg viewBox="0 0 512 512" width="24" height="24" fill="currentColor">
        <path fill-rule="evenodd" clip-rule="evenodd" d="M235 70C110 70 10 160 10 270C10 325 35 375 75 412C45 450 15 478 12 481C6 487 5 496 10 503C13 507 18 510 24 510C48 510 115 490 162 460C185 467 210 470 235 470C360 470 460 380 460 270C460 160 360 70 235 70ZM165 240C182 240 195 253 195 270C195 287 182 300 165 300C148 300 135 287 135 270C135 253 148 240 165 240ZM305 240C322 240 335 253 335 270C335 287 322 300 305 300C288 300 275 287 275 270C275 253 288 240 305 240Z"/>
        <path d="M395 25C395 70 350 115 305 115C350 115 395 160 395 205C395 160 440 115 485 115C440 115 395 70 395 25Z"/>
      </svg>
    `;
    document.body.appendChild(panel);
    document.body.appendChild(launch);

    const log = panel.querySelector('.cm-ai-log');
    const form = panel.querySelector('form');
    const input = panel.querySelector('input');
    const close = panel.querySelector('.cm-ai-close');

    function addMessage(text, type) {
      const msg = document.createElement('div');
      msg.className = `cm-ai-msg ${type === 'user' ? 'user' : ''}`;
      msg.textContent = text;
      log.appendChild(msg);
      log.scrollTop = log.scrollHeight;
      return msg;
    }

    launch.addEventListener('click', () => panel.classList.toggle('open'));
    close.addEventListener('click', () => panel.classList.remove('open'));
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      const question = input.value.trim();
      if (!question) return;
      addMessage(question, 'user');
      input.value = '';
      const pending = addMessage('Thinking with site context...', 'bot');
      pending.textContent = await askBuddy(question);
    });

    launch.style.boxShadow = '0 0 15px var(--lime-glow)';
    launch.style.transition = 'all 0.25s ease';
    launch.style.animation = 'cm-pulse-glow 2.5s infinite';
    launch.addEventListener('mouseenter', () => {
      launch.style.transform = 'scale(1.05) translateY(-2px)';
      launch.style.boxShadow = '0 0 25px var(--lime-glow)';
    });
    launch.addEventListener('mouseleave', () => {
      launch.style.transform = 'none';
      launch.style.boxShadow = '0 0 15px var(--lime-glow)';
    });

    showChatbotSpeechBubble(launch);
  }

  // Dynamic wrapper for public marketing pages when user is logged in
  function wrapInDashboardShell() {
    const pubNavbar = document.querySelector('.navbar');
    const pubFooter = document.querySelector('.footer') || document.querySelector('footer');
    if (pubNavbar) pubNavbar.style.setProperty('display', 'none', 'important');
    if (pubFooter) pubFooter.style.setProperty('display', 'none', 'important');

    const mainContent = document.querySelector('main') || document.querySelector('.page-wrapper') || document.body.firstElementChild;
    if (!mainContent) return;

    const parent = mainContent.parentNode;
    mainContent.remove();

    const shellDiv = document.createElement('div');
    shellDiv.className = 'shell';

    const overlay = document.createElement('div');
    overlay.className = 'sb-overlay';
    overlay.id = 'sbOverlay';
    shellDiv.appendChild(overlay);

    const sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    sidebar.innerHTML = `
      <a href="home.html" class="sb-logo">
        <div class="sb-logo-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
        </div>
        <span class="sb-logo-text">CYPR Tech</span>
      </a>
      <nav class="sb-nav"></nav>
      <div class="sb-bottom"></div>
    `;
    shellDiv.appendChild(sidebar);

    const mainArea = document.createElement('div');
    mainArea.className = 'main-area';

    const topbar = document.createElement('header');
    topbar.className = 'topbar';
    topbar.innerHTML = `
      <div class="tb-left">
        <button class="tb-hamburger">
          <span></span><span></span><span></span>
        </button>
      </div>
      <div class="tb-center"></div>
      <div class="tb-right">
        <div class="tb-secure-pill" style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;background:rgba(200,255,0,0.07);border:1px solid rgba(200,255,0,0.18);border-radius:100px;font-family:var(--mono);font-size:0.6rem;font-weight:600;color:var(--lime);letter-spacing:0.04em;text-transform:uppercase;white-space:nowrap;margin-right:12px;">
          <div class="tb-secure-dot" style="width:5px;height:5px;border-radius:50%;background:var(--lime);animation:pulse 2s infinite;"></div>
          <span>System Secure</span>
        </div>
        <div class="tb-bell" onclick="showToast('No new alerts')" style="position:relative;width:32px;height:32px;background:var(--bg3);border:1px solid var(--border);border-radius:8px;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-right:12px;">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;color:var(--text2);">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <div class="tb-bell-badge" style="position:absolute;top:5px;right:5px;width:6px;height:6px;border-radius:50%;background:var(--red);border:1.5px solid var(--bg);"></div>
        </div>
        <div class="tb-user">
          <div class="tb-user-info" style="margin-right: 8px;">
            <div class="tb-user-name" id="tbName">User</div>
            <div class="tb-user-plan" style="font-size:0.65rem;color:var(--text3);">Pro Plan</div>
          </div>
          <div class="tb-avatar" id="tbAvatar">U</div>
        </div>
      </div>
    `;
    mainArea.appendChild(topbar);

    const pageDiv = document.createElement('div');
    pageDiv.className = 'page';
    const pageContent = document.createElement('div');
    pageContent.className = 'page-content';
    pageContent.style.padding = '36px';

    pageContent.appendChild(mainContent);
    pageDiv.appendChild(pageContent);
    mainArea.appendChild(pageDiv);
    shellDiv.appendChild(mainArea);

    document.body.appendChild(shellDiv);

    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.background = 'var(--bg)';

    mainContent.style.maxWidth = '100%';
    mainContent.style.padding = '0';
    mainContent.style.margin = '0';
    mainContent.classList.remove('page-wrapper', 'marketing-page');

    const hamburger = topbar.querySelector('.tb-hamburger');
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('open');
      });
    }
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('open');
    });
  }

  // Toast notifications helper
  function showToast(msg, type = 'info') {
    const e = document.querySelector('.cm-toast');
    if (e) e.remove();
    const t = document.createElement('div');
    t.className = 'cm-toast';
    t.textContent = msg;

    // Determine color based on type
    let color = 'var(--lime)';
    if (type === 'error') color = '#ff4444';
    if (type === 'success') color = 'var(--lime)';
    if (type === 'warn') color = '#ffaa00';

    t.style.cssText = `position:fixed;bottom:30px;left:50%;transform:translateX(-50%);background:var(--bg2);border:1px solid ${color};border-radius:100px;padding:10px 22px;font-family:'JetBrains Mono',monospace;font-size:.78rem;color:${color};z-index:99999;white-space:nowrap;pointer-events:none;box-shadow:0 0 20px ${color}33;animation:cm-pulse-glow 2.5s infinite;`;
    document.body.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transition = 'opacity .3s';
      setTimeout(() => t.remove(), 300);
    }, 2400);
  }

  function applyCachedProfile() {
    const name = localStorage.getItem('cm_user_name') || 'User';
    const email = localStorage.getItem('cm_user_email') || 'user@example.com';
    const avatar = localStorage.getItem('cm_user_avatar');
    const initials = localStorage.getItem('cm_user_initials') || 'U';
    const credits = localStorage.getItem('cm_user_credits');
    const score = localStorage.getItem('cm_user_score') || '—';

    // Update Topbar Plan Dynamic Badge
    const subType = localStorage.getItem('cm_user_subscription') || 'FREE';
    const planText = (subType.toUpperCase() === 'PRO') ? 'Pro Tier' : 'Free Tier';
    document.querySelectorAll('.tb-user-plan').forEach(el => {
      el.textContent = planText;
    });

    // 1. Sidebar Elements
    const sbN = document.getElementById('sbName');
    const sbA = document.getElementById('sbAvatar');
    const sbS = document.getElementById('sbScore');
    if (sbN) sbN.textContent = name;
    if (sbA) {
      if (avatar) {
        sbA.innerHTML = `<img src="${avatar}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
      } else {
        sbA.textContent = initials;
      }
    }
    if (sbS) sbS.textContent = score;

    // 2. Topbar Elements
    const tbN = document.getElementById('tbName');
    const tbAvatar = document.getElementById('tbAvatar');
    if (tbN) tbN.textContent = name;
    if (tbAvatar) {
      if (avatar) {
        tbAvatar.innerHTML = `<img src="${avatar}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
      } else {
        tbAvatar.textContent = initials;
      }
    }

    // Welcome blocks
    ['sbName2', 'welcomeName'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.textContent = name;
    });
    const sbAvatar2 = document.getElementById('sbAvatar2');
    if (sbAvatar2) {
      if (avatar) {
        sbAvatar2.innerHTML = `<img src="${avatar}" alt="Avatar" style="width:100%;height:100%;object-fit:cover;">`;
      } else {
        sbAvatar2.textContent = initials;
      }
    }
    const sbScore2 = document.getElementById('sbScore2');
    if (sbScore2) sbScore2.textContent = score;

    // Dropdown header & small avatar
    const ddName = document.getElementById('ddName');
    const ddEmail = document.getElementById('ddEmail');
    if (ddName) ddName.textContent = name;
    if (ddEmail) ddEmail.textContent = email;

    const ddAvatar = document.querySelector('.tb-user .cm-avatar-small');
    if (ddAvatar) {
      if (avatar) {
        ddAvatar.innerHTML = `<img src="${avatar}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
      } else {
        ddAvatar.textContent = initials;
      }
    }

    // Credits pill
    const tbPill = document.querySelector('.tb-right .cm-credit-pill');
    if (tbPill && credits !== null) {
      tbPill.textContent = credits === 'Active' ? 'Credits: Active' : `Credits: ${credits}`;
      if (credits !== 'Active' && Number(credits) <= 5) {
        tbPill.classList.add('low');
      } else {
        tbPill.classList.remove('low');
      }
    }

    // Credits pill click binding - redirect to pricing details
    document.querySelectorAll('.cm-credit-pill').forEach(pill => {
      if (!pill.dataset.refillBound) {
        pill.dataset.refillBound = 'true';
        pill.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          window.location.href = 'pricing.html';
        });
      }
    });

    // Public Header Dropdown Small Avatar & Name
    const pubAvatarEl = document.querySelector('.cm-user-menu .cm-avatar-small');
    const pubNameEl = document.querySelector('.cm-dropdown-header .name');
    const pubEmailEl = document.querySelector('.cm-dropdown-header .email');
    if (pubAvatarEl) {
      if (avatar) {
        pubAvatarEl.innerHTML = `<img src="${avatar}" alt="Avatar" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">`;
      } else {
        pubAvatarEl.textContent = initials;
      }
    }
    if (pubNameEl) pubNameEl.textContent = name;
    if (pubEmailEl) pubEmailEl.textContent = email;

    const pubPills = document.querySelectorAll('.cm-credit-pill');
    pubPills.forEach(pill => {
      if (credits !== null) {
        pill.textContent = credits === 'Active' ? 'Credits: Active' : `Credits: ${credits}`;
        if (credits !== 'Active' && credits <= 5) pill.classList.add('low');
      }
    });
  }

  // Trigger enhancements on load
  function initEnhancements() {
    enhanceLogo();

    const userId = readUserId();
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const noHeaderPages = ['login.html', 'signup.html', 'forgotpassword.html'];
    const isNoHeaderPage = noHeaderPages.some(page => currentPage.includes(page));

    if (!isNoHeaderPage) {
      enhancePublicHeader();
      enhancePublicFooter();
      enhanceDashboardUI();
    }

    // Instantly paint cached values on initial load to eliminate initials flashing or avatar desync
    if (userId) {
      enhanceDashboardUI();
      applyCachedProfile();
    }

    installAiBuddy();
    checkLogoutAlert();

    // Hydrate notification bell if dashboard layout is active
    const isDashboard = document.querySelector('.sidebar') || document.querySelector('.topbar') || document.querySelector('.sb-nav') || document.querySelector('.shell');
    if (isDashboard) {
      if (typeof window.initializeNotifications === 'function') {
        window.initializeNotifications();
      } else {
        const notifScript = document.createElement('script');
        notifScript.src = 'notifications.js';
        notifScript.onload = () => {
          if (typeof window.initializeNotifications === 'function') {
            window.initializeNotifications();
          }
        };
        document.head.appendChild(notifScript);
      }
    }
    // Re-run logo and text rebranding at the end to cover all dynamic slots
    enhanceLogo();
  }

  // Bind init
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEnhancements);
  } else {
    initEnhancements();
  }


  // ── GUEST RESTRICTION POPUP MODAL ──
  function showGuestRestrictionModal() {
    let modal = document.getElementById('guestRestrictionModal');
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('open'), 10);
      return;
    }

    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
      #guestRestrictionModal {
        position: fixed; inset: 0;
        background: rgba(15, 23, 42, 0.3);
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        display: none; align-items: center; justify-content: center;
        z-index: 99999; opacity: 0;
        transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        padding: 20px;
      }
      #guestRestrictionModal.open {
        display: flex;
        opacity: 1;
      }
      html[data-theme="dark"] #guestRestrictionModal {
        background: rgba(8, 12, 24, 0.75);
      }
      #guestRestrictionModal .modal {
        background: var(--surface, #ffffff);
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 16px; padding: 32px;
        width: 100%; max-width: 440px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
        transform: scale(0.95);
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        text-align: left;
        position: relative;
      }
      #guestRestrictionModal.open .modal {
        transform: scale(1);
      }
      html[data-theme="dark"] #guestRestrictionModal .modal {
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.65);
      }
      #guestRestrictionModal .modal-close {
        position: absolute; top: 16px; right: 16px;
        font-size: 1rem; color: var(--text3, #94a3b8);
        cursor: pointer; transition: all 0.18s;
        width: 32px; height: 32px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 50%; border: none; background: transparent;
      }
      #guestRestrictionModal .modal-close:hover {
        color: var(--text, #0f172a);
        background: var(--bg3, #f1f5f9);
      }
      html[data-theme="dark"] #guestRestrictionModal .modal-close:hover {
        background: var(--bg3, rgba(255, 255, 255, 0.05));
      }
      #guestRestrictionModal .modal-shield-icon {
        width: 42px; height: 42px;
        background: var(--lime-dim);
        border: 1px solid var(--lime-glow);
        border-radius: 10px;
        display: flex; align-items: center; justify-content: center;
        color: var(--lime);
        flex-shrink: 0;
      }
      #guestRestrictionModal .modal-title {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 1.35rem; font-weight: 700;
        color: var(--text, #0f172a);
      }
      #guestRestrictionModal .modal-sub {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 0.88rem; color: var(--text2, #475569);
        line-height: 1.6; margin-bottom: 26px;
      }
      #guestRestrictionModal .btn {
        display: inline-flex; align-items: center; justify-content: center;
        min-height: 44px; padding: 12px 20px; border-radius: 8px;
        font-family: var(--font, 'Outfit', sans-serif); font-size: 0.85rem; font-weight: 600;
        cursor: pointer; transition: all 0.2s ease; border: 1px solid transparent;
        text-transform: none; text-align: center;
      }
      #guestRestrictionModal .btn-primary {
        background: var(--lime);
        color: var(--bg) !important;
        box-shadow: 0 4px 12px var(--lime-glow);
        flex: 2;
      }
      #guestRestrictionModal .btn-primary:hover {
        background: var(--lime2);
        transform: translateY(-2px);
        box-shadow: 0 6px 16px var(--lime-glow);
      }
      html[data-theme="dark"] #guestRestrictionModal .btn-primary {
        background: var(--lime);
        color: var(--bg) !important;
        box-shadow: 0 4px 12px var(--lime-glow);
      }
      html[data-theme="dark"] #guestRestrictionModal .btn-primary:hover {
        background: var(--lime2);
        box-shadow: 0 6px 16px var(--lime-glow);
      }
      #guestRestrictionModal .btn-ghost {
        color: var(--lime);
        border-color: var(--border2);
        background: transparent;
        flex: 1;
      }
      #guestRestrictionModal .btn-ghost:hover {
        border-color: var(--lime);
        background: var(--bg2);
      }
      html[data-theme="dark"] #guestRestrictionModal .btn-ghost {
        color: var(--text);
        border-color: var(--border);
      }
      html[data-theme="dark"] #guestRestrictionModal .btn-ghost:hover {
        border-color: #f2f2f2;
        background: rgba(255, 255, 255, 0.05);
      }
    `;
    document.head.appendChild(modalStyle);

    modal = document.createElement('div');
    modal.id = 'guestRestrictionModal';
    modal.innerHTML = `
      <div class="modal">
        <button class="modal-close" onclick="window.closeGuestModal()">✕</button>
        <div style="display: flex; align-items: center; gap: 14px; margin-bottom: 18px;">
          <div class="modal-shield-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
          </div>
          <div class="modal-title">Sign Up / Login Required</div>
        </div>
        <p class="modal-sub">
          To run threat analysis scans and view detailed security reports, please log in or create a free CYPR account.
        </p>
        <div style="display: flex; gap: 12px;">
          <button class="btn btn-ghost" onclick="window.location.href='login.html'">Login</button>
          <button class="btn btn-primary" onclick="window.location.href='signup.html'">Sign Up</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
  }

  window.closeGuestModal = function () {
    const modal = document.getElementById('guestRestrictionModal');
    if (modal) {
      modal.classList.remove('open');
      setTimeout(() => {
        modal.style.display = 'none';
      }, 250);
    }
  };

  window.showGuestRestrictionModal = showGuestRestrictionModal;

  // ── PREMIUM PRICING COMING SOON POPUP MODAL ──
  function showPricingComingSoonModal() {
    let modal = document.getElementById('pricingComingSoonModal');
    if (modal) {
      modal.style.display = 'flex';
      setTimeout(() => modal.classList.add('open'), 10);
      return;
    }

    const modalStyle = document.createElement('style');
    modalStyle.textContent = `
      #pricingComingSoonModal {
        position: fixed; inset: 0;
        background: rgba(15, 23, 42, 0.4);
        backdrop-filter: blur(16px);
        -webkit-backdrop-filter: blur(16px);
        display: none; align-items: center; justify-content: center;
        z-index: 99999; opacity: 0;
        transition: opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        padding: 20px;
      }
      #pricingComingSoonModal.open {
        display: flex;
        opacity: 1;
      }
      html[data-theme="dark"] #pricingComingSoonModal {
        background: rgba(8, 12, 24, 0.8);
      }
      #pricingComingSoonModal .modal {
        background: var(--surface, #ffffff);
        border: 1px solid var(--border, #e2e8f0);
        border-radius: 20px; padding: 36px;
        width: 100%; max-width: 480px;
        box-shadow: 0 20px 50px rgba(15, 23, 42, 0.15);
        transform: scale(0.95);
        transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
        text-align: center;
        position: relative;
        overflow: hidden;
      }
      #pricingComingSoonModal.open .modal {
        transform: scale(1);
      }
      html[data-theme="dark"] #pricingComingSoonModal .modal {
        box-shadow: 0 25px 60px rgba(0, 0, 0, 0.7);
        background: rgba(15, 23, 42, 0.95);
        border-color: rgba(255, 255, 255, 0.08);
      }
      #pricingComingSoonModal .modal-close {
        position: absolute; top: 16px; right: 16px;
        font-size: 1rem; color: var(--text3, #94a3b8);
        cursor: pointer; transition: all 0.18s;
        width: 32px; height: 32px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 50%; border: none; background: transparent;
      }
      #pricingComingSoonModal .modal-close:hover {
        color: var(--text, #0f172a);
        background: var(--bg3, #f1f5f9);
      }
      html[data-theme="dark"] #pricingComingSoonModal .modal-close:hover {
        background: rgba(255, 255, 255, 0.05);
        color: #ffffff;
      }
      #pricingComingSoonModal .modal-icon-wrapper {
        width: 60px; height: 60px;
        background: rgba(249, 115, 22, 0.08);
        border: 1px solid rgba(249, 115, 22, 0.2);
        border-radius: 50%;
        display: flex; align-items: center; justify-content: center;
        margin: 0 auto 20px;
        box-shadow: 0 0 20px rgba(249, 115, 22, 0.1);
      }
      html[data-theme="dark"] #pricingComingSoonModal .modal-icon-wrapper {
        background: rgba(200, 255, 0, 0.06);
        border-color: rgba(200, 255, 0, 0.25);
        box-shadow: 0 0 20px rgba(200, 255, 0, 0.15);
      }
      #pricingComingSoonModal .modal-title {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 1.6rem; font-weight: 800;
        color: var(--text, #0f172a);
        margin-bottom: 8px;
        background: linear-gradient(135deg, #f97316, #10b981);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
      #pricingComingSoonModal .modal-badge {
        display: inline-block;
        font-family: var(--mono, monospace);
        font-size: 0.6rem; font-weight: 700;
        color: #f97316;
        background: rgba(249, 115, 22, 0.1);
        border: 1px solid rgba(249, 115, 22, 0.2);
        padding: 3px 12px; border-radius: 100px;
        text-transform: uppercase; letter-spacing: 0.1em;
        margin-bottom: 20px;
      }
      html[data-theme="dark"] #pricingComingSoonModal .modal-badge {
        color: #c8ff00;
        background: rgba(200, 255, 0, 0.08);
        border-color: rgba(200, 255, 0, 0.2);
      }
      #pricingComingSoonModal .modal-sub {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 0.95rem; color: var(--text2, #475569);
        line-height: 1.6; margin-bottom: 28px;
      }
      html[data-theme="dark"] #pricingComingSoonModal .modal-sub {
        color: #94a3b8;
      }
      #pricingComingSoonModal .btn-primary {
        background: #e05a00;
        color: #ffffff !important;
        box-shadow: 0 4px 12px rgba(224, 90, 0, 0.2);
        width: 100%; min-height: 46px;
        border-radius: 10px; font-weight: 600;
        font-size: 0.9rem;
        cursor: pointer; transition: all 0.2s ease; border: 1px solid transparent;
      }
      #pricingComingSoonModal .btn-primary:hover {
        background: #c24e00;
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(224, 90, 0, 0.3);
      }
      html[data-theme="dark"] #pricingComingSoonModal .btn-primary {
        background: #c8ff00;
        color: #0a0a0a !important;
        box-shadow: 0 4px 12px rgba(200, 255, 0, 0.25);
      }
      html[data-theme="dark"] #pricingComingSoonModal .btn-primary:hover {
        background: #c8ff00;
        opacity: 0.95;
        box-shadow: 0 6px 16px rgba(200, 255, 0, 0.4);
      }
    `;
    document.head.appendChild(modalStyle);

    modal = document.createElement('div');
    modal.id = 'pricingComingSoonModal';
    modal.innerHTML = `
      <div class="modal">
        <button class="modal-close" onclick="window.closePricingModal()">✕</button>
        <div class="modal-icon-wrapper">
          <span style="font-size: 1.8rem; filter: drop-shadow(0 0 5px rgba(249, 115, 22, 0.4));">👑</span>
        </div>
        <div class="modal-title">Pricing Coming Soon</div>
        <div class="modal-badge">Free Beta Testing Phase</div>
        <p class="modal-sub">
          CYPR premium subscription plans are currently under development. To support our starting community, <b>all advanced scanners and security checks are 100% free and unlimited</b> during this beta testing period!
        </p>
        <button class="btn btn-primary" onclick="window.closePricingModal()">Start Scanning — Free</button>
      </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
  }

  window.closePricingModal = function () {
    const modal = document.getElementById('pricingComingSoonModal');
    if (modal) {
      modal.classList.remove('open');
      setTimeout(() => {
        modal.style.display = 'none';
      }, 250);
    }
  };

  window.showPricingComingSoonModal = showPricingComingSoonModal;



  /* ==========================================================================
     ── UNIFIED RESPONSIVE NAVIGATION & SIDEBAR COORDINATOR ──
     ========================================================================== */
  function initResponsiveNav() {
    // 1. Dashboard Collapsible Sidebar coordinator
    const tbHamburger = document.querySelector('.tb-hamburger');
    const sidebar = document.querySelector('.sidebar');

    if (sidebar) {
      // Find or dynamically inject the sidebar background overlay (.sb-overlay)
      let sbOverlay = document.querySelector('.sb-overlay');
      if (!sbOverlay) {
        sbOverlay = document.createElement('div');
        sbOverlay.className = 'sb-overlay';
        sbOverlay.id = 'sbOverlay';
        document.body.appendChild(sbOverlay);
      }

      if (tbHamburger) {
        // Remove old listeners to avoid multiple binding
        const newHam = tbHamburger.cloneNode(true);
        tbHamburger.parentNode.replaceChild(newHam, tbHamburger);

        newHam.addEventListener('click', (e) => {
          e.stopPropagation();
          sidebar.classList.toggle('open');
          sbOverlay.classList.toggle('open');
        });

        // Close when tapping the backdrop overlay
        sbOverlay.addEventListener('click', () => {
          sidebar.classList.remove('open');
          sbOverlay.classList.remove('open');
        });

        // Close sidebar when clicking any navigation items on mobile
        sidebar.querySelectorAll('.sb-item').forEach(item => {
          item.addEventListener('click', () => {
            sidebar.classList.remove('open');
            sbOverlay.classList.remove('open');
          });
        });
      }
    }

    // 2. Marketing / Public Pages navbar coordinator
    const publicHam = document.getElementById('ham') || document.querySelector('.hamburger');
    const publicMobileNav = document.getElementById('mobileNav') || document.querySelector('.mobile-nav');

    if (publicHam && publicMobileNav) {
      const newPubHam = publicHam.cloneNode(true);
      publicHam.parentNode.replaceChild(newPubHam, publicHam);

      newPubHam.addEventListener('click', (e) => {
        e.stopPropagation();
        newPubHam.classList.toggle('open');
        publicMobileNav.classList.toggle('open');
      });

      document.addEventListener('click', (e) => {
        if (!newPubHam.contains(e.target) && !publicMobileNav.contains(e.target)) {
          newPubHam.classList.remove('open');
          publicMobileNav.classList.remove('open');
        }
      });
    }
  }

  window.initResponsiveNav = initResponsiveNav;

  document.addEventListener('DOMContentLoaded', () => {
    initResponsiveNav();
  });

  if (document.readyState === 'complete' || document.readyState === 'interactive') {
    initResponsiveNav();
  }

  function showLegalModal(type) {
    let modal = document.getElementById('legalModal');
    if (modal) modal.remove();

    const modalStyle = document.createElement('style');
    modalStyle.id = 'legalModalStyle';
    modalStyle.textContent = `
      #legalModal {
        position: fixed; inset: 0;
        background: rgba(10, 14, 26, 0.45);
        backdrop-filter: blur(20px);
        -webkit-backdrop-filter: blur(20px);
        display: flex; align-items: center; justify-content: center;
        z-index: 999999; opacity: 0;
        transition: opacity 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        padding: 20px;
      }
      #legalModal.open {
        opacity: 1;
      }
      #legalModal .modal {
        background: rgba(15, 22, 42, 0.95);
        border: 1px solid rgba(255, 255, 255, 0.08);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        border-radius: 24px; padding: 40px;
        width: 100%; max-width: 600px;
        max-height: 82vh; overflow-y: auto;
        box-shadow: 0 30px 80px rgba(0, 0, 0, 0.7);
        transform: scale(0.93) translateY(20px);
        transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        position: relative;
        color: #f1f5f9;
      }
      #legalModal.open .modal {
        transform: scale(1) translateY(0);
      }
      /* Custom Premium Scrollbar */
      #legalModal .modal::-webkit-scrollbar {
        width: 6px;
      }
      #legalModal .modal::-webkit-scrollbar-track {
        background: transparent;
      }
      #legalModal .modal::-webkit-scrollbar-thumb {
        background: rgba(224, 90, 0, 0.3);
        border-radius: 10px;
      }
      #legalModal .modal::-webkit-scrollbar-thumb:hover {
        background: rgba(224, 90, 0, 0.6);
      }
      #legalModal .modal-close {
        position: absolute; top: 24px; right: 24px;
        font-size: 1.1rem; color: #94a3b8;
        cursor: pointer; transition: all 0.2s ease;
        width: 36px; height: 36px;
        display: flex; align-items: center; justify-content: center;
        border-radius: 50%; border: 1px solid rgba(255, 255, 255, 0.05); 
        background: rgba(255, 255, 255, 0.02);
      }
      #legalModal .modal-close:hover {
        color: #ffffff;
        background: rgba(255, 255, 255, 0.08);
        border-color: rgba(255, 255, 255, 0.15);
        transform: rotate(90deg);
      }
      #legalModal h2 {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 1.65rem; font-weight: 800;
        margin-bottom: 16px;
        background: linear-gradient(135deg, #ff6a00, #ff9452);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        display: flex; align-items: center; gap: 10px;
      }
      #legalModal h3 {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 0.95rem; font-weight: 700;
        margin-top: 24px; margin-bottom: 8px;
        color: #ffffff;
        border-left: 3px solid #ff6a00;
        padding-left: 12px;
      }
      #legalModal p, #legalModal li {
        font-family: var(--font, 'Outfit', sans-serif);
        font-size: 0.88rem; color: #94a3b8;
        line-height: 1.7; margin-bottom: 12px;
      }
      #legalModal ul {
        padding-left: 20px; margin-bottom: 16px;
      }
      #legalModal .btn-ghost-modal {
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #e2e8f0;
        background: rgba(255, 255, 255, 0.03);
        transition: all 0.25s ease;
        padding: 10px 22px;
        border-radius: 10px;
        font-weight: 600;
        font-family: var(--font, 'Outfit', sans-serif);
        cursor: pointer;
        min-height: 42px;
      }
      #legalModal .btn-ghost-modal:hover {
        border-color: #ff6a00;
        color: #ff9452;
        background: rgba(255, 106, 0, 0.06);
        transform: translateY(-1px);
      }
      #legalModal .btn-primary-modal {
        background: linear-gradient(135deg, #ff6a00, #ff843d);
        border: none;
        color: #0b0f19;
        font-weight: 700;
        padding: 10px 26px;
        border-radius: 10px;
        font-family: var(--font, 'Outfit', sans-serif);
        cursor: pointer;
        transition: all 0.25s ease;
        box-shadow: 0 4px 15px rgba(255, 106, 0, 0.35);
        min-height: 42px;
      }
      #legalModal .btn-primary-modal:hover {
        opacity: 0.95;
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(255, 106, 0, 0.5);
      }
    `;

    const existingStyle = document.getElementById('legalModalStyle');
    if (existingStyle) existingStyle.remove();
    document.head.appendChild(modalStyle);

    let title = '';
    let content = '';

    if (type === 'terms') {
      title = '📜 Terms of Service';
      content = `
        <p>Welcome to CYPR Tech. By using our platform, scanning files, or checking credentials, you agree to comply with the following Terms of Service:</p>
        
        <h3>1. Acceptable Use Policy</h3>
        <p>You agree to use CYPR Tech strictly for legitimate security analysis. You must not attempt to bypass rate limits, perform denial-of-service (DDoS) attacks, or scan resources belonging to third parties without prior authorization.</p>
        
        <h3>2. Service Limitations & Disclaimers</h3>
        <p>CYPR Tech uses the local VAJRA Heuristics Engine and integrated threat intelligence streams (including VirusTotal) to evaluate security risks. All scan outcomes are probabilistic assessments. We do not guarantee 100% detection rates or absolute immunity from zero-day threats.</p>
        
        <h3>3. System Quotas & Rate Limits</h3>
        <p>To preserve resources, unauthenticated guest users are limited to 20 URL checks, 30 password checks, and 10 file scans per hour. Registered users consume daily credits. Circumventing these limits using script proxies will result in immediate IP suspension.</p>
      `;
    } else {
      title = '🔒 Privacy & Data Retention Policy';
      content = `
        <p>At CYPR Tech, your privacy is our highest priority. We operate under a strict zero-leak telemetry model:</p>
        
        <h3>1. Zero Password Storage</h3>
        <p>We do not store or log raw passwords checked on our platform. The password check calculation runs temporarily in active memory to calculate length and entropy, and is immediately discarded. Only masked logs (e.g. <code>Password Check: ********</code>) are saved for your history.</p>
        
        <h3>2. Safe Malware Sandbox Scans</h3>
        <p>Files uploaded for malware heuristics scan are processed inside secure, temporary memory buffers. We calculate the file entropy, analyze imports/sections, and calculate hashes. The actual file contents are <strong>never written to disk</strong> and are permanently discarded instantly upon scan completion.</p>
        
        <h3>3. Telemetry & Analytics</h3>
        <p>We collect browser user-agent, simple client types, and approximate location/IP addresses strictly for active session logs, security audits, and rate-limit verification. We do <strong>NOT</strong> track you across other websites, and we <strong>NEVER</strong> sell or distribute your data to advertisers or third parties.</p>
      `;
    }

    modal = document.createElement('div');
    modal.id = 'legalModal';
    modal.innerHTML = `
      <div class="modal">
        <button class="modal-close" onclick="window.closeLegalModal()">✕</button>
        <h2>${title}</h2>
        <div style="margin-top: 18px;">
          ${content}
        </div>
        <div style="margin-top: 32px; display: flex; justify-content: flex-end; gap: 14px; align-items: center;">
          <button class="btn-ghost-modal" onclick="window.location.href='${type}.html'">Read Full Policy</button>
          <button class="btn-primary-modal" onclick="window.closeLegalModal()">Acknowledge & Close</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
  }

  window.showLegalModal = showLegalModal;
  window.closeLegalModal = function () {
    const modal = document.getElementById('legalModal');
    if (modal) {
      modal.classList.remove('open');
      setTimeout(() => modal.remove(), 250);
    }
  }

})();
