<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<title>TripSplit</title>
<meta name="description" content="Chia tiền chi tiêu nhóm cho các chuyến đi">

<!-- PWA: chuẩn chung -->
<link rel="manifest" href="manifest.json">
<meta name="theme-color" content="#1A1A2E">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="icon" type="image/png" sizes="512x512" href="icon-512.png">

<!-- PWA: chuẩn riêng cho iOS Safari (không tự đọc manifest.json đầy đủ) -->
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Trip Split">
<link rel="apple-touch-icon" href="icon-192.png">
<style>
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&display=swap');

  :root {
    /* Bryan In Data brand tokens */
    --navy: #1A1A2E;
    --blue: #4A6CF7;
    --blue-dark: #3A56D4;
    --purple: #8B5CF6;
    --bg-tint: #F8F9FF;

    --bg: var(--bg-tint);
    --surface: #FFFFFF;
    --surface-2: #F1F2FA;
    --surface-3: #E9EBFA;
    --border: #E3E5F2;
    --border-strong: #CBCFE8;
    --text-primary: var(--navy);
    --text-secondary: #585B78;
    --text-muted: #6E7195;
    --accent: var(--blue);
    --accent-bg: #EDF0FE;
    --accent-text: var(--blue-dark);
    --accent-2: var(--purple);
    --accent-2-bg: #F1ECFE;
    --accent-2-text: #6D3FD9;
    --success: #1A9461;
    --success-bg: #E7F6EE;
    --danger: #D6453A;
    --danger-bg: #FCEDEB;
    --radius-sm: 10px;
    --radius: 14px;
    --radius-lg: 20px;
    --shadow-card: 0 12px 26px -16px rgba(26,26,46,0.16), 0 1px 2px rgba(26,26,46,0.04);
    --shadow-modal: 0 20px 50px rgba(26,26,46,0.2);
  }

  * { box-sizing: border-box; }

  body {
    margin: 0;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    background:
      radial-gradient(circle at 8% 0%, rgba(139,92,246,0.07), transparent 45%),
      radial-gradient(circle at 100% 12%, rgba(74,108,247,0.08), transparent 40%),
      var(--bg);
    background-attachment: fixed;
    color: var(--text-primary);
    padding: 1.25rem 1rem calc(5.5rem + env(safe-area-inset-bottom, 0px));
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  .display { font-family: 'Fraunces', serif; font-optical-sizing: auto; letter-spacing: -0.01em; }
  .mono { font-family: 'IBM Plex Mono', monospace; letter-spacing: 0.01em; }
  h2 { font-family: 'Fraunces', serif; font-optical-sizing: auto; }

  .wrap { max-width: 480px; margin: 0 auto; }

  .app-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 1.25rem;
  }
  .app-header .brand { display: flex; align-items: center; gap: 10px; }
  .brand-mark {
    display: flex; align-items: center; justify-content: center;
    color: var(--accent); flex-shrink: 0;
  }
  h1 {
    font-family: 'Fraunces', serif; font-optical-sizing: auto;
    font-size: 15px; font-weight: 600; margin: 0; letter-spacing: -0.01em;
  }

  .row { display: flex; gap: 8px; flex-wrap: wrap; align-items: center; }

  .pass-hero {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-card);
    padding: 16px 18px;
    margin-bottom: 0.9rem;
  }
  .pass-hero-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }
  .pass-hero .eyebrow {
    font-size: 10px; text-transform: uppercase; letter-spacing: 0.14em;
    color: var(--text-muted); font-weight: 600; margin-bottom: 6px;
  }
  .pass-hero .tripname {
    font-family: 'Fraunces', serif; font-optical-sizing: auto;
    font-size: 22px; font-weight: 600; line-height: 1.2; margin-bottom: 6px; letter-spacing: -0.01em;
    color: var(--text-primary);
  }
  .pass-hero .meta {
    font-size: 10.5px; color: var(--text-muted); font-weight: 600;
    text-transform: uppercase; letter-spacing: 0.04em;
  }
  .pass-hero-edit-group { display: flex; gap: 4px; flex-shrink: 0; }
  .pass-perf {
    position: relative; height: 0; border-top: 1.5px dashed var(--border-strong);
    margin: 14px -18px 0;
  }
  .pass-perf::before, .pass-perf::after {
    content: ''; position: absolute; top: -9px; width: 18px; height: 18px; border-radius: 50%;
    background: var(--bg-tint); border: 1px solid var(--border);
  }
  .pass-perf::before { left: -9px; }
  .pass-perf::after { right: -9px; }
  .pass-hero-stub {
    display: flex; justify-content: space-between; align-items: center;
    padding-top: 12px; gap: 10px;
  }
  .pass-hero-stub .stub-label {
    font-size: 9.5px; text-transform: uppercase; letter-spacing: 0.06em;
    color: var(--text-muted); font-weight: 600; margin-bottom: 2px;
  }
  .pass-hero-stub .stub-value { font-size: 15px; font-weight: 600; color: var(--text-primary); }
  .pass-hero-stub .stub-fx {
    font-size: 11.5px; color: var(--text-secondary); font-weight: 500;
    background: var(--surface-2); border-radius: 14px; padding: 5px 11px; white-space: normal; text-align: right; line-height: 1.5;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: var(--radius-lg);
    padding: 1.1rem;
    margin-bottom: 0.9rem;
    box-shadow: var(--shadow-card);
  }
  .card-head {
    display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.85rem;
  }
  .card-title {
    font-size: 11px; font-weight: 600; color: var(--text-muted);
    text-transform: uppercase; letter-spacing: 0.08em;
    display: flex; align-items: center; gap: 6px;
  }
  .label { font-size: 13px; color: var(--text-secondary); margin-bottom: 8px; display: flex; align-items: center; gap: 6px; }

  input, select, textarea.desc-input {
    height: 44px;
    border: 1.5px solid transparent;
    border-radius: var(--radius-sm);
    padding: 0 12px;
    font-size: 16px;
    background: var(--surface-2);
    color: var(--text-primary);
    width: 100%;
    transition: border-color 0.15s ease, background 0.15s ease, box-shadow 0.15s ease;
    font-family: inherit;
  }
  input::placeholder { color: var(--text-muted); }
  textarea.desc-input::placeholder { color: var(--text-muted); }
  textarea.desc-input {
    height: 44px; min-height: 44px; padding: 10px 12px; line-height: 1.4; resize: none; overflow-y: hidden;
    display: block; box-sizing: border-box; min-width: 0;
  }
  input:focus, select:focus, textarea.desc-input:focus { outline: none; border-color: var(--accent); background: var(--surface); box-shadow: 0 0 0 3px var(--accent-bg); }

  button {
    height: 44px;
    border: 1.5px solid var(--border-strong);
    border-radius: var(--radius-sm);
    background: var(--surface);
    color: var(--text-primary);
    font-size: 14px;
    font-weight: 500;
    padding: 0 16px;
    cursor: pointer;
    transition: all 0.12s ease;
    font-family: inherit;
  }
  button:hover { background: var(--surface-2); border-color: var(--border-strong); }
  button:active { transform: scale(0.97); }
  button:disabled { opacity: 0.45; cursor: default; }
  button.primary {
    background: var(--blue);
    color: white;
    border-color: var(--blue);
    box-shadow: 0 2px 8px rgba(74,108,247,0.3);
  }
  button.primary:hover { background: var(--blue-dark); border-color: var(--blue-dark); }
  button.ghost { border: none; background: none; color: var(--text-muted); padding: 4px; height: auto; }

  #scrollToTopBtn { transition: all 0.12s ease; }
  #scrollToTopBtn:active { transform: scale(0.94); }
  #scrollToTopBtn:hover { background: var(--surface-2); color: var(--text-primary); }
  .bottom-nav-btn { transition: color 0.12s ease, transform 0.1s ease; }
  .bottom-nav-btn:active { transform: scale(0.92); }
  .bottom-nav-btn.active { color: var(--blue, #4A6CF7) !important; }
  .bottom-nav-icon-wrap {
    display: flex; align-items: center; justify-content: center;
    width: 42px; height: 26px; border-radius: 999px; transition: background 0.15s ease;
  }
  .bottom-nav-btn.active .bottom-nav-icon-wrap { background: var(--accent-bg); }
  .bottom-nav-btn.active .bottom-nav-label { font-weight: 700; }

  .pill {
    display: inline-flex; align-items: center; gap: 6px;
    padding: 6px 14px; border-radius: 20px;
    border: 1.5px solid var(--border-strong);
    background: var(--surface); font-size: 13.5px; font-weight: 500; cursor: pointer;
    transition: all 0.12s ease;
  }
  .pill.active { background: var(--accent-bg); color: var(--accent-text); border-color: var(--accent); }

  .member-tag {
    display: inline-flex; align-items: center; gap: 4px;
    background: var(--surface-2); border-radius: 20px; padding: 6px 6px 6px 8px;
    font-size: 13.5px; font-weight: 500; color: var(--text-primary);
    user-select: none; transition: opacity 0.15s, box-shadow 0.15s;
  }
  .member-tag button { height: auto; border: none; background: none; padding: 3px 6px; font-size: 13px; color: var(--text-muted); }
  .member-tag button:hover { color: var(--danger); background: none; }
  .member-tag.dragging { opacity: 0.4; }
  .member-tag.drag-over { box-shadow: -3px 0 0 2px var(--accent); }
  .drag-handle {
    cursor: grab; color: var(--text-muted); font-size: 14px; padding: 0 3px;
    line-height: 1; touch-action: none;
  }
  .drag-handle:active { cursor: grabbing; }

  .expense-row {
    display: flex; align-items: center; gap: 10px;
    padding: 8px 0; border-bottom: 1px solid var(--border);
  }
  .expense-row:last-child { border-bottom: none; padding-bottom: 2px; }
  .expense-row:first-child { padding-top: 2px; }
  .expense-row-icon {
    width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
    display: flex; align-items: center; justify-content: center; font-size: 15px;
  }
  .expense-row-body { flex: 1; min-width: 0; }
  .expense-row-title {
    font-size: 14.5px; font-weight: 500; margin: 0;
    white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .expense-row-subtitle { font-size: 12px; margin: 1px 0 0; color: var(--text-primary); }
  .expense-row-subtitle .muted { color: var(--text-muted); }
  .expense-row-right { text-align: right; flex-shrink: 0; }
  .expense-row-amount { font-size: 14.5px; font-weight: 600; margin: 0; white-space: nowrap; }
  .expense-row-conversion { font-size: 11px; font-weight: 400; color: var(--text-muted); }
  .expense-row-date { font-size: 11px; color: var(--text-muted); white-space: nowrap; }
  .expense-row-meta-line { display: flex; align-items: center; justify-content: flex-end; gap: 4px; margin-top: 1px; }
  .expense-row-actions { display: flex; gap: 0; }
  .expense-main { font-size: 14.5px; }
  .expense-meta { font-size: 12px; color: var(--text-muted); margin-top: 3px; }
  .amount { font-weight: 600; font-size: 14.5px; white-space: nowrap; }
  .expense-actions { display: flex; gap: 2px; flex-shrink: 0; }

  /* Skeleton loading (item 18) - thay cho spinner đơn thuần, phác thảo trước hình
  dạng nội dung sắp hiện ra (tabs, card thành viên, vài dòng chi tiêu) kèm hiệu
  ứng "sáng lướt qua" (shimmer) để cảm giác đang tải mượt hơn là màn hình trắng
  chờ đợi. */
  @keyframes skeleton-shimmer {
    0% { background-position: -200px 0; }
    100% { background-position: calc(200px + 100%) 0; }
  }
  .skel {
    background: linear-gradient(90deg, var(--surface-2) 25%, var(--border) 37%, var(--surface-2) 63%);
    background-size: 400px 100%;
    animation: skeleton-shimmer 1.4s ease-in-out infinite;
    border-radius: var(--radius-sm);
  }

  .settlement-row {
    display: flex; align-items: center; gap: 10px; padding: 10px 0; font-size: 14px;
    border-bottom: 1px solid var(--border);
  }
  .settlement-row:last-child { border-bottom: none; }
  .settlement-row .spacer { flex: 1; }
  .settlement-arrow { color: var(--accent-2); font-weight: 600; }
  .settle-btn {
    border: 1.5px solid var(--success); background: none; color: var(--success);
    border-radius: 20px; padding: 3px 10px; font-size: 12px; font-weight: 600;
    cursor: pointer; white-space: nowrap; flex-shrink: 0;
    transition: background 0.12s, color 0.12s;
  }
  .settle-btn:hover { background: var(--success); color: white; }

  .empty {
    color: var(--text-muted); font-size: 13.5px; padding: 1.1rem 0; text-align: center;
  }

  .modal-overlay {
    position: fixed; inset: 0; background: rgba(26,26,46,0.55);
    display: flex; align-items: center; justify-content: center; padding: 1rem; z-index: 50;
    backdrop-filter: blur(2px);
  }
  .modal {
    background: var(--surface); border-radius: var(--radius-lg); padding: 1.4rem;
    width: 100%; max-width: 420px; max-height: 90vh; overflow-y: auto;
    box-shadow: var(--shadow-modal);
  }
  .modal h2 { font-size: 16.5px; font-weight: 600; margin: 0 0 14px; letter-spacing: -0.01em; }
  .field { margin-bottom: 14px; }
  .field label { font-size: 13px; font-weight: 500; color: var(--text-secondary); display: block; margin-bottom: 6px; }

  .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 1.1rem; }
  .tab {
    padding: 7px 15px; border-radius: 20px; border: 1.5px solid var(--border);
    background: var(--surface); font-size: 13.5px; font-weight: 500; cursor: pointer;
    color: var(--text-secondary); transition: all 0.12s ease;
  }
  .tab:hover { border-color: var(--border-strong); }
  .tab.active {
    background: var(--navy); color: white; border-color: var(--navy);
  }
  .tab.add-tab { color: var(--accent-text); border-color: var(--accent-bg); background: var(--accent-bg); }
  .tab.dragging { opacity: 0.5; }
  .tab.drag-over-tab { border-color: var(--accent-text); background: var(--accent-bg); }

  .toast {
    position: fixed; bottom: 88px; left: 50%; transform: translateX(-50%) translateY(0);
    background: var(--navy); color: white; padding: 10px 18px; border-radius: 24px;
    font-size: 13.5px; font-weight: 500; z-index: 100; box-shadow: 0 8px 24px rgba(26,26,46,0.25);
    animation: toast-in 0.22s cubic-bezier(0.34, 1.4, 0.64, 1);
  }
  .toast.toast-hide { animation: toast-out 0.18s ease-in forwards; }
  @keyframes toast-in {
    from { opacity: 0; transform: translateX(-50%) translateY(8px); }
    to { opacity: 1; transform: translateX(-50%) translateY(0); }
  }
  @keyframes toast-out {
    from { opacity: 1; transform: translateX(-50%) translateY(0); }
    to { opacity: 0; transform: translateX(-50%) translateY(8px); }
  }

  .total-line {
    text-align: right; font-size: 13px; color: var(--text-secondary); margin-top: 10px;
    padding-top: 10px; border-top: 1px solid var(--border);
  }
  .danger-link {
    color: var(--danger); font-size: 13px; font-weight: 500; background: none;
    border: none; padding: 6px 0; cursor: pointer;
  }

  .cat-badge {
    display: inline-flex; align-items: center; font-size: 10.5px; font-weight: 600;
    padding: 3px 8px; border-radius: 6px; margin-right: 7px;
    text-transform: uppercase; letter-spacing: 0.02em;
  }

  .balance-row {
    display: flex; justify-content: space-between; align-items: center;
    padding: 8px 0; font-size: 14px; border-bottom: 1px solid var(--border);
  }
  .balance-row:last-child { border-bottom: none; }
  .balance-name { font-weight: 500; }
  .balance-amt { font-weight: 600; }
  .balance-pos { color: var(--success); }
  .balance-neg { color: var(--danger); }
  .balance-note { color: var(--text-muted); font-size: 11.5px; font-weight: 400; margin-left: 4px; }

  .overview-head-row {
    display: grid; grid-template-columns: 1.1fr 0.9fr 0.9fr 0.9fr 0.9fr;
    padding: 0 0 6px; gap: 4px;
  }
  .overview-head-label {
    font-size: 10.5px; color: var(--text-muted); text-transform: uppercase;
    letter-spacing: 0.06em; text-align: right;
  }
  .overview-row {
    display: grid; grid-template-columns: 1.1fr 0.9fr 0.9fr 0.9fr 0.9fr;
    align-items: center; padding: 6px 0; gap: 4px; font-size: 14px;
  }
  .overview-val { text-align: right; font-variant-numeric: tabular-nums; font-size: 14px; }
  .overview-val-sub { text-align: right; font-variant-numeric: tabular-nums; font-size: 14px; }

  .icon-btn {
    width: 36px; height: 36px; border: 1px solid var(--border); background: var(--surface); padding: 0; cursor: pointer; display: inline-flex;
    align-items: center; justify-content: center;
    color: var(--text-secondary); border-radius: 11px; box-shadow: var(--shadow-card); transition: transform 0.12s ease, color 0.12s ease, border-color 0.12s ease;
  }
  .icon-btn:hover { color: var(--text-primary); border-color: var(--border-strong); }
  .icon-btn:active { transform: scale(0.92); }
  .avatar-btn {
    width: 36px; height: 36px; border-radius: 50%; border: none; padding: 0; cursor: pointer;
    background: var(--accent); color: #fff; font-size: 14px; font-weight: 700; line-height: 1;
    display: inline-flex; align-items: center; justify-content: center;
    box-shadow: var(--shadow-card); transition: transform 0.12s ease;
  }
  .avatar-btn:active { transform: scale(0.92); }
  .avatar-lg {
    width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
    background: var(--accent); color: #fff; font-size: 18px; font-weight: 700;
    display: inline-flex; align-items: center; justify-content: center;
  }

  .lang-toggle-btn {
    font-size: 11px !important;
    font-weight: 700 !important;
    letter-spacing: 0.06em;
    padding: 3px 8px !important;
    height: 30px !important;
    min-width: auto !important;
    border: 1.5px solid var(--border) !important;
    border-radius: 20px !important;
    background: transparent !important;
    color: var(--text-muted) !important;
    box-shadow: none !important;
    line-height: 1 !important;
  }
  .lang-toggle-btn:hover {
    border-color: var(--accent) !important;
    color: var(--accent) !important;
  }


  #refreshBtn.syncing svg { animation: spin 0.8s linear infinite; }
  .sync-dot {
    width: 7px; height: 7px; border-radius: 50%; background: var(--text-muted);
    display: inline-block; flex-shrink: 0;
  }
  .sync-dot.has-count {
    width: auto; min-width: 18px; height: 18px; padding: 0 5px; border-radius: 9px;
    background: #F59E0B; color: #fff; font-size: 11px; font-weight: 700; line-height: 18px;
    text-align: center; cursor: pointer; animation: none;
  }
  .sync-dot.has-count.failed { background: var(--danger); }
  .unsynced-item { padding: 10px 0; border-top: 1px solid var(--border); }
  .unsynced-item:first-of-type { border-top: 0; }
  /* Nút nổi "Có dữ liệu mới": nằm trên thanh điều hướng, không đẩy nội dung (xem checkForFreshData) */
  #freshBanner {
    position: fixed; left: 50%; bottom: calc(86px + env(safe-area-inset-bottom, 0px)); z-index: 42;
    display: flex; align-items: stretch; max-width: calc(100vw - 112px);
    background: var(--surface); border: 1px solid var(--border-strong); border-radius: 999px;
    box-shadow: 0 10px 28px -10px rgba(26,26,46,0.28), 0 1px 3px rgba(26,26,46,0.08);
    opacity: 0; visibility: hidden; pointer-events: none;
    transform: translateX(-50%) translateY(10px);
    transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.34, 1.3, 0.64, 1), visibility 0s linear 0.22s;
  }
  #freshBanner.show {
    opacity: 1; visibility: visible; pointer-events: auto;
    transform: translateX(-50%) translateY(0);
    transition: opacity 0.2s ease, transform 0.22s cubic-bezier(0.34, 1.3, 0.64, 1), visibility 0s;
  }
  #freshBanner .fresh-main {
    display: flex; align-items: center; gap: 9px; padding: 7px 8px 7px 8px;
    background: none; border: 0; border-radius: 999px 0 0 999px; cursor: pointer;
    font: inherit; color: var(--text-primary); min-width: 0;
  }
  #freshBanner .fresh-main:active { background: var(--surface-2); }
  #freshBanner .fresh-ic {
    width: 28px; height: 28px; border-radius: 50%; flex-shrink: 0;
    background: var(--accent-bg); color: var(--accent-text);
    display: flex; align-items: center; justify-content: center;
  }
  #freshBanner .fresh-text { display: flex; align-items: baseline; gap: 7px; white-space: nowrap; overflow: hidden; }
  #freshBanner .fresh-title { font-size: 13px; font-weight: 600; }
  #freshBanner .fresh-action { font-size: 13px; font-weight: 700; color: var(--accent-text); }
  #freshBanner .fresh-close {
    width: 34px; display: flex; align-items: center; justify-content: center;
    background: none; border: 0; border-left: 1px solid var(--border); border-radius: 0 999px 999px 0;
    color: var(--text-muted); cursor: pointer; padding: 0;
  }
  #freshBanner .fresh-close:active { background: var(--surface-2); }
  .sync-dot.ok { background: var(--success); }
  .sync-dot.error { background: var(--danger); }
  .sync-dot.offline { background: #F59E0B; animation: pulse-offline 2s infinite; }
  @keyframes pulse-offline {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.5; }
  }

  .setup-banner {
    background: #FFF7E8; border: 1px solid #F0CB7C; border-radius: var(--radius);
    padding: 14px; font-size: 13.5px; margin-bottom: 1rem; color: #7A5414;
  }

  .spinner {
    display: inline-block; width: 14px; height: 14px; border: 2px solid var(--border-strong);
    border-top-color: var(--accent); border-radius: 50%; animation: spin 0.7s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }
  @keyframes tab-pop {
    from { transform: scale(0.94); }
    to { transform: scale(1); }
  }
  .amount-input-large {
    font-size: 22px; font-weight: 600;
  }
  .amount-input-large::placeholder {
    /* Placeholder chỉ là gợi ý, KHÔNG dùng chung độ đậm/cỡ chữ với giá trị thật
    đã gõ - tránh nhìn giống như đã có sẵn số tiền, dễ gây nhầm lẫn. */
    font-size: 14px; font-weight: 400; color: var(--text-muted);
  }
  .datetime-input-compact {
    /* Ngày/giờ ít khi cần sửa (thường đã đúng sẵn "hôm nay, bây giờ") - làm nhỏ
    gọn, ít nổi bật hơn Amount/Paid by, nhưng VẪN LÀ input thật, bấm 1 phát mở
    lịch/đồng hồ ngay, không qua bước "Sửa" trung gian nào (đã thử và bị phản
    hồi là bất tiện, thêm thao tác thừa cho 1 field ít khi cần đổi). */
    height: 34px; font-size: 13px; padding: 0 8px;
    background: transparent; border: 1px solid var(--border); color: var(--text-secondary);
  }
  .datetime-input-compact:focus {
    background: var(--surface-2); border-color: var(--accent); box-shadow: none;
  }
  .split-mode { display: flex; gap: 4px; margin-top: 12px; padding: 3px; background: var(--surface-2, #F0F1F6); border-radius: 10px; }
  .split-mode button { flex: 1; height: 34px; border: none; background: transparent; border-radius: 8px; font-size: 13px; font-weight: 600; color: var(--text-muted); cursor: pointer; box-shadow: none; }
  .split-mode button.active { background: var(--surface); color: var(--accent-text); box-shadow: 0 1px 3px rgba(0,0,0,.12); }
  .split-custom { margin-top: 10px; }
  .split-hint { font-size: 12px; color: var(--text-muted); margin-bottom: 8px; }
  .split-row { margin-bottom: 8px; }
  .split-row-main { display: flex; align-items: center; gap: 10px; }
  .split-name { flex: 1; min-width: 0; font-size: 14px; font-weight: 500; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .split-input { width: 175px; flex: none; text-align: right; font-variant-numeric: tabular-nums; }
  .split-input::placeholder { color: var(--text-muted); opacity: .75; }
  .split-input:disabled { opacity: .5; }
  .move-trip-field { margin-bottom: 12px; }
  .move-trip-field.moved select { border-color: #E8A04C; background: #FFFBF4; }
  .move-note { margin-top: 8px; padding: 9px 12px; background: #FFF6EA; border-radius: 10px; font-size: 12.5px; line-height: 1.45; color: #8A5A1E; animation: move-note-in 0.18s ease-out; }
  .move-note-head { font-weight: 600; }
  .move-note-item { margin-top: 3px; padding-left: 12px; position: relative; }
  .move-note-item::before { content: ''; position: absolute; left: 2px; top: 0.62em; width: 4px; height: 4px; border-radius: 50%; background: #D9822B; }
  @keyframes move-note-in { from { opacity: 0; transform: translateY(-4px); } to { opacity: 1; transform: none; } }
  .split-summary { font-size: 13px; font-weight: 600; text-align: right; margin-top: 4px; min-height: 18px; }
  .split-summary.ok { color: var(--success, #1E8E5A); }
  .split-summary.bad { color: var(--danger); }
  .amount-keypad { margin-top: 10px; }
  .amount-keypad-row { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; margin-bottom: 8px; }
  .amount-key-span2 { grid-column: span 2; }
  .amount-key.amount-key-op { background: #FFF6EA; color: #D9822B; font-size: 18px; font-weight: 500; }
  .amount-key.amount-key-op:active { background: #FFE6C7; }
  .amount-key.amount-key-eq { background: #FFF6EA; color: #D9822B; font-size: 18px; font-weight: 600; }
  .amount-key.amount-key-eq:active { background: #FFE6C7; }
  .extra-cur-row { display: flex; align-items: center; gap: 6px; margin-bottom: 8px; }
  .extra-cur-row input { height: 38px; margin: 0; min-width: 0; }
  .extra-cur-code { width: 88px; flex: none; text-transform: uppercase; text-align: center; font-weight: 600; padding-left: 6px; padding-right: 6px; }
  .extra-cur-rate { flex: 1; }
  .extra-cur-one, .extra-cur-eq, .extra-cur-home { font-size: 13px; color: var(--text-secondary); flex: none; }
  .extra-cur-del { width: 30px; height: 30px; flex: none; border: none; background: transparent; color: var(--text-muted); font-size: 15px; cursor: pointer; border-radius: 50%; padding: 0; }
  .extra-cur-add { border: 1.5px dashed var(--border-strong); background: transparent; color: var(--accent-text); font-size: 13px; font-weight: 600; border-radius: var(--radius-sm); height: 36px; width: 100%; cursor: pointer; }
  .rate-row { display: flex; align-items: center; gap: 8px; margin-top: 8px; min-height: 34px; font-size: 13px; color: var(--text-secondary); }
  .rate-row .rate-lead { flex: 1; min-width: 0; white-space: nowrap; }
  .rate-row input { width: 96px; height: 34px; margin: 0; text-align: right; flex: none; }
  .rate-chip { font-size: 11px; font-weight: 700; color: #C2570C; background: #FFF1E0; border-radius: 10px; padding: 2px 8px; flex: none; }
  .fund-block { padding: 6px 0 10px; border-bottom: 1px solid var(--border); }
  .fund-block:last-child { border-bottom: none; padding-bottom: 2px; }
  .fund-cur { font-size: 11.5px; font-weight: 700; letter-spacing: 0.04em; color: var(--text-muted); margin-bottom: 2px; }
  .fund-sub { color: var(--text-muted); font-weight: 500; font-size: 12px; }
  .fund-toggle { margin-top: 4px; border: none !important; background: transparent !important; box-shadow: none; height: auto; min-height: 0; padding: 4px 0; font-size: 12.5px; font-weight: 600; color: var(--accent-text); cursor: pointer; }
  .fund-list { margin-top: 4px; background: var(--surface-2); border-radius: 10px; padding: 4px 10px; }
  .fund-item { display: flex; align-items: baseline; gap: 8px; padding: 6px 0; font-size: 12.5px; font-variant-numeric: tabular-nums; }
  .fund-item + .fund-item { border-top: 1px solid var(--border); }
  .fund-item-date { color: var(--text-muted); flex: none; width: 38px; }
  .fund-item-main { flex: 1; min-width: 0; color: var(--text-primary); }
  .fund-item-home { color: var(--text-secondary); flex: none; }
  .rate-calc { display: flex; align-items: center; gap: 8px; margin-top: 6px; font-size: 13px; color: var(--text-secondary); }
  .rate-calc .rate-calc-lead { flex: 1; min-width: 0; }
  .rate-calc input { width: 96px; height: 34px; margin: 0; text-align: right; flex: none; }
  .rate-row input.kp-active, .rate-calc input.kp-active { border-color: var(--accent); background: var(--accent-bg); }
  .rate-row input[readonly], .rate-calc input[readonly] { cursor: pointer; }
  .rate-calc .rate-calc-unit { width: 74px; flex: none; text-align: left; }
  .rate-calc select { width: 74px; height: 34px; margin: 0; padding: 0 6px; flex: none; }
  .rate-calc-hint { margin-top: 4px; font-size: 12px; color: var(--text-muted); text-align: right; min-height: 16px; font-variant-numeric: tabular-nums; }
  .rate-btn { height: 30px; padding: 0 12px; border-radius: 15px; border: 1px solid var(--border-strong); background: var(--surface); color: var(--accent-text); font-size: 12.5px; font-weight: 600; cursor: pointer; flex: none; }
  .expr-result { font-size: 13px; font-weight: 600; text-align: right; color: var(--accent-text); font-variant-numeric: tabular-nums; }
  .expr-result.bad { color: var(--danger); }
  /* Kết quả phép tính nằm trên dòng nhãn "Số tiền": dòng này luôn có sẵn nên chữ hiện ra không làm layout nhảy */
  .label-row { display: flex; justify-content: space-between; align-items: baseline; gap: 10px; margin-bottom: 6px; line-height: 18px; }
  .field .label-row label { margin: 0; line-height: 18px; }
  .label-row .expr-result { line-height: 18px; white-space: nowrap; flex: none; }
  /* Chỉ dùng cho dòng kết quả dưới ô nhập của máy tính (ô số tiền riêng) */
  .split-row .expr-result { margin-top: 4px; }
  .split-row .expr-result:empty { display: none; }
  button.primary[data-err="1"] { background: var(--danger); border-color: var(--danger); }
  .amount-key {
    flex: 1; height: 48px; font-size: 18px; font-weight: 600;
    background: var(--surface-2); border: none; color: var(--text-primary);
    border-radius: var(--radius-sm);
  }
  .amount-key:active { background: var(--accent-bg); }
  .amount-key-utility { background: var(--border); color: var(--text-secondary); font-size: 14px; font-weight: 600; }
  .amount-key-backspace { font-size: 16px; color: var(--danger); }

  /* Category summary chart */
  .cat-chart-row {
    display: flex; align-items: center; gap: 10px; padding: 7px 0; font-size: 13.5px;
  }
  .cat-chart-label { width: 76px; flex-shrink: 0; color: var(--text-secondary); font-weight: 500; }
  .cat-chart-bar-track {
    flex: 1; height: 9px; border-radius: 5px; background: var(--surface-2); overflow: hidden;
    display: block; position: relative;
  }
  .cat-chart-bar-fill { display: block; height: 100%; border-radius: 5px; }
  .cat-chart-amt { width: 64px; text-align: right; font-weight: 600; flex-shrink: 0; }
  .cat-chart-pct { width: 38px; text-align: right; color: var(--text-muted); font-size: 11.5px; flex-shrink: 0; }

  .donut-wrap { display: flex; align-items: center; gap: 1.2rem; flex-wrap: wrap; }
  .donut-legend { flex: 1; min-width: 160px; display: flex; flex-direction: column; gap: 6px; }
  .legend-item { display: flex; align-items: center; gap: 8px; font-size: 12.5px; }
  .legend-dot { width: 9px; height: 9px; border-radius: 50%; flex-shrink: 0; }
  .legend-label { color: var(--text-secondary); flex: 1; }
  .legend-val { font-weight: 600; color: var(--text-primary); }
</style>
</head>
<body>
<div class="wrap">
  <div class="app-header">
    <div class="brand">
      <div class="brand-mark">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M7 10h13l-3.5-3.5"/>
          <path d="M17 16H4l3.5 3.5"/>
        </svg>
      </div>
      <h1>TripSplit</h1>
    </div>
    <div class="row" style="gap:6px;">
      <button class="avatar-btn" id="switchWorkspaceBtn" onclick="window.app.switchWorkspace()" aria-label="User / Người dùng" title="User / Người dùng"><span id="wsAvatarInitial">?</span></button>
      <button class="icon-btn" id="shareBtn" onclick="window.app.openShare()" aria-label="Share" title="Share">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="12" r="2.3"/><circle cx="17.5" cy="5.5" r="2.3"/><circle cx="17.5" cy="18.5" r="2.3"/><path d="M8.1 10.8l7.3-4.2"/><path d="M8.1 13.2l7.3 4.2"/></svg>
      </button>
      <button class="icon-btn" onclick="window.app.manualRefresh()" aria-label="Sync" title="Sync data" id="refreshBtn">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11A8 8 0 1 0 19.5 15.5"/><path d="M20 5v6h-6"/></svg>
      </button>
      <button class="icon-btn" onclick="window.app.hardReloadApp()" aria-label="Reload app" title="Reload app (get latest version)">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 16.5v-9"/><path d="M8.3 11.2 12 7.5l3.7 3.7"/></svg>
      </button>
      <button class="icon-btn" onclick="window.app.openHelp()" aria-label="Help" title="Help">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M9.3 9.3a2.7 2.7 0 1 1 3.9 2.4c-.8.4-1.2 1-1.2 1.8v.3"/><circle cx="12" cy="17" r="0.6" fill="currentColor" stroke="none"/></svg>
      </button>
      <button class="icon-btn lang-toggle-btn" onclick="toggleAppLang()" id="langToggleBtn" title="Switch language / Đổi ngôn ngữ" style="font-size:12px; font-weight:700; min-width:32px; letter-spacing:0.02em;">EN</button>
      <span id="syncDot" class="sync-dot" title="Sync status"></span>
    </div>
  </div>
  <div id="pullRefreshIndicator" style="
    position:fixed; top:0; left:0; right:0; z-index:44; display:flex; justify-content:center;
    padding-top:14px; height:0; overflow:visible; pointer-events:none;
  ">
    <div style="position:relative; width:30px; height:30px;">
      <svg id="pullRefreshRing" width="30" height="30" viewBox="0 0 30 30" style="position:absolute; top:0; left:0; opacity:0; transition:opacity 0.12s;">
        <circle cx="15" cy="15" r="12" fill="var(--surface, #fff)" stroke="var(--border, #E4E5F0)" stroke-width="1.5" style="filter:drop-shadow(0 2px 6px rgba(26,26,46,0.15));"></circle>
        <circle id="pullRefreshProgress" cx="15" cy="15" r="10.5" fill="none" stroke="var(--blue, #4A6CF7)" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="65.97" stroke-dashoffset="65.97" transform="rotate(-90 15 15)"></circle>
      </svg>
      <span id="pullRefreshCenterIcon" style="
        position:absolute; top:0; left:0; width:30px; height:30px; display:flex; align-items:center;
        justify-content:center; font-size:13px; color:var(--blue, #4A6CF7); opacity:0; transition:opacity 0.12s;
      ">↻</span>
    </div>
  </div>
  <div id="app"></div>
  <button id="scrollToTopBtn" onclick="window.app.scrollToTop()" aria-label="Scroll to top" title="Scroll to top" style="
    display:none; position:fixed; bottom:88px; right:max(20px, calc((100vw - 512px) / 2 + 20px)); z-index:40;
    width:46px; height:46px; border-radius:50%; border:1.5px solid var(--border-strong, #CBCFE8);
    background:var(--surface, #fff); color:var(--text-muted, #9295B0); font-size:16px;
    align-items:center; justify-content:center; box-shadow:var(--shadow-card, 0 1px 8px rgba(26,26,46,0.06));
    cursor:pointer;
  ">↑</button>

  <div id="freshBanner" role="status" aria-live="polite">
    <button class="fresh-main" onclick="window.app.applyFreshData()" aria-label="Update data">
      <span class="fresh-ic"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11A8 8 0 1 0 19.5 15.5"/><path d="M20 5v6h-6"/></svg></span>
      <span class="fresh-text"><span class="fresh-title" id="freshBannerTitle">Có dữ liệu mới</span><span class="fresh-action" id="freshBannerAction">Cập nhật</span></span>
    </button>
    <button class="fresh-close" onclick="window.app.dismissFreshBanner()" aria-label="Dismiss">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>
    </button>
  </div>

  <nav id="bottomNav" style="
    position:fixed; left:0; right:0; bottom:0; z-index:45;
    display:flex; justify-content:center;
    background:var(--surface, #fff); border-top:1px solid var(--border, #E4E5F0);
    box-shadow:0 -2px 12px rgba(26,26,46,0.06);
    padding-bottom:calc(10px + env(safe-area-inset-bottom, 0px));
  ">
    <div style="width:100%; max-width:512px; display:flex; align-items:center; justify-content:space-around; height:64px; padding:0 6px;">
      <button class="bottom-nav-btn" onclick="window.app.navGoToTrip()" aria-label="Trip" style="background:none; border:none; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; cursor:pointer; color:var(--text-muted); flex:1; height:100%;">
        <span class="bottom-nav-icon-wrap"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M4 12h16"/></svg></span>
        <span id="navLabelTrip" class="bottom-nav-label" style="font-size:9.5px; font-weight:500;">Trip</span>
      </button>
      <button class="bottom-nav-btn" onclick="window.app.navGoToWorkspace()" aria-label="All Trips" style="background:none; border:none; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; cursor:pointer; color:var(--text-muted); flex:1; height:100%;">
        <span class="bottom-nav-icon-wrap"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg></span>
        <span id="navLabelWorkspace" class="bottom-nav-label" style="font-size:9.5px; font-weight:500;">All</span>
      </button>
      <button class="bottom-nav-btn" onclick="window.app.navQuickAddExpense()" aria-label="Add expense" style="
        background:var(--blue, #4A6CF7); border:none; width:48px; height:48px; border-radius:50%;
        display:flex; align-items:center; justify-content:center; cursor:pointer; color:#fff;
        font-size:23px; box-shadow:0 3px 10px rgba(74,108,247,0.4); margin:0 4px; flex-shrink:0;
      ">＋</button>
      <button class="bottom-nav-btn" onclick="window.app.navGoToSettlement()" aria-label="Settlement" style="background:none; border:none; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; cursor:pointer; color:var(--text-muted); flex:1; height:100%;">
        <span class="bottom-nav-icon-wrap"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M6 12h.01M18 12h.01"/></svg></span>
        <span id="navLabelSettlement" class="bottom-nav-label" style="font-size:9.5px; font-weight:500;">Split</span>
      </button>
      <button class="bottom-nav-btn" onclick="window.app.navGoToHistory()" aria-label="History" style="background:none; border:none; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:1px; cursor:pointer; color:var(--text-muted); flex:1; height:100%;">
        <span class="bottom-nav-icon-wrap"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v5h5"/><path d="M3.05 13a9 9 0 1 0 .5-4.5"/><path d="M12 7v5l4 2"/></svg></span>
        <span id="navLabelHistory" class="bottom-nav-label" style="font-size:9.5px; font-weight:500;">History</span>
      </button>
    </div>
  </nav>
</div>

<script>
// ══════════════════════════════════════════════════════════════
// i18n — bilingual support (VI / EN)
// ══════════════════════════════════════════════════════════════
let appLang = localStorage.getItem('ts_app_lang') || 'vi';
function setLang(lang) {
  appLang = lang;
  localStorage.setItem('ts_app_lang', lang);
  // Nếu đang ở workspace setup screen, re-render nó thay vì render() chính
  if (!WORKSPACE_ID) {
    renderWorkspaceSetup(null);
  } else {
    render();
  }
}
function toggleAppLang() { setLang(appLang === 'vi' ? 'en' : 'vi'); }

const APP_TRANSLATIONS = {
  vi: {
    home_currency_label: 'Đơn vị tiền tệ nội địa',
    has_foreign_currency: 'Trip này có chi tiêu bằng ngoại tệ',
    trip_rate_hint: 'Đây là tỷ giá gốc của trip. Khi thêm chi tiêu, bạn vẫn chỉnh được tỷ giá riêng cho từng giao dịch.',
    trip_rate_hint2: 'Đổi tỷ giá gốc sẽ áp dụng lại cho các chi tiêu chưa chỉnh tỷ giá riêng. Chi tiêu đã chỉnh riêng thì giữ nguyên.',
    new_trip_title: 'Tạo trip mới',
    new_trip_name_label: 'Tên trip',
    new_trip_name_placeholder: 'ví dụ Nhật Bản 2025',
    btn_cancel: 'Hủy',
    btn_create: 'Tạo',
    btn_save: 'Lưu',
    btn_delete: 'Xóa',
    btn_add_expense: '+ Thêm chi tiêu',
    btn_add_member: 'Thêm',
    member_placeholder: 'Tên thành viên',
    quick_add_member_hint: 'Hay đi chung nhất:',
    member_hint: 'Bấm tên để sửa · Kéo ⠿ để sắp xếp',
    no_expense: 'Chưa có chi tiêu nào.',
    expense_filter_all_payer: 'Tất cả người trả',
    expense_filter_all_split: 'Tất cả người được chia',
    filters_label: 'Bộ lọc',
    remove_filter_aria: 'Bỏ bộ lọc này',
    expense_filter_all_cat: 'Tất cả loại',
    expense_total: 'Tổng chi',
    col_paid: 'Đã chi',
    col_used: 'Đã dùng',
    col_balance: 'Số dư',
    col_net_payment: 'Tất toán',
    settle_paid_word: 'Trả',
    settle_received_word: 'Nhận',
    balance_note: 'Đã chi − Đã dùng = Số dư. "Đã dùng" không tính tiền góp quỹ.',
    will_receive: '(sẽ nhận lại)',
    needs_to_pay: '(cần trả thêm)',
    settled: '(đã hòa sổ)',
    all_settled: 'Mọi người đã hòa sổ.',
    cat_other: 'Khác',
    cat_food: 'Ăn uống',
    cat_transport: 'Di chuyển',
    cat_stay: 'Chỗ ở',
    cat_activity: 'Vui chơi',
    cat_shopping: 'Mua sắm',
    cat_fund: 'Góp quỹ',
    cat_payment: 'Thanh toán',
    tab_expense: 'Chi tiêu',
    tab_fund: 'Góp quỹ',
    tab_payment: 'Thanh toán',
    cash_fund_remaining: 'Quỹ tiền mặt chung còn lại',
    settlement_title: 'Kết quả chia tiền',
    overview_title: 'Tổng quan từng người',
    chart_by_cat: 'Chi tiêu theo loại',
    cash_fund_card: 'Quỹ tiền mặt chung',
    fund_contributed: 'Đã góp',
    fund_avg_rate: 'Tỷ giá trung bình',
    fund_spent: 'Đã chi',
    fund_exchanges: '{n} lần đổi',
    chart_by_day: 'Chi tiêu theo ngày',
    add_expense_title: 'Thêm chi tiêu',
    edit_expense_title: 'Sửa chi tiêu',
    move_trip_label: 'Trip',
    move_pick_payer: 'Chọn người trả',
    move_diff_home: 'khác tiền tệ gốc',
    move_note_head: 'Chuyển sang "{b}"',
    move_note_payer: 'Chọn lại người trả ("{n}" không thuộc trip này)',
    move_note_split: 'Bỏ khỏi phần chia: {n}',
    move_note_currency: 'Trip này không có {c}, dùng tiền gốc',
    toast_moved_trip: 'Đã chuyển sang "{b}"',
    act_moved_expense: 'Chuyển chi tiêu',
    act_moved_from: 'từ',
    paid_by_label: 'Ai trả',
    date_label: 'Ngày',
    time_label: 'Giờ',
    currency_label: 'Đơn vị tiền',
    amount_label: 'Số tiền',
    desc_label: 'Mô tả (không bắt buộc)',
    cat_label: 'Loại chi tiêu',
    split_label: 'Chia cho (bỏ trống = cả nhóm)',
    expr_div_zero: 'Không chia được cho 0',
    split_mode_equal: 'Chia đều',
    split_mode_custom: 'Số tiền riêng',
    split_need_total: 'Nhập tổng số tiền ở trên trước',
    split_auto_hint: 'Ô để trống sẽ tự chia đều phần còn lại',
    split_sum_ok: 'Khớp tổng',
    split_sum_short: 'Còn thiếu',
    split_sum_over: 'Vượt',
    split_err_pick: 'Chọn ít nhất 1 người để chia',
    split_err_mismatch: 'Tổng số tiền từng người chưa khớp với tổng khoản chi',
    select_all_btn: 'Chọn tất cả',
    deselect_all_btn: 'Bỏ chọn tất cả',
    edit_link: 'Sửa',
    keypad_done: 'Xong',
    keypad_clear: 'Xóa hết',
    aria_backspace: 'Xóa 1 ký tự',
    btn_save_expense: 'Lưu chi tiêu',
    tip_balance: "Muc Tong quan tung nguoi cho thay so du thuc te.",
    tip_foreign: "Khi tao trip, tick Co chi tieu bang ngoai te.",
    tip_cashfund: "Dung thanh vien Quy chung de ghi khoan gop tien mat chung.",
    // rename/edit member
    rename_trip_title: 'Sửa trip',
    edit_member_title: 'Sửa tên thành viên',
    old_name_label: 'Tên cũ',
    new_name_label: 'Tên mới',
    del_trip_title: 'Xóa trip',
    del_trip_confirm: 'Xóa trip và toàn bộ chi tiêu trong đó?',
    del_member_title: 'Xóa thành viên',
    del_member_confirm_prefix: 'Xóa thành viên',
    del_member_confirm_suffix: 'và mọi khoản chi tiêu có liên quan?',
    // export
    export_summary_header: 'Tổng kết chia tiền',
    export_overview_header: 'Tổng quan',
    export_cashfund_header: 'Quỹ tiền mặt chung còn lại',
    export_settlement_header: 'Kết quả thanh toán',
    export_col_date: 'Ngày', export_col_time: 'Giờ', export_col_cat: 'Loại',
    export_col_payer: 'Người trả', export_col_desc: 'Mô tả',
    extra_currencies_label: 'Ngoại tệ khác (tùy chọn)',
    extra_currencies_add: 'Thêm ngoại tệ',
    extra_currency_del_aria: 'Xóa ngoại tệ',
    toast_extra_incomplete: 'Ngoại tệ khác: cần nhập đủ mã và tỷ giá (lớn hơn 0)',
    toast_extra_duplicate: 'Ngoại tệ trùng với tiền chính hoặc ngoại tệ chính:',
    toast_cant_remove_currency: 'Không thể bỏ ngoại tệ đã có chi tiêu:',
    rate_row_label: 'Tỷ giá',
    rate_change: 'Đổi',
    rate_calc_lead: 'Tính từ số đã đưa',
    rate_calc_buy: 'Giá mua 1 {c} =',
    rate_calc_need_buy: 'Nhập giá bạn đã mua {c}',
    rate_calc_cur: 'Đơn vị đã đưa',
    rate_calc_need_amount: 'Nhập số tiền nhận được ở trên trước',
    rate_calc_idle: 'Nhập số đã đưa để đổi lấy {n} {c}',
    rate_ok: 'OK',
    rate_default: 'Mặc định',
    rate_custom_chip: 'riêng',
    toast_rate_invalid: 'Tỷ giá phải lớn hơn 0',
    export_col_orig_amount: 'Số tiền gốc', export_col_orig_unit: 'Đơn vị', export_col_rate: 'Tỷ giá',
    export_col_home_amount: 'Số tiền (home)',
    export_col_split: 'Chia cho',
    export_col_paid: 'Đã chi (home)', export_col_used: 'Đã dùng (home)', export_col_settled: 'Tất toán (home)', export_col_bal: 'Số dư (home)',
    export_member_share_prefix: 'Phần của',
    export_no_split: 'Không chia (góp quỹ)',
    export_split_all: 'Cả nhóm',
    export_transfers_for: 'chuyển cho',
    export_all_settled: 'Mọi người đã hòa sổ',
    toast_csv_done: 'Đã tải file CSV',
    toast_copy_done: 'Đã copy vào clipboard',
    toast_settle_done: 'Đã đánh dấu thanh toán',
    // misc
    fund_member: 'Quỹ chung',
    fund_remaining_label: 'Còn lại',
    custom_currency_placeholder: 'ví dụ LAK, MYR, Kip...',
    rate_placeholder: 'ví dụ 165',
    foreign_currency_label: 'Đơn vị ngoại tệ',
    new_trip: '+ Trip mới',
    no_trip: 'Chưa có trip nào. Bấm "+ Trip mới" để bắt đầu.',
    share_for: 'chia',
    archived_label: '(lưu trữ)',
    pct_label: 'Tổng',
    help_q1: 'Cách dùng',
    expense_section: 'CHI TIÊU',
    members_section: 'THÀNH VIÊN',
    filter_all_cat: 'Tất cả loại',
    filter_total: 'Tổng (đã lọc)',
    filter_date_all: 'Tất cả',
    filter_date_last7: '7 ngày qua',
    filter_date_last30: '30 ngày qua',
    filter_date_week: 'Tuần này',
    filter_date_lastweek: 'Tuần trước',
    filter_date_month: 'Tháng này',
    filter_date_lastmonth: 'Tháng trước',
    filter_date_custom: 'Tùy chỉnh...',
    filter_date_from: 'Từ ngày',
    filter_date_to: 'Đến ngày',
    filter_date_note: 'Lọc theo thời gian cũng áp dụng cho bảng Tổng quan và biểu đồ bên dưới (không áp dụng cho Kết quả chia tiền).',
    pagination_prev: '‹ Trước',
    pagination_next: 'Sau ›',
    pagination_page_label: 'Trang',
    save_changes_btn: 'Lưu thay đổi',
    expense_paid_for: 'trả cho',
    expense_paid: 'đã trả',
    split_all_group: 'chia cả nhóm',
    total_spending: 'Tổng chi',
    chart_total: 'TỔNG CHI TIÊU',
    overview_paid: 'ĐÃ CHI',
    overview_used: 'ĐÃ DÙNG',
    overview_settled: 'TẤT TOÁN',
    overview_balance: 'SỐ DƯ',
    overview_note: 'Đã chi − Đã dùng − Đã tất toán = Số dư. "Đã dùng" không tính tiền góp quỹ. "Đã tất toán": dấu + là đã nhận thanh toán, dấu − là đã trả thanh toán.',
    overview_tap_hint: '👆 Bấm vào tên để xem chi tiết giao dịch của từng người',
    settlement_copy: 'Copy dạng text',
    btn_archive: 'Lưu trữ trip',
    btn_unarchive: 'Bỏ lưu trữ',
    btn_delete_trip: 'Xóa trip này',
    confirm_delete_expense: 'Xóa chi tiêu này? Không thể hoàn tác.',
    confirm_delete_trip: 'Xóa trip này? Không thể hoàn tác, dữ liệu sẽ mất với mọi người.',
    confirm_archive_trip: 'Lưu trữ trip này? Trip sẽ ẩn khỏi danh sách chính, có thể bỏ lưu trữ lại sau.',
    confirm_delete_member_prefix: 'Xóa thành viên',
    confirm_delete_member_suffix: 'và mọi khoản chi tiêu có liên quan?',
    loading_text: 'Đang tải dữ liệu...',
    amount_label_vnd: 'Số tiền',
    amount_hint_k: '(nhập theo nghìn đồng, ví dụ 150 = 150k)',
    amount_placeholder: 'ví dụ 150',
    amount_placeholder_foreign: 'ví dụ 5000',
    desc_placeholder: 'Ăn tối, taxi, khách sạn...',
    save_expense_btn: 'Lưu chi tiêu',
    split_with_everyone: 'Cả nhóm',
    paid_group: 'chia cả nhóm',
    sync_latest: 'Đồng bộ dữ liệu mới nhất',
    help_title: 'Hướng dẫn sử dụng',
    aria_close: 'Đóng',
    help_got_it: 'Đã hiểu',
    help_g1_title: '🚀 Bắt đầu',
    help_g1_body: '<li>Lần đầu mở app, đặt 1 tên riêng cho workspace — app tự nhớ, không cần nhập lại</li><li>"+ Trip mới" → đặt tên trip → thêm thành viên (có gợi ý người hay đi chung ở trip trước)</li><li>"+ Thêm chi tiêu" → chọn ai trả, số tiền, chia cho ai (nếu workspace dùng VNĐ, nhập theo <strong>ngàn đồng</strong> cho nhanh, vd gõ 90 = 90.000đ)</li>',
    help_g2_title: '💵 Chi tiêu đặc biệt',
    help_g2_body: '<li><strong>Ngoại tệ:</strong> bật khi tạo trip, nhập tỷ giá — app tự quy đổi, vẫn hiện số tiền gốc</li><li><strong>Quỹ tiền mặt chung:</strong> chọn "Góp quỹ" khi góp tiền, chọn "💰 Quỹ chung" khi chi từ quỹ</li><li><strong>Ảnh hóa đơn:</strong> đính kèm lúc thêm/sửa chi tiêu, bấm 🧾 trong danh sách để xem lại</li>',
    help_g3_title: '📊 Xem & xuất kết quả',
    help_g3_body: '<li>"Số dư" và "Kết quả chia tiền" tự tính, luôn ra số giao dịch ít nhất</li><li>Bấm tên ai đó trong "Tổng quan" để xem chi tiết từng giao dịch của họ</li><li>Bấm 📤 <strong>Xuất / Chia sẻ</strong> để chọn: Google Sheets, ảnh tổng kết (copy thẳng hoặc tải về), CSV, hoặc copy dạng text</li><li>Bấm "💰 Chia tiền" ở thanh điều hướng dưới để nhảy nhanh tới kết quả, nút nổi ↑ để về đầu trang</li>',
    help_g4_title: '🔗 Chia sẻ',
    help_g4_body: '<li>Icon {{ICON_SHARE}} ở header: chia sẻ link app TripSplit để bạn bè dùng thử (họ tự tạo workspace riêng của họ, không phải join vào workspace của bạn)</li><li>Icon {{ICON_SHARE}} khi đang xem 1 trip: chia sẻ <strong>riêng trip đó</strong> — người nhận không thấy các trip khác</li><li>"Tạo lại link" bất cứ lúc nào để vô hiệu hóa link cũ</li>',
    help_g5_title: '⚙️ Quản lý & khác',
    help_g5_body: '<li>📜 <strong>Lịch sử</strong> (ở thanh điều hướng dưới): xem lại mọi thao tác, có nút "↩️ Khôi phục" nếu lỡ xóa nhầm</li><li>Icon 🗄️/🗑️ cạnh ✏️ ở đầu trang: lưu trữ hoặc xóa trip (đều cần xác nhận trước khi thực hiện)</li><li>Đang chọn "Chia cho" trong form thêm chi tiêu? Bấm link "Chọn tất cả" rồi bỏ bớt vài người cho nhanh</li><li>Bấm icon {{ICON_SYNC}} trên header để đồng bộ dữ liệu mới nhất từ người khác</li>',
    help_feedback_title: 'Góp ý / Báo lỗi',
    help_feedback_body: 'Có góp ý hoặc gặp lỗi khi dùng app, liên hệ:',
    help_reload_title: 'Cập nhật app',
    help_reload_body: 'Khi có phiên bản mới, app tự hiện nút "Có phiên bản mới · Cập nhật" ở cuối màn hình. Chạm vào để dùng bản mới - dữ liệu không mất. Cũng có thể bấm nút tải lại ở thanh trên cùng để kiểm tra thủ công.',
    help_reload_btn: 'Tải lại app',
    archive_done: 'Đã lưu trữ trip',
    unarchive_done: 'Đã bỏ lưu trữ',
    sync_done: 'Đã đồng bộ dữ liệu mới nhất',
    img_done: 'Đã tải ảnh tổng kết',
    img_result_title: 'Ảnh tổng kết',
    img_result_download: 'Tải xuống',
    img_result_copy: 'Copy ảnh',
    img_copy_done: 'Đã copy ảnh - dán vào Zalo/Messenger để gửi',
    img_copy_failed: 'Trình duyệt không hỗ trợ copy ảnh, thử tải xuống thay thế',
    connect_error: 'Lỗi kết nối, thử lại sau: ',
    workspace_invalid: 'Chỉ dùng chữ, số, dấu gạch ngang/gạch dưới, không dấu cách',
    workspace_required: 'Nhập tên không gian trước khi tiếp tục',
    payment_error: 'Khoản thanh toán phải chọn đúng 1 người nhận',
    fill_required: 'Điền đủ thông tin trước khi lưu',
    settled_btn: '✓ Đánh dấu đã thanh toán',
    settled_mark: 'đánh dấu hoàn thành',
    custom_other: 'Khác (tự nhập)...',
    custom_currency_label: 'Mã/ký hiệu tiền tệ',
    members_section: 'THÀNH VIÊN',
    // confirm dialogs
    toast_need_name: 'Nhập mã/ký hiệu tiền tệ trước khi tạo trip',
    toast_need_name2: 'Nhập mã/ký hiệu tiền tệ trước khi lưu',
    toast_cant_change_currency: 'Trip đã có chi tiêu bằng',
    toast_cant_change_suffix: ', không thể đổi sang',
    toast_need_member: 'Tên thành viên không được để trống',
    toast_dup_member: 'Đã có thành viên tên này trong trip',
    member_rename_label: 'Tên',
    member_rename_note_prefix: 'Mọi chi tiêu trước đây của',
    member_rename_note_suffix: 'sẽ tự cập nhật theo tên mới.',
    amount_hint_vnd: '(đơn vị: ngàn đồng)',
    amount_hint_unit_prefix: '(đơn vị:',
    amount_placeholder_vnd: 'ví dụ 90000',
    export_csv_aria: 'Xuất CSV',
    export_sheets_aria: 'Xuất ra Google Sheets',
    export_share_label: 'Xuất / chia sẻ kết quả',
    export_share_btn: 'Xuất / Chia sẻ',
    sheets_export_loading: 'Đang tạo Google Sheet...',
    sheets_export_done: 'Đã xuất ra Google Sheets',
    sheets_export_failed: 'Xuất Google Sheets thất bại, thử lại nhé',
    sheets_open_app: 'Mở Google Sheets',
    export_image_aria: 'Xuất ảnh tổng kết',
    transactions_involved: 'Giao dịch có phần',
    my_share_label: 'phần của tôi',
    payer_badge: 'người trả',
    paid_suffix: 'đã trả',
    no_transactions_yet: 'Chưa có giao dịch nào.',
    invalid_receipt_url: 'Không thể mở ảnh này (đường dẫn không hợp lệ).',
    close_btn: 'Đóng',
    view_member_detail_title: 'Xem chi tiết giao dịch của',
    archived_suffix: '(đã lưu trữ)',
    edit_trip_aria: 'Sửa trip',
    edit_trip_title: 'Sửa tên / ngoại tệ',
    no_members_yet: 'Chưa có thành viên nào.',
    drag_reorder_title: 'Kéo để sắp xếp',
    add_members_first: 'Thêm thành viên trước khi ghi chi tiêu.',
    no_expense_filter_match: 'Không có chi tiêu khớp bộ lọc.',
    edit_aria: 'Sửa',
    delete_aria: 'Xóa',
    receipt_label: 'Ảnh hóa đơn',
    optional_label: 'tùy chọn',
    add_receipt_btn: 'Chụp / chọn ảnh hóa đơn',
    remove_receipt_aria: 'Xóa ảnh hóa đơn',
    view_receipt_aria: 'Xem hóa đơn',
    receipt_error: 'Không xử lý được ảnh, thử lại nhé',
    trip_qr_label: 'QR thanh toán',
    trip_qr_add: 'Thêm QR (vd: mã ngân hàng)',
    trip_qr_change: 'Đổi QR',
    trip_qr_hint: 'Hiện trên ảnh tổng kết để mọi người quét chuyển khoản.',
    view_qr_btn: 'Xem QR',
    trip_qr_missing: 'Trip này chưa có QR thanh toán.',
    account_title: 'Người dùng',
    account_current: 'Đang dùng',
    account_switch_label: 'Đổi sang hoặc tạo người dùng khác',
    account_switch_placeholder: 'Nhập tên, vd: phong-2026',
    account_switch_btn: 'Chuyển',
    account_switch_hint: 'Tên chưa có sẽ được tạo mới.',
    account_switch_busy: 'Còn thay đổi chưa đồng bộ, đợi xong rồi đổi nhé',
    account_switched: 'Đã chuyển sang',
    account_created: 'Đã tạo người dùng',
    activity_log_title: 'Lịch sử',
    activity_log_empty: 'Chưa có hoạt động nào',
    act_created_trip: 'Tạo chuyến',
    act_renamed_trip: 'Đổi tên chuyến thành',
    act_archived_trip: 'Lưu trữ chuyến',
    act_unarchived_trip: 'Bỏ lưu trữ chuyến',
    act_deleted_trip: 'Xóa chuyến',
    act_updated_members: 'Cập nhật thành viên chuyến',
    act_added_expense: 'Thêm chi tiêu',
    act_added_payment: 'Ghi nhận thanh toán',
    act_edited_expense: 'Sửa chi tiêu',
    act_deleted_expense: 'Xóa chi tiêu',
    time_just_now: 'vừa xong',
    time_min_ago: 'phút trước',
    time_hour_ago: 'giờ trước',
    time_day_ago: 'ngày trước',
    act_restored_expense: 'Khôi phục chi tiêu',
    act_restored_trip: 'Khôi phục chuyến',
    restore_btn: 'Khôi phục',
    restore_aria: 'Khôi phục',
    restore_need_trip_first: 'Cần khôi phục chuyến đi trước',
    restore_already_exists: 'Đã tồn tại, không cần khôi phục nữa',
    restore_success: 'Đã khôi phục',
    restore_failed: 'Khôi phục thất bại, thử lại nhé',
    archived_trips_hide: 'Ẩn trip đã lưu trữ',
    archived_trips_show: 'Xem trip đã lưu trữ',
    sync_ok_title: 'Đã đồng bộ',
    sync_error_title: 'Lỗi đồng bộ - kiểm tra mạng',
    syncing_title: 'Đang đồng bộ...',
    offline_title: 'Đang offline - dữ liệu sẽ đồng bộ khi online',
    share_title: 'Chia sẻ',
    share_heading: 'Chia sẻ',
    share_desc: 'Chia sẻ link này để bạn bè dùng app TripSplit (họ sẽ tự tạo không gian riêng của họ)',
    share_copy_btn: 'Sao chép link',
    share_copied: 'Đã sao chép!',
    share_trip_heading: 'Chia sẻ trip này',
    share_trip_desc: 'Người nhận link này chỉ thấy được đúng trip này, không thấy các trip khác. Vẫn thêm/sửa chi tiêu được bình thường.',
    share_trip_loading: 'Đang tạo link...',
    share_trip_error: 'Không tạo được link, thử lại nhé',
    share_trip_regenerate: 'Tạo lại link',
    share_trip_regenerate_confirm: 'Link cũ sẽ ngừng hoạt động. Ai đang giữ link cũ sẽ không vào được nữa. Tiếp tục?',
    share_workspace_heading: 'Giới thiệu app TripSplit',
    share_export_hint: 'Muốn xuất/gửi kết quả chia tiền (Google Sheets, ảnh, CSV, text)? Xem nút 📤 "Xuất / Chia sẻ" ngay cạnh phần Kết quả chia tiền.',
    workspace_summary: 'Tất cả Trip',
    load_error_prefix: 'Không tải được dữ liệu:',
    retry_btn: 'Thử lại',
    api_not_configured: 'Chưa cấu hình API_URL. Mở file index.html, dán link Google Apps Script Web App vào biến API_URL ở đầu phần &lt;script&gt;.',
    remaining_label: 'Còn lại',
    csv_col_date: 'Ngày',
    csv_col_time: 'Giờ',
    csv_col_category: 'Loại',
    csv_col_payer: 'Người trả',
    csv_col_desc: 'Mô tả',
    csv_col_trip: 'Chuyến đi',
    csv_col_receipt: 'Link hóa đơn',
    img_overview_title: 'TỔNG QUAN TỪNG NGƯỜI',
    img_cash_fund_title: 'QUỸ TIỀN MẶT CHUNG',
    img_settlement_title: 'KẾT QUẢ THANH TOÁN',
    img_all_settled: 'Mọi người đã hòa sổ',
    img_footer: 'Tạo bởi Trip Split',
    cash_fund_payer_option: '💰 Quỹ chung (tiền mặt)',
    auto_payment_desc_prefix: 'Thanh toán cho',
    fund_contribution_note: 'Khoản góp quỹ chỉ cộng vào số dư của người góp, không chia cho ai.',
    payment_recipient_label: 'Người nhận',
    payment_recipient_hint: '(bắt buộc chọn đúng 1 người)',
    payment_note: 'Khoản thanh toán loại trừ khỏi thống kê chi tiêu nhưng vẫn tính vào số dư.',
    sync_status_title: 'Trạng thái đồng bộ',
    all_settled_full: 'Mọi người đã hòa sổ, không cần chuyển tiền.',
    mark_settled_title: 'Đánh dấu đã thanh toán — tự tạo khoản Thanh toán tương ứng',
    sync_undo_error_prefix: 'Lỗi đồng bộ, đã hoàn tác:',
    sync_validation_error_prefix: 'Thao tác bị từ chối, không thể thử lại:',
    remove_member_confirm_prefix: 'đã có chi tiêu trong trip này. Xóa thành viên sẽ XÓA LUÔN mọi chi tiêu mà',
    remove_member_confirm_suffix: 'đã trả. Tiếp tục?',
    copy_paid_word: 'trả',
    copy_for_word: 'cho',
  },
  en: {
    home_currency_label: 'Home currency',
    has_foreign_currency: 'This trip has foreign currency expenses',
    trip_rate_hint: 'This is the trip\'s default rate. You can still set a custom rate on each expense.',
    trip_rate_hint2: 'Changing the default rate recalculates expenses without a custom rate. Expenses with their own rate keep it.',
    new_trip_title: 'New trip',
    new_trip_name_label: 'Trip name',
    new_trip_name_placeholder: 'e.g. Japan 2025',
    btn_cancel: 'Cancel',
    btn_create: 'Create',
    btn_save: 'Save',
    btn_delete: 'Delete',
    btn_add_expense: '+ Add expense',
    btn_add_member: 'Add',
    member_placeholder: 'Member name',
    quick_add_member_hint: 'Frequent travel buddies:',
    member_hint: 'Tap name to edit · Drag ⠿ to reorder',
    no_expense: 'No expenses yet.',
    expense_filter_all_payer: 'All payers',
    expense_filter_all_split: 'All split with',
    filters_label: 'Filters',
    remove_filter_aria: 'Remove this filter',
    expense_filter_all_cat: 'All categories',
    expense_total: 'Total',
    col_paid: 'Paid',
    col_used: 'Used',
    col_balance: 'Balance',
    col_net_payment: 'Settled',
    settle_paid_word: 'Paid',
    settle_received_word: 'Recv',
    balance_note: 'Paid − Used = Balance. "Used" excludes fund contributions.',
    will_receive: '(will receive)',
    needs_to_pay: '(owes more)',
    settled: '(settled)',
    all_settled: 'Everyone is settled up.',
    cat_other: 'Other',
    cat_food: 'Food',
    cat_transport: 'Transport',
    cat_stay: 'Accommodation',
    cat_activity: 'Activities',
    cat_shopping: 'Shopping',
    cat_fund: 'Fund contribution',
    cat_payment: 'Settlement payment',
    tab_expense: 'Expense',
    tab_fund: 'Fund',
    tab_payment: 'Payment',
    cash_fund_remaining: 'Remaining in shared cash fund',
    settlement_title: 'Settlement',
    overview_title: 'Per-person overview',
    chart_by_cat: 'Spending by category',
    cash_fund_card: 'Shared cash fund',
    fund_contributed: 'Contributed',
    fund_avg_rate: 'Average rate',
    fund_spent: 'Spent',
    fund_exchanges: '{n} exchanges',
    chart_by_day: 'Spending by day',
    add_expense_title: 'Add expense',
    edit_expense_title: 'Edit expense',
    move_trip_label: 'Trip',
    move_pick_payer: 'Select payer',
    move_diff_home: 'different home currency',
    move_note_head: 'Moving to "{b}"',
    move_note_payer: 'Pick the payer again ("{n}" is not in this trip)',
    move_note_split: 'Removed from split: {n}',
    move_note_currency: 'This trip has no {c}, using home currency',
    toast_moved_trip: 'Moved to "{b}"',
    act_moved_expense: 'Moved expense',
    act_moved_from: 'from',
    paid_by_label: 'Paid by',
    date_label: 'Date',
    time_label: 'Time',
    currency_label: 'Currency',
    amount_label: 'Amount',
    desc_label: 'Description (optional)',
    cat_label: 'Category',
    split_label: 'Split with (empty = whole group)',
    expr_div_zero: 'Cannot divide by zero',
    split_mode_equal: 'Split equally',
    split_mode_custom: 'Custom amounts',
    split_need_total: 'Enter the total amount above first',
    split_auto_hint: 'Empty fields share the remainder equally',
    split_sum_ok: 'Matches total',
    split_sum_short: 'Remaining',
    split_sum_over: 'Over by',
    split_err_pick: 'Pick at least 1 person to split with',
    split_err_mismatch: "The per-person amounts don't add up to the total",
    select_all_btn: 'Select all',
    deselect_all_btn: 'Deselect all',
    edit_link: 'Edit',
    keypad_done: 'Done',
    keypad_clear: 'Clear all',
    aria_backspace: 'Delete last digit',
    btn_save_expense: 'Save expense',
    tip_balance: "Check Per-person overview to see real balance after each share.",
    tip_foreign: "When creating a trip, check Has foreign currency expenses.",
    tip_cashfund: "Use the Shared fund member to log cash pool contributions.",
    rename_trip_title: 'Edit trip',
    edit_member_title: 'Rename member',
    old_name_label: 'Old name',
    new_name_label: 'New name',
    del_trip_title: 'Delete trip',
    del_trip_confirm: 'Delete this trip and all its expenses?',
    del_member_title: 'Remove member',
    del_member_confirm_prefix: 'Remove member',
    del_member_confirm_suffix: 'and all their related expenses?',
    export_summary_header: 'Trip expense summary',
    export_overview_header: 'Overview',
    export_cashfund_header: 'Shared cash fund remaining',
    export_settlement_header: 'Settlement',
    export_col_date: 'Date', export_col_time: 'Time', export_col_cat: 'Category',
    export_col_payer: 'Paid by', export_col_desc: 'Description',
    extra_currencies_label: 'Other currencies (optional)',
    extra_currencies_add: 'Add currency',
    extra_currency_del_aria: 'Remove currency',
    toast_extra_incomplete: 'Other currencies: enter both a code and a rate above 0',
    toast_extra_duplicate: 'Currency duplicates the home or main foreign currency:',
    toast_cant_remove_currency: "Can't remove a currency that has expenses:",
    rate_row_label: 'Rate',
    rate_change: 'Change',
    rate_calc_lead: 'From amount paid',
    rate_calc_buy: 'Bought 1 {c} at',
    rate_calc_need_buy: 'Enter the price you bought {c} at',
    rate_calc_cur: 'Currency paid',
    rate_calc_need_amount: 'Enter the amount received above first',
    rate_calc_idle: 'Enter what you paid to get {n} {c}',
    rate_ok: 'OK',
    rate_default: 'Default',
    rate_custom_chip: 'custom',
    toast_rate_invalid: 'The rate must be above 0',
    export_col_orig_amount: 'Original amount', export_col_orig_unit: 'Currency', export_col_rate: 'Rate',
    export_col_home_amount: 'Amount (home)',
    export_col_split: 'Split with',
    export_col_paid: 'Paid (home)', export_col_used: 'Used (home)', export_col_settled: 'Settled (home)', export_col_bal: 'Balance (home)',
    export_member_share_prefix: 'Share of',
    export_no_split: 'No split (fund)',
    export_split_all: 'Everyone',
    export_transfers_for: 'pays',
    export_all_settled: 'Everyone is settled up',
    toast_csv_done: 'CSV downloaded',
    toast_copy_done: 'Copied to clipboard',
    toast_settle_done: 'Marked as paid',
    fund_member: 'Shared fund',
    fund_remaining_label: 'Remaining',
    custom_currency_placeholder: 'e.g. LAK, MYR...',
    rate_placeholder: 'e.g. 165',
    foreign_currency_label: 'Foreign currency',
    new_trip: '+ New trip',
    no_trip: 'No trips yet. Create a new trip to get started!',
    share_for: 'split',
    archived_label: '(archived)',
    pct_label: 'Total',
    help_q1: 'How to use',
    expense_section: 'EXPENSES',
    members_section: 'MEMBERS',
    filter_all_cat: 'All categories',
    filter_total: 'Total (filtered)',
    filter_date_all: 'All',
    filter_date_last7: 'Last 7 days',
    filter_date_last30: 'Last 30 days',
    filter_date_week: 'This week',
    filter_date_lastweek: 'Last week',
    filter_date_month: 'This month',
    filter_date_lastmonth: 'Last month',
    filter_date_custom: 'Custom...',
    filter_date_from: 'From',
    filter_date_to: 'To',
    filter_date_note: 'The time filter also applies to the Overview table and charts below (not to the Settlement plan).',
    pagination_prev: '‹ Prev',
    pagination_next: 'Next ›',
    pagination_page_label: 'Page',
    save_changes_btn: 'Save changes',
    expense_paid_for: 'paid for',
    expense_paid: 'paid',
    split_all_group: 'split with everyone',
    total_spending: 'Total',
    chart_total: 'TOTAL SPENDING',
    overview_paid: 'PAID',
    overview_used: 'USED',
    overview_settled: 'SETTLED',
    overview_balance: 'BALANCE',
    overview_note: 'Paid − Used − Settled = Balance. "Used" excludes fund contributions. "Settled": + means payment received, − means payment made.',
    overview_tap_hint: '👆 Tap a name to see their detailed transactions',
    settlement_copy: 'Copy as text',
    btn_archive: 'Archive trip',
    btn_unarchive: 'Unarchive',
    btn_delete_trip: 'Delete trip',
    confirm_delete_expense: 'Delete this expense? This cannot be undone.',
    confirm_delete_trip: 'Delete this trip? All data will be lost for everyone.',
    confirm_archive_trip: 'Archive this trip? It will be hidden from the main list - you can unarchive it later.',
    confirm_delete_member_prefix: 'Remove member',
    confirm_delete_member_suffix: 'and all their related expenses?',
    loading_text: 'Loading...',
    amount_label_vnd: 'Amount',
    amount_hint_k: '(enter in thousands, e.g. 150 = 150k)',
    amount_placeholder: 'e.g. 150',
    amount_placeholder_foreign: 'e.g. 5000',
    desc_placeholder: 'Dinner, taxi, hotel...',
    save_expense_btn: 'Save expense',
    split_with_everyone: 'Everyone',
    paid_group: 'split with everyone',
    sync_latest: 'Sync latest data',
    help_title: 'How to use',
    aria_close: 'Close',
    help_got_it: 'Got it',
    help_g1_title: '🚀 Getting started',
    help_g1_body: '<li>First time you open the app, set a unique name for your workspace — it\'s remembered automatically after that</li><li>"+ New Trip" → name it → add members (with quick-add suggestions from your other trips)</li><li>"+ Add Expense" → pick who paid, the amount, and who to split with</li>',
    help_g2_title: '💵 Special expense types',
    help_g2_body: '<li><strong>Foreign currency:</strong> enable when creating the trip, enter the rate — the app converts automatically and still shows the original amount</li><li><strong>Shared cash fund:</strong> choose "Fund contribution" when contributing, "💰 Shared fund" when paying from it</li><li><strong>Receipt photos:</strong> attach when adding/editing an expense, tap 🧾 in the list to view later</li>',
    help_g3_title: '📊 View & export results',
    help_g3_body: '<li>"Balance" and "Settlement plan" are calculated automatically, always the fewest transactions possible</li><li>Tap anyone\'s name in "Overview" to see their full transaction detail</li><li>Tap 📤 <strong>Export / Share</strong> to choose: Google Sheets, summary image (copy directly or download), CSV, or copy as text</li><li>Tap "💰 Split" in the bottom nav bar to jump to the results, the floating ↑ button scrolls back to top</li>',
    help_g4_title: '🔗 Sharing',
    help_g4_body: '<li>The {{ICON_SHARE}} icon in the header: share the TripSplit app link so friends can try it (they create their own separate workspace, not join yours)</li><li>The {{ICON_SHARE}} icon while viewing a trip: share <strong>just that trip</strong> — the recipient won\'t see the others</li><li>"Regenerate link" anytime to invalidate the old one</li>',
    help_g5_title: '⚙️ Management & more',
    help_g5_body: '<li>📜 <strong>History</strong> (in the bottom nav bar): see every action logged, with a "↩️ Restore" button if something gets deleted by mistake</li><li>The 🗄️/🗑️ icons next to ✏️ at the top: archive or delete the trip (both require confirmation)</li><li>Picking who to "Split with"? Tap "Select all" then deselect a couple of people to save time</li><li>Tap the {{ICON_SYNC}} icon in the header to sync the latest data from others</li>',
    help_feedback_title: 'Feedback / Report a bug',
    help_feedback_body: 'Got feedback or ran into a bug, reach out:',
    help_reload_title: 'App updates',
    help_reload_body: 'When a new version is available, the app shows an "New version · Update" button at the bottom of the screen. Tap it to switch to the new version - your data is safe. You can also use the reload button in the top bar to check manually.',
    help_reload_btn: 'Reload app',
    archive_done: 'Trip archived',
    unarchive_done: 'Trip unarchived',
    sync_done: 'Data synced',
    img_done: 'Summary image downloaded',
    img_result_title: 'Summary image',
    img_result_download: 'Download',
    img_result_copy: 'Copy image',
    img_copy_done: 'Image copied - paste it into Zalo/Messenger to send',
    img_copy_failed: 'Browser doesn\'t support copying images, try downloading instead',
    connect_error: 'Connection error, please try again: ',
    workspace_invalid: 'Only letters, numbers, hyphens and underscores, no spaces',
    workspace_required: 'Please enter a workspace name',
    payment_error: 'A settlement payment must have exactly 1 recipient',
    fill_required: 'Please fill in all required fields',
    settled_btn: '✓ Mark as paid',
    settled_mark: 'mark as paid',
    custom_other: 'Other (enter manually)...',
    custom_currency_label: 'Currency code/symbol',
    toast_need_name: 'Please enter a currency code before creating the trip',
    toast_need_name2: 'Please enter a currency code before saving',
    toast_cant_change_currency: 'This trip already has expenses in',
    toast_cant_change_suffix: ', cannot change to',
    toast_need_member: 'Member name cannot be empty',
    toast_dup_member: 'A member with this name already exists',
    member_rename_label: 'Name',
    member_rename_note_prefix: 'All previous expenses paid by',
    member_rename_note_suffix: 'will automatically update to the new name.',
    amount_hint_vnd: '(unit: thousand VND)',
    amount_hint_unit_prefix: '(unit:',
    amount_placeholder_vnd: 'e.g. 90000',
    export_csv_aria: 'Export CSV',
    export_sheets_aria: 'Export to Google Sheets',
    export_share_label: 'Export / share results',
    export_share_btn: 'Export / Share',
    sheets_export_loading: 'Creating Google Sheet...',
    sheets_export_done: 'Exported to Google Sheets',
    sheets_export_failed: 'Google Sheets export failed, please try again',
    sheets_open_app: 'Open Google Sheets',
    export_image_aria: 'Export summary image',
    transactions_involved: 'Transactions involved',
    my_share_label: 'my share',
    payer_badge: 'payer',
    paid_suffix: 'paid',
    no_transactions_yet: 'No transactions yet.',
    invalid_receipt_url: 'Can\'t open this image (invalid URL).',
    close_btn: 'Close',
    view_member_detail_title: 'View transaction details for',
    archived_suffix: '(archived)',
    edit_trip_aria: 'Edit trip',
    edit_trip_title: 'Edit name / currency',
    no_members_yet: 'No members yet.',
    drag_reorder_title: 'Drag to reorder',
    add_members_first: 'Add members before logging expenses.',
    no_expense_filter_match: 'No expenses match the filter.',
    edit_aria: 'Edit',
    delete_aria: 'Delete',
    receipt_label: 'Receipt photo',
    optional_label: 'optional',
    add_receipt_btn: 'Take / choose receipt photo',
    remove_receipt_aria: 'Remove receipt',
    view_receipt_aria: 'View receipt',
    receipt_error: 'Could not process the image, please try again',
    trip_qr_label: 'Payment QR',
    trip_qr_add: 'Add QR (e.g. bank transfer code)',
    trip_qr_change: 'Change QR',
    trip_qr_hint: 'Shown on the summary image so others can scan to pay.',
    view_qr_btn: 'View QR',
    trip_qr_missing: 'This trip has no payment QR set.',
    account_title: 'User',
    account_current: 'Current',
    account_switch_label: 'Switch to or create another user',
    account_switch_placeholder: 'Enter a name, e.g. phong-2026',
    account_switch_btn: 'Switch',
    account_switch_hint: "A name that doesn't exist yet will be created.",
    account_switch_busy: 'Some changes are still syncing, try again in a moment',
    account_switched: 'Switched to',
    account_created: 'Created user',
    activity_log_title: 'History',
    activity_log_empty: 'No activity yet',
    act_created_trip: 'Created trip',
    act_renamed_trip: 'Renamed trip to',
    act_archived_trip: 'Archived trip',
    act_unarchived_trip: 'Unarchived trip',
    act_deleted_trip: 'Deleted trip',
    act_updated_members: 'Updated members of trip',
    act_added_expense: 'Added expense',
    act_added_payment: 'Recorded a payment',
    act_edited_expense: 'Edited expense',
    act_deleted_expense: 'Deleted expense',
    time_just_now: 'just now',
    time_min_ago: 'min ago',
    time_hour_ago: 'hr ago',
    time_day_ago: 'd ago',
    act_restored_expense: 'Restored expense',
    act_restored_trip: 'Restored trip',
    restore_btn: 'Restore',
    restore_aria: 'Restore',
    restore_need_trip_first: 'Restore the trip first',
    restore_already_exists: 'Already exists, no need to restore',
    restore_success: 'Restored',
    restore_failed: 'Restore failed, please try again',
    archived_trips_hide: 'Hide archived trips',
    archived_trips_show: 'Show archived trips',
    sync_ok_title: 'Synced',
    sync_error_title: 'Sync error - check connection',
    syncing_title: 'Syncing...',
    offline_title: 'Offline - data will sync when back online',
    share_title: 'Share',
    share_heading: 'Share',
    share_desc: 'Share this link so friends can use the TripSplit app (they will create their own separate workspace)',
    share_copy_btn: 'Copy link',
    share_copied: 'Copied!',
    share_trip_heading: 'Share this trip',
    share_trip_desc: "Whoever gets this link only sees this trip, not the others. They can still add/edit expenses normally.",
    share_trip_loading: 'Creating link...',
    share_trip_error: 'Could not create link, please try again',
    share_trip_regenerate: 'Regenerate link',
    share_trip_regenerate_confirm: 'The old link will stop working. Anyone holding it will lose access. Continue?',
    share_workspace_heading: 'Share the TripSplit app',
    share_export_hint: 'Want to export/send the settlement results (Google Sheets, image, CSV, text)? Check the 📤 "Export / Share" button right next to the Settlement section.',
    workspace_summary: 'All Trips',
    load_error_prefix: 'Could not load data:',
    retry_btn: 'Retry',
    api_not_configured: 'API_URL is not configured yet. Open index.html and paste your Google Apps Script Web App link into the API_URL variable near the top of the &lt;script&gt; section.',
    remaining_label: 'Remaining',
    csv_col_date: 'Date',
    csv_col_time: 'Time',
    csv_col_category: 'Category',
    csv_col_payer: 'Payer',
    csv_col_desc: 'Description',
    csv_col_trip: 'Trip',
    csv_col_receipt: 'Receipt link',
    img_overview_title: 'OVERVIEW PER PERSON',
    img_cash_fund_title: 'SHARED CASH FUND',
    img_settlement_title: 'SETTLEMENT RESULT',
    img_all_settled: 'Everyone is settled up',
    img_footer: 'Created with Trip Split',
    cash_fund_payer_option: '💰 Shared fund (cash)',
    auto_payment_desc_prefix: 'Payment to',
    fund_contribution_note: 'A fund contribution only adds to the contributor\'s balance and is not split with anyone.',
    payment_recipient_label: 'Recipient',
    payment_recipient_hint: '(must select exactly 1 person)',
    payment_note: 'A settlement payment is excluded from spending stats but still counts toward balances.',
    sync_status_title: 'Sync status',
    all_settled_full: 'Everyone is settled up, no transfers needed.',
    mark_settled_title: 'Mark as paid — automatically creates a matching Payment expense',
    sync_undo_error_prefix: 'Sync error, changes reverted:',
    sync_validation_error_prefix: 'Operation rejected, won\'t retry:',
    remove_member_confirm_prefix: 'already has expenses in this trip. Removing this member will DELETE ALL expenses paid by',
    remove_member_confirm_suffix: '. Continue?',
    copy_paid_word: 'paid',
    copy_for_word: 'for',
  }
};

function t(key) {
  const lang = appLang || 'vi';
  return (APP_TRANSLATIONS[lang] && APP_TRANSLATIONS[lang][key]) || (APP_TRANSLATIONS['vi'][key]) || key;
}
// Locale to use for number formatting, following current app language
function numLocale() { return appLang === 'en' ? 'en-US' : 'vi-VN'; }
// Ngưỡng "coi như đã hòa sổ" — chỉ để lọc rác làm tròn số thực (floating point) khi chia tiền,
// KHÔNG được lớn tới mức che mất nợ thật dù nhỏ. Rác làm tròn thực tế cỡ 1e-10 trở xuống,
// nên ngưỡng chỉ cần rất nhỏ: 1 đơn vị cho tiền không có số lẻ (VNĐ/JPY/KRW/IDR),
// 0.01 (1 xu) cho tiền có số lẻ (USD/EUR...).
function settleThreshold(homeCurrency) {
  const noDecimal = ['JPY', 'KRW', 'IDR', 'VND'].includes(homeCurrency || 'VND');
  return noDecimal ? 1 : 0.01;
}
// Làm tròn số tiền theo đơn vị nhỏ nhất có ý nghĩa của từng loại tiền:
// số nguyên cho tiền không có số lẻ (VNĐ/JPY/KRW/IDR), 2 số thập phân (xu) cho tiền còn lại.
// Dùng thay cho Math.round() thuần khi tính balance/settlement để không cắt mất phần xu lẻ.
function roundCurrency(amt, homeCurrency) {
  const noDecimal = ['JPY', 'KRW', 'IDR', 'VND'].includes(homeCurrency || 'VND');
  return noDecimal ? Math.round(amt) : Math.round(amt * 100) / 100;
}
// Category label via i18n
function categoryLabelI18n(id) {
  const map = { '': 'cat_other', food: 'cat_food', transport: 'cat_transport', stay: 'cat_stay', activity: 'cat_activity', shopping: 'cat_shopping', fund: 'cat_fund', payment: 'cat_payment' };
  return t(map[id] || 'cat_other');
}
/* ====== CẤU HÌNH - DÁN URL APPS SCRIPT CỦA BẠN VÀO ĐÂY ====== */
const API_URL = 'https://script.google.com/macros/s/AKfycby_YCMUQ0o9zzYbk1zttsYKsktK3tQk8ddxcXFiJfzdedxL_J-2wEnEb3wvXM36OupBHQ/exec';
/* ============================================================= */
/* NOTE: AppsScript backend cần hỗ trợ home_currency field trong:
   createTrip, setTripCurrency actions + Trips sheet column           */

function uid() { return Math.random().toString(36).slice(2, 10); }
// Format amount in home currency
// VND: hiện dạng "1.500k" | Others: symbol prefix + number
function fmtHome(n, homeCurrency) {
  const hc = homeCurrency || 'VND';
  if (hc === 'VND') {
    const rounded = Math.round(n);
    const k = rounded / 1000;
    const kRounded = Math.round(k * 10) / 10;
    const display = kRounded % 1 === 0 ? kRounded.toFixed(0) : kRounded.toFixed(1);
    return display.replace('.', ',') + 'k';
  }
  const sym = currencySymbol(hc);
  const rounded = Math.round(Math.abs(n) * 100) / 100;
  const isNeg = n < 0;
  // JPY, KRW, IDR: no decimal
  const noDecimal = ['JPY','KRW','IDR','VND'].includes(hc);
  const display = noDecimal
    ? Math.round(rounded).toLocaleString()
    : rounded.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (isNeg ? '-' : '') + sym + display;
}
// Legacy alias — used when home currency is known from context
function fmt(n) { return fmtHome(n, currentHomeCurrency()); }
// Format foreign currency amount (original currency, not converted)
function fmtForeign(n, currencyCode) {
  const rounded = Math.round(n * 100) / 100;
  const display = rounded.toLocaleString('vi-VN', { maximumFractionDigits: 2 });
  return display + currencySymbol(currencyCode);
}
// Get home currency of current active trip
function currentHomeCurrency() {
  const trip = getTripObjects().find(t => t.trip_id === activeTripId);
  return (trip && trip.homeCurrency) || 'VND';
}
function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
// Validate URL ảnh hóa đơn trước khi chèn vào thuộc tính src - chỉ chấp nhận
// URL Drive thật (ảnh đã upload lên server qua luồng app bình thường) hoặc
// data: URI ảnh (preview cục bộ trước khi upload xong). Chặn mọi domain/scheme
// khác để tránh XSS qua thuộc tính src, phòng trường hợp receipt_url trong
// Sheet bị chỉnh sửa trực tiếp (ngoài app) thành giá trị độc hại.
function isValidReceiptUrl(url) {
  if (!url || typeof url !== 'string') return false;
  if (url.startsWith('data:image/')) return true;
  if (url.startsWith('https://drive.google.com/')) return true;
  return false;
}
function parseMembers(str) { return str ? String(str).split(',').map(s => s.trim()).filter(Boolean) : []; }

const CURRENCIES = [
  { code: 'USD', symbol: '$', name: 'USD' },
  { code: 'EUR', symbol: '€', name: 'EUR' },
  { code: 'JPY', symbol: '¥', name: 'JPY' },
  { code: 'KRW', symbol: '₩', name: 'KRW' },
  { code: 'GBP', symbol: '£', name: 'GBP' },
  { code: 'THB', symbol: '฿', name: 'THB' },
  { code: 'SGD', symbol: 'S$', name: 'SGD' },
  { code: 'AUD', symbol: 'A$', name: 'AUD' },
  { code: 'CNY', symbol: '¥', name: 'CNY' },
  { code: 'TWD', symbol: 'NT$', name: 'TWD' },
  { code: 'HKD', symbol: 'HK$', name: 'HKD' },
  { code: 'MYR', symbol: 'RM', name: 'MYR' },
  { code: 'IDR', symbol: 'Rp', name: 'IDR' },
  { code: 'PHP', symbol: '₱', name: 'PHP' },
  { code: 'INR', symbol: '₹', name: 'INR' },
];
// ALL_CURRENCIES = home currency options (includes VND)
const ALL_HOME_CURRENCIES = [
  { code: 'VND', symbol: 'đ', name: 'VND' },
  ...CURRENCIES,
];
function currencySymbol(code) {
  const found = CURRENCIES.find(c => c.code === code);
  return found ? found.symbol : code;
}
// Quy đổi 1 expense sang VNĐ để dùng cho mọi tính toán (settlement, balance, chart...).
// amount luôn lưu số tiền gốc theo currency của dòng đó; trip.exchangeRate là tỷ giá
// 1 đơn vị ngoại tệ = bao nhiêu VNĐ, áp dụng chung cho cả trip.
// Hằng số cho các loại category đặc biệt (thay vì magic string CATEGORY_FUND/CATEGORY_PAYMENT
// rải rác khắp code - dễ gõ sai, khó tìm/sửa toàn bộ khi cần đổi tên).
const CATEGORY_FUND = 'fund';
const CATEGORY_PAYMENT = 'payment';
const CATEGORY_EXPENSE_TAB = 'expense'; // tên tab trong form thêm chi tiêu (khác với category id thật)

const CATEGORIES = [
  { id: '', label: 'Khác', icon: '🔖', color: '#9295B0', bg: '#EEEFF5', text: '#5F6275' },
  { id: 'food', label: 'Ăn uống', icon: '🍜', color: '#E8833A', bg: '#FCEEE1', text: '#A85A1F' },
  { id: 'transport', label: 'Di chuyển', icon: '🚗', color: '#3266E0', bg: '#E8EDFC', text: '#2348AD' },
  { id: 'stay', label: 'Chỗ ở', icon: '🏨', color: '#1F9E6E', bg: '#E5F6EF', text: '#157450' },
  { id: 'activity', label: 'Vui chơi', icon: '🎉', color: '#D6457A', bg: '#FCE9F0', text: '#A12E59' },
  { id: 'shopping', label: 'Mua sắm', icon: '🛍️', color: '#7C3AED', bg: '#EDE9FE', text: '#5B21B6' },
  { id: CATEGORY_FUND, label: 'Góp quỹ', icon: '💰', color: '#C9970F', bg: '#FBF1DC', text: '#8A6608' },
  { id: CATEGORY_PAYMENT, label: 'Thanh toán', icon: '💸', color: '#0E7490', bg: '#E0F2FE', text: '#0C5068' },
];
// Tên thành viên đặc biệt đóng vai "người trả" khi chi tiêu bằng tiền mặt từ quỹ chung.
// Không phải người thật - bị lọc riêng khỏi bảng số dư/settlement hiển thị cho người dùng.
const CASH_FUND_NAME = 'Quỹ chung';
// Các category không phải "chi tiêu thật" - loại trừ khỏi chart, tổng chi, usage...
// fund: góp tiền vào quỹ chung (chỉ cộng cho người góp, không chia ai)
// payment: thanh toán công nợ giữa 2 người (chia bình thường nhưng loại khỏi chart)
const NON_SPENDING_CATEGORIES = new Set([CATEGORY_FUND, CATEGORY_PAYMENT]);
function isNonSpending(category) { return NON_SPENDING_CATEGORIES.has(category); }
function categoryLabel(id) {
  // Use i18n if available
  if (typeof categoryLabelI18n === 'function') return categoryLabelI18n(id);
  const found = CATEGORIES.find(c => c.id === id);
  return found ? found.label : 'Khác';
}
function categoryColor(id) {
  const found = CATEGORIES.find(c => c.id === id);
  return found ? found.color : '#9295B0';
}
// Định dạng số đang gõ trong bàn phím Số tiền với dấu phân cách hàng nghìn -
// CHỈ dùng để HIỂN THỊ (expDraft.amountInputRaw vẫn giữ nguyên chuỗi số sạch
// không dấu, để parseFloat() luôn đúng). Chỉ định dạng phần nguyên, giữ nguyên
// phần thập phân (nếu đang gõ dở, vd "85000.5") để không phá luồng gõ dở dang.
// Phát hiện thiết bị có con trỏ chính xác + hover được (chuột/trackpad, thường
// là laptop/desktop) hay không - dùng tiêu chuẩn CSS media feature thay vì đoán
// qua kích thước màn hình hay user-agent (dễ sai). Các thiết bị này KHÔNG cần
// ép dùng bàn phím số tùy chỉnh - gõ bằng bàn phím thật vẫn tiện hơn.
function hasPrecisePointer() {
  return typeof window.matchMedia === 'function' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

function formatAmountDisplay(raw) {
  if (!raw) return '';
  const isVi = appLang !== 'en';
  const thousandSep = isVi ? '.' : ',';
  const decimalSep = isVi ? ',' : '.';
  const endsWithDot = raw.endsWith('.');
  const parts = raw.split('.');
  let intPart = parts[0] || '';
  const negative = intPart.startsWith('-');
  if (negative) intPart = intPart.slice(1);
  intPart = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, thousandSep);
  const decPart = parts.length > 1 ? parts[1] : null;
  let result = (negative ? '-' : '') + intPart;
  if (decPart !== null) result += decimalSep + decPart;
  else if (endsWithDot) result += decimalSep; // vừa gõ dấu "." xong, chưa gõ số thập phân nào
  return result;
}

function categoryIcon(id) {
  const found = CATEGORIES.find(c => c.id === id);
  return found ? found.icon : '🔖';
}
// Dựng tiêu đề + dòng phụ cho 1 dòng chi tiêu theo thiết kế mới (item "Expense
// Card"): tiêu đề = mô tả, hoặc tên loại chi tiêu nếu bỏ trống mô tả. Dòng phụ
// luôn hiện rõ "người trả → người được chia" thay vì chỉ đếm số người - đúng
// yêu cầu là thông tin quan trọng, không nên rút gọn mất.
function buildExpenseRowDisplay(e, trip) {
  const payerName = escapeHtml(e.paidBy);
  const title = escapeHtml(e.desc || categoryLabel(e.category));
  let subtitleHtml;
  if (e.category === CATEGORY_FUND) {
    subtitleHtml = `${payerName} <span class="muted">${appLang === 'en' ? 'contributed to fund' : 'góp vào quỹ chung'}</span>`;
  } else if (e.category === CATEGORY_PAYMENT) {
    const recipient = e.splitWith.length > 0 ? escapeHtml(e.splitWith[0]) : '?';
    subtitleHtml = `${payerName} <span class="muted">→</span> ${recipient}`;
  } else {
    const isEveryone = trip.members.length > 0 && e.splitWith.length === trip.members.length && trip.members.every(m => e.splitWith.includes(m));
    let recipientsText;
    if (e.shares) {
      // Chia số tiền riêng: hiện "Tên số tiền" (tối đa 3 người), nhiều hơn thì tóm tắt
      const names = Object.keys(e.shares);
      recipientsText = names.length <= 3
        ? names.map(n => `${escapeHtml(n)} ${fmtHome(e.shares[n], trip.homeCurrency)}`).join(', ')
        : (appLang === 'en' ? `custom split · ${names.length} people` : `chia riêng · ${names.length} người`);
    } else {
      recipientsText = (e.splitWith.length === 0 || isEveryone)
        ? (appLang === 'en' ? 'everyone' : 'cả nhóm')
        : e.splitWith.map(escapeHtml).join(', ');
    }
    const arrowWord = appLang === 'en' ? 'paid' : 'trả';
    subtitleHtml = `${payerName} <span class="muted">${arrowWord} →</span> ${recipientsText}`;
  }
  return { title, subtitleHtml };
}
function categoryBadgeStyle(id) {
  const found = CATEGORIES.find(c => c.id === id);
  const bg = found ? found.bg : '#EEEFF5';
  const text = found ? found.text : '#5F6275';
  return `background:${bg}; color:${text};`;
}
function nowTimeStr() {
  const d = new Date();
  return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
}

function computeCategoryTotals(expenses) {
  const totals = {};
  let grandTotal = 0;
  expenses.forEach(e => {
    // Bỏ qua các khoản không phải chi tiêu thật (góp quỹ, thanh toán công nợ)
    // để không làm méo tỷ lệ % của các loại chi tiêu thực sự.
    if (isNonSpending(e.category)) return;
    const key = e.category || '';
    const amt = e.amountVND ?? e.amount;
    totals[key] = (totals[key] || 0) + amt;
    grandTotal += amt;
  });
  const rows = Object.entries(totals)
    .map(([cat, amt]) => ({ cat, amt, pct: grandTotal > 0 ? amt / grandTotal : 0 }))
    .sort((a, b) => b.amt - a.amt);
  return { rows, grandTotal };
}

// Nhóm chi tiêu theo ngày, mỗi ngày tách theo category để vẽ stacked bar chart.
// Bỏ qua khoản góp quỹ giống computeCategoryTotals, vì lý do tương tự.
function computeDailyCategoryTotals(expenses) {
  const byDate = {}; // date -> { total, byCategory: { catId: amt } }
  expenses.forEach(e => {
    if (isNonSpending(e.category)) return;
    const amt = e.amountVND ?? e.amount;
    const date = e.date || '';
    if (!byDate[date]) byDate[date] = { date, total: 0, byCategory: {} };
    byDate[date].total += amt;
    const catKey = e.category || '';
    byDate[date].byCategory[catKey] = (byDate[date].byCategory[catKey] || 0) + amt;
  });
  const days = Object.values(byDate).sort((a, b) => a.date < b.date ? -1 : 1);
  const maxTotal = Math.max(...days.map(d => d.total), 1);
  return { days, maxTotal };
}

function renderCategoryChart(expenses) {
  const { rows, grandTotal } = computeCategoryTotals(expenses);
  if (grandTotal <= 0) return '';

  // Vẽ donut bằng conic-gradient thuần CSS, không cần thư viện ngoài
  let gradientStops = [];
  let acc = 0;
  rows.forEach(r => {
    const start = acc * 360;
    acc += r.pct;
    const end = acc * 360;
    gradientStops.push(`${categoryColor(r.cat)} ${start}deg ${end}deg`);
  });
  const gradient = `conic-gradient(${gradientStops.join(', ')})`;

  let html = `<div class="card">
    <div class="card-head"><span class="card-title">${t('chart_by_cat')}</span></div>
    <div class="donut-wrap">
      <div style="width:96px; height:96px; border-radius:50%; background:${gradient}; flex-shrink:0; position:relative;">
        <div style="position:absolute; inset:14px; background:var(--surface); border-radius:50%; display:flex; align-items:center; justify-content:center; font-size:11px; font-weight:600; color:var(--text-secondary); text-align:center; line-height:1.3;">
          ${fmtHome(grandTotal, currentHomeCurrency())}
        </div>
      </div>
      <div class="donut-legend">`;
  rows.forEach(r => {
    html += `<div class="legend-item">
      <span class="legend-dot" style="background:${categoryColor(r.cat)};"></span>
      <span class="legend-label">${categoryIcon(r.cat)} ${escapeHtml(categoryLabel(r.cat))}</span>
      <span class="legend-val">${Math.round(r.pct * 100)}%</span>
    </div>`;
  });
  html += `</div></div>`;

  html += `<div style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">`;
  rows.forEach(r => {
    html += `<div class="cat-chart-row">
      <span class="cat-chart-label">${escapeHtml(categoryLabel(r.cat))}</span>
      <span class="cat-chart-bar-track"><span class="cat-chart-bar-fill" style="width:${Math.max(r.pct * 100, 3)}%; background:${categoryColor(r.cat)};"></span></span>
      <span class="cat-chart-amt">${fmtHome(r.amt, currentHomeCurrency())}</span>
      <span class="cat-chart-pct">${Math.round(r.pct * 100)}%</span>
    </div>`;
  });
  html += `</div></div>`;

  return html;
}

function renderDailyChart(expenses) {
  const { days, maxTotal } = computeDailyCategoryTotals(expenses);
  if (days.length === 0) return '';

  const CHART_H = 140; // chiều cao vùng vẽ cột (không tính label số tiền/ngày), px
  const LABEL_TOP_H = 20; // label số tiền phía trên cột (tăng dư để không bị cắt do font rendering khác nhau)
  const LABEL_BOTTOM_H = 20; // label ngày phía dưới cột
  const TOTAL_H = CHART_H + LABEL_TOP_H + LABEL_BOTTOM_H;

  let html = `<div class="card">
    <div class="card-head"><span class="card-title">${t('chart_by_day')}</span></div>
    <div style="display:flex; align-items:flex-end; gap:10px; min-height:${TOTAL_H}px; overflow-x:auto; padding-bottom:2px; padding-top:4px;">`;

  days.forEach(d => {
    const barH = Math.max((d.total / maxTotal) * CHART_H, 4);
    // Sắp category trong cột theo thứ tự cố định (giống bảng category chính) để màu nhất quán giữa các cột
    const catEntries = CATEGORIES
      .map(c => ({ cat: c.id, amt: d.byCategory[c.id] || 0 }))
      .filter(e => e.amt > 0);

    let segmentsHtml = '';
    catEntries.forEach(e => {
      const segH = (e.amt / d.total) * barH;
      segmentsHtml += `<div style="width:100%; height:${segH}px; background:${categoryColor(e.cat)};" title="${escapeHtml(categoryLabel(e.cat))}: ${fmtHome(e.amt, currentHomeCurrency())}"></div>`;
    });

    const shortDate = d.date ? d.date.slice(5).replace('-', '/') : '?'; // "2026-06-29" -> "06/29"
    html += `<div style="display:flex; flex-direction:column; align-items:center; flex-shrink:0; width:42px;">
      <div style="font-size:10.5px; font-weight:600; color:var(--text-primary); margin-bottom:3px; white-space:nowrap;">${fmtHome(d.total, currentHomeCurrency())}</div>
      <div style="display:flex; flex-direction:column-reverse; width:26px; height:${CHART_H}px; border-radius:4px 4px 0 0; overflow:hidden;">
        ${segmentsHtml}
      </div>
      <div style="font-size:10px; color:var(--text-muted); margin-top:4px; white-space:nowrap;">${escapeHtml(shortDate)}</div>
    </div>`;
  });

  html += `</div>`;

  // Legend dùng chung danh sách category xuất hiện trong toàn bộ trip (không lặp theo từng ngày)
  const usedCats = new Set();
  days.forEach(d => Object.keys(d.byCategory).forEach(c => { if (d.byCategory[c] > 0) usedCats.add(c); }));
  html += `<div class="row" style="gap:10px; margin-top:12px; padding-top:12px; border-top:1px solid var(--border); flex-wrap:wrap;">`;
  CATEGORIES.filter(c => usedCats.has(c.id)).forEach(c => {
    html += `<div class="legend-item" style="font-size:11.5px;">
      <span class="legend-dot" style="background:${c.color};"></span>
      <span class="legend-label" style="flex:none;">${escapeHtml(categoryLabel(c.id))}</span>
    </div>`;
  });
  html += `</div></div>`;

  return html;
}


// Tải ảnh QR để vẽ lên canvas - PHẢI kiểm tra ảnh có "làm bẩn" canvas không (do
// thiếu CORS header từ Google Drive) TRƯỚC khi dùng, nếu không canvas.toBlob()
// ở cuối generateSummaryImage sẽ ném lỗi và hỏng luôn việc xuất ảnh tổng kết.
// Luôn resolve (không bao giờ reject) - lỗi tải/CORS thì trả về null, để việc
// thiếu QR không chặn xuất ảnh tổng kết.
// Nạp ảnh từ data: URI để vẽ lên canvas - luôn AN TOÀN tuyệt đối (không có
// khái niệm CORS với data URI), khác hẳn việc nạp trực tiếp 1 URL Drive như
// trước (không đảm bảo được Google có trả CORS header ổn định hay không).
function loadImageFromDataUrl(dataUrl) {
  return new Promise((resolve) => {
    if (!dataUrl) { resolve(null); return; }
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = dataUrl;
  });
}

// Lấy bytes gốc của ảnh QR qua API JSON (không qua URL Drive trực tiếp) - dùng
// cho thiết bị KHÔNG có bản cache local (vd người khác trong nhóm, hoặc đổi
// trình duyệt) - đảm bảo mọi thiết bị đều xuất ra ảnh QR nét như nhau.
async function fetchTripQRDataUrl(tripId, sourceUrl) {
  try {
    const res = await apiPost({ action: 'getTripQRData', trip_id: tripId });
    if (res && res.ok && res.qr_data) {
      const dataUrl = `data:${res.qr_mime || 'image/png'};base64,${res.qr_data}`;
      // Lưu lại vào cache local của MÁY NÀY, gắn kèm sourceUrl hiện tại để lần
      // sau tự phát hiện được nếu QR đã bị đổi (xem comment ở setLocalTripQR).
      setLocalTripQR(tripId, dataUrl, sourceUrl);
      return dataUrl;
    }
  } catch (e) {
    console.warn('[TripQR] fetch data failed:', e);
  }
  return null;
}

async function generateSummaryImage(trip, expenses, balances, settlements, cashFundRemaining, optimizedSettlements, opts) {
  opts = opts || {};
  // Phần thống kê (tổng chi, biểu đồ loại, bảng tổng quan) dùng dữ liệu đã lọc nếu có;
  // settlement/quỹ chung/QR giữ nguyên theo toàn bộ chuyến đi.
  const statExpenses = opts.viewExpenses || expenses;
  const overviewBalances = opts.viewBalances || balances;
  const filterLabel = opts.filterLabel || '';
  const W = 600;
  const PAD = 36;
  // Ưu tiên bản cache local (đã lưu ĐÚNG lúc upload trên máy này, nét tuyệt
  // đối) - nếu không có (thiết bị khác, hoặc lần đầu mở app này sau khi người
  // khác đã thêm QR), lấy bytes gốc qua API JSON thay vì tải trực tiếp URL
  // Drive, để đảm bảo LUÔN nét như nhau trên mọi thiết bị.
  const localQR = trip.trip_id ? getLocalTripQR(trip.trip_id, trip.paymentQR) : null;
  let qrDataUrl = localQR;
  if (!qrDataUrl && trip.paymentQR && trip.trip_id) {
    qrDataUrl = await fetchTripQRDataUrl(trip.trip_id, trip.paymentQR);
  }
  const qrImg = await loadImageFromDataUrl(qrDataUrl);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const scale = 2;
  const hasCashFund = Array.isArray(cashFundRemaining) && cashFundRemaining.length > 0;
  // Chỉ hiện block "tối ưu" nếu thực sự gộp được ít giao dịch hơn
  const showOptimized = Array.isArray(optimizedSettlements) && optimizedSettlements.length > 0 && optimizedSettlements.length < settlements.length;

  // Tính thêm paid và usage để vẽ bảng đầy đủ 4 cột
  const paid = computePaid(trip.members, statExpenses);
  const usage = computeUsage(trip.members, statExpenses);
  const settlementsNet = computeSettlementsNet(trip.members, statExpenses);

  // --- Bước 1: đo trước chiều cao cần thiết bằng cách render thử trên canvas tạm ---
  const { rows: catRows, grandTotal } = computeCategoryTotals(statExpenses);
  // Header (logo 50) + tên trip (22+8+28) + tổng chi (26+36)
  let estHeight = PAD + 50 + 22 + 8 + 28 + 26 + 36;
  if (filterLabel) estHeight += 40; // 2 dòng ghi chú bộ lọc dưới tên trip
  if (catRows.length > 0) {
    const donutBlockHeight = Math.max(108, catRows.length * 26 + 8);
    estHeight += donutBlockHeight + 28;
  }
  estHeight += 22 + 20 + trip.members.length * 26 + 6 + 28; // header tổng quan + dòng thành viên + line
  if (hasCashFund) estHeight += 22 + cashFundRemaining.length * 26 + 10 + 28; // khối quỹ tiền mặt (1 dòng/đơn vị) + line
  estHeight += 24 + Math.max(settlements.length, 1) * 28 + 10; // settlement
  if (showOptimized) estHeight += 24 + optimizedSettlements.length * 28 + 10; // cách chuyển tiền tối ưu
  if (qrImg) estHeight += 16 + 200 + 20 + 28; // khối QR thanh toán (nếu có)
  estHeight += 20; // footer + padding đáy

  canvas.width = W * scale;
  canvas.height = estHeight * scale;
  ctx.scale(scale, scale);

  // --- Nền ---
  ctx.fillStyle = '#F8F9FF';
  ctx.fillRect(0, 0, W, estHeight);

  let y = PAD;

  // --- Header: logo + tên app ---
  ctx.save();
  const markGrad = ctx.createLinearGradient(PAD, y, PAD + 30, y + 30);
  markGrad.addColorStop(0, '#4A6CF7');
  markGrad.addColorStop(1, '#8B5CF6');
  ctx.fillStyle = markGrad;
  roundRect(ctx, PAD, y, 30, 30, 9);
  ctx.fill();
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(PAD + 7, y + 14); ctx.lineTo(PAD + 22, y + 14); ctx.lineTo(PAD + 18, y + 10);
  ctx.moveTo(PAD + 23, y + 19); ctx.lineTo(PAD + 8, y + 19); ctx.lineTo(PAD + 12, y + 23);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = '#1A1A2E';
  ctx.font = '600 15px -apple-system, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Trip Split', PAD + 40, y + 16);
  y += 50;

  // --- Tên trip ---
  ctx.fillStyle = '#1A1A2E';
  ctx.font = '600 22px -apple-system, sans-serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(trip.name, PAD, y);
  y += 8;
  if (filterLabel) {
    // Ghi rõ ảnh đang xuất theo bộ lọc nào (cắt bớt nếu quá dài) + lưu ý công nợ tính toàn bộ
    const fit = (txt, maxW) => {
      let out = txt;
      while (out.length > 1 && ctx.measureText(out).width > maxW) out = out.slice(0, -2);
      return out === txt ? txt : out.trimEnd() + '…';
    };
    ctx.font = '600 12px -apple-system, sans-serif';
    ctx.fillStyle = '#4A6CF7';
    y += 18;
    ctx.fillText(fit('▾ ' + filterLabel, W - PAD * 2), PAD, y);
    ctx.font = '500 11px -apple-system, sans-serif';
    ctx.fillStyle = '#9295B0';
    y += 20;
    ctx.fillText(fit(appLang === 'vi' ? 'Công nợ cần thanh toán luôn tính trên toàn bộ chuyến đi' : 'Settlement is always calculated on the whole trip', W - PAD * 2), PAD, y);
    y += 2;
  }
  ctx.strokeStyle = '#E3E5F2';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
  y += 28;

  // --- Tổng chi ---
  ctx.fillStyle = '#9295B0';
  ctx.font = '600 11px -apple-system, sans-serif';
  ctx.fillText(t('chart_total'), PAD, y);
  y += 26;
  ctx.fillStyle = '#1A1A2E';
  ctx.font = '700 28px -apple-system, sans-serif';
  ctx.fillText(fmtHome(grandTotal, trip.homeCurrency || 'VND'), PAD, y);
  y += 36;

  // --- Donut chart + legend ---
  if (catRows.length > 0) {
    const cx = PAD + 50, cy = y + 50, r = 50, rInner = 30;
    let startAngle = -Math.PI / 2;
    catRows.forEach(row => {
      const sweep = row.pct * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, startAngle, startAngle + sweep);
      ctx.closePath();
      ctx.fillStyle = categoryColor(row.cat);
      ctx.fill();
      startAngle += sweep;
    });
    ctx.fillStyle = '#F8F9FF';
    ctx.beginPath();
    ctx.arc(cx, cy, rInner, 0, Math.PI * 2);
    ctx.fill();

    let ly = y + 14;
    const legendX = PAD + 120;
    catRows.forEach(row => {
      ctx.fillStyle = categoryColor(row.cat);
      ctx.beginPath();
      ctx.arc(legendX, ly, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#585B78';
      ctx.font = '500 13px -apple-system, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.fillText(categoryLabel(row.cat), legendX + 12, ly + 1);
      ctx.fillStyle = '#1A1A2E';
      ctx.font = '600 13px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(Math.round(row.pct * 100) + '%', W - PAD, ly + 1);
      ctx.textAlign = 'left';
      ly += 26;
    });
    const donutBlockHeight = Math.max(108, catRows.length * 26 + 8);
    y += donutBlockHeight;
    ctx.strokeStyle = '#E3E5F2';
    ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
    y += 28;
  }

  // --- Tổng quan từng người (4 cột: Tên / Đã chi / Đã dùng / Số dư) ---
  ctx.fillStyle = '#9295B0';
  ctx.font = '600 11px -apple-system, sans-serif';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(t('img_overview_title'), PAD, y);
  y += 20;

  // Header hàng cột - 5 cột: Tên | Đã chi | Đã dùng | Tất toán | Số dư.
  // Thu hẹp cột tên và các cột số nhỏ lại 1 chút để có chỗ cho cột Tất toán mới,
  // cột Số dư vẫn giữ nhiều không gian nhất (chữ đậm + có thể có dấu +/-).
  const COL1 = PAD;           // Tên (flex left)
  const COL2 = 250;           // Đã chi
  const COL3 = 340;           // Đã dùng
  const COL4 = 440;           // Tất toán
  const COL5 = W - PAD;       // Số dư (right-aligned)
  ctx.fillStyle = '#9295B0';
  ctx.font = '500 10px -apple-system, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(t('overview_paid'), COL2, y);
  ctx.fillText(t('overview_used'), COL3, y);
  ctx.fillText(t('overview_settled'), COL4, y);
  ctx.fillText(t('overview_balance'), COL5, y);
  ctx.textAlign = 'left';
  y += 18;

  trip.members.forEach(m => {
    const bal = roundCurrency(overviewBalances[m] || 0, trip.homeCurrency);
    const TH = settleThreshold(trip.homeCurrency);
    const isPos = bal > TH, isNeg = bal < -TH;
    // Quy ước: "+" là đã NHẬN thanh toán, "-" là đã TRẢ thanh toán - ngược dấu
    // với settlementsNet nội bộ (dùng cho công thức Balance). Không tô màu.
    const displaySettled = -((settlementsNet && settlementsNet[m]) || 0);

    ctx.fillStyle = '#1A1A2E';
    ctx.font = '500 13px -apple-system, sans-serif';
    ctx.fillText(m, COL1, y);

    ctx.textAlign = 'right';
    ctx.font = '500 11px -apple-system, sans-serif';
    ctx.fillStyle = '#5F6275';
    ctx.fillText(fmtHome(paid[m] || 0, trip.homeCurrency), COL2, y);
    ctx.fillText(fmtHome(usage[m] || 0, trip.homeCurrency), COL3, y);
    ctx.fillText(
      Math.abs(displaySettled) > 0.5 ? (displaySettled > 0 ? '+' : '') + fmtHome(displaySettled, trip.homeCurrency) : '—',
      COL4, y
    );
    ctx.fillStyle = isPos ? '#1A9461' : isNeg ? '#D6453A' : '#9295B0';
    ctx.font = '600 14px -apple-system, sans-serif';
    ctx.fillText((bal > 0 ? '+' : '') + fmtHome(bal, trip.homeCurrency || 'VND'), COL5, y);
    ctx.textAlign = 'left';
    y += 26;
  });
  y += 6;
  ctx.strokeStyle = '#E3E5F2';
  ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
  y += 28;

  // --- Quỹ tiền mặt chung (nếu có) ---
  if (hasCashFund) {
    ctx.fillStyle = '#9295B0';
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.fillText(t('img_cash_fund_title'), PAD, y);
    y += 22;
    cashFundRemaining.forEach(r => {
      const display = r.currency ? fmtForeign(r.remaining, r.currency) : fmtHome(r.remaining, trip.homeCurrency || 'VND');
      ctx.fillStyle = '#1A1A2E';
      ctx.font = '500 14px -apple-system, sans-serif';
      ctx.fillText(`${t('remaining_label')} (${r.label})`, PAD, y);
      ctx.fillStyle = r.remaining >= 0 ? '#1A9461' : '#D6453A';
      ctx.font = '700 14px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(display, W - PAD, y);
      ctx.textAlign = 'left';
      y += 26;
    });
    y += 10;
    ctx.strokeStyle = '#E3E5F2';
    ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
    y += 28;
  }

  // --- Kết quả thanh toán ---
  ctx.fillStyle = '#9295B0';
  ctx.font = '600 11px -apple-system, sans-serif';
  ctx.fillText(t('img_settlement_title'), PAD, y);
  y += 24;
  if (settlements.length === 0) {
    ctx.fillStyle = '#585B78';
    ctx.font = '500 14px -apple-system, sans-serif';
    ctx.fillText(t('img_all_settled'), PAD, y);
    y += 26;
  } else {
    settlements.forEach(s => {
      ctx.fillStyle = '#1A1A2E';
      ctx.font = '600 14px -apple-system, sans-serif';
      ctx.fillText(s.from, PAD, y);
      const fromWidth = ctx.measureText(s.from).width;
      ctx.fillStyle = '#8B5CF6';
      ctx.font = '600 14px -apple-system, sans-serif';
      ctx.fillText(' → ', PAD + fromWidth, y);
      const arrowWidth = ctx.measureText(' → ').width;
      ctx.fillStyle = '#1A1A2E';
      ctx.fillText(s.to, PAD + fromWidth + arrowWidth, y);
      ctx.font = '700 14px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(fmtHome(s.amount, currentHomeCurrency()), W - PAD, y);
      ctx.textAlign = 'left';
      y += 28;
    });
  }
  y += 10;

  // --- Cách chuyển tiền tối ưu (chỉ hiện nếu gộp được ít giao dịch hơn) ---
  if (showOptimized) {
    ctx.fillStyle = '#9295B0';
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.fillText(appLang === 'vi' ? '💡 CÁCH CHUYỂN TIỀN TỐI ƯU (MANUAL)' : '💡 OPTIMIZED TRANSFER (MANUAL)', PAD, y);
    y += 24;
    optimizedSettlements.forEach(s => {
      ctx.fillStyle = '#1A1A2E';
      ctx.font = '600 14px -apple-system, sans-serif';
      ctx.fillText(s.from, PAD, y);
      const fromWidth = ctx.measureText(s.from).width;
      ctx.fillStyle = '#8B5CF6';
      ctx.font = '600 14px -apple-system, sans-serif';
      ctx.fillText(' → ', PAD + fromWidth, y);
      const arrowWidth = ctx.measureText(' → ').width;
      ctx.fillStyle = '#1A1A2E';
      ctx.fillText(s.to, PAD + fromWidth + arrowWidth, y);
      ctx.font = '700 14px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(fmtHome(s.amount, currentHomeCurrency()), W - PAD, y);
      ctx.textAlign = 'left';
      y += 28;
    });
    y += 10;
  }

  // --- QR thanh toán (nếu trip có set) ---
  if (qrImg) {
    ctx.fillStyle = '#9295B0';
    ctx.font = '600 11px -apple-system, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(t('trip_qr_label').toUpperCase(), PAD, y);
    y += 16;
    const qrSize = 200;
    const qrX = (W - qrSize) / 2; // căn giữa
    ctx.save();
    roundRect(ctx, qrX, y, qrSize, qrSize, 10);
    ctx.clip();
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(qrX, y, qrSize, qrSize);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // Vẽ vừa khít khung vuông theo kiểu "contain" - giữ nguyên tỉ lệ gốc, không méo ảnh
    const qrScale = Math.min(qrSize / qrImg.width, qrSize / qrImg.height);
    const dw = qrImg.width * qrScale, dh = qrImg.height * qrScale;
    ctx.drawImage(qrImg, qrX + (qrSize - dw) / 2, y + (qrSize - dh) / 2, dw, dh);
    ctx.restore();
    ctx.strokeStyle = '#E3E5F2';
    ctx.lineWidth = 1;
    roundRect(ctx, qrX, y, qrSize, qrSize, 10);
    ctx.stroke();
    y += qrSize + 20;
    ctx.strokeStyle = '#E3E5F2';
    ctx.beginPath(); ctx.moveTo(PAD, y); ctx.lineTo(W - PAD, y); ctx.stroke();
    y += 28;
  }

  // --- Footer ---
  ctx.fillStyle = '#9295B0';
  ctx.font = '400 11px -apple-system, sans-serif';
  ctx.fillText(t('img_footer'), PAD, y);

  // --- Xuất PNG: thay vì tự tải xuống ngay, lưu blob lại và hiện dialog cho chọn
  // "Copy" (dán thẳng vào Zalo/Messenger) hoặc "Tải xuống" - giống cách đã làm với
  // Google Sheets export.
  canvas.toBlob(blob => {
    lastGeneratedImageBlob = blob;
    const filename = `${trip.name.replace(/[^\w\u00C0-\u1EF9 ]/g, '')}-tong-ket.png`;
    showImageResultDialog(blob, filename);
  }, 'image/png');
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

// ===== Chia số tiền RIÊNG cho từng người =====
// Cột split_amounts (JSON {"An":50000,"Binh":30000}) lưu số tiền mỗi người, cùng đơn vị với khoản chi.
// Rỗng = chia đều như trước. Dữ liệu cũ không bị ảnh hưởng.
function parseSplitAmounts(raw) {
  if (!raw) return null;
  try {
    const o = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!o || typeof o !== 'object' || Array.isArray(o)) return null;
    const out = {};
    let n = 0;
    Object.keys(o).forEach(k => {
      const v = Number(o[k]);
      if (isFinite(v) && v > 0) { out[k] = v; n++; }
    });
    return n > 0 ? out : null;
  } catch (e) { return null; }
}

function splitDecimalsFor(currency, homeCurrency) {
  const c = currency || homeCurrency || 'VND';
  return ['JPY', 'KRW', 'IDR', 'VND'].includes(c) ? 0 : 2;
}

// Kiểu "nhập tới đâu, số dư tự chia đều cho những người CHƯA nhập": members = những người tham gia
// (đúng thứ tự hiển thị), locked = {tên: số tiền đã nhập tay}. Người nhập tay giữ nguyên số;
// phần còn lại chia đều cho những người chưa nhập, người cuối cùng nhận phần lẻ để tổng luôn khớp.
// Tính theo đơn vị nhỏ nhất của loại tiền (đồng/xu) để không bao giờ lệch số lẻ.
function computeCustomSplit(total, members, locked, decimals) {
  const factor = Math.pow(10, decimals || 0);
  const toUnits = v => Math.round((Number(v) || 0) * factor);
  const totalU = toUnits(total);
  const values = {};
  const auto = [];
  let lockedU = 0;
  members.forEach(m => {
    if (locked && locked[m] !== undefined && locked[m] !== null && !isNaN(locked[m])) {
      const u = toUnits(locked[m]);
      values[m] = u / factor;
      lockedU += u;
    } else {
      auto.push(m);
    }
  });
  const remU = totalU - lockedU;
  if (auto.length > 0) {
    if (remU <= 0) {
      auto.forEach(m => { values[m] = 0; });
    } else {
      const base = Math.floor(remU / auto.length);
      auto.forEach((m, i) => {
        const u = (i === auto.length - 1) ? (remU - base * (auto.length - 1)) : base;
        values[m] = u / factor;
      });
    }
  }
  const sumU = members.reduce((a, m) => a + toUnits(values[m]), 0);
  const diffU = totalU - sumU; // > 0: còn thiếu, < 0: vượt
  return {
    values, auto,
    lockedSum: lockedU / factor,
    diff: diffU / factor,
    over: diffU < 0,
    ok: members.length > 0 && totalU > 0 && diffU === 0,
  };
}

// Danh sách [người, số tiền phải chịu] của 1 khoản chi (đơn vị tiền quy đổi). Có số riêng thì dùng
// số riêng; không thì chia đều như cũ.
function getShareEntries(exp, members) {
  if (exp.shares) return Object.keys(exp.shares).map(m => [m, exp.shares[m]]);
  const amt = exp.amountVND ?? exp.amount;
  let splitMembers = exp.splitWith;
  if (!Array.isArray(splitMembers)) {
    splitMembers = parseMembers(splitMembers) || members;
  }
  if (!splitMembers || splitMembers.length === 0) {
    splitMembers = members;
  }
  const share = amt / splitMembers.length;
  return splitMembers.map(m => [m, share]);
}
// ===== Máy tính nhỏ trong ô số tiền: cộng, trừ, nhân, chia =====
// Ô nhập lưu chuỗi thô dùng + - * / (ví dụ "45000+30000*2"); không dùng eval, tự tính theo thứ tự nhân/chia trước, cộng/trừ sau.
const EXPR_OPS = '+-*/';
const EXPR_SYMBOL = { '+': '+', '-': '−', '*': '×', '/': '÷' };
function evalAmountExpr(raw) {
  const str = String(raw || '');
  if (!/[+\-*/]/.test(str)) {
    const v = parseFloat(str);
    return { value: isNaN(v) ? NaN : v, hasOp: false, error: null };
  }
  const parts = str.split(/([+\-*/])/).filter(x => x !== '');
  while (parts.length && EXPR_OPS.includes(parts[parts.length - 1]) && parts[parts.length - 1].length === 1) parts.pop(); // bỏ toán tử đang gõ dở ở cuối
  if (parts.length === 0) return { value: NaN, hasOp: true, error: null };
  const nums = [], ops = [];
  for (let i = 0; i < parts.length; i++) {
    const isOp = parts[i].length === 1 && EXPR_OPS.includes(parts[i]);
    if (i % 2 === 0) { if (isOp) return { value: NaN, hasOp: true, error: null }; nums.push(parseFloat(parts[i]) || 0); }
    else { if (!isOp) return { value: NaN, hasOp: true, error: null }; ops.push(parts[i]); }
  }
  const n2 = [nums[0]], o2 = [];
  for (let i = 0; i < ops.length; i++) {
    const b = nums[i + 1];
    if (ops[i] === '*') n2[n2.length - 1] *= b;
    else if (ops[i] === '/') {
      if (b === 0) return { value: NaN, hasOp: true, error: 'div0' };
      n2[n2.length - 1] /= b;
    } else { o2.push(ops[i]); n2.push(b); }
  }
  let v = n2[0];
  o2.forEach((op, i) => { v = op === '+' ? v + n2[i + 1] : v - n2[i + 1]; });
  return { value: v, hasOp: true, error: null };
}
// Giá trị số của ô (làm tròn theo đơn vị tiền khi là biểu thức); NaN nếu chưa hợp lệ
function exprValue(raw, decimals) {
  const r = evalAmountExpr(raw);
  if (!r.hasOp) return r.value;
  if (r.error || !isFinite(r.value)) return NaN;
  const f = Math.pow(10, decimals || 0);
  return Math.round(r.value * f) / f;
}
function collapseExpr(raw, decimals) {
  if (!/[+\-*/]/.test(String(raw || ''))) return raw || '';
  const v = exprValue(raw, decimals);
  if (isNaN(v) || v <= 0) return raw;
  return String(v);
}
function exprResultInfo(raw, decimals) {
  const r = evalAmountExpr(raw);
  if (!r.hasOp) return { text: '', cls: '' };
  if (r.error === 'div0') return { text: t('expr_div_zero'), cls: 'bad' };
  const v = exprValue(raw, decimals);
  if (isNaN(v)) return { text: '', cls: '' };
  return { text: '= ' + fmtSplitNumber(v, decimals), cls: v > 0 ? '' : 'bad' };
}
function formatExprDisplay(raw) {
  if (!raw) return '';
  if (!/[+\-*/]/.test(raw)) return formatAmountDisplay(raw);
  return raw.split(/([+\-*/])/).filter(x => x !== '').map(x =>
    (x.length === 1 && EXPR_OPS.includes(x)) ? ' ' + EXPR_SYMBOL[x] + ' ' : formatAmountDisplay(x)
  ).join('');
}
function exprRawToSymbols(raw) {
  return String(raw || '').replace(/\*/g, '×').replace(/\//g, '÷').replace(/-/g, '−');
}
// Làm sạch chuỗi gõ bằng bàn phím thật: nhận số, 1 dấu chấm mỗi số, + - * / (cả × ÷ x −)
function sanitizeExprRaw(input) {
  const mapped = String(input || '').replace(/[×xX]/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
  let out = '';
  for (const ch of mapped) {
    if (/\d/.test(ch)) out += ch;
    else if (ch === '.') {
      const seg = out.split(/[+\-*/]/).pop();
      if (!seg.includes('.')) out += (seg === '' ? '0.' : '.');
    } else if (EXPR_OPS.includes(ch)) {
      if (out === '') continue;
      if (EXPR_OPS.includes(out[out.length - 1])) out = out.slice(0, -1);
      out += ch;
    }
  }
  return out.slice(0, 40);
}
// Bấm 1 phím trên bàn phím tùy chỉnh -> chuỗi mới
function applyKeypadKey(raw, key) {
  raw = raw || '';
  const OPKEY = { add: '+', sub: '-', mul: '*', div: '/' };
  if (key === 'clear') return '';
  if (key === 'backspace') return raw.slice(0, -1);
  if (OPKEY[key]) {
    if (raw === '') return raw;
    if (EXPR_OPS.includes(raw[raw.length - 1])) return raw.slice(0, -1) + OPKEY[key];
    return raw + OPKEY[key];
  }
  if (raw.length >= 40) return raw;
  const seg = raw.split(/[+\-*/]/).pop();
  if (key === '.') {
    if (seg.includes('.')) return raw;
    return raw + (seg === '' ? '0.' : '.');
  }
  if (key === '000' && seg === '') return raw;      // không mở đầu bằng 000
  if (seg === '0') raw = raw.slice(0, -1);          // thay số 0 đứng đầu, tránh "007"
  return raw + key;
}

// Trạng thái chia riêng của form đang mở: người được chọn (theo thứ tự thành viên), số đã nhập tay, kết quả tự chia
function calcDraftSplit(trip) {
  const total = parseFloat(expDraft.amount) || 0;
  const members = trip.members.filter(m => expDraft.splitWith.includes(m));
  const decimals = splitDecimalsFor(expDraft.currency, trip.homeCurrency);
  const locked = {};
  members.forEach(m => {
    const raw = (expDraft.splitLocked || {})[m];
    if (raw !== undefined && raw !== '') {
      const v = exprValue(raw, decimals);
      if (!isNaN(v)) locked[m] = v;
    }
  });
  return { total, members, decimals, locked, res: computeCustomSplit(total, members, locked, decimals) };
}
function fmtSplitNumber(v, decimals) {
  const str = decimals === 0 ? String(Math.round(v)) : String(Math.round(v * 100) / 100);
  return formatAmountDisplay(str);
}
// Giá trị số của một ô tỷ giá / số đã đưa / giá mua (cho phép biểu thức như 50+20); 0 nếu chưa hợp lệ
function numVal(raw) {
  const v = exprValue(String(raw || ''), 4);
  return isNaN(v) ? 0 : v;
}
// Tên trường expDraft theo ô đang nhập bằng bàn phím
function numFieldName(which) { return which === 'rate' ? 'rateRaw' : which === 'give' ? 'rateGive' : 'rateBuy'; }
function amountKeypadHtml(doneInfo) {
  const k = (key, label, cls, extra) => `<button type="button" class="amount-key ${cls || ''}" data-keypad-key="${key}" ${extra || ''}>${label}</button>`;
  const op = (key, label, aria) => k(key, label, 'amount-key-op', `aria-label="${aria}"`);
  return `
        <div class="amount-keypad">
          <div class="amount-keypad-row">
            ${k('clear', t('keypad_clear'), 'amount-key-utility amount-key-span2')}
            ${k('backspace', '⌫', 'amount-key-utility amount-key-backspace', `aria-label="${t('aria_backspace')}"`)}
            ${op('div', '÷', 'chia')}
          </div>
          <div class="amount-keypad-row">${k('7','7')}${k('8','8')}${k('9','9')}${op('mul', '×', 'nhân')}</div>
          <div class="amount-keypad-row">${k('4','4')}${k('5','5')}${k('6','6')}${op('sub', '−', 'trừ')}</div>
          <div class="amount-keypad-row">${k('1','1')}${k('2','2')}${k('3','3')}${op('add', '+', 'cộng')}</div>
          <div class="amount-keypad-row">${k('000','000')}${k('0','0')}${k('.','.')}${k('eq', '=', 'amount-key-eq', 'aria-label="kết quả"')}</div>
          <button type="button" class="primary" id="keypadDone" data-keypad-key="done" ${doneInfo && doneInfo.err ? 'data-err="1"' : ''} style="width:100%; margin-top:0; height:44px;">${escapeHtml(doneInfo && doneInfo.label ? doneInfo.label : t('keypad_done'))}</button>
        </div>`;
}
// Nhãn nút "Xong" của bàn phím số riêng: có biểu thức thì hiện kết quả ngay trên nút (không thêm dòng nào nên không giật)
function splitDoneInfo(raw, decimals) {
  const r = evalAmountExpr(raw);
  if (!r.hasOp) return { label: '', err: false };
  if (r.error === 'div0') return { label: t('expr_div_zero'), err: true };
  const v = exprValue(raw, decimals);
  if (isNaN(v)) return { label: '', err: false };
  return { label: t('keypad_done') + ' · ' + fmtSplitNumber(v, decimals), err: v <= 0 };
}
function renderCustomSplitRows(trip) {
  const st = calcDraftSplit(trip);
  const noTotal = !(st.total > 0);
  const precise = hasPrecisePointer();
  const rows = st.members.map(m => {
    const isLocked = st.locked[m] !== undefined;
    const raw = isLocked ? String(expDraft.splitLocked[m]) : '';
    const auto = st.res.values[m] || 0;
    return `
      <div class="split-row">
        <div class="split-row-main">
          <span class="split-name">${escapeHtml(m)}</span>
          <input type="text" class="split-input" data-split-input="${escapeHtml(m)}" inputmode="${precise ? 'decimal' : 'none'}" ${precise ? '' : 'readonly'} ${noTotal ? 'disabled' : ''}
            placeholder="${noTotal ? '' : escapeHtml(fmtSplitNumber(auto, st.decimals))}" value="${escapeHtml(formatExprDisplay(raw))}">
        </div>
        ${precise ? `<div class="expr-result ${exprResultInfo(raw, st.decimals).cls}" data-split-expr="${escapeHtml(m)}">${escapeHtml(exprResultInfo(raw, st.decimals).text)}</div>` : ''}
        ${splitKeypadFor === m ? amountKeypadHtml(splitDoneInfo(raw, st.decimals)) : ''}
      </div>`;
  }).join('');
  return `
    <div class="split-custom" id="splitCustom">
      ${noTotal ? `<div class="split-hint">${t('split_need_total')}</div>` : `<div class="split-hint">${t('split_auto_hint')}</div>`}
      ${rows}
      <div class="split-summary ${splitSummaryText(trip).cls}" id="splitSummary">${escapeHtml(splitSummaryText(trip).text)}</div>
    </div>`;
}
function splitSummaryText(trip) {
  const st = calcDraftSplit(trip);
  if (!(st.total > 0) || st.members.length === 0) return { text: '', cls: '' };
  if (st.res.ok) return { text: '✓ ' + t('split_sum_ok') + ' · ' + fmtSplitNumber(st.total, st.decimals), cls: 'ok' };
  const d = Math.abs(st.res.diff);
  return { text: (st.res.over ? t('split_sum_over') : t('split_sum_short')) + ' ' + fmtSplitNumber(d, st.decimals), cls: 'bad' };
}

// ----- Ngoại tệ khai báo thêm ở trip (form tạo / sửa trip) -----
function renderExtraCurrencyEditor(homeCurrency) {
  const rows = tripExtraDraft.map((r, i) => `
    <div class="extra-cur-row">
      <span class="extra-cur-one">1</span>
      <input class="extra-cur-code" list="currencyCodes" data-extra-code="${i}" maxlength="5" placeholder="USD" autocapitalize="characters" autocomplete="off" value="${escapeHtml(r.code)}">
      <span class="extra-cur-eq">=</span>
      <input class="extra-cur-rate" type="number" step="any" inputmode="decimal" data-extra-rate="${i}" placeholder="${t('rate_placeholder')}" value="${escapeHtml(r.rate)}">
      <span class="extra-cur-home">${escapeHtml(homeCurrency || 'VND')}</span>
      <button type="button" class="extra-cur-del" data-extra-del="${i}" aria-label="${t('extra_currency_del_aria')}">✕</button>
    </div>`).join('');
  return `
      <div class="field">
        <label>${t('extra_currencies_label')}</label>
        ${rows}
        <button type="button" class="extra-cur-add" data-extra-add="1">+ ${t('extra_currencies_add')}</button>
        <datalist id="currencyCodes">${CURRENCIES.map(c => `<option value="${c.code}"></option>`).join('')}</datalist>
      </div>`;
}
function bindExtraCurrencyEditor(overlay) {
  overlay.querySelectorAll('[data-extra-code]').forEach(el => el.addEventListener('input', e => {
    const v = e.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 5);
    e.target.value = v;
    const row = tripExtraDraft[Number(el.dataset.extraCode)];
    if (row) row.code = v;
  }));
  overlay.querySelectorAll('[data-extra-rate]').forEach(el => el.addEventListener('input', e => {
    const row = tripExtraDraft[Number(el.dataset.extraRate)];
    if (row) row.rate = e.target.value;
  }));
  overlay.querySelectorAll('[data-extra-del]').forEach(el => el.addEventListener('click', () => {
    tripExtraDraft.splice(Number(el.dataset.extraDel), 1);
    renderModal();
  }));
  const add = overlay.querySelector('[data-extra-add]');
  if (add) add.addEventListener('click', () => {
    tripExtraDraft.push({ code: '', rate: '' });
    renderModal();
    const codes = document.querySelectorAll('[data-extra-code]');
    if (codes.length) codes[codes.length - 1].focus();
  });
}
// Gom danh sách ngoại tệ khai báo thêm thành JSON; trả về {ok:false,msg} nếu nhập dở hoặc trùng
function collectExtraCurrencies(primary, home) {
  const out = {};
  for (const r of tripExtraDraft) {
    const code = String(r.code || '').trim().toUpperCase();
    const rate = parseFloat(r.rate);
    if (!code && !String(r.rate || '').trim()) continue; // dòng trống: bỏ qua
    if (!code || !(rate > 0)) return { ok: false, msg: t('toast_extra_incomplete') };
    if (code === String(primary || '').toUpperCase() || code === String(home || '').toUpperCase()) return { ok: false, msg: t('toast_extra_duplicate') + ' ' + code };
    out[code] = rate;
  }
  return { ok: true, map: out, json: Object.keys(out).length ? JSON.stringify(out) : '' };
}

// ----- Tỷ giá của giao dịch đang nhập -----
function getDraftRate(trip) {
  if (!expDraft.currency) return 1;
  const own = parseFloat(expDraft.rate);
  return own > 0 ? own : getTripRate(trip, expDraft.currency);
}
// Trip mà form chi tiêu đang thao tác: khi sửa có thể được chuyển sang trip khác (expDraft.tripId)
function getDraftTrip() {
  const id = (expDraft && expDraft.tripId) || activeTripId;
  return getTripObjects().find(t => t.trip_id === id);
}
// Đổi trip trong form sửa: giữ nguyên những gì còn hợp lệ ở trip mới, bỏ phần không khớp và ghi chú lại để báo người dùng
function applyDraftTripMove(newTripId) {
  const from = getTripObjects().find(t => t.trip_id === (expDraft.tripId || activeTripId));
  const to = getTripObjects().find(t => t.trip_id === newTripId);
  if (!to || (from && from.trip_id === to.trip_id)) return;
  const notes = [];
  const members = to.members;
  const dropped = [];
  if (expDraft.paidBy && expDraft.paidBy !== CASH_FUND_NAME && !members.includes(expDraft.paidBy)) {
    notes.push({ k: 'payer', name: expDraft.paidBy });
    expDraft.paidBy = '';
  }
  expDraft.splitWith.forEach(m => { if (!members.includes(m)) dropped.push(m); });
  if (dropped.length) {
    expDraft.splitWith = expDraft.splitWith.filter(m => members.includes(m));
    if (expDraft.splitLocked) dropped.forEach(m => { delete expDraft.splitLocked[m]; });
    notes.push({ k: 'split', names: dropped });
  }
  if (expDraft.currency) {
    const codes = getTripCurrencyList(to).map(c => c.code);
    if (!codes.includes(expDraft.currency)) {
      notes.push({ k: 'currency', code: expDraft.currency });
      expDraft.currency = ''; expDraft.rate = ''; expDraft.rateEdit = false;
    }
  }
  expDraft.tripId = newTripId;
  expDraft.moveNotes = notes;
  expDraft.moveFromName = from ? from.name : '';
}
function isDraftTripMoved() {
  return !!(expDraft.id && expDraft.tripId && expDraft.tripId !== activeTripId);
}
function renderMoveTripField(trip) {
  if (!expDraft.id || TRIP_SHARE_TOKEN) return '';
  const all = getTripObjects().filter(t => !t.archived || t.trip_id === activeTripId);
  if (all.length < 2) return '';
  const cur = getTripObjects().find(t => t.trip_id === activeTripId);
  const moved = isDraftTripMoved();
  const opts = all.map(tr => {
    const sameHome = !cur || tr.homeCurrency === cur.homeCurrency;
    const sel = tr.trip_id === (expDraft.tripId || activeTripId);
    return `<option value="${escapeHtml(tr.trip_id)}" ${sel ? 'selected' : ''} ${sameHome ? '' : 'disabled'}>${escapeHtml(tr.name)}${sameHome ? '' : ' · ' + t('move_diff_home')}</option>`;
  }).join('');
  const notes = (expDraft.moveNotes || []).map(n => {
    if (n.k === 'payer') return t('move_note_payer').replace('{n}', escapeHtml(n.name));
    if (n.k === 'split') return t('move_note_split').replace('{n}', n.names.map(escapeHtml).join(', '));
    if (n.k === 'currency') return t('move_note_currency').replace('{c}', escapeHtml(n.code));
    return '';
  });
  return `
      <div class="field move-trip-field ${moved ? 'moved' : ''}">
        <label>${formIconTrip()} ${t('move_trip_label')}</label>
        <select id="moveTripSelect">${opts}</select>
        ${moved ? `<div class="move-note">
          <div class="move-note-head">${t('move_note_head').replace('{a}', escapeHtml(expDraft.moveFromName || '')).replace('{b}', escapeHtml(trip.name))}</div>
          ${notes.map(x => `<div class="move-note-item">${x}</div>`).join('')}
        </div>` : ''}
      </div>`;
}

function isDraftRateCustom(trip) {
  if (!expDraft.currency) return false;
  const own = parseFloat(expDraft.rate);
  return own > 0 && Math.abs(own - getTripRate(trip, expDraft.currency)) > 1e-12;
}
// Các đơn vị tiền có thể là "tiền đã đưa" khi đổi: các ngoại tệ khác của trip + tiền gốc (VND...)
function rateGiveOptions(trip) {
  const home = trip.homeCurrency || 'VND';
  const others = getTripCurrencyList(trip).map(c => c.code).filter(c => c !== expDraft.currency);
  return [...others, home];
}
// Giá mua của đơn vị "đã đưa" (vd USD mua ở nhà) - KHÁC tỷ giá quẹt thẻ của trip nên nhập riêng và được nhớ theo trip
function buyRateKey(trip, code) { return 'tripsplit_buyrate_' + trip.trip_id + '_' + code; }
function loadBuyRate(trip, code) {
  try { return localStorage.getItem(buyRateKey(trip, code)) || ''; } catch (e) { return ''; }
}
function saveBuyRate(trip, code, v) {
  try { localStorage.setItem(buyRateKey(trip, code), v); } catch (e) { /* bỏ qua */ }
}
function rateGiveRate(trip, code) {
  if (code === (trip.homeCurrency || 'VND')) return 1;
  const v = numVal(expDraft.rateBuy);
  return v > 0 ? v : 0;
}
// Tính tỷ giá từ "đã đưa X (đơn vị G) để nhận đúng số tiền đang nhập": rate = X * giá(G) / số nhận
function calcRateFromGive(trip, giveRaw, giveCur) {
  const give = numVal(giveRaw);
  const got = parseFloat(expDraft.amount);
  const buy = rateGiveRate(trip, giveCur);
  if (!(give > 0) || !(got > 0) || !(buy > 0)) return null;
  const r = give * buy / got;
  return r > 0 && isFinite(r) ? parseFloat(r.toFixed(4)) : null;
}
function rateCalcHint(trip, cur, giveCur) {
  const got = parseFloat(expDraft.amount);
  if (!(got > 0)) return t('rate_calc_need_amount');
  if (giveCur !== (trip.homeCurrency || 'VND') && !(numVal(expDraft.rateBuy) > 0)) return t('rate_calc_need_buy').replace('{c}', giveCur);
  const r = calcRateFromGive(trip, expDraft.rateGive, giveCur);
  if (r === null) return t('rate_calc_idle').replace('{n}', fmtRate(got)).replace('{c}', cur);
  const home = trip.homeCurrency || 'VND';
  const gr = rateGiveRate(trip, giveCur);
  const lhs = giveCur === home ? fmtRate(numVal(expDraft.rateGive)) + ' ' + giveCur
    : fmtRate(numVal(expDraft.rateGive)) + ' ' + giveCur + ' × ' + fmtRate(gr);
  return lhs + ' ÷ ' + fmtRate(got) + ' = ' + fmtRate(r);
}
function renderRateRow(trip) {
  const cur = expDraft.currency;
  const home = trip.homeCurrency || 'VND';
  const homeSym = home === 'VND' ? 'đ' : currencySymbol(home);
  const custom = isDraftRateCustom(trip);
  if (expDraft.rateEdit) {
    const giveOpts = rateGiveOptions(trip);
    const giveCur = giveOpts.includes(expDraft.rateGiveCur) ? expDraft.rateGiveCur : giveOpts[0];
    const homeCode = trip.homeCurrency || 'VND';
    if (giveCur !== homeCode && !expDraft.rateBuy) expDraft.rateBuy = loadBuyRate(trip, giveCur);
    const hint = rateCalcHint(trip, cur, giveCur);
    const buyRow = giveCur === homeCode ? '' : `
    <div class="rate-calc">
      <span class="rate-calc-lead">${t('rate_calc_buy').replace('{c}', escapeHtml(giveCur))}</span>
      <input id="rateBuyInput" type="text" inputmode="${hasPrecisePointer() ? 'decimal' : 'none'}" ${hasPrecisePointer() ? '' : 'readonly'} class="${numKeypadFor === 'buy' ? 'kp-active' : ''}" placeholder="0" value="${escapeHtml(formatExprDisplay(expDraft.rateBuy || ''))}" aria-label="${t('rate_calc_buy').replace('{c}', escapeHtml(giveCur))}">
      <span class="rate-calc-unit">${escapeHtml(homeSym)}</span>
    </div>`;
    return `<div class="rate-row">
      <span class="rate-lead">1 ${escapeHtml(cur)} =</span>
      <input id="rateInput" type="text" inputmode="${hasPrecisePointer() ? 'decimal' : 'none'}" ${hasPrecisePointer() ? '' : 'readonly'} class="${numKeypadFor === 'rate' ? 'kp-active' : ''}" value="${escapeHtml(formatExprDisplay(expDraft.rateRaw ? expDraft.rateRaw : expDraft.rate))}" aria-label="${t('rate_row_label')}">
      <span>${escapeHtml(homeSym)}</span>
      ${custom ? `<button type="button" class="rate-btn" data-rate-reset="1">${t('rate_default')}</button>` : ''}
      <button type="button" class="rate-btn" data-rate-ok="1">${t('rate_ok')}</button>
    </div>
    <div class="rate-calc">
      <span class="rate-calc-lead">${t('rate_calc_lead')}</span>
      <input id="rateGiveInput" type="text" inputmode="${hasPrecisePointer() ? 'decimal' : 'none'}" ${hasPrecisePointer() ? '' : 'readonly'} class="${numKeypadFor === 'give' ? 'kp-active' : ''}" placeholder="0" value="${escapeHtml(formatExprDisplay(expDraft.rateGive || ''))}" aria-label="${t('rate_calc_lead')}">
      <select id="rateGiveCur" aria-label="${t('rate_calc_cur')}">${giveOpts.map(c => `<option value="${escapeHtml(c)}" ${c === giveCur ? 'selected' : ''}>${escapeHtml(c)}</option>`).join('')}</select>
    </div>
    ${buyRow}
    <div class="rate-calc-hint" id="rateCalcHint">${escapeHtml(hint)}</div>
    ${numKeypadFor ? amountKeypadHtml(splitDoneInfo(expDraft[numFieldName(numKeypadFor)], 4)) : ''}`;
  }
  return `<div class="rate-row">
    <span class="rate-lead">${t('rate_row_label')}: 1 ${escapeHtml(cur)} = ${fmtRate(getDraftRate(trip))}${escapeHtml(homeSym)}</span>
    ${custom ? `<span class="rate-chip">${t('rate_custom_chip')}</span>` : ''}
    <button type="button" class="rate-btn" data-rate-edit="1">${t('rate_change')}</button>
  </div>`;
}

function renameSplitAmountKey(raw, oldName, newName) {
  const o = parseSplitAmounts(raw);
  if (!o || o[oldName] === undefined) return raw;
  const out = {};
  Object.keys(o).forEach(k => { out[k === oldName ? newName : k] = o[k]; });
  return JSON.stringify(out);
}

function getMemberShare(exp, member, members) {
  const hit = getShareEntries(exp, members).find(e => e[0] === member);
  return hit ? hit[1] : 0;
}

function computeBalances(members, expenses) {
  const balances = {};
  members.forEach(m => balances[m] = 0);
  expenses.forEach(exp => {
    const amt = exp.amountVND ?? exp.amount;
    balances[exp.paidBy] = (balances[exp.paidBy] || 0) + amt;
    // Khoản góp quỹ (category CATEGORY_FUND) chỉ cộng cho người góp, không chia/trừ cho ai
    if (exp.category === CATEGORY_FUND) return;
    
    getShareEntries(exp, members).forEach(([m, share]) => { balances[m] = (balances[m] || 0) - share; });
  });
  return balances;
}

// Tính tổng số tiền mỗi người đã THỰC SỰ DÙNG (phần chia trong mỗi khoản chi),
// khác với balances (vốn là đã trả - đã dùng). Khoản góp quỹ và thanh toán
// không tính vào đây vì không phải tiêu dùng thật.
function computeUsage(members, expenses) {
  const usage = {};
  members.forEach(m => usage[m] = 0);
  expenses.forEach(exp => {
    if (isNonSpending(exp.category)) return;
    getShareEntries(exp, members).forEach(([m, share]) => { usage[m] = (usage[m] || 0) + share; });
  });
  return usage;
}

// Tổng số tiền mỗi người đã bỏ ra CHO NHÓM (chi tiêu thật + góp quỹ), không trừ
// phần chia của ai. KHÔNG tính khoản "payment" (thanh toán nợ cá nhân giữa 2
// người) - vì đó không phải tiền chi cho nhóm, chỉ là tất toán công nợ riêng.
// Quan hệ: Đã chi - Đã dùng ± Đã tất toán = Số dư (balances). Xem thêm
// computeSettlementsNet() để lấy phần "Đã tất toán".
function computePaid(members, expenses) {
  const paid = {};
  members.forEach(m => paid[m] = 0);
  expenses.forEach(exp => {
    if (exp.category === CATEGORY_PAYMENT) return;
    const amt = exp.amountVND ?? exp.amount;
    paid[exp.paidBy] = (paid[exp.paidBy] || 0) + amt;
  });
  return paid;
}

// Tính net dòng tiền "thanh toán nợ" (category CATEGORY_PAYMENT) của mỗi người:
// dương nếu họ đã TRẢ cho người khác (giảm nợ họ đang mắc), âm nếu họ đã
// NHẬN thanh toán từ người khác (giảm số người khác nợ họ). Cộng vào công
// thức Paid - Used để ra đúng Balance, giúp bảng "Tổng quan" luôn khớp số
// dù người đó đã có giao dịch thanh toán hay chưa.
function computeSettlementsNet(members, expenses) {
  const net = {};
  members.forEach(m => net[m] = 0);
  expenses.forEach(exp => {
    if (exp.category !== CATEGORY_PAYMENT) return;
    const amt = exp.amountVND ?? exp.amount;
    net[exp.paidBy] = (net[exp.paidBy] || 0) + amt;
    let splitMembers = exp.splitWith;
    if (!Array.isArray(splitMembers)) splitMembers = parseMembers(splitMembers) || [];
    splitMembers.forEach(m => { net[m] = (net[m] || 0) - amt; });
  });
  return net;
}

// Tách riêng số dư của "Quỹ chung" (tiền mặt) ra khỏi bảng số dư của người thật,
// vì Quỹ chung không phải thành viên - không nên xuất hiện trong settlement
// dạng "ai chuyển cho ai". Trả về số dư quỹ (tổng góp - tổng chi) và bảng
// balances còn lại chỉ gồm người thật.
function splitCashFundBalance(balances) {
  // Lưu ý: balances[CASH_FUND_NAME] KHÔNG phải số tiền mặt còn lại trong quỹ -
  // nó chỉ là "phần Quỹ chung đã chi hộ, đang được nợ lại" theo công thức kế toán nội bộ.
  // Số tiền mặt thực tế còn lại phải tính riêng ở computeCashFundRemaining().
  const peopleBalances = {};
  Object.entries(balances).forEach(([name, bal]) => {
    if (name !== CASH_FUND_NAME) peopleBalances[name] = bal;
  });
  return { peopleBalances };
}

// Tính đúng số tiền mặt còn lại trong quỹ chung = tổng đã góp (category CATEGORY_FUND)
// trừ tổng đã chi ra từ quỹ (paidBy = Quỹ chung, không phải khoản fund).
// Tính tồn quỹ tiền mặt riêng theo TỪNG đơn vị tiền tệ đã dùng (không quy đổi gộp về VNĐ),
// vì tiền mặt vật lý trong túi là tiền thật theo từng loại - quy đổi gộp sẽ làm mất
// thông tin "đang cầm bao nhiêu tờ ngoại tệ thật". Trả về mảng [{ currency, label, remaining }],
// sắp VNĐ lên đầu rồi đến các ngoại tệ khác.
// Tổng hợp quỹ chung theo từng ngoại tệ để hiện thẻ "các lần đổi": đã góp, tỷ giá TB, đã chi, còn lại, danh sách từng lần góp
let fundListOpen = {}; // currency -> đang mở danh sách các lần đổi
function formatShortDate(iso) {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
  return m ? `${m[3]}/${m[2]}` : String(iso || '');
}
function computeFundExchangeSummary(expenses) {
  const by = {};
  expenses.forEach(e => {
    if (!e.currency) return;
    const isFund = e.category === CATEGORY_FUND;
    const fromFund = e.paidBy === CASH_FUND_NAME && !isFund;
    if (!isFund && !fromFund) return;
    const b = by[e.currency] || (by[e.currency] = { currency: e.currency, contributed: 0, contributedHome: 0, spent: 0, items: [] });
    if (isFund) {
      b.contributed += e.amount; b.contributedHome += e.amountHome;
      b.items.push({ id: e.id, date: e.date, time: e.time, by: e.paidBy, amount: e.amount, rate: e.rate, home: e.amountHome });
    } else { b.spent += e.amount; }
  });
  return Object.values(by)
    .filter(b => b.contributed > 0)
    .map(b => {
      b.avgRate = b.contributedHome / b.contributed;
      b.remaining = b.contributed - b.spent;
      b.items.sort((x, y) => ((x.date + ' ' + (x.time || '00:00')) < (y.date + ' ' + (y.time || '00:00')) ? -1 : 1));
      return b;
    })
    .sort((a, b) => a.currency.localeCompare(b.currency));
}

function computeCashFundRemaining(expenses) {
  const byCurrency = {}; // key: '' (VNĐ) hoặc mã ngoại tệ -> { contributed, spent }
  expenses.forEach(exp => {
    const key = exp.currency || '';
    if (!byCurrency[key]) byCurrency[key] = { contributed: 0, spent: 0 };
    if (exp.category === CATEGORY_FUND) byCurrency[key].contributed += exp.amount;
    if (exp.paidBy === CASH_FUND_NAME && exp.category !== CATEGORY_FUND) byCurrency[key].spent += exp.amount;
  });
  const result = Object.entries(byCurrency)
    .map(([key, v]) => ({
      currency: key,
      label: key || currentHomeCurrency(),
      remaining: v.contributed - v.spent,
    }));
  // VNĐ lên đầu, còn lại theo alphabet
  result.sort((a, b) => {
    if (a.currency === '') return -1;
    if (b.currency === '') return 1;
    return a.currency.localeCompare(b.currency);
  });
  return result;
}

function simplifyDebts(balances, homeCurrency) {
  const TH = settleThreshold(homeCurrency);
  const round = amt => roundCurrency(amt, homeCurrency);
  const creditors = [], debtors = [];
  Object.entries(balances).forEach(([name, amt]) => {
    const r = round(amt);
    if (r > TH) creditors.push({ name, amt: r });
    else if (r < -TH) debtors.push({ name, amt: -r });
  });
  creditors.sort((a,b) => b.amt - a.amt);
  debtors.sort((a,b) => b.amt - a.amt);
  const settlements = [];
  let ci = 0, di = 0;
  while (ci < creditors.length && di < debtors.length) {
    const c = creditors[ci], d = debtors[di];
    const amt = round(Math.min(c.amt, d.amt));
    if (amt > TH) settlements.push({ from: d.name, to: c.name, amount: amt });
    c.amt = round(c.amt - amt); d.amt = round(d.amt - amt);
    if (c.amt <= TH) ci++;
    if (d.amt <= TH) di++;
  }
  return settlements;
}

// Resize + compress an image File down to a JPEG data URL to keep offline storage
// and sync payloads small (receipts don't need to be full camera resolution).
function compressReceiptImage(file, maxDim = 1280, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) { height = Math.round(height * maxDim / width); width = maxDim; }
          else { width = Math.round(width * maxDim / height); height = maxDim; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('image decode failed'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

// Resize (không nén kiểu lossy) ảnh QR thanh toán về PNG - khác với ảnh hóa đơn
// (JPEG, nén được vì chỉ cần đọc được bằng mắt), mã QR cần giữ các ô module rõ
// nét tuyệt đối để máy quét đọc được, nên PHẢI dùng PNG (lossless), chỉ resize
// kích thước xuống mức vừa đủ chứ không nén chất lượng.
// Cache ảnh QR ngay trên máy (localStorage), theo trip_id - dùng khi xuất ảnh
// tổng kết hoặc xem QR trong app, để khỏi phải gọi lại Apps Script (chậm) mỗi
// lần. Gắn kèm "sourceUrl" (link Drive hiện tại của QR) - nếu QR bị đổi (upload
// QR mới), link Drive sẽ đổi theo vì server luôn tạo file mới, nên so sánh
// sourceUrl lưu trong cache với sourceUrl hiện tại (trip.paymentQR) sẽ tự phát
// hiện được cache đã cũ, không cần ai xóa cache tay.
function getLocalTripQR(tripId, expectedSourceUrl) {
  try {
    const raw = localStorage.getItem(`tripQR_${tripId}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (expectedSourceUrl && parsed.sourceUrl && parsed.sourceUrl !== expectedSourceUrl) return null; // QR đã đổi - cache cũ, bỏ qua
    return parsed.dataUrl || null;
  } catch (e) { return null; }
}
function setLocalTripQR(tripId, dataUrl, sourceUrl) {
  try { localStorage.setItem(`tripQR_${tripId}`, JSON.stringify({ dataUrl, sourceUrl: sourceUrl || null })); } catch (e) { /* hết quota thì bỏ qua, không chặn app */ }
}
function removeLocalTripQR(tripId) {
  try { localStorage.removeItem(`tripQR_${tripId}`); } catch (e) {}
}

function compressQRImage(file, maxDim = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          if (width > height) { height = Math.round(height * maxDim / width); width = maxDim; }
          else { width = Math.round(width * maxDim / height); height = maxDim; }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width; canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/png'));
      };
      img.onerror = () => reject(new Error('image decode failed'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}


// Đổi timestamp ISO (lưu theo giờ VN) thành chuỗi tương đối kiểu "5 phút trước"
function formatRelativeTime(isoString) {
  if (!isoString) return '';
  const then = new Date(String(isoString).replace(' ', 'T'));
  if (isNaN(then.getTime())) return '';
  const diffSec = Math.floor((Date.now() - then.getTime()) / 1000);
  if (diffSec < 60) return t('time_just_now');
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} ${t('time_min_ago')}`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} ${t('time_hour_ago')}`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} ${t('time_day_ago')}`;
  return then.toLocaleDateString(numLocale());
}

// Dựng icon + câu mô tả (bilingual) cho 1 dòng activity log, từ action_type + meta (JSON).
// Với deleteExpense/deleteTrip có kèm fullData, trả thêm "restore" để hiện nút Khôi phục.
function formatActivityEntry(entry) {
  let meta = {};
  try { meta = entry.meta ? JSON.parse(entry.meta) : {}; } catch (err) { meta = {}; }
  const tripName = escapeHtml(meta.tripName || '');
  const desc = escapeHtml(meta.desc || '');
  const amountStr = (meta.amount !== undefined && meta.amount !== null && meta.amount !== '')
    ? `${Number(meta.amount).toLocaleString(numLocale())} ${meta.currency || ''}`.trim()
    : '';

  switch (entry.action_type) {
    case 'createTrip':
      return { icon: '🆕', text: `${t('act_created_trip')} "${tripName}"` };
    case 'renameTrip':
      return { icon: '✏️', text: `${t('act_renamed_trip')} "${tripName}"` };
    case 'archiveTrip':
      return { icon: '🗄️', text: `${t('act_archived_trip')} "${tripName}"` };
    case 'unarchiveTrip':
      return { icon: '↩️', text: `${t('act_unarchived_trip')} "${tripName}"` };
    case 'deleteTrip':
      return {
        icon: '🗑', text: `${t('act_deleted_trip')} "${tripName}"`,
        restore: meta.fullData ? { type: 'trip', data: meta.fullData } : null,
      };
    case 'updateMembers':
      return { icon: '👥', text: `${t('act_updated_members')} "${tripName}"` };
    case 'addExpense':
      if (meta.category === CATEGORY_PAYMENT) {
        return { icon: '💸', text: `${t('act_added_payment')}${amountStr ? ' — ' + amountStr : ''} (${tripName})` };
      }
      return { icon: '🧾', text: `${t('act_added_expense')} "${desc}"${amountStr ? ' — ' + amountStr : ''} (${tripName})` };
    case 'editExpense':
      if (meta.fromTripName) {
        return { icon: '↪️', text: `${t('act_moved_expense')} "${desc}"${amountStr ? ' — ' + amountStr : ''} ${t('act_moved_from')} "${escapeHtml(meta.fromTripName)}" → "${tripName}"` };
      }
      return { icon: '✏️', text: `${t('act_edited_expense')} "${desc}"${amountStr ? ' — ' + amountStr : ''} (${tripName})` };
    case 'deleteExpense':
      return {
        icon: '🗑', text: `${t('act_deleted_expense')} "${desc}"${amountStr ? ' — ' + amountStr : ''} (${tripName})`,
        restore: meta.fullData ? { type: 'expense', data: meta.fullData } : null,
      };
    case 'restoreExpense':
      return { icon: '↩️', text: `${t('act_restored_expense')} "${desc}"${amountStr ? ' — ' + amountStr : ''} (${tripName})` };
    case 'restoreTrip':
      return { icon: '↩️', text: `${t('act_restored_trip')} "${tripName}"` };
    default:
      return { icon: '•', text: escapeHtml(entry.action_type || '') };
  }
}


// ---- API layer ----
async function apiGet() {
  // Tham số _ (thời điểm gọi) làm mỗi lần tải có URL KHÁC NHAU: tránh mọi tầng cache
  // trung gian (trình duyệt, service worker, proxy/CDN) trả lại phản hồi cũ cho cùng 1 URL.
  const bust = `&_=${Date.now()}`;
  const url = TRIP_SHARE_TOKEN
    ? `${API_URL}?ts=${encodeURIComponent(TRIP_SHARE_TOKEN)}${bust}`
    : `${API_URL}?ws=${encodeURIComponent(WORKSPACE_ID)}${bust}`;
  const res = await fetch(url, { cache: 'no-store' });
  if (!res.ok) throw new Error('GET failed');
  const json = await res.json();
  if (json.ok === false) throw new Error(json.error || 'GET failed');
  return json;
}
async function apiPost(payload) {
  const body = TRIP_SHARE_TOKEN
    ? { ...payload, share_token: TRIP_SHARE_TOKEN }
    : { ...payload, workspace_id: WORKSPACE_ID };
  let res;
  try {
    res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain' }, // tránh CORS preflight với Apps Script
      body: JSON.stringify(body),
    });
  } catch (networkErr) {
    // fetch() tự nó throw = lỗi mạng thật (mất kết nối, DNS, timeout...) - đáng
    // để thử lại, vì rất có thể sẽ thành công khi có mạng trở lại.
    const err = new Error('Network error: ' + networkErr.message);
    err.isNetworkError = true;
    throw err;
  }
  if (!res.ok) {
    // Lỗi HTTP status (vd 500/503 từ Apps Script) - coi như tạm thời, đáng thử lại.
    const err = new Error('POST failed with status ' + res.status);
    err.isNetworkError = true;
    throw err;
  }
  const json = await res.json();
  if (json.ok === false && json.retry) {
    // Server đang bận (khóa ghi) - tạm thời, phải thử lại chứ KHÔNG được coi là bị từ chối.
    const err = new Error(json.error || 'server_busy');
    err.isNetworkError = true;
    throw err;
  }
  if (json.ok === false) {
    // Backend ĐÃ NHẬN được request và chủ động từ chối (dữ liệu không hợp lệ,
    // trip không tồn tại...) - thử lại với NGUYÊN request này sẽ luôn lỗi y hệt,
    // không có ích gì, chỉ nên báo lỗi thật cho người dùng ngay.
    const err = new Error(json.error || 'POST failed');
    err.isValidationError = true;
    throw err;
  }
  return json;
}

// ===== OFFLINE SUPPORT =====
let pendingOps = [];
let dataMutationSeq = 0; // tăng mỗi khi người dùng thay đổi dữ liệu cục bộ (xem apiGet/refreshData)
const DB_NAME = 'TripSplitOfflineDB';
const STORE_NAME = 'workspace_data';
const PENDING_OPS_STORE = 'pending_ops';
const DB_VERSION = 2; // v2: thêm store pending_ops để không mất thao tác khi reload lúc offline

// Initialize IndexedDB
async function initDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onerror = () => reject(req.error);
    req.onsuccess = () => resolve(req.result);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'wsId' });
      }
      if (!db.objectStoreNames.contains(PENDING_OPS_STORE)) {
        db.createObjectStore(PENDING_OPS_STORE, { keyPath: 'wsId' });
      }
    };
  });
}

// Lưu lại danh sách pendingOps hiện tại vào IndexedDB (theo workspace) - để nếu
// người dùng reload/tắt app trước khi đồng bộ xong, thao tác vẫn còn đó và được
// gửi lại ở lần mở app tiếp theo, thay vì mất luôn không dấu vết.
async function savePendingOpsToDB() {
  try {
    const db = await initDB();
    const tx = db.transaction(PENDING_OPS_STORE, 'readwrite');
    const store = tx.objectStore(PENDING_OPS_STORE);
    await new Promise((resolve, reject) => {
      const req = store.put({ wsId: getOfflineCacheKey(), ops: pendingOps, timestamp: Date.now() });
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve();
    });
    updateUnsyncedBadge();
    return true;
  } catch (err) {
    console.warn('[Offline] Failed to save pending ops to IndexedDB:', err);
    updateUnsyncedBadge();
    return false; // báo cho người gọi biết KHÔNG ghi bền được (xem withSaving)
  }
}

// Nạp lại pendingOps đã lưu từ lần trước (nếu có) - gọi lúc khởi động app.
async function loadPendingOpsFromDB() {
  try {
    const db = await initDB();
    const tx = db.transaction(PENDING_OPS_STORE, 'readonly');
    const store = tx.objectStore(PENDING_OPS_STORE);
    return await new Promise((resolve, reject) => {
      const req = store.get(getOfflineCacheKey());
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve(req.result ? (req.result.ops || []) : []);
    });
  } catch (err) {
    console.warn('[Offline] Failed to load pending ops from IndexedDB:', err);
    return [];
  }
}

// Save trips, expenses, and activity log to IndexedDB
async function saveOffline(trips, expenses, activityLog) {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    await new Promise((resolve, reject) => {
      const req = store.put({
        wsId: getOfflineCacheKey(),
        trips,
        expenses,
        activityLog: activityLog || [],
        timestamp: Date.now()
      });
      req.onerror = () => reject(req.error);
      req.onsuccess = () => resolve();
    });
  } catch (err) {
    console.warn('[Offline] Failed to save to IndexedDB:', err);
  }
}

// Load trips and expenses from IndexedDB
async function loadOffline() {
  try {
    const db = await initDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    return new Promise((resolve, reject) => {
      const req = store.get(getOfflineCacheKey());
      req.onerror = () => reject(req.error);
      req.onsuccess = () => {
        const data = req.result;
        resolve(data ? { trips: data.trips || [], expenses: data.expenses || [], activityLog: data.activityLog || [] } : { trips: [], expenses: [], activityLog: [] });
      };
    });
  } catch (err) {
    console.warn('[Offline] Failed to load from IndexedDB:', err);
    return { trips: [], expenses: [] };
  }
}

// Modified apiGet with offline fallback
const originalApiGet = apiGet;
apiGet = async function() {
  const seqAtStart = dataMutationSeq;
  try {
    const data = await originalApiGet();
    // Dữ liệu server tải về có thể CŨ hơn state cục bộ nếu trong lúc chờ người dùng
    // vừa thêm/sửa record hoặc còn thao tác chưa gửi xong. Khi đó KHÔNG ghi đè cache
    // offline và đánh dấu __stale để refreshData bỏ qua (lần refresh sau sẽ đồng bộ đúng).
    if (dataMutationSeq !== seqAtStart || hasUnsyncedWork()) return { ...data, __stale: true };
    await saveOffline(data.trips || [], data.expenses || [], data.activityLog || []);
    return data;
  } catch (err) {
    console.warn('[Offline] Network GET failed, loading from cache:', err);
    // If network fails, load from offline storage
    const offlineData = await loadOffline();
    // Đánh dấu rõ đây là dữ liệu LƯU SẴN (không phải mới từ server) để giao diện không
    // báo "đã đồng bộ" sai và người dùng biết cần tải lại.
    return { ok: true, ...offlineData, __fromCache: true };
  }
};

// Modified apiPost with pending ops queue
const originalApiPost = apiPost;
// Chế độ "thu thao tác": withSaving chạy sendRequest 1 lần ở chế độ này để THU các payload
// (không gửi mạng), rồi ghi bền chúng vào IndexedDB NGAY lúc bấm Lưu. Việc gửi lên server
// sau đó do syncPendingOps() làm tuần tự từ danh sách bền này.
let captureOps = null;
let captureBusy = 0; // số lần lưu đang trong giai đoạn thu + ghi bền

apiPost = async function(payload) {
  if (captureOps) { captureOps.push(payload); return { ok: true }; }
  // Gọi trực tiếp (chia sẻ, xuất Sheets, lấy QR...): cần kết quả thật từ server nên
  // KHÔNG giả thành công khi lỗi - để lỗi bay lên cho nơi gọi tự báo người dùng.
  return await originalApiPost(payload);
};

// Sync pending operations when back online
let syncRetryTimer = null;
let syncRetryAttempt = 0;
let syncInProgress = false;
const SYNC_RETRY_BASE_MS = 3000;   // lần thử lại đầu tiên sau 3s
const SYNC_RETRY_MAX_MS = 60000;   // tối đa 60s giữa các lần thử (không tăng vô hạn)
const SYNC_RETRY_MAX_ATTEMPTS = 3; // chỉ tự động thử lại tối đa 3 lần - quá số này thì dừng lại,
// chờ người dùng tự bấm nút đồng bộ hoặc trình duyệt báo 'online' (tránh vòng lặp
// vô hạn âm thầm chạy ngầm nếu mạng thực sự có vấn đề lâu dài).

// Lên lịch thử đồng bộ lại sau 1 khoảng thời gian tăng dần (3s → 6s → 12s), tối
// đa 3 lần. Cần thiết vì trước đây chỉ dựa vào sự kiện 'online' của trình duyệt -
// nhưng navigator.onLine không phải lúc nào cũng phản ánh đúng tình trạng mạng
// thực tế (wifi yếu, Apps Script timeout tạm thời...), nên nếu không tự thử lại
// định kỳ, thao tác có thể bị "kẹt" chờ vô thời hạn.
function scheduleSyncRetry() {
  if (syncRetryTimer) return; // đã có lịch thử lại rồi, không đặt chồng thêm
  if (syncRetryAttempt >= SYNC_RETRY_MAX_ATTEMPTS) {
    // Đã thử tự động đủ 3 lần mà vẫn lỗi - dừng lại, không thử ngầm mãi. Thao
    // tác vẫn còn nguyên trong pendingOps/IndexedDB, sẽ tự thử lại khi có sự
    // kiện 'online' thật hoặc người dùng bấm nút đồng bộ thủ công.
    console.log('[Offline] Đã thử tự động đủ ' + SYNC_RETRY_MAX_ATTEMPTS + ' lần, tạm dừng - chờ online hoặc đồng bộ thủ công.');
    return;
  }
  const delay = Math.min(SYNC_RETRY_BASE_MS * Math.pow(2, syncRetryAttempt), SYNC_RETRY_MAX_MS);
  syncRetryAttempt++;
  syncRetryTimer = setTimeout(() => {
    syncRetryTimer = null;
    syncPendingOps();
  }, delay);
}

function cancelSyncRetry() {
  if (syncRetryTimer) { clearTimeout(syncRetryTimer); syncRetryTimer = null; }
  syncRetryAttempt = 0;
}

let syncRerun = false;
let syncHadFailureSinceOk = false;

function removePendingOp(op) {
  const i = pendingOps.indexOf(op);
  if (i >= 0) pendingOps.splice(i, 1);
}

// Gửi lần lượt các thao tác trong pendingOps (danh sách BỀN, đúng thứ tự người dùng thao
// tác). Thao tác chỉ bị gỡ khỏi danh sách SAU KHI server xác nhận. Lỗi mạng/server bận:
// dừng, giữ nguyên, tự thử lại. Server từ chối rõ ràng: chuyển sang danh sách "Chưa lưu
// được" (failedOps) để người dùng xem và Thêm lại, KHÔNG xóa im lặng.
async function syncPendingOps() {
  if (pendingOps.length === 0) { cancelSyncRetry(); return; }
  if (syncInProgress) { syncRerun = true; return; } // đang gửi: vòng lặp sẽ tự nhặt thao tác mới
  syncInProgress = true;
  try {
    const rejected = [];
    let sentAny = false;
    let hadFailure = false;
    do {
      syncRerun = false;
      while (pendingOps.length > 0) {
        const op = pendingOps[0];
        try {
          await originalApiPost(op);
          removePendingOp(op);
          sentAny = true;
          await savePendingOpsToDB();
        } catch (err) {
          if (err.isValidationError) {
            console.warn('[Offline] Validation error, moved to failed list:', op.action, err.message);
            removePendingOp(op);
            recordFailedOp(op, err);
            rejected.push(err.message);
            await savePendingOpsToDB();
            continue;
          }
          console.warn('[Offline] Failed to sync:', op.action, err);
          hadFailure = true;
          syncHadFailureSinceOk = true;
          break; // giữ nguyên thao tác này và các thao tác sau, thử lại sau
        }
      }
      if (hadFailure) break;
    } while (syncRerun);

    if (rejected.length > 0) {
      showToast(t('sync_validation_error_prefix') + ' ' + rejected[0] + (rejected.length > 1 ? ` (+${rejected.length - 1})` : '') +
        (appLang === 'vi' ? ' — xem mục "Chưa lưu được" (bấm vào số trên header).' : ' — see "Not saved" (tap the number in the header).'));
    }
    if (hadFailure) {
      setSyncDot('error');
      scheduleSyncRetry();
    } else if (pendingOps.length === 0) {
      cancelSyncRetry();
      setSyncDot('ok');
      const recovered = syncHadFailureSinceOk && sentAny;
      syncHadFailureSinceOk = false;
      await refreshData(false); // lấy dữ liệu thật từ server 1 lần sau khi gửi hết
      if (recovered) showToast(t('sync_done') || 'Sync complete');
    }
    updateUnsyncedBadge();
  } finally {
    syncInProgress = false;
  }
  // Có thao tác mới được thêm trong lúc đang gửi/refresh -> chạy tiếp ngay
  if (syncRerun && pendingOps.length > 0) { syncRerun = false; return syncPendingOps(); }
}

// Online/Offline event listeners
window.addEventListener('online', () => {
  console.log('[Offline] Back online!');
  setSyncDot('loading');
  cancelSyncRetry(); // trình duyệt báo có mạng thật - hủy lịch thử lại đang chờ, sync ngay
  syncPendingOps();
});

window.addEventListener('offline', () => {
  console.log('[Offline] Gone offline');
  setSyncDot('offline');
});

// Cảnh báo khi đóng/tải lại trang lúc còn thay đổi chưa gửi lên server
window.addEventListener('beforeunload', (e) => {
  if (pendingOps.length > 0 || captureBusy > 0) {
    e.preventDefault();
    e.returnValue = '';
    return '';
  }
});
// Quay lại app (mở khóa màn hình, chuyển tab về) mà còn thay đổi chưa gửi: thử gửi ngay
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') {
    if (pendingOps.length > 0) {
      cancelSyncRetry();
      syncPendingOps();
    } else {
      scheduleFreshCheck();
    }
    setTimeout(checkForNewVersion, 2000);
  }
});
// Máy tính: quay lại cửa sổ mà tab không bị ẩn (alt-tab) cũng kiểm tra (đã giới hạn 30 giây/lần)
window.addEventListener('focus', () => { if (pendingOps.length === 0) scheduleFreshCheck(); });

// Register Service Worker for offline asset caching
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js').catch(err => {
    console.warn('[Offline] Service Worker registration failed:', err);
  });
  // Service worker báo mã phiên bản mới nhất (sau khi hỏi mạng ở nền, hoặc khi mình chủ động hỏi)
  navigator.serviceWorker.addEventListener('message', (e) => {
    if (e.data && e.data.type === 'LATEST_BUILD') handleLatestBuild(e.data.build);
  });
  // Vừa mở app: chờ vài giây cho app dựng xong rồi mới hỏi (không tranh tài nguyên lúc khởi động)
  setTimeout(checkForNewVersion, 4000);
}

// ---- State ----
let rawTrips = [];     // raw rows từ Sheet Trips
let rawExpenses = [];  // raw rows từ Sheet Expenses
let rawActivityLog = []; // raw rows từ Sheet ActivityLog
let tripOrder = [];    // Custom trip order (trip_id array) - persisted in localStorage
let activeTripId = null;
let lastRealTripId = null; // trip cụ thể gần nhất đang xem (khác WORKSPACE/HISTORY) - dùng cho bottom nav
let modal = null;
let expDraft = { id: null, paidBy: '', amount: '', currency: '', amountInputRaw: '', desc: '', splitWith: [], date: '', time: '', category: '', receiptPreview: null, receiptData: null, receiptMime: null, removeReceipt: false, splitMode: 'equal', splitLocked: {}, rate: '', rateEdit: false, rateGive: '', rateGiveCur: '', rateBuy: '', rateRaw: '', tripId: null, moveNotes: [], moveFromName: '' };
let tripExtraDraft = []; // danh sách ngoại tệ khai báo thêm đang sửa trong form trip: [{code, rate}]
let splitKeypadFor = null; // tên người đang nhập số tiền riêng bằng bàn phím tùy chỉnh (null = không mở)
let numKeypadFor = null; // ô tỷ giá đang nhập bằng bàn phím số của app: null | 'rate' | 'give' | 'buy'
let amountKeypadOpen = false; // bàn phím số tùy chỉnh cho ô Số tiền (thay bàn phím mặc định)
let memberInput = '';
let newTripName = '';
let newTripUseForeign = false;
let newTripCurrency = 'USD';
let newTripCustomCurrency = '';
let newTripRate = '';
let renameTripDraft = '';
let renameTripUseForeign = false;
let renameTripCurrency = 'USD';
let newTripHomeCurrency = 'VND';
let renameTripHomeCurrency = 'VND';
let renameTripRate = '';
let renameTripCustomCurrency = '';
let renameTripQRPreview = null;
let renameTripQRData = null;
let renameTripQRMime = null;
let renameTripRemoveQR = false;
let viewTripQRDataUrl = null;
let viewTripQRLoading = false;
let editMemberDraft = { oldName: '', newName: '' };
let expenseFilter = { person: '', splitMember: '', category: '', dateFrom: '', dateTo: '', datePreset: 'all' };
let filtersSectionExpanded = false; // mặc định thu gọn phần bộ lọc, bấm mới mở rộng (giống phần Thành viên)
let expensePage = 1;
let membersSectionExpanded = false; // mặc định thu gọn phần Thành viên, bấm mới mở rộng
const EXPENSES_PER_PAGE = 10;

// Áp dụng TẤT CẢ filter đang bật (người trả/loại/thời gian) lên 1 danh sách
// expense - dùng chung cho cả danh sách chi tiêu lẫn 2 biểu đồ bên dưới, để
// không bị lệch nhau (biểu đồ trước đây quên áp dụng filter).
function filterExpensesForView(expenses) {
  return expenses.filter(e => {
    if (expenseFilter.person && e.paidBy !== expenseFilter.person) return false;
    if (expenseFilter.splitMember && !e.splitWith.includes(expenseFilter.splitMember)) return false;
    if (expenseFilter.category) {
      const wantNone = expenseFilter.category === '__none__';
      if (wantNone ? e.category : e.category !== expenseFilter.category) return false;
    }
    if (expenseFilter.dateFrom && e.date < expenseFilter.dateFrom) return false;
    if (expenseFilter.dateTo && e.date > expenseFilter.dateTo) return false;
    return true;
  });
}

// ===== Xuất tổng kết THEO BỘ LỌC đang chọn =====
// Ảnh/CSV/Sheets/Copy dùng đúng dữ liệu đang hiển thị: chi tiêu, biểu đồ loại và bảng
// tổng quan tính trên phần ĐÃ LỌC. Công nợ (settlement), quỹ chung và QR vẫn tính trên
// TOÀN BỘ chuyến đi để không gợi ý chuyển tiền sai từ dữ liệu bị lọc thiếu.
function isExpenseFilterActive() {
  const f = expenseFilter;
  return !!(f.person || f.splitMember || f.category || f.dateFrom || f.dateTo);
}
function describeExpenseFilter() {
  const vi = appLang === 'vi';
  const f = expenseFilter;
  const parts = [];
  if (f.person) parts.push((vi ? 'Người trả: ' : 'Paid by: ') + f.person);
  if (f.splitMember) parts.push((vi ? 'Chia cho: ' : 'Split with: ') + f.splitMember);
  if (f.category) {
    const cat = CATEGORIES.find(c => (c.id || '__none__') === f.category);
    parts.push((vi ? 'Loại: ' : 'Category: ') + (cat ? categoryLabel(cat.id) : f.category));
  }
  if (f.dateFrom || f.dateTo) {
    const range = (f.dateFrom && f.dateTo) ? `${f.dateFrom} → ${f.dateTo}` : (f.dateFrom ? (vi ? 'từ ' : 'from ') + f.dateFrom : (vi ? 'đến ' : 'to ') + f.dateTo);
    parts.push((vi ? 'Thời gian: ' : 'Date: ') + range);
  }
  return parts.join(' · ');
}
function getTripExportScope(trip, allExpenses) {
  const all = allExpenses || getExpensesForTrip(trip);
  const active = isExpenseFilterActive();
  const view = active ? filterExpensesForView(all) : all;
  const { peopleBalances } = splitCashFundBalance(computeBalances(trip.members, view));
  return { all, view, active, label: active ? describeExpenseFilter() : '', viewBalances: peopleBalances };
}

// Trả về ngày hôm nay theo local time dạng YYYY-MM-DD (dùng cho preset lọc)
function todayISO() {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function dateToISO(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
// Áp dụng preset khoảng thời gian, trả về {from, to} dạng YYYY-MM-DD
function computeDatePreset(preset) {
  const now = new Date();
  const addDays = (d, n) => { const r = new Date(d); r.setDate(r.getDate() + n); return r; };

  if (preset === 'last7') {
    return { from: dateToISO(addDays(now, -6)), to: todayISO() };
  }
  if (preset === 'last30') {
    return { from: dateToISO(addDays(now, -29)), to: todayISO() };
  }
  if (preset === 'week') {
    // Tuần bắt đầu từ Thứ 2 (quy ước phổ biến ở VN)
    const day = now.getDay(); // 0=CN, 1=T2...
    const diffToMonday = (day === 0 ? -6 : 1 - day);
    const monday = addDays(now, diffToMonday);
    return { from: dateToISO(monday), to: todayISO() };
  }
  if (preset === 'lastweek') {
    const day = now.getDay();
    const diffToThisMonday = (day === 0 ? -6 : 1 - day);
    const thisMonday = addDays(now, diffToThisMonday);
    const lastMonday = addDays(thisMonday, -7);
    const lastSunday = addDays(thisMonday, -1);
    return { from: dateToISO(lastMonday), to: dateToISO(lastSunday) };
  }
  if (preset === 'month') {
    const firstOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    return { from: dateToISO(firstOfMonth), to: todayISO() };
  }
  if (preset === 'lastmonth') {
    const firstOfLastMonth = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastOfLastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
    return { from: dateToISO(firstOfLastMonth), to: dateToISO(lastOfLastMonth) };
  }
  return { from: '', to: '' }; // 'all'
}
let showArchivedList = false;
let isLoading = true;
let loadError = null;
let pollTimer = null;
let toastTimer = null;

// ===== Thay đổi chưa đồng bộ / chưa lưu được =====
// failedOps: thao tác bị server TỪ CHỐI rõ ràng (vd chuyến đi đã bị xóa ở máy khác). Không
// xóa im lặng: giữ lại đủ nội dung + lý do để người dùng Thêm lại hoặc Bỏ. Lưu theo workspace
// trong localStorage (nhỏ, không đụng cấu trúc IndexedDB).
let failedOps = [];
let lastSyncState = 'loading';
const FAILED_OPS_MAX = 50;

function failedOpsKey() { return 'tripsplit_failed_ops_' + getOfflineCacheKey(); }
function loadFailedOps() {
  try {
    const raw = localStorage.getItem(failedOpsKey());
    failedOps = raw ? (JSON.parse(raw) || []) : [];
  } catch (e) { failedOps = []; }
}
function saveFailedOps() {
  try { localStorage.setItem(failedOpsKey(), JSON.stringify(failedOps)); } catch (e) { /* đầy bộ nhớ: bỏ qua, vẫn còn trong RAM */ }
}
function recordFailedOp(op, err) {
  const copy = JSON.parse(JSON.stringify(op));
  let retryable = true;
  // Ảnh/QR dạng base64 rất nặng: không giữ lại trong danh sách (chỉ giữ phần chữ để người dùng nhập lại)
  if (copy.qr_data) { delete copy.qr_data; retryable = false; }
  if (copy.receipt_data) { delete copy.receipt_data; copy.receipt_mime = undefined; }
  failedOps.push({
    id: 'f' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    op: copy, retryable, error: String((err && err.message) || err || ''), at: Date.now(),
  });
  if (failedOps.length > FAILED_OPS_MAX) failedOps = failedOps.slice(-FAILED_OPS_MAX);
  saveFailedOps();
  updateUnsyncedBadge();
}

function describeOp(op) {
  const vi = appLang === 'vi';
  const src = (op.action === 'restoreExpense' && op.full_data) ? op.full_data : op;
  const amt = (src.amount !== undefined && src.amount !== '' && !isNaN(Number(src.amount)))
    ? ' · ' + Number(src.amount).toLocaleString(numLocale()) + (src.currency ? ' ' + src.currency : '') : '';
  switch (op.action) {
    case 'addExpense': return (vi ? 'Thêm chi tiêu: ' : 'Add expense: ') + (op.desc || '—') + amt;
    case 'editExpense': return (vi ? 'Sửa chi tiêu: ' : 'Edit expense: ') + (op.desc || '—') + amt;
    case 'restoreExpense': return (vi ? 'Khôi phục chi tiêu: ' : 'Restore expense: ') + (src.desc || '—') + amt;
    case 'deleteExpense': return vi ? 'Xóa chi tiêu' : 'Delete expense';
    case 'createTrip': return (vi ? 'Tạo chuyến đi: ' : 'Create trip: ') + (op.trip_name || '');
    case 'renameTrip': return (vi ? 'Đổi tên chuyến đi: ' : 'Rename trip: ') + (op.trip_name || '');
    case 'deleteTrip': return vi ? 'Xóa chuyến đi' : 'Delete trip';
    case 'restoreTrip': return vi ? 'Khôi phục chuyến đi' : 'Restore trip';
    case 'updateTripMembers': return vi ? 'Cập nhật thành viên' : 'Update members';
    case 'setTripCurrency': return vi ? 'Đổi tiền tệ / tỉ giá' : 'Change currency / rate';
    case 'setTripArchived': return vi ? 'Lưu trữ / bỏ lưu trữ chuyến đi' : 'Archive / unarchive trip';
    case 'setTripQR': return vi ? 'Cập nhật mã QR' : 'Update payment QR';
    default: return String(op.action || '');
  }
}

// ===== Báo "Có dữ liệu mới từ thiết bị khác" =====
// Khi quay lại app, âm thầm hỏi server 1 lần (tối đa mỗi 30 giây). Nếu dữ liệu khác với màn hình
// hiện tại thì hiện nút nổi để người dùng TỰ bấm cập nhật - màn hình không bao giờ tự đổi.
const FRESH_CHECK_MIN_GAP_MS = 30000;
let freshCheckRunning = false;
let lastFreshCheckAt = 0;
let freshCheckTimer = null;    // hẹn giờ kiểm tra sau khi quay lại app
let freshRetryUsed = false;    // mỗi lần quay lại app chỉ được thử lại 1 lần nếu lần đầu lỗi
let freshCheckDelayMs = 1500;  // chờ mạng kịp kết nối sau khi bật màn hình
let freshRetryDelayMs = 4000;
// ===== Báo "Có phiên bản mới" của chính app =====
// APP_BUILD đổi mỗi lần mình gửi bản index.html mới. Service worker lưu bản mới nhất ở nền; app hỏi nó
// mã phiên bản mới nhất, khác mã đang chạy thì hiện banner để người dùng TỰ bấm cập nhật.
const APP_BUILD = '20261221-1653';
const VERSION_CHECK_MIN_GAP_MS = 5 * 60 * 1000;
let lastVersionCheckAt = 0;
let versionBannerBuild = null;     // mã phiên bản mới đang được báo (null = không có)
let versionDismissedBuild = null;  // mã đã bị bấm ✕ (không báo lại cho cùng bản)
let freshBannerKind = null;        // 'data' | 'version' - banner chung, phiên bản mới được ưu tiên
let freshServerSig = null;     // chữ ký dữ liệu server đang được báo
let freshDismissedSig = null;  // chữ ký đã bị người dùng bấm ✕ (không báo lại cho đến khi server đổi tiếp)

function dataSignature(trips, expenses) {
  const f = (o, keys) => keys.map(k => String(o[k] === undefined || o[k] === null ? '' : o[k])).join('\u0001');
  const tk = ['trip_id', 'trip_name', 'members', 'archived', 'foreign_currency', 'exchange_rate', 'extra_currencies', 'home_currency', 'payment_qr'];
  const ek = ['expense_id', 'trip_id', 'paid_by', 'amount', 'desc', 'split_with', 'split_amounts', 'date', 'time', 'category', 'currency', 'rate'];
  const a = (trips || []).map(t => f(t, tk)).sort().join('\u0002');
  const b = (expenses || []).map(e => f(e, ek)).sort().join('\u0002');
  return a + '\u0003' + b;
}

function hideFreshBanner(force) {
  // Banner "phiên bản mới" không tự biến mất khi app lưu/tải dữ liệu; chỉ ẩn khi bấm ✕ hoặc cập nhật
  if (freshBannerKind === 'version' && !force) return;
  freshServerSig = null;
  freshBannerKind = null;
  const el = document.getElementById('freshBanner');
  if (el) el.classList.remove('show');
}

function showVersionBanner(build) {
  versionBannerBuild = build;
  freshBannerKind = 'version';
  const vi = appLang === 'vi';
  const title = document.getElementById('freshBannerTitle');
  const action = document.getElementById('freshBannerAction');
  if (title) title.textContent = vi ? 'Có phiên bản mới' : 'New version';
  if (action) action.textContent = vi ? 'Cập nhật' : 'Update';
  const el = document.getElementById('freshBanner');
  if (el) el.classList.add('show');
}

// Service worker báo mã phiên bản mới nhất đang lưu
function handleLatestBuild(build) {
  if (!build || build === APP_BUILD) return;
  if (build === versionDismissedBuild) return;
  if (userIsBusy()) { lastVersionCheckAt = 0; return; } // đang gõ / mở hộp thoại: lần quay lại sau sẽ báo
  showVersionBanner(build);
}

function checkForNewVersion() {
  try {
    if (!('serviceWorker' in navigator) || !navigator.serviceWorker.controller) return;
    if (document.visibilityState === 'hidden') return;
    if (Date.now() - lastVersionCheckAt < VERSION_CHECK_MIN_GAP_MS) return;
    lastVersionCheckAt = Date.now();
    navigator.serviceWorker.controller.postMessage({ type: 'CHECK_UPDATE' });
  } catch (e) { /* bỏ qua */ }
}

function reloadPage() { window.location.reload(); }

function showFreshBanner(sig) {
  if (freshBannerKind === 'version') return; // đang báo phiên bản mới: tải lại xong dữ liệu cũng mới luôn
  freshBannerKind = 'data';
  freshServerSig = sig;
  const vi = appLang === 'vi';
  const title = document.getElementById('freshBannerTitle');
  const action = document.getElementById('freshBannerAction');
  if (title) title.textContent = vi ? 'Có dữ liệu mới' : 'New data';
  if (action) action.textContent = vi ? 'Cập nhật' : 'Update';
  const el = document.getElementById('freshBanner');
  if (el) el.classList.add('show');
}

// Người dùng đang mở hộp thoại hoặc đang nhập dở: tuyệt đối không động vào màn hình
function userIsBusy() {
  if (modal) return true;
  try {
    if (document.querySelector('.modal-overlay')) return true;
    const ae = document.activeElement;
    if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || '')) return true;
  } catch (e) { /* bỏ qua */ }
  return false;
}

// Gọi khi người dùng quay lại app: KHÔNG hỏi server ngay (iPhone vừa bật màn hình thường chưa
// có mạng) mà chờ một chút. Nhiều sự kiện liên tiếp (tab hiện lại + focus) chỉ tính là 1 lần.
function scheduleFreshCheck(delayMs) {
  if (freshCheckTimer) clearTimeout(freshCheckTimer);
  freshRetryUsed = false;
  freshCheckTimer = setTimeout(() => { freshCheckTimer = null; checkForFreshData(); },
    delayMs === undefined ? freshCheckDelayMs : delayMs);
}

async function checkForFreshData() {
  if (freshCheckRunning || isLoading || document.visibilityState === 'hidden') return;
  if (Date.now() - lastFreshCheckAt < FRESH_CHECK_MIN_GAP_MS) return;
  if (hasUnsyncedWork() || userIsBusy()) return;
  freshCheckRunning = true;
  lastFreshCheckAt = Date.now();
  const seq = dataMutationSeq;
  try {
    const data = await originalApiGet(); // gọi thẳng server: lỗi/offline thì im lặng, không dùng cache
    if (seq !== dataMutationSeq || hasUnsyncedWork() || userIsBusy()) {
      lastFreshCheckAt = 0; // người dùng vừa thao tác: chưa kiểm tra xong, không tính vào thời gian nghỉ
      return;
    }
    const sig = dataSignature(data.trips || [], data.expenses || []);
    if (sig === dataSignature(rawTrips, rawExpenses)) { hideFreshBanner(); return; }
    if (sig === freshDismissedSig) return;
    showFreshBanner(sig);
  } catch (e) {
    // Mất mạng / mạng chưa kịp kết nối: KHÔNG tính là đã kiểm tra (nếu không app sẽ nghỉ cả
    // 30 giây rồi mới hỏi lại), và tự thử lại đúng 1 lần sau vài giây.
    lastFreshCheckAt = 0;
    if (!freshRetryUsed) {
      freshRetryUsed = true;
      if (freshCheckTimer) clearTimeout(freshCheckTimer);
      freshCheckTimer = setTimeout(() => { freshCheckTimer = null; checkForFreshData(); }, freshRetryDelayMs);
    }
  } finally {
    freshCheckRunning = false;
  }
}

function unsyncedCount() { return pendingOps.length + failedOps.length; }

// Cập nhật chấm trạng thái ở header: khi có thay đổi chưa gửi được / bị từ chối, chấm biến
// thành số đếm (cam = chưa gửi, đỏ = có thay đổi bị từ chối); bấm vào để xem và xử lý.
function updateUnsyncedBadge() {
  setSyncDot(lastSyncState);
}

function requestPersistentStorage() {
  // Xin trình duyệt KHÔNG tự xóa dữ liệu của app khi thiếu dung lượng (có thể bị từ chối, vô hại)
  try {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
  } catch (e) { /* bỏ qua */ }
}

function setSyncDot(state) {
  const dot = document.getElementById('syncDot');
  if (!dot) return;
  
  let className = 'sync-dot';
  let title = t('syncing_title');
  
  if (state === 'ok') {
    className += ' ok';
    title = t('sync_ok_title');
  } else if (state === 'error') {
    className += ' error';
    title = t('sync_error_title');
  } else if (state === 'offline') {
    className += ' offline';
    title = t('offline_title');
  }
  
  lastSyncState = state;
  const failed = failedOps.length;
  const pending = pendingOps.length;
  // Số đếm chỉ hiện khi có thay đổi bị từ chối, hoặc còn thay đổi chưa gửi được (lỗi/offline) -
  // không nhấp nháy mỗi lần lưu bình thường.
  const showCount = failed > 0 || (pending > 0 && (state === 'error' || state === 'offline'));
  if (showCount) {
    className += failed > 0 ? ' has-count failed' : ' has-count';
    dot.textContent = String(failed + pending);
    title = (appLang === 'vi'
      ? `${pending} thay đổi chưa gửi${failed ? `, ${failed} chưa lưu được` : ''} — bấm để xem`
      : `${pending} unsent${failed ? `, ${failed} not saved` : ''} — tap to review`);
    dot.onclick = () => window.app.openUnsynced();
  } else {
    dot.textContent = '';
    dot.onclick = null;
  }
  dot.className = className;
  dot.title = title;
}

function showToast(msg) {
  let t = document.getElementById('toast');
  if (t) t.remove();
  t = document.createElement('div');
  t.id = 'toast'; t.className = 'toast'; t.textContent = msg;
  document.body.appendChild(t);
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    t.classList.add('toast-hide');
    setTimeout(() => t.remove(), 180); // đợi animation ẩn chạy xong mới gỡ khỏi DOM
  }, 1800);
}

// ===== Nhiều ngoại tệ cho 1 trip =====
// Ngoại tệ chính nằm ở foreign_currency/exchange_rate (như cũ, để bản app cũ vẫn đọc được);
// các ngoại tệ khai báo thêm nằm ở extra_currencies, dạng JSON {"USD":25000}.
// Tỷ giá = số đơn vị tiền chính ứng với 1 đơn vị ngoại tệ.
function parseExtraCurrencies(raw) {
  if (!raw) return {};
  try {
    const o = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (!o || typeof o !== 'object' || Array.isArray(o)) return {};
    const out = {};
    Object.keys(o).forEach(k => {
      const code = String(k).trim().toUpperCase();
      const v = Number(o[k]);
      if (code && isFinite(v) && v > 0) out[code] = v;
    });
    return out;
  } catch (e) { return {}; }
}
// Tỷ giá mặc định của trip cho 1 loại tiền (chấp nhận cả trip object lẫn dòng trip thô từ Sheet)
function getTripRate(trip, code) {
  const c = String(code || '').toUpperCase();
  if (!c) return 1;
  const primary = String(trip.foreignCurrency || trip.foreign_currency || '').toUpperCase();
  const extras = trip.extraCurrencies || parseExtraCurrencies(trip.extra_currencies);
  if (c !== primary && extras[c] > 0) return extras[c];
  return parseFloat(trip.exchangeRate || trip.exchange_rate) || 1; // giữ cách tính cũ cho mã không khai báo
}
// Danh sách ngoại tệ của trip: [{code, rate}] - ngoại tệ chính trước
function getTripCurrencyList(trip) {
  const list = [];
  const primary = String(trip.foreignCurrency || trip.foreign_currency || '').toUpperCase();
  if (primary) list.push({ code: primary, rate: parseFloat(trip.exchangeRate || trip.exchange_rate) || 1 });
  const extras = trip.extraCurrencies || parseExtraCurrencies(trip.extra_currencies);
  Object.keys(extras).forEach(k => { if (k !== primary) list.push({ code: k, rate: extras[k] }); });
  return list;
}
function fmtRate(rate) {
  const r = Number(rate) || 0;
  if (r >= 100) return Math.round(r).toLocaleString(numLocale());
  return r.toLocaleString(numLocale(), { maximumFractionDigits: 6 });
}

function getTripObjects() {
  return rawTrips.map(t => ({
    trip_id: t.trip_id,
    // Ép luôn thành String: Google Sheets tự động convert những tên trip "giống số"
    // (vd "23.7", "22.7") thành kiểu Number khi đọc qua API, khiến các hàm string
    // như .replace()/.trim() ở chỗ khác (export CSV/ảnh...) bị lỗi ngầm.
    name: String(t.trip_name),
    members: parseMembers(t.members),
    archived: t.archived === 'true' || t.archived === true,
    foreignCurrency: (t.foreign_currency || '').toUpperCase(),
    exchangeRate: parseFloat(t.exchange_rate) || 1,  // ← Default to 1!
    extraCurrencies: parseExtraCurrencies(t.extra_currencies),
    homeCurrency: (t.home_currency || 'VND').toUpperCase(),
    paymentQR: t.payment_qr || '',
  }));
}

// Sort trips by custom order (tripOrder array) + newest first as default
// Gom danh sách thành viên duy nhất đã từng xuất hiện ở BẤT KỲ trip nào trong
// workspace (dùng để gợi ý chọn nhanh khi thêm thành viên cho 1 trip khác),
// loại trừ những người đã có sẵn trong danh sách truyền vào. Xếp theo số lần
// xuất hiện ở các trip (ai đi chung nhiều trip nhất hiện trước), giới hạn top 4
// để không chiếm quá nhiều không gian màn hình.
function getKnownMembersExcluding(excludeList, limit = 4) {
  const exclude = new Set(excludeList || []);
  const countByName = {};
  getTripObjects().forEach(trip => {
    trip.members.forEach(m => {
      if (m && !exclude.has(m)) countByName[m] = (countByName[m] || 0) + 1;
    });
  });
  return Object.entries(countByName)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([name]) => name);
}

function getSortedTrips(trips) {
  // First: sort by newest (reverse order from Sheet - last added = newest)
  const newestFirst = [...trips].reverse();
  
  // If no custom order yet, return newest first
  if (tripOrder.length === 0) return newestFirst;
  
  // Apply custom drag-drop order, but keep new trips at top
  const customOrdered = [];
  const remaining = new Set(newestFirst.map(t => t.trip_id));
  
  // Add trips in custom order
  for (const id of tripOrder) {
    const trip = newestFirst.find(t => t.trip_id === id);
    if (trip) {
      customOrdered.push(trip);
      remaining.delete(id);
    }
  }
  
  // Append new trips (not in custom order) at the top
  const newTrips = newestFirst.filter(t => remaining.has(t.trip_id));
  return [...newTrips, ...customOrdered];
}
// Tỷ giá trung bình của quỹ chung theo từng ngoại tệ = tổng tiền gốc đã góp (theo tỷ giá từng lần đổi) / tổng ngoại tệ đã góp.
// Các khoản chi từ quỹ (không có tỷ giá riêng) dùng tỷ giá này để số đã góp và đã tiêu khớp nhau.
function computeFundAvgRates(trip) {
  const acc = {};
  rawExpenses.forEach(e => {
    if (e.trip_id !== trip.trip_id || e.category !== CATEGORY_FUND) return;
    const cur = (e.currency || '').toUpperCase();
    if (!cur) return;
    const amount = Number(e.amount) || 0;
    const own = parseFloat(e.rate);
    const rate = own > 0 ? own : getTripRate(trip, cur);
    if (!acc[cur]) acc[cur] = { foreign: 0, home: 0 };
    acc[cur].foreign += amount;
    acc[cur].home += amount * rate;
  });
  const out = {};
  Object.keys(acc).forEach(c => { if (acc[c].foreign > 0) out[c] = acc[c].home / acc[c].foreign; });
  return out;
}

function getExpensesForTrip(trip) {
  const fundAvg = computeFundAvgRates(trip);
  return rawExpenses
    .filter(e => e.trip_id === trip.trip_id)
    .map(e => {
      const currency = (e.currency || '').toUpperCase();
      const amount = Number(e.amount);
      const hc = trip.homeCurrency || 'VND';
      // rate: how many home-currency units = 1 foreign unit
      // Handle both: trip.exchangeRate (getTripObjects) and trip.exchange_rate (rawTrips)
      // Tỷ giá riêng của giao dịch (cột rate) ưu tiên; không có thì theo tỷ giá khai báo ở trip cho loại tiền đó.
      const ownRate = parseFloat(e.rate);
      const rateCustom = !!currency && ownRate > 0;
      // Chi từ quỹ chung bằng ngoại tệ đã có góp quỹ: dùng tỷ giá trung bình của quỹ (trừ khi có tỷ giá riêng)
      const fromFund = !!currency && !rateCustom && e.paid_by === CASH_FUND_NAME && e.category !== CATEGORY_FUND && fundAvg[currency] > 0;
      const rate = !currency ? 1 : (rateCustom ? ownRate : (fromFund ? fundAvg[currency] : getTripRate(trip, currency)));
      const amountHome = currency ? amount * rate : amount;
      
      let splitWith = parseMembers(e.split_with);

      // Số tiền riêng từng người (nếu có). Quy đổi sang tiền gốc của trip; nếu tổng không khớp số tiền
      // (dữ liệu bị sửa tay trên Sheet) thì co giãn theo tỉ lệ để tổng tiền luôn được bảo toàn.
      const splitAmounts = (e.category !== CATEGORY_FUND && e.category !== CATEGORY_PAYMENT) ? parseSplitAmounts(e.split_amounts) : null;
      let shares = null;
      if (splitAmounts) {
        const sum = Object.keys(splitAmounts).reduce((a, k) => a + splitAmounts[k], 0);
        const scale = sum > 0 ? amountHome / sum : 0;
        shares = {};
        Object.keys(splitAmounts).forEach(k => { shares[k] = splitAmounts[k] * scale; });
        splitWith = Object.keys(splitAmounts);
      }
      
      // FALLBACK: If splitWith empty and not a fund contribution, use all trip members
      if ((!splitWith || splitWith.length === 0) && e.category !== CATEGORY_FUND) {
        // trip.members có thể là mảng (nếu gọi với trip đã parse qua getTripObjects())
        // hoặc chuỗi "A,B,C" (nếu gọi với trip thô từ rawTrips) - luôn ép về mảng để
        // tránh splitWith bị gán nhầm thành string (gây lỗi .join() ở chỗ dùng sau này).
        splitWith = Array.isArray(trip.members) ? trip.members : parseMembers(trip.members);
      }
      
      return {
        id: e.expense_id,
        paidBy: e.paid_by,
        amount,
        currency,
        amountHome,          // in home currency
        rate,                // tỷ giá đã áp dụng (1 nếu là tiền chính)
        rateCustom,          // true nếu giao dịch có tỷ giá riêng
        rateFromFund: fromFund, // true nếu dùng tỷ giá trung bình của quỹ chung
        amountVND: amountHome, // legacy alias
        desc: e.desc,
        splitWith: splitWith,
        splitAmounts,        // số riêng theo đơn vị gốc của khoản chi (null = chia đều)
        shares,              // số riêng đã quy đổi về tiền chính của trip (null = chia đều)
        date: e.date,
        time: e.time || '',
        category: e.category || '',
        receiptUrl: e.receipt_url || '',
      };
    })
    .sort((a, b) => {
      const ak = a.date + ' ' + (a.time || '00:00');
      const bk = b.date + ' ' + (b.time || '00:00');
      return ak < bk ? 1 : -1;
    });
}

// Kết quả lần tải gần nhất ('ok' | 'cache' | 'stale' | 'error') và bộ đếm số lần tải xong:
// syncNow() dùng để biết gửi thay đổi xong app đã tự tải lại chưa (khỏi tải thêm lần nữa) và để báo đúng thực tế.
let lastRefreshOutcome = 'ok';
let refreshCompletedCount = 0;
async function refreshData(showSpinner) {
  if (showSpinner) setSyncDot('loading');
  let outcome = 'ok';
  try {
    const data = await apiGet();
    if (data.__stale) {
      outcome = 'stale';
      // Server trả về dữ liệu cũ hơn thao tác vừa làm: giữ nguyên state cục bộ,
      // lần refresh sau khi hàng đợi trống sẽ đồng bộ lại.
      isLoading = false;
      render();
      // Còn thao tác chưa gửi được: bấm làm mới thì thử gửi ngay (gửi xong sẽ tự tải lại)
      if (showSpinner && pendingOps.length > 0 && !syncInProgress) {
        showToast(appLang === 'vi' ? 'Còn thay đổi chưa gửi lên, đang thử đồng bộ lại...' : 'Unsent changes found, retrying sync...');
        syncPendingOps();
      }
      lastRefreshOutcome = outcome; refreshCompletedCount++;
      return outcome;
    }
    rawTrips = data.trips || [];
    rawExpenses = data.expenses || [];
    rawActivityLog = data.activityLog || [];
    if (data.tripLocked && data.lockedTripId) {
      TRIP_LOCKED_ID = data.lockedTripId;
      activeTripId = data.lockedTripId; // luôn khóa vào đúng trip này, không cho đổi
    }
    if (!activeTripId && rawTrips.length > 0) {
      const firstActive = rawTrips.find(t => !(t.archived === 'true' || t.archived === true));
      activeTripId = firstActive ? firstActive.trip_id : rawTrips[0].trip_id;
    }
    if (activeTripId && activeTripId !== 'WORKSPACE' && activeTripId !== 'HISTORY') lastRealTripId = activeTripId;
    loadError = null;
    if (!data.__fromCache) { lastFreshCheckAt = Date.now(); freshDismissedSig = null; hideFreshBanner(); }
    if (data.__fromCache) {
      outcome = 'cache';
      // Không tải được dữ liệu mới - đang hiện dữ liệu lưu sẵn: báo rõ, không hiện chấm xanh
      setSyncDot('error');
      if (showSpinner && navigator.onLine !== false) {
        showToast(appLang === 'vi' ? 'Không tải được dữ liệu mới, đang hiện dữ liệu đã lưu. Thử lại sau ít giây.' : 'Could not load fresh data - showing saved data. Try again in a few seconds.');
      }
    } else {
      setSyncDot('ok');
    }
  } catch (err) {
    outcome = 'error';
    loadError = err.message;
    setSyncDot('error');
  }
  isLoading = false;
  render();
  lastRefreshOutcome = outcome; refreshCompletedCount++;
  return outcome;
}

// ===== Đồng bộ thủ công: MỘT quy trình duy nhất cho nút ↻, kéo xuống và banner "Cập nhật" =====
// 1) chờ thao tác đang ghi dở xong, 2) gửi các thay đổi chưa lên server, 3) tải dữ liệu mới,
// 4) báo kết quả ĐÚNG thực tế (không còn báo "Đã đồng bộ" khi không tải được).
// Trong lúc chạy, icon ↻ trên header quay và chấm trạng thái hiện "đang đồng bộ", bất kể bắt đầu từ đâu.
let syncNowRunning = null;
function setSyncSpinning(on) {
  const btn = document.getElementById('refreshBtn');
  if (btn) btn.classList.toggle('syncing', !!on);
}
function syncNow(source) {
  if (syncNowRunning) return syncNowRunning; // đang chạy: dùng chung, không gửi/tải trùng
  syncNowRunning = (async () => {
    setSyncSpinning(true);
    setSyncDot('loading');
    let outcome = 'ok';
    try {
      try { await captureChain; } catch (e) { /* bỏ qua */ }
      const before = refreshCompletedCount;
      if (pendingOps.length > 0) {
        cancelSyncRetry();
        await syncPendingOps(); // gửi xong sẽ tự tải lại dữ liệu
      }
      if (pendingOps.length === 0 && refreshCompletedCount > before) {
        outcome = lastRefreshOutcome; // lần tải do gửi xong đã đủ, khỏi tải thêm
      } else {
        outcome = await refreshData(false);
      }
    } catch (e) {
      outcome = 'error';
    } finally {
      setSyncSpinning(false);
    }
    const vi = appLang === 'vi';
    const left = pendingOps.length;
    let msg;
    if (left > 0) {
      msg = vi ? `Còn ${left} thay đổi chưa gửi được` : `${left} change(s) still unsent`;
    } else if (outcome === 'ok') {
      msg = source === 'banner' ? (vi ? 'Đã cập nhật dữ liệu mới' : 'Data updated') : t('sync_done');
    } else if (outcome === 'cache') {
      msg = navigator.onLine === false
        ? (vi ? 'Đang offline, hiện dữ liệu đã lưu' : 'Offline - showing saved data')
        : (vi ? 'Không tải được dữ liệu mới, đang hiện dữ liệu đã lưu. Thử lại sau ít giây.' : 'Could not load fresh data - showing saved data. Try again in a few seconds.');
    } else if (outcome === 'stale') {
      msg = vi ? 'Đang gửi thay đổi, thử đồng bộ lại sau ít giây' : 'Still sending changes - try again in a few seconds';
    } else {
      msg = vi ? 'Không đồng bộ được. Thử lại sau.' : 'Sync failed. Try again later.';
    }
    showToast(msg);
    return outcome;
  })().finally(() => { syncNowRunning = null; });
  return syncNowRunning;
}

// Polling tắt hoàn toàn - không cần auto-sync vì người dùng thường edit trip riêng biệt.
// Refresh thủ công qua nút ↻ trên header khi cần đồng bộ dữ liệu mới nhất từ người khác.
function startPolling() {
  // intentionally empty
}

function initMemberDragSort() {
  const container = document.querySelector('.member-sortable');
  if (!container) return;
  const tags = Array.from(container.querySelectorAll('.member-tag[draggable]'));
  if (tags.length < 2) return;

  let dragSrc = null;

  function getNewOrder() {
    return Array.from(container.querySelectorAll('.member-tag[data-member-name]'))
      .map(el => el.dataset.memberName);
  }

  function saveMemberOrder(newOrder) {
    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    if (!trip) return;
    const oldMembers = trip.members;
    withSaving(
      () => { trip.members = newOrder.join(','); },
      () => apiPost({ action: 'updateTripMembers', trip_id: activeTripId, members: newOrder.join(',') })
    );
  }

  // ---- Mouse drag (desktop) ----
  tags.forEach(tag => {
    const handle = tag.querySelector('.drag-handle');
    if (!handle) return;

    tag.addEventListener('dragstart', e => {
      dragSrc = tag;
      tag.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
    });
    tag.addEventListener('dragend', () => {
      tag.classList.remove('dragging');
      container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      dragSrc = null;
    });
    tag.addEventListener('dragover', e => {
      e.preventDefault();
      if (tag !== dragSrc) tag.classList.add('drag-over');
    });
    tag.addEventListener('dragleave', () => tag.classList.remove('drag-over'));
    tag.addEventListener('drop', e => {
      e.preventDefault();
      tag.classList.remove('drag-over');
      if (!dragSrc || dragSrc === tag) return;
      // Chèn dragSrc vào trước tag hiện tại
      container.insertBefore(dragSrc, tag);
      saveMemberOrder(getNewOrder());
    });
  });

  // ---- Touch drag (mobile) ----
  tags.forEach(tag => {
    const handle = tag.querySelector('.drag-handle');
    if (!handle) return;

    let startY = 0, startX = 0;
    let isDragging = false;
    let placeholder = null;
    let clone = null;

    handle.addEventListener('touchstart', e => {
      const touch = e.touches[0];
      startY = touch.clientY;
      startX = touch.clientX;
      isDragging = false;
    }, { passive: true });

    handle.addEventListener('touchmove', e => {
      const touch = e.touches[0];
      const dy = Math.abs(touch.clientY - startY);
      const dx = Math.abs(touch.clientX - startX);
      if (!isDragging && (dy > 5 || dx > 5)) {
        isDragging = true;
        // Tạo clone nổi lên để kéo
        clone = tag.cloneNode(true);
        clone.style.cssText = `position:fixed; opacity:0.85; pointer-events:none; z-index:9999;
          width:${tag.offsetWidth}px; left:${tag.getBoundingClientRect().left}px;
          top:${tag.getBoundingClientRect().top}px; box-shadow:0 4px 16px rgba(0,0,0,0.18);`;
        document.body.appendChild(clone);
        tag.style.opacity = '0.3';
      }
      if (!isDragging || !clone) return;
      e.preventDefault();
      clone.style.top = (touch.clientY - 20) + 'px';

      // Tìm target để highlight
      container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));
      const elemBelow = document.elementFromPoint(touch.clientX, touch.clientY);
      const targetTag = elemBelow?.closest('.member-tag[data-member-name]');
      if (targetTag && targetTag !== tag) targetTag.classList.add('drag-over');
    }, { passive: false });

    handle.addEventListener('touchend', e => {
      if (!isDragging) return;
      if (clone) { clone.remove(); clone = null; }
      tag.style.opacity = '';
      isDragging = false;

      const touch = e.changedTouches[0];
      const elemBelow = document.elementFromPoint(touch.clientX, touch.clientY);
      const targetTag = elemBelow?.closest('.member-tag[data-member-name]');
      container.querySelectorAll('.drag-over').forEach(el => el.classList.remove('drag-over'));

      if (targetTag && targetTag !== tag) {
        container.insertBefore(tag, targetTag);
        saveMemberOrder(getNewOrder());
      }
    });
  });
}


function initTripDragSort() {
  const container = document.querySelector('.tabs');
  if (!container) return;
  const tabs = Array.from(container.querySelectorAll('.tab[data-id]:not(.add-tab)'));
  if (tabs.length < 2) return;

  let dragSrc = null;

  function saveTripOrder() {
    const newOrder = Array.from(container.querySelectorAll('.tab[data-id]:not(.add-tab)'))
      .map(tab => tab.dataset.id);
    tripOrder = newOrder;
    localStorage.setItem(`tripOrder_${WORKSPACE_ID}`, JSON.stringify(tripOrder));
  }

  tabs.forEach(tab => {
    tab.draggable = true;
    
    tab.addEventListener('dragstart', e => {
      dragSrc = tab;
      tab.classList.add('dragging');
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/html', tab.innerHTML);
    });
    
    tab.addEventListener('dragend', () => {
      tab.classList.remove('dragging');
      container.querySelectorAll('.drag-over-tab').forEach(el => el.classList.remove('drag-over-tab'));
      dragSrc = null;
    });
    
    tab.addEventListener('dragover', e => {
      e.preventDefault();
      if (tab !== dragSrc) tab.classList.add('drag-over-tab');
    });
    
    tab.addEventListener('dragleave', () => tab.classList.remove('drag-over-tab'));
    
    tab.addEventListener('drop', e => {
      e.preventDefault();
      tab.classList.remove('drag-over-tab');
      if (!dragSrc || dragSrc === tab) return;
      
      // Reorder: insert dragSrc before tab
      container.insertBefore(dragSrc, tab);
      saveTripOrder();
    });
  });
}

// Compute workspace-level settlements (across all trips)
// FIX: Aggregate trip settlements directly instead of recalculating from scratch
// Gom dữ liệu từ TẤT CẢ trip đang hoạt động để phục vụ export CSV/ảnh ở tab "All Trips".
// Mỗi expense được gắn thêm .tripName để phân biệt nguồn gốc khi xuất gộp nhiều trip.
// Dựng mảng "rows" (2D array) cho 1 trip - dùng chung cho cả export CSV và
// export Google Sheets, để không phải viết trùng logic 2 lần (tránh lệch nhau).
function buildTripExportRows(trip) {
  // Danh sách chi tiêu + bảng tổng quan theo BỘ LỌC đang chọn; quỹ chung và công nợ theo toàn bộ trip.
  const allExpenses = getExpensesForTrip(trip);
  const scope = getTripExportScope(trip, allExpenses);
  const expenses = scope.view;
  const peopleBalances = scope.viewBalances;
  const hasCashFund = allExpenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
  const cashFundRemaining = computeCashFundRemaining(allExpenses);
  const settlements = simplifyDebts(splitCashFundBalance(computeBalances(trip.members, allExpenses)).peopleBalances, trip.homeCurrency);
  const usage = computeUsage(trip.members, expenses);
  const paid = computePaid(trip.members, expenses);
  const settlementsNet = computeSettlementsNet(trip.members, expenses);
  const members = trip.members;

  let rows = [];
  rows.push([
    t('csv_col_date'), t('csv_col_time'), t('csv_col_category'), t('csv_col_payer'), t('csv_col_desc'),
    t('export_col_orig_amount'), t('export_col_orig_unit'), t('export_col_rate'), `${t('export_col_home_amount')} (${trip.homeCurrency || 'VND'})`, t('export_col_split'),
    ...members.map(m => `${t('export_member_share_prefix')} ${m} (${trip.homeCurrency || 'VND'})`),
    t('csv_col_receipt'),
  ]);
  expenses.slice().reverse().forEach(ex => {
    const isFund = ex.category === CATEGORY_FUND;
    const shareEntries = isFund ? [] : getShareEntries(ex, members);
    const memberShares = members.map(m => {
      if (isFund) return '';
      const hit = shareEntries.find(en => en[0] === m);
      return hit ? roundCurrency(hit[1], trip.homeCurrency) : '';
    });
    rows.push([
      ex.date, ex.time || '', categoryLabel(ex.category), ex.paidBy,
      ex.desc || '', ex.amount, ex.currency || (trip.homeCurrency || 'VND'), ex.currency ? ex.rate : '', roundCurrency(ex.amountVND, trip.homeCurrency),
      isFund ? t('export_no_split') : (ex.splitWith.length > 0 ? ex.splitWith.join(' | ') : t('split_with_everyone')),
      ...memberShares,
      ex.receiptUrl || '',
    ]);
  });

  rows.push([]);
  if (scope.active) rows.push([(appLang === 'vi' ? 'Đã lọc theo: ' : 'Filtered by: ') + scope.label]);
  rows.push([t('overview_title'), t('export_col_paid'), t('export_col_used'), t('export_col_settled'), t('export_col_bal')]);
  members.forEach(m => {
    // Quy ước: dương = đã NHẬN thanh toán, âm = đã TRẢ thanh toán (ngược dấu với
    // settlementsNet nội bộ, dùng cho công thức Paid - Used - Settled = Balance).
    const displaySettled = -(settlementsNet[m] || 0);
    rows.push([
      m,
      roundCurrency(paid[m] || 0, trip.homeCurrency),
      roundCurrency(usage[m] || 0, trip.homeCurrency),
      roundCurrency(displaySettled, trip.homeCurrency),
      roundCurrency(peopleBalances[m] || 0, trip.homeCurrency),
    ]);
  });

  if (hasCashFund) {
    rows.push([]);
    rows.push([t('cash_fund_remaining')]);
    cashFundRemaining.forEach(r => {
      rows.push([`${t('remaining_label')} (${r.label})`, r.currency ? r.remaining : roundCurrency(r.remaining, trip.homeCurrency)]);
    });
  }

  rows.push([]);
  rows.push([t('settlement_title')]);
  if (settlements.length === 0) {
    rows.push([t('all_settled')]);
  } else {
    settlements.forEach(s => rows.push([s.from, t('export_transfers_for'), s.to, s.amount]));
  }

  return rows;
}

function csvEscapeVal(val) {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return '"' + s.replace(/"/g, '""') + '"';
  }
  return s;
}

// Icon dạng lưới trắng trên nền xanh lá - gợi nhớ Google Sheets mà không copy logo thật
function sheetsIconSvg() {
  return `<svg width="16" height="16" viewBox="0 0 24 24" style="vertical-align:middle;">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#0F9D58"/>
    <rect x="5.5" y="5.5" width="13" height="13" fill="none" stroke="#fff" stroke-width="1.3"/>
    <line x1="5.5" y1="10.3" x2="18.5" y2="10.3" stroke="#fff" stroke-width="1.1"/>
    <line x1="5.5" y1="14.6" x2="18.5" y2="14.6" stroke="#fff" stroke-width="1.1"/>
    <line x1="10.3" y1="5.5" x2="10.3" y2="18.5" stroke="#fff" stroke-width="1.1"/>
  </svg>`;
}
// Icon nhỏ dùng để tham chiếu chính xác icon thật trên header khi giải thích
// trong phần Hướng dẫn - tránh lệch với icon emoji cũ mỗi khi header đổi icon.
function helpIconShare() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin:0 1px;"><circle cx="6" cy="12" r="2.3"/><circle cx="17.5" cy="5.5" r="2.3"/><circle cx="17.5" cy="18.5" r="2.3"/><path d="M8.1 10.8l7.3-4.2"/><path d="M8.1 13.2l7.3 4.2"/></svg>`;
}
// Icon SVG đơn sắc cho label form "Thêm chi tiêu" - thay cho emoji màu mè trước
// đây (mỗi máy hiển thị 1 kiểu, nhìn như dán sticker lộn xộn). Dùng chung phong
// cách nét mảnh, 1 màu (currentColor) với icon header đã có sẵn cho đồng bộ.
function formIconUser() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:1px;"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-4.2 3.1-6.5 7-6.5s7 2.3 7 6.5"/></svg>`;
}
function formIconTrip() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:1px;"><path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z"/><circle cx="12" cy="10.5" r="2.4"/></svg>`;
}
function formIconTag() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:1px;"><path d="M20.5 12.8 12.8 20.5a1.5 1.5 0 0 1-2.1 0l-7.2-7.2a1.5 1.5 0 0 1-.4-1V3.5A1.5 1.5 0 0 1 4.6 2h8.8c.4 0 .8.2 1 .4l7.2 7.2a1.5 1.5 0 0 1 0 2.1Z"/><circle cx="7.3" cy="7.3" r="1.3" fill="currentColor" stroke="none"/></svg>`;
}
function formIconMoney() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:1px;"><circle cx="12" cy="12" r="9.2"/><path d="M12 7.2v9.6"/><path d="M15 9.8c0-1-1.1-1.8-3-1.8s-3 .8-3 2 1 1.6 3 1.8c2 .2 3 .8 3 2s-1.1 2-3 2-3-.8-3-1.8"/></svg>`;
}
function formIconNote() {
  return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin-right:1px;"><path d="M5 6h14M5 12h14M5 18h9"/></svg>`;
}
function helpIconSync() {
  return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle; margin:0 1px;"><path d="M20 11A8 8 0 1 0 19.5 15.5"/><path d="M20 5v6h-6"/></svg>`;
}

function downloadCsvRows(rows, filename) {
  const csvContent = rows.map(r => r.map(csvEscapeVal).join(',')).join('\n');
  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

let lastSheetExportUrl = '';
let lastGeneratedImageBlob = null;
let lastGeneratedImageFilename = '';

function showImageResultDialog(blob, filename) {
  const existing = document.getElementById('imageResultOverlay');
  if (existing) existing.remove();

  lastGeneratedImageFilename = filename;
  const previewUrl = URL.createObjectURL(blob);

  const overlay = document.createElement('div');
  overlay.id = 'imageResultOverlay';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal" style="max-width:420px;">
    <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
      <h2 style="margin:0;">${t('img_result_title')}</h2>
      <button class="icon-btn" id="imageResultCloseBtn" aria-label="${t('aria_close')}">✕</button>
    </div>
    <img src="${previewUrl}" style="width:100%; border-radius:var(--radius-sm); border:1px solid var(--border); margin-bottom:14px; display:block;">
    <div class="row" style="justify-content:flex-end; gap:8px;">
      <button id="imageResultDownloadBtn">⬇️ ${t('img_result_download')}</button>
      <button class="primary" id="imageResultCopyBtn">📋 ${t('img_result_copy')}</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);

  const cleanup = () => { URL.revokeObjectURL(previewUrl); overlay.remove(); };
  overlay.addEventListener('click', e => { if (e.target === overlay) cleanup(); });
  document.getElementById('imageResultCloseBtn').addEventListener('click', cleanup);
  document.getElementById('imageResultDownloadBtn').addEventListener('click', () => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(t('img_done'));
  });
  document.getElementById('imageResultCopyBtn').addEventListener('click', async () => {
    try {
      // Clipboard API cho ảnh yêu cầu context an toàn (HTTPS) + trình duyệt hỗ trợ
      // ClipboardItem - fallback về tải xuống nếu không dùng được.
      if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
        throw new Error('Clipboard image API not supported');
      }
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast(t('img_copy_done'));
    } catch (err) {
      showToast(t('img_copy_failed'));
    }
  });
}

async function exportRowsToGoogleSheet(rows, title, scopeKey) {
  showToast(t('sheets_export_loading'));
  try {
    const result = await apiPost({ action: 'exportToSheet', scope_key: scopeKey, title, rows });
    if (result && result.url) {
      lastSheetExportUrl = result.url;
      showSheetExportDialog(result.url);
    } else {
      showToast(t('sheets_export_failed'));
    }
  } catch (err) {
    showToast(t('sheets_export_failed'));
  }
}

function showSheetExportDialog(url) {
  const existing = document.getElementById('sheetExportOverlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'sheetExportOverlay';
  overlay.className = 'modal-overlay';
  overlay.innerHTML = `<div class="modal" style="max-width:420px;">
    <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
      <h2 style="margin:0;">${t('sheets_export_done')}</h2>
      <button class="icon-btn" onclick="this.closest('.modal-overlay').remove()" aria-label="${t('aria_close')}">✕</button>
    </div>
    <div style="display:flex; gap:8px; margin-bottom:14px;">
      <input id="sheetExportUrlInput" type="text" readonly value="${escapeHtml(url)}" style="
        flex:1; padding:10px 12px; border:1px solid var(--border); border-radius:var(--radius-sm);
        font-size:13px; font-family:monospace; background:var(--surface-2); color:var(--text-primary);
      ">
      <button class="primary" id="sheetExportCopyBtn" onclick="window.app.copyShareLink('sheetExportUrlInput','sheetExportCopyBtn')" style="min-width:auto; padding:10px 16px;">
        ${t('share_copy_btn')}
      </button>
    </div>
    <div class="row" style="justify-content:flex-end; gap:8px;">
      <button onclick="this.closest('.modal-overlay').remove()">${appLang === 'vi' ? 'Đóng' : 'Close'}</button>
      <button class="primary" onclick="window.app.openLastSheetExport()">${t('sheets_open_app')}</button>
    </div>
  </div>`;
  document.body.appendChild(overlay);
  overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
}

function getWorkspaceExportData() {
  const activeTrips = getTripObjects().filter(t => !t.archived);
  const allMembers = new Set();
  const allExpenses = [];
  activeTrips.forEach(trip => {
    const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
    if (!tripObj) return;
    const tripExpenses = getExpensesForTrip(tripObj);
    tripExpenses.forEach(e => { e.tripName = trip.name; });
    allExpenses.push(...tripExpenses);
    trip.members.forEach(m => allMembers.add(m));
  });
  const members = [...allMembers];
  const paid = computePaid(members, allExpenses);
  const usage = computeUsage(members, allExpenses);
  const balances = computeBalances(members, allExpenses);
  const homeCurrency = activeTrips.length > 0 ? activeTrips[0].homeCurrency : 'VND';
  return { activeTrips, members, allExpenses, paid, usage, balances, homeCurrency };
}

function getWorkspaceSettlements() {
  const activeTrips = getTripObjects().filter(t => !t.archived);

    if (activeTrips.length === 0) {
      return {
        members: [],
        settlements: [],
        homeCurrency: 'VND',
        totalSpent: 0
      };
    }
    
    // Tính sớm để dùng đúng ngưỡng "coi như đã hòa" theo loại tiền tệ (settleThreshold)
    // thay vì hardcode 0.01 - với VNĐ ngưỡng đúng là 1đ, không phải 0.01đ.
    const homeCurrency = activeTrips[0].homeCurrency;
    const TH = settleThreshold(homeCurrency);
    
    // Get all members from active trips (auto-detect via getExpensesForTrip fallback)
    const allMembers = new Set();
    activeTrips.forEach(trip => {
      if (!trip.members || trip.members.length === 0) {
        // Auto-detect from expenses
        const expenses = getExpensesForTrip(trip);

        const membersSet = new Set();
        expenses.forEach(e => {
          if (e.paidBy) membersSet.add(e.paidBy);
          if (e.splitWith && e.splitWith.length > 0) {
            e.splitWith.forEach(m => membersSet.add(m));
          }
        });
        
        trip.members = [...membersSet];
      }
      
      trip.members.forEach(m => allMembers.add(m));
    });
  
  // Aggregate settlements from all trips (sum, don't recalculate)
  const settlementMap = {}; // "from→to" → amount
  
  activeTrips.forEach(trip => {
    const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
    const tripExpenses = getExpensesForTrip(tripObj);
    const rawBalances = computeBalances(trip.members, tripExpenses);
    const tripSettlements = simplifyDebts(rawBalances, trip.homeCurrency);
    
    // Aggregate: sum amounts for same (from→to) pairs
    tripSettlements.forEach(s => {
      const key = `${s.from}→${s.to}`;
      settlementMap[key] = (settlementMap[key] || 0) + s.amount;
    });
  });
  
  // Convert to array
  let settlements = Object.entries(settlementMap)
    .map(([key, amount]) => {
      const [from, to] = key.split('→');
      return { from, to, amount };
    })
    .filter(s => s.amount > TH);
  
  // CRITICAL FIX: Merge bidirectional debts ONLY (not recalculate)
  // E.g., if both Phong→Bành 392 AND Bành→Phong 1454 exist
  // Merge to: Bành→Phong 1062 (1454 - 392)
  const merged = {};
  const processed = new Set();
  
  settlements.forEach(s => {
    if (processed.has(`${s.from}→${s.to}`)) return;
    
    // Check for reverse settlement
    const reverse = settlements.find(r => 
      r.from === s.to && r.to === s.from && !processed.has(`${r.from}→${r.to}`)
    );
    
    if (reverse) {
      // Merge bidirectional
      const net = s.amount - reverse.amount;
      if (net > TH) {
        merged[`${s.from}→${s.to}`] = net;
      } else if (net < -TH) {
        merged[`${s.to}→${s.from}`] = Math.abs(net);
      }
      processed.add(`${s.from}→${s.to}`);
      processed.add(`${s.to}→${s.from}`);
    } else {
      // No reverse, keep as is
      merged[`${s.from}→${s.to}`] = s.amount;
      processed.add(`${s.from}→${s.to}`);
    }
  });
  
  // Convert merged back to array (base settlements, no optimization)
  const baseSettlements = Object.entries(merged)
    .map(([key, amount]) => {
      const [from, to] = key.split('→');
      return { from, to, amount };
    })
    .filter(s => s.amount > TH);
  
  // Get total spent
  let totalSpent = 0;
  activeTrips.forEach(trip => {
    const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
    const expenses = getExpensesForTrip(tripObj);
    expenses.forEach(e => {
      if (e.category !== CATEGORY_PAYMENT) {
        totalSpent += e.amountHome;
      }
    });
  });
  
  return {
    members: [...allMembers],
    settlements: baseSettlements,
    homeCurrency,
    totalSpent
  };
}

// Get settlement details for workspace settling dialog
function getWorkspaceSettlementDetails(fromMember, toMember) {
  const result = [];
  
  // Find all relevant settlements across trips
  getTripObjects().forEach(trip => {
    if (trip.archived) return;
    
    // Get raw trip to use with getExpensesForTrip
    const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
    if (!tripObj) return;
    
    const tripExpenses = getExpensesForTrip(tripObj);
    const rawBalances = computeBalances(trip.members, tripExpenses);
    const settlements = simplifyDebts(rawBalances, trip.homeCurrency);
    
    // Chiều thuận: fromMember nợ toMember trong trip này
    const forward = settlements.find(s => s.from === fromMember && s.to === toMember);
    if (forward && forward.amount > 0.01) {
      result.push({
        tripId: trip.trip_id, tripName: trip.name, amount: forward.amount,
        homeCurrency: trip.homeCurrency, payer: fromMember, receiver: toMember,
      });
    }
    
    // Chiều ngược: toMember lại nợ fromMember trong CHÍNH trip này - vẫn phải tạo
    // thanh toán đúng chiều đó, KHÔNG được bỏ qua. Vì số dư tổng ở workspace đã
    // bù trừ (net) khoản này rồi, nếu không tạo thanh toán riêng cho trip này thì
    // công nợ ở trip đó sẽ không bao giờ được coi là đã thanh toán.
    const reverse = settlements.find(s => s.from === toMember && s.to === fromMember);
    if (reverse && reverse.amount > 0.01) {
      result.push({
        tripId: trip.trip_id, tripName: trip.name, amount: reverse.amount,
        homeCurrency: trip.homeCurrency, payer: toMember, receiver: fromMember,
      });
    }
  });
  
  return result;
}

// Skeleton loading - phác thảo trước bố cục trang (tabs, card thành viên, vài
// dòng chi tiêu giả) trong lúc chờ tải dữ liệu thật, thay cho spinner đơn thuần.
function renderSkeletonLoading() {
  const skelRow = (w1, w2) => `
    <div class="expense-row">
      <div class="expense-main" style="width:100%;">
        <div class="skel" style="width:56px; height:18px; display:inline-block; margin-bottom:6px;"></div>
        <div class="skel" style="width:${w1}; height:14px; margin-bottom:5px;"></div>
        <div class="skel" style="width:${w2}; height:11px;"></div>
      </div>
      <div class="skel" style="width:52px; height:16px; flex-shrink:0;"></div>
    </div>`;
  return `
    <div class="row" style="gap:8px; margin-bottom:12px;">
      <div class="skel" style="width:70px; height:34px; border-radius:999px;"></div>
      <div class="skel" style="width:90px; height:34px; border-radius:999px;"></div>
      <div class="skel" style="width:80px; height:34px; border-radius:999px;"></div>
    </div>
    <div class="card" style="margin-bottom:14px;">
      <div class="skel" style="width:90px; height:11px; margin-bottom:14px;"></div>
      <div class="row" style="gap:8px;">
        <div class="skel" style="width:72px; height:32px; border-radius:999px;"></div>
        <div class="skel" style="width:64px; height:32px; border-radius:999px;"></div>
        <div class="skel" style="width:78px; height:32px; border-radius:999px;"></div>
      </div>
    </div>
    <div class="card">
      <div class="skel" style="width:110px; height:13px; margin-bottom:14px;"></div>
      ${skelRow('55%', '75%')}
      ${skelRow('40%', '60%')}
      ${skelRow('65%', '45%')}
      ${skelRow('48%', '70%')}
    </div>`;
}

function render() {
  const app = document.getElementById('app');
  // Update lang toggle button
  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) { langBtn.textContent = appLang === 'vi' ? 'EN' : 'VI'; langBtn.title = appLang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'; }

  // Chế độ trip-share (khách chỉ xem/sửa đúng 1 trip): ẩn nút đổi workspace vì
  // khách không có quyền quản lý workspace. Nút Share vẫn hiện bình thường - khách
  // được phép share tiếp trip hiện tại cho người khác.
  const switchWorkspaceBtn = document.getElementById('switchWorkspaceBtn');
  if (switchWorkspaceBtn) switchWorkspaceBtn.style.display = TRIP_LOCKED_ID ? 'none' : '';
  const wsAvatarInitial = document.getElementById('wsAvatarInitial');
  if (wsAvatarInitial) wsAvatarInitial.textContent = workspaceInitial(WORKSPACE_ID);

  if (!API_URL || API_URL === 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_URL_HERE') {
    app.innerHTML = `<div class="setup-banner">
      ${t('api_not_configured')}
    </div>`;
    return;
  }

  if (isLoading) {
    app.innerHTML = renderSkeletonLoading();
    return;
  }

  if (loadError) {
    app.innerHTML = `<div class="setup-banner">${t('load_error_prefix')} ${escapeHtml(loadError)}. <button onclick="window.app.retry()">${t('retry_btn')}</button></div>`;
    return;
  }

  const allTrips = getTripObjects();
  const sortedTrips = getSortedTrips(rawTrips).map(rt => allTrips.find(at => at.trip_id === rt.trip_id)).filter(Boolean);
  const activeTrips = sortedTrips.filter(t => !t.archived);
  const archivedTrips = sortedTrips.filter(t => t.archived);
  const trip = allTrips.find(t => t.trip_id === activeTripId) || null;

  let html = '<div class="tabs">';
  activeTrips.forEach(t => {
    html += `<div class="tab ${t.trip_id === activeTripId ? 'active' : ''}" data-action="selectTrip" data-id="${t.trip_id}">${escapeHtml(t.name)}</div>`;
  });
  if (!TRIP_LOCKED_ID) {
    html += `<div class="tab add-tab" data-action="openNewTrip">${t('new_trip')}</div>`;
    // "All Trips" và "Lịch sử" đã chuyển xuống bottom nav bar, không cần lặp lại ở đây nữa.
  }
  
  html += `</div>`;

  if (archivedTrips.length > 0) {
    html += `<div style="margin-bottom:1.1rem;">
      <span style="font-size:12.5px; color:var(--text-muted); cursor:pointer; text-decoration:underline;" data-action="toggleArchivedList">
        ${showArchivedList ? t('archived_trips_hide') : t('archived_trips_show')} (${archivedTrips.length})
      </span>`;
    if (showArchivedList) {
      html += `<div style="margin-top:8px; display:flex; flex-direction:column; gap:6px;">`;
      archivedTrips.forEach(atr => {
        html += `<div class="row" style="justify-content:space-between; background:var(--surface-2); border-radius:var(--radius-sm); padding:8px 12px;">
          <span style="font-size:13.5px; cursor:pointer;" data-action="selectTrip" data-id="${atr.trip_id}">${escapeHtml(atr.name)}</span>
          <button class="icon-btn" data-action="unarchiveTrip" data-id="${atr.trip_id}" aria-label="${t('btn_unarchive')}" title="${t('btn_unarchive')}">↩️</button>
        </div>`;
      });
      html += `</div>`;
    }
    html += `</div>`;
  }

  if (!trip && allTrips.length === 0) {
    html += `<p class="empty">${t('no_trip')}</p>`;
  }

  // Handle Workspace Summary view
  if (activeTripId === 'WORKSPACE' && allTrips.length > 0) {
    const ws = getWorkspaceSettlements();
    
    html += `<div class="row" style="justify-content:space-between; margin-bottom:0.6rem; padding: 0 2px;">
      <h2 style="font-size:16.5px; font-weight:600; margin:0; letter-spacing:-0.01em;">📊 ${t('workspace_summary') || 'All Trips'}</h2>
    </div>`;

    html += `<div class="card">
      <div class="card-head">
        <span class="card-title">${appLang === 'vi' ? 'Tổng hợp chi tiêu' : 'Per-Person Overview'}</span>
      </div>
      <div class="card-body">`;
    
    // Helper: get per-person summary for a single trip
    function getTripPersonSummary(trip) {
      const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
      const expenses = getExpensesForTrip(tripObj);
      const summary = {};
      
      // Get correct balances for this trip
      const balances = computeBalances(trip.members, expenses);
      
      // For each member in this trip
      trip.members.forEach(member => {
        let paid = 0;
        let paymentReceived = 0;  // Payments received from others
        let paymentMade = 0;      // Payments made to others
        
        // How much they paid (INCLUDING payments)
        expenses.forEach(e => {
          // Include both regular expenses and payments in Paid
          if (e.paidBy === member) {
            paid += e.amountHome;
          }
          
          // Track payments separately for balance adjustment
          if (e.category === CATEGORY_PAYMENT) {
            if (e.paidBy === member) {
              // They made a payment (already counted in paid above)
              paymentMade += e.amountHome;
            } else if (e.split_with && (e.split_with === member || (Array.isArray(e.split_with) && e.split_with.includes(member)))) {
              // They received a payment
              paymentReceived += e.amountHome;
            }
          }
        });
        
        // Get their balance from computeBalances
        let balance = balances[member] || 0;
        
        // Adjust balance for payments
        // If they made a payment, they owe less
        balance += paymentMade;
        // If they received a payment, they owe more
        balance -= paymentReceived;
        
        // Used = Paid - Balance
        const used = paid - balance;
        
        summary[member] = { paid, used, balance };
      });
      
      return summary;
    }
    
    // Calculate per-person summary using SAME logic as individual trips
    const allMembers = new Set(ws.members);
    
    // Aggregate ALL expenses from ALL trips
    const allExpenses = [];
    activeTrips.forEach(trip => {
      const tripObj = rawTrips.find(t => t.trip_id === trip.trip_id);
      if (tripObj) {
        const tripExpenses = getExpensesForTrip(tripObj);
        allExpenses.push(...tripExpenses);
      }
    });
    
    // Use EXACT same calculation as individual trips
    const workspacePaid = computePaid([...allMembers], allExpenses);
    const workspaceUsage = computeUsage([...allMembers], allExpenses);
    const workspaceBalances = computeBalances([...allMembers], allExpenses);
    const workspaceSettlementsNet = computeSettlementsNet([...allMembers], allExpenses);
    
    // Build per-person summary
    const personSummary = [];
    const wsTH = settleThreshold(ws.homeCurrency);
    [...allMembers].forEach(member => {
      const paid = workspacePaid[member] || 0;
      const used = workspaceUsage[member] || 0;
      const balance = workspaceBalances[member] || 0;
      const settledNet = workspaceSettlementsNet[member] || 0;
      // Dùng ĐÚNG ngưỡng theo loại tiền tệ (settleThreshold), KHÔNG hardcode 0.01 -
      // vì với VNĐ, ngưỡng "coi như đã hòa" là 1đ chứ không phải 0.01đ. Trước đây
      // hardcode 0.01 khiến 1 khoản dư rất nhỏ (vd 0.3đ, dư ra do làm tròn chia
      // tiền) bị coi là "còn nợ/sẽ nhận" dù phần tính settlement (simplifyDebts,
      // cùng dùng settleThreshold) đã coi như hòa sổ - gây mâu thuẫn "All settled"
      // ở dưới nhưng từng dòng vẫn hiện "receive/owes".
      const status = balance > wsTH ? 'receive' : (balance < -wsTH ? 'owe' : 'settled');
      
      personSummary.push({
        name: member,
        paid: paid,
        used: used,
        balance: balance,
        settledNet: settledNet,
        status: status
      });
    });
    
    // Sort by balance (highest first)
    personSummary.sort((a, b) => b.balance - a.balance);
    
    // Render table with better responsive layout (dùng chung style với bảng per-trip)
    html += `<div style="overflow-x:auto;">
      <div class="overview-head-row">
        <span>${appLang === 'vi' ? 'Thành viên' : 'Member'}</span>
        <span class="overview-head-label">${t('col_paid')}</span>
        <span class="overview-head-label">${t('col_used')}</span>
        <span class="overview-head-label">${t('col_net_payment')}</span>
        <span class="overview-head-label">${t('col_balance')}</span>
      </div>`;
    
    // Render rows
    personSummary.forEach(p => {
      const statusText = p.status === 'receive' ? (appLang === 'vi' ? 'sẽ nhận' : 'receive') :
                         p.status === 'owe' ? (appLang === 'vi' ? 'còn nợ' : 'owes') :
                         (appLang === 'vi' ? 'đã thanh toán' : 'settled');
      const cls = p.status === 'receive' ? 'balance-pos' : p.status === 'owe' ? 'balance-neg' : '';
      const sign = p.balance > 0 ? '+' : '';
      // Quy ước: "+" là đã NHẬN thanh toán, "-" là đã TRẢ thanh toán - ngược dấu
      // với p.settledNet (biến nội bộ dùng cho công thức Balance). Không tô
      // màu riêng nữa, chỉ cần dấu +/- là đủ rõ.
      const displaySettled = -(p.settledNet || 0);
      const netPaymentCell = Math.abs(displaySettled) > 0.5
        ? `${displaySettled > 0 ? '+' : ''}${fmtHome(displaySettled, ws.homeCurrency)}`
        : '—';
      
      html += `<div class="overview-row">
        <span class="balance-name">${escapeHtml(p.name)}</span>
        <span class="overview-val">${fmtHome(p.paid, ws.homeCurrency)}</span>
        <span class="overview-val">${fmtHome(p.used, ws.homeCurrency)}</span>
        <span class="overview-val-sub">${netPaymentCell}</span>
        <span class="overview-val ${cls}" style="font-weight:600;">${sign}${fmtHome(Math.abs(p.balance), ws.homeCurrency)}</span>
      </div>
      <div style="font-size:11px; color:var(--text-muted); text-align:right; margin-top:-4px; margin-bottom:4px;">${statusText}</div>`;
    });
    
    html += `</div>`;
    html += `<div style="font-size:11.5px; color:var(--text-muted); margin-top:6px; padding-top:8px; border-top:1px solid var(--border);">${t('overview_note')}</div>`;
    
    html += `</div></div>`;
    
    // Settlement
    if (ws.settlements.length > 0) {
      html += `<div class="card" id="settlementCard">
        <div class="card-head">
          <span class="card-title">${t('settlement_title')}</span>
          <button data-action="openExportMenu" data-scope="workspace" style="font-size:12.5px; height:32px; padding:0 12px; display:inline-flex; align-items:center; gap:5px; background:var(--accent-bg); color:var(--accent-text); border-color:var(--accent); font-weight:600;">📤 ${t('export_share_btn')}</button>
        </div>
        <div class="card-body">`;
      
      ws.settlements.forEach(s => {
        html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:10px; background:var(--surface-2); border-radius:var(--radius-sm); margin-bottom:8px;">
          <span style="font-size:13.5px;">
            <strong>${escapeHtml(s.from)}</strong> → <strong>${escapeHtml(s.to)}</strong>: 
            <span style="color:var(--accent-text); font-weight:600;">${s.amount.toLocaleString(numLocale())} ${ws.homeCurrency}</span>
          </span>
          <button class="primary" style="padding:6px 12px; font-size:12px;" data-action="openWorkspaceSettleDialog" data-from="${escapeHtml(s.from)}" data-to="${escapeHtml(s.to)}" data-amount="${s.amount}">
            ${appLang === 'vi' ? 'Thanh toán' : 'Pay'}
          </button>
        </div>`;
      });
      
      // Add "Pay All" button
      if (ws.settlements.length > 0) {
        html += `<div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
          <button class="primary" style="width:100%; padding:10px; font-size:13px; font-weight:500;" onclick="window.app.payAllWorkspaceSettlements()">
            ${appLang === 'vi' ? '✓ Thanh toán tất cả' : '✓ Pay All'}
          </button>
        </div>`;
      }
      
      html += `</div></div>`;
      
      // OPTIMIZED SETTLEMENTS (for manual transfer outside app)
      // Chỉ là gợi ý HIỂN THỊ để chuyển tiền tay ở ngoài app (không đụng vào danh
      // sách "Kết quả chia tiền" gốc phía trên, vì nút Thanh toán cần map đúng
      // theo từng trip). Cách tính: gộp số dư ròng của từng người từ chính danh
      // sách gốc (bất biến, không phụ thuộc cách nó được tính ra), rồi chạy
      // simplifyDebts MỘT LẦN để ra đúng số giao dịch tối thiểu có thể.
      const netBalanceFromSettlements = {};
      ws.settlements.forEach(s => {
        netBalanceFromSettlements[s.from] = (netBalanceFromSettlements[s.from] || 0) - s.amount;
        netBalanceFromSettlements[s.to] = (netBalanceFromSettlements[s.to] || 0) + s.amount;
      });
      let optimizedList = simplifyDebts(netBalanceFromSettlements, ws.homeCurrency);
      // Show optimized settlements if different
      if (optimizedList.length < ws.settlements.length) {
        html += `<div class="card" style="margin-top:12px; background:var(--surface-1); border:1px solid var(--surface-3);">
          <div class="card-head">
            <span class="card-title" style="font-size:13px;">💡 ${appLang === 'vi' ? 'Cách chuyển tiền tối ưu (manual)' : 'Optimized Transfer (Manual)'}</span>
          </div>
          <div class="card-body">
            <p style="font-size:12px; color:var(--text-secondary); margin-bottom:12px; margin-top:0;">
              ${appLang === 'vi' ? 'Nếu chuyển tiền bên ngoài app, dùng cách này để giảm số giao dịch:' : 'For transfers outside app, use this to reduce transactions:'}
            </p>`;
        
        optimizedList.forEach(s => {
          html += `<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; background:var(--surface-2); border-radius:var(--radius-sm); margin-bottom:6px; font-size:12.5px;">
            <span>
              <strong>${escapeHtml(s.from)}</strong> → <strong>${escapeHtml(s.to)}</strong>: 
              <span style="color:var(--accent-text); font-weight:600;">${s.amount.toLocaleString(numLocale())} ${ws.homeCurrency}</span>
            </span>
          </div>`;
        });
        
        html += `<p style="font-size:11px; color:var(--text-secondary); margin-top:10px; margin-bottom:0;">
          ✓ ${appLang === 'vi' ? 'Giảm từ ' + ws.settlements.length + ' xuống ' + optimizedList.length + ' giao dịch' : 'Reduced from ' + ws.settlements.length + ' to ' + optimizedList.length + ' transactions'}
        </p>
          </div>
        </div>`;
      }
    } else {
      html += `<div id="settlementCard">
      <div class="row" style="justify-content:flex-end; margin-bottom:8px;">
        <button data-action="openExportMenu" data-scope="workspace" style="font-size:12.5px; height:32px; padding:0 12px; display:inline-flex; align-items:center; gap:5px; background:var(--accent-bg); color:var(--accent-text); border-color:var(--accent); font-weight:600;">📤 ${t('export_share_btn')}</button>
      </div>
      <p class="empty" style="padding:20px; text-align:center;">${appLang === 'vi' ? 'Tất cả đã thanh toán ✓' : 'All settled ✓'}</p>
      </div>`;
    }
  } else if (activeTripId === 'HISTORY') {
    html += `<div class="row" style="justify-content:space-between; margin-bottom:0.6rem; padding: 0 2px;">
      <h2 style="font-size:16.5px; font-weight:600; margin:0; letter-spacing:-0.01em;">📜 ${t('activity_log_title')}</h2>
    </div>`;

    const logEntries = (rawActivityLog || []).slice().sort((a, b) => String(b.timestamp).localeCompare(String(a.timestamp)));

    if (logEntries.length === 0) {
      html += `<p class="empty" style="padding:20px; text-align:center;">${t('activity_log_empty')}</p>`;
    } else {
      html += `<div class="card"><div class="card-body" style="padding:4px 0;">`;
      logEntries.forEach((entry, idx) => {
        const { icon, text, restore } = formatActivityEntry(entry);
        let restoreBtn = '';
        if (restore) {
          const payloadAttr = escapeHtml(JSON.stringify(restore.data));
          const restoreAction = restore.type === 'trip' ? 'restoreTrip' : 'restoreExpense';
          restoreBtn = `<button class="icon-btn" data-action="${restoreAction}" data-payload="${payloadAttr}" aria-label="${t('restore_aria')}" style="font-size:12px; padding:4px 10px; white-space:nowrap; border:1px solid var(--border-strong); border-radius:var(--radius-sm);">↩️ ${t('restore_btn')}</button>`;
        }
        html += `<div style="display:flex; align-items:center; gap:10px; padding:9px 14px; ${idx < logEntries.length - 1 ? 'border-bottom:1px solid var(--border);' : ''}">
          <span style="font-size:15px; line-height:1.4;">${icon}</span>
          <div style="flex:1; min-width:0;">
            <div style="font-size:13px; line-height:1.4;">${text}</div>
            <div style="font-size:11px; color:var(--text-muted); margin-top:2px;">${formatRelativeTime(entry.timestamp)}</div>
          </div>
          ${restoreBtn}
        </div>`;
      });
      html += `</div></div>`;
    }
  } else if (trip) {
    const expenses = getExpensesForTrip(trip);

    html += `<div class="pass-hero">
      <div class="pass-hero-top">
        <div>
          <div class="tripname">${escapeHtml(trip.name)}${trip.archived ? ` <span style="font-size:11px; color:var(--text-muted); font-weight:500; font-family: -apple-system, sans-serif;">(${appLang === 'en' ? 'archived' : 'đã lưu trữ'})</span>` : ''}</div>
          <div class="meta">${expenses.length} ${appLang === 'en' ? 'EXPENSES' : 'CHI TIÊU'}</div>
        </div>
        <div class="pass-hero-edit-group">
          <button class="icon-btn" data-action="openRenameTrip" aria-label="${t('edit_trip_aria')}" title="${t('edit_trip_title')}">✏️</button>
          ${trip.archived
            ? `<button class="icon-btn" data-action="unarchiveTrip" data-id="${trip.trip_id}" aria-label="${t('btn_unarchive')}" title="${t('btn_unarchive')}">📤</button>`
            : `<button class="icon-btn" data-action="archiveTrip" data-id="${trip.trip_id}" aria-label="${t('btn_archive')}" title="${t('btn_archive')}">🗄️</button>`
          }
          ${TRIP_LOCKED_ID ? '' : `<button class="icon-btn" data-action="deleteTrip" aria-label="${t('btn_delete_trip')}" title="${t('btn_delete_trip')}" style="color:var(--danger);">🗑️</button>`}
        </div>
      </div>
      <div class="pass-perf"></div>
      <div class="pass-hero-stub">
        <div>
          <div class="stub-label">${appLang === 'en' ? 'TOTAL SPENT' : 'TỔNG CHI TIÊU'}</div>
          <div class="stub-value">${fmtHome(computeCategoryTotals(expenses).grandTotal, trip.homeCurrency)}</div>
        </div>
        ${trip.foreignCurrency ? (() => {
          const homeSym = trip.homeCurrency === 'VND' ? 'đ' : currencySymbol(trip.homeCurrency);
          const line = getTripCurrencyList(trip).map(c => `1 ${escapeHtml(c.code)} ≈ ${fmtRate(c.rate)}${homeSym}`).join(' · ');
          return `<div class="stub-fx">${line}</div>`;
        })() : ''}
      </div>
    </div>`;

    // Trip chưa có thành viên nào thì bắt buộc mở rộng luôn - không có gì để thu gọn,
    // và người dùng cần thấy ngay ô thêm thành viên đầu tiên.
    const showMembersExpanded = membersSectionExpanded || trip.members.length === 0;
    html += `<div class="card">
      <div class="card-head" style="cursor:pointer;" data-action="toggleMembersSection">
        <span class="card-title">${appLang === 'en' ? 'Members' : 'Thành viên'} <span style="font-weight:400; color:var(--text-muted); font-size:12px;">(${trip.members.length})</span></span>
        <span style="font-size:12px; color:var(--text-muted);">${showMembersExpanded ? (appLang === 'en' ? '▴ Collapse' : '▴ Thu gọn') : (appLang === 'en' ? '▾ Edit' : '▾ Sửa')}</span>
      </div>`;
    if (!showMembersExpanded) {
      // Thu gọn: chỉ hiện tóm tắt tên, bấm vào tiêu đề ở trên để mở rộng ra sửa.
      html += `<div style="font-size:13px; color:var(--text-secondary); padding:2px 0 4px; cursor:pointer;" data-action="toggleMembersSection">
        ${trip.members.length === 0 ? t('no_members_yet') : trip.members.map(escapeHtml).join(', ')}
      </div>`;
    } else {
      html += `<div style="font-size:11.5px; color:var(--text-muted); font-weight:400; margin:-6px 0 8px;">${t('member_hint')}</div>
      <div class="member-sortable row" style="margin-bottom:12px; flex-wrap:wrap;">`;
      if (trip.members.length === 0) {
        html += `<span style="font-size:13px; color:var(--text-muted);">${t('no_members_yet')}</span>`;
      }
      trip.members.forEach(m => {
        const hasExpenses = expenses.some(e => e.paidBy === m);
        html += `<span class="member-tag" draggable="true" data-member-name="${escapeHtml(m)}">
          <span class="drag-handle" title="${t('drag_reorder_title')}">⠿</span>
          <span data-action="openEditMember" data-name="${escapeHtml(m)}" style="cursor:pointer;">${escapeHtml(m)}</span>
          <button data-action="removeMember" data-name="${escapeHtml(m)}" data-has-expenses="${hasExpenses}">✕</button>
        </span>`;
      });
      html += `</div><div class="row">
        <input id="memberInput" placeholder="${t('member_placeholder')}" value="${escapeHtml(memberInput)}" style="flex:1;" onkeydown="if(event.key==='Enter')window.app.addMember()">
        <button onclick="window.app.addMember()">${t('btn_add_member')}</button>
      </div>`;

      const suggestedMembers = getKnownMembersExcluding(trip.members);
      if (suggestedMembers.length > 0) {
        html += `<div style="margin-top:10px;">
          <div style="font-size:11.5px; color:var(--text-muted); margin-bottom:6px;">${t('quick_add_member_hint')}</div>
          <div class="row" style="flex-wrap:wrap; gap:6px;">`;
        suggestedMembers.forEach(m => {
          html += `<button class="chip-btn" data-action="quickAddMember" data-name="${escapeHtml(m)}" style="
            padding:5px 12px; border-radius:999px; border:1px solid var(--border-strong);
            background:var(--surface-2); font-size:12.5px; cursor:pointer; color:var(--text-primary);
          ">+ ${escapeHtml(m)}</button>`;
        });
        html += `</div></div>`;
      }
    }
    html += `</div>`;

    html += `<div class="card">
      <div class="card-head">
        <span class="card-title">${appLang === 'en' ? 'Expenses' : 'Chi tiêu'} · ${expenses.length}</span>
        <button class="primary" ${trip.members.length === 0 ? 'disabled' : ''} data-action="openAddExpense">${t('btn_add_expense')}</button>
      </div>`;

    if (trip.members.length === 0) {
      html += `<p class="empty">${t('add_members_first')}</p>`;
    } else if (expenses.length === 0) {
      html += `<p class="empty">${t('no_expense')}</p>`;
    } else {
      // Đếm số filter đang bật để hiện badge ngay cả khi đang thu gọn - người
      // dùng biết ngay là có đang lọc hay không mà không cần mở ra xem.
      const activeFilterCount = [
        expenseFilter.person, expenseFilter.splitMember,
        expenseFilter.category, (expenseFilter.datePreset && expenseFilter.datePreset !== 'all') ? '1' : '',
      ].filter(Boolean).length;

      // Dùng dạng link chữ nhẹ nhàng (không phải thanh header đầy đủ) - tránh
      // nhìn giống 1 tiêu đề card thứ 2 cạnh tranh với "Chi tiêu · N" phía trên.
      html += `<div style="margin-bottom:${filtersSectionExpanded ? '10px' : '4px'};">
        <span data-action="toggleFiltersSection" style="cursor:pointer; font-size:12.5px; font-weight:600; color:var(--accent-text); display:inline-flex; align-items:center; gap:5px;">
          ${t('filters_label')}${filtersSectionExpanded ? ' ▴' : ' ▾'}
          ${activeFilterCount > 0 ? `<span style="background:var(--accent-bg); color:var(--accent-text); font-size:10.5px; font-weight:700; padding:0px 6px; border-radius:999px;">${activeFilterCount}</span>` : ''}
        </span>
      </div>`;

      // Chip cho từng filter đang bật, xóa được TỪNG CÁI riêng lẻ bằng 1 chạm -
      // không cần mở cả bảng ra mới thấy/đổi được đang lọc gì. Hiện được ngay cả
      // khi bảng filter đang thu gọn. Dùng icon thay chữ tiền tố (bớt nhìn "kỹ
      // thuật"), nền màu nhạt thay vì viền xám cho nhẹ nhàng hơn.
      if (activeFilterCount > 0) {
        const chips = [];
        if (expenseFilter.person) chips.push({ key: 'person', icon: '👤', label: expenseFilter.person });
        if (expenseFilter.splitMember) chips.push({ key: 'splitMember', icon: '🔀', label: expenseFilter.splitMember });
        if (expenseFilter.category) {
          const cat = CATEGORIES.find(c => (c.id || '__none__') === expenseFilter.category);
          chips.push({ key: 'category', icon: cat ? cat.icon : '🔖', label: cat ? escapeHtml(categoryLabel(cat.id)) : '' });
        }
        if (expenseFilter.datePreset && expenseFilter.datePreset !== 'all') {
          const dateLabelKeys = { last7: 'filter_date_last7', last30: 'filter_date_last30', week: 'filter_date_week', lastweek: 'filter_date_lastweek', month: 'filter_date_month', lastmonth: 'filter_date_lastmonth', custom: 'filter_date_custom' };
          chips.push({ key: 'date', icon: '📅', label: t(dateLabelKeys[expenseFilter.datePreset] || 'filter_date_custom') });
        }
        html += `<div class="row" style="gap:6px; flex-wrap:wrap; margin-bottom:10px;">
          ${chips.map(c => `<span style="display:inline-flex; align-items:center; gap:5px; background:var(--accent-bg); border-radius:999px; padding:4px 8px 4px 10px; font-size:12px; font-weight:500; color:var(--accent-text);">
            <span>${c.icon} ${c.label}</span>
            <button data-action="removeFilterChip" data-filter-key="${c.key}" aria-label="${t('remove_filter_aria')}" style="border:none; background:rgba(0,0,0,0.08); cursor:pointer; color:inherit; font-size:10px; width:16px; height:16px; border-radius:50%; padding:0; line-height:1; display:flex; align-items:center; justify-content:center; flex-shrink:0;">✕</button>
          </span>`).join('')}
        </div>`;
      }

      if (filtersSectionExpanded) {
      html += `<div class="row" style="gap:8px; margin-bottom:6px;">
        <select id="filterPerson" style="flex:1; min-width:0; height:34px; font-size:13px;">
          <option value="">${t('expense_filter_all_payer')}</option>
          ${trip.members.map(m => `<option value="${escapeHtml(m)}" ${expenseFilter.person === m ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
        </select>
        <select id="filterSplitMember" style="flex:1; min-width:0; height:34px; font-size:13px;">
          <option value="">${t('expense_filter_all_split')}</option>
          ${trip.members.map(m => `<option value="${escapeHtml(m)}" ${expenseFilter.splitMember === m ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
        </select>
      </div>
      <div class="row" style="gap:8px; margin-bottom:8px;">
        <select id="filterCategory" style="flex:1; min-width:0; height:34px; font-size:13px;">
          <option value="__all__">${t('filter_all_cat')}</option>
          ${CATEGORIES.map(c => `<option value="${c.id || '__none__'}" ${expenseFilter.category === (c.id || '__none__') ? 'selected' : ''}>${c.icon} ${escapeHtml(categoryLabel(c.id))}</option>`).join('')}
        </select>
      </div>`;

      // Bộ lọc thời gian: dropdown với nhiều lựa chọn tiện dụng + tùy chọn khoảng
      // ngày tùy ý. Khác với lọc người/loại (chỉ ảnh hưởng danh sách + biểu đồ),
      // lọc thời gian còn áp dụng xuống bảng "Tổng quan" (KHÔNG áp dụng cho "Kết
      // quả chia tiền" - phần đó luôn tính đủ toàn bộ để đảm bảo đúng công nợ thật).
      // Dùng expenseFilter.datePreset trực tiếp (không đoán ngược từ dateFrom/dateTo) -
      // tránh trường hợp "Tùy chỉnh" bị nhận nhầm thành preset khác nếu ngày chọn
      // trùng khớp 1 preset có sẵn.
      const activePreset = expenseFilter.datePreset || 'all';
      const presetOptions = ['all', 'last7', 'last30', 'week', 'lastweek', 'month', 'lastmonth', 'custom'];
      const presetLabelKey = { all: 'filter_date_all', last7: 'filter_date_last7', last30: 'filter_date_last30', week: 'filter_date_week', lastweek: 'filter_date_lastweek', month: 'filter_date_month', lastmonth: 'filter_date_lastmonth', custom: 'filter_date_custom' };
      html += `<div class="row" style="gap:8px; margin-bottom:6px;">
        <select id="filterDatePreset" style="flex:1; min-width:0; height:34px; font-size:13px;">
          ${presetOptions.map(p => `<option value="${p}" ${activePreset === p ? 'selected' : ''}>${t(presetLabelKey[p])}</option>`).join('')}
        </select>
      </div>`;
      if (activePreset === 'custom') {
        html += `<div class="row" style="gap:8px; margin-bottom:6px;">
          <input type="date" id="filterDateFrom" value="${escapeHtml(expenseFilter.dateFrom)}" placeholder="${t('filter_date_from')}" style="height:32px; font-size:12.5px; border:1px solid var(--border-strong); border-radius:var(--radius-sm); padding:0 10px; flex:1; min-width:0;">
          <input type="date" id="filterDateTo" value="${escapeHtml(expenseFilter.dateTo)}" placeholder="${t('filter_date_to')}" style="height:32px; font-size:12.5px; border:1px solid var(--border-strong); border-radius:var(--radius-sm); padding:0 10px; flex:1; min-width:0;">
        </div>`;
      }
      if (activePreset !== 'all') {
        html += `<div style="font-size:11px; color:var(--text-muted); margin-bottom:10px;">${t('filter_date_note')}</div>`;
      }
      }

      const filtered = filterExpensesForView(expenses);

      if (filtered.length === 0) {
        html += `<p class="empty">${t('no_expense_filter_match')}</p>`;
      } else {
        let filteredTotal = 0;
        filtered.forEach(e => { filteredTotal += e.amountHome; });

        // Phân trang: ~10 chi tiêu/trang. Tổng tiền vẫn tính trên TOÀN BỘ danh
        // sách đã lọc (không chỉ trang đang xem).
        const totalPages = Math.max(1, Math.ceil(filtered.length / EXPENSES_PER_PAGE));
        if (expensePage > totalPages) expensePage = totalPages;
        if (expensePage < 1) expensePage = 1;
        const pageStart = (expensePage - 1) * EXPENSES_PER_PAGE;
        const pageItems = filtered.slice(pageStart, pageStart + EXPENSES_PER_PAGE);

        pageItems.forEach(e => {
          const isForeign = !!e.currency;
          const cat = CATEGORIES.find(c => c.id === e.category) || CATEGORIES[0];
          const { title, subtitleHtml } = buildExpenseRowDisplay(e, trip);
          html += `<div class="expense-row">
            <div class="expense-row-icon" style="background:${cat.bg};">${cat.icon}</div>
            <div class="expense-row-body">
              <p class="expense-row-title">${title}</p>
              <p class="expense-row-subtitle">${subtitleHtml}</p>
            </div>
            <div class="expense-row-right">
              <p class="expense-row-amount">${isForeign
                ? `${e.amount.toLocaleString(numLocale())}${currencySymbol(e.currency)} <span class="expense-row-conversion">≈${fmtHome(e.amountHome, trip.homeCurrency)}${e.rateCustom ? ' · @' + fmtRate(e.rate) : ''}</span>`
                : fmtHome(e.amountHome, trip.homeCurrency)}</p>
              <div class="expense-row-meta-line">
                <span class="expense-row-date">${escapeHtml(e.date)}${e.time ? ' · ' + escapeHtml(e.time) : ''}</span>
                <div class="expense-row-actions">
                  ${e.receiptUrl ? `<button class="icon-btn" data-action="viewReceipt" data-url="${escapeHtml(e.receiptUrl)}" aria-label="${t('view_receipt_aria')}" style="padding:2px;">🧾</button>` : ''}
                  <button class="icon-btn" data-action="editExpense" data-id="${e.id}" aria-label="${t('edit_aria')}" style="padding:2px;">✏️</button>
                  <button class="icon-btn" data-action="deleteExpense" data-id="${e.id}" aria-label="${t('delete_aria')}" style="padding:2px;">🗑</button>
                </div>
              </div>
            </div>
          </div>`;
        });

        if (totalPages > 1) {
          html += `<div class="row" style="justify-content:space-between; align-items:center; margin-top:10px; padding-top:10px; border-top:1px solid var(--border);">
            <button data-action="expensePagePrev" ${expensePage <= 1 ? 'disabled' : ''} style="padding:6px 12px; font-size:12.5px;">${t('pagination_prev')}</button>
            <span style="font-size:12px; color:var(--text-muted);">${t('pagination_page_label')} ${expensePage}/${totalPages}</span>
            <button data-action="expensePageNext" ${expensePage >= totalPages ? 'disabled' : ''} style="padding:6px 12px; font-size:12.5px;">${t('pagination_next')}</button>
          </div>`;
        }

        const isFiltered = expenseFilter.person || expenseFilter.splitMember || expenseFilter.category || expenseFilter.dateFrom || expenseFilter.dateTo;
        html += `<div class="total-line">${isFiltered ? t('filter_total') : t('total_spending')} <strong style="color:var(--text-primary)">${fmtHome(filteredTotal, trip.homeCurrency)}</strong></div>`;
      }
    }
    html += `</div>`;

    if (trip.members.length > 0 && expenses.length > 0) {
      const chartExpenses = filterExpensesForView(expenses);
      html += renderCategoryChart(chartExpenses);
      html += renderDailyChart(chartExpenses);
    }

    if (trip.members.length > 0) {
      const rawBalances = computeBalances(trip.members, expenses);
      const { peopleBalances } = splitCashFundBalance(rawBalances);
      const hasCashFund = expenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
      const cashFundRemaining = computeCashFundRemaining(expenses);
      const settlements = simplifyDebts(peopleBalances, trip.homeCurrency);

      // Bảng "Tổng quan" áp dụng lọc theo THỜI GIAN (nếu có chọn) - KHÔNG áp
      // dụng cho Settlement/Quỹ chung ở trên (luôn tính đủ toàn bộ để đúng công
      // nợ thật, tránh gợi ý thanh toán sai dựa trên dữ liệu bị lọc thiếu).
      const overviewExpenses = (expenseFilter.dateFrom || expenseFilter.dateTo)
        ? expenses.filter(e => {
            if (expenseFilter.dateFrom && e.date < expenseFilter.dateFrom) return false;
            if (expenseFilter.dateTo && e.date > expenseFilter.dateTo) return false;
            return true;
          })
        : expenses;
      const overviewRawBalances = computeBalances(trip.members, overviewExpenses);
      const { peopleBalances: overviewPeopleBalances } = splitCashFundBalance(overviewRawBalances);
      const usage = computeUsage(trip.members, overviewExpenses);
      const paid = computePaid(trip.members, overviewExpenses);
      const settlementsNet = computeSettlementsNet(trip.members, overviewExpenses);

      html += `<div class="card">
        <div class="card-head"><span class="card-title">${t('overview_title')}${(expenseFilter.dateFrom || expenseFilter.dateTo) ? ` <span style="font-size:11px; font-weight:400; color:var(--accent-text);">(${appLang === 'vi' ? 'đã lọc theo thời gian' : 'time-filtered'})</span>` : ''}</span></div>
        <div class="overview-head-row">
          <span></span>
          <span class="overview-head-label">${t('col_paid')}</span>
          <span class="overview-head-label">${t('col_used')}</span>
          <span class="overview-head-label">${t('col_net_payment')}</span>
          <span class="overview-head-label">${t('col_balance')}</span>
        </div>`;
      trip.members.forEach(m => {
        const bal = roundCurrency(overviewPeopleBalances[m] || 0, trip.homeCurrency);
        const TH = settleThreshold(trip.homeCurrency);
        const cls = bal > TH ? 'balance-pos' : bal < -TH ? 'balance-neg' : '';
        const sign = bal > 0 ? '+' : '';
        const note = bal > TH ? t('will_receive').replace(/[()]/g,'') : bal < -TH ? t('needs_to_pay').replace(/[()]/g,'') : t('settled').replace(/[()]/g,'');
        // Quy ước hiển thị: "+" là đã NHẬN thanh toán, "-" là đã TRẢ thanh toán -
        // ngược dấu với biến nội bộ settlementsNet (dùng cho công thức
        // Paid - Used + settlementsNet = Balance). Không tô màu, chỉ dùng dấu +/-.
        const displaySettled = -(settlementsNet[m] || 0);
        const netPaymentCell = Math.abs(displaySettled) > 0.5
          ? `${displaySettled > 0 ? '+' : ''}${fmtHome(displaySettled, trip.homeCurrency)}`
          : '—';
        html += `<div class="overview-row">
          <span class="balance-name" style="cursor:pointer; text-decoration:underline dotted; text-underline-offset:3px;" data-action="openMemberDetail" data-member="${escapeHtml(m)}" title="${t('view_member_detail_title')} ${escapeHtml(m)}">${escapeHtml(m)}</span>
          <span class="overview-val">${fmtHome(paid[m] || 0, trip.homeCurrency)}</span>
          <span class="overview-val">${fmtHome(usage[m] || 0, trip.homeCurrency)}</span>
          <span class="overview-val-sub">${netPaymentCell}</span>
          <span class="overview-val ${cls}" style="font-weight:600;">${sign}${fmtHome(bal, trip.homeCurrency)}</span>
        </div>
        <div style="font-size:11px; color:var(--text-muted); text-align:right; margin-top:-4px; margin-bottom:4px;">${note}</div>`;
      });
      html += `<div style="font-size:11.5px; color:var(--text-muted); margin-top:6px; padding-top:8px; border-top:1px solid var(--border);">${t('overview_note')}</div>`;
      html += `<div style="font-size:11.5px; color:var(--accent-text); margin-top:5px;">${t('overview_tap_hint')}</div>`;
      html += `</div>`;

      if (hasCashFund) {
        html += `<div class="card">
          <div class="card-head"><span class="card-title">💰 ${t('cash_fund_card')}</span></div>`;
        const exchangeSummary = computeFundExchangeSummary(expenses);
        const exchangedCurrencies = new Set(exchangeSummary.map(x => x.currency));
        exchangeSummary.forEach(x => {
          const open = !!fundListOpen[x.currency];
          const hs = trip.homeCurrency === 'VND' ? 'đ' : currencySymbol(trip.homeCurrency);
          html += `<div class="fund-block">
            <div class="fund-cur">${escapeHtml(x.currency)}</div>
            <div class="balance-row"><span class="balance-name">${t('fund_contributed')}</span><span class="balance-amt">${fmtForeign(x.contributed, x.currency)} <span class="fund-sub">· ${fmtHome(x.contributedHome, trip.homeCurrency)}</span></span></div>
            <div class="balance-row"><span class="balance-name">${t('fund_avg_rate')}</span><span class="balance-amt">1 ${escapeHtml(x.currency)} = ${fmtRate(x.avgRate)}${escapeHtml(hs)}</span></div>
            <div class="balance-row"><span class="balance-name">${t('fund_spent')}</span><span class="balance-amt">${fmtForeign(x.spent, x.currency)}</span></div>
            <div class="balance-row"><span class="balance-name">${t('remaining_label')}</span><span class="balance-amt ${x.remaining >= 0 ? 'balance-pos' : 'balance-neg'}">${fmtForeign(x.remaining, x.currency)}</span></div>
            <button type="button" class="fund-toggle" data-action="toggleFundList" data-id="${escapeHtml(x.currency)}" aria-expanded="${open}">${open ? '▾' : '▸'} ${t('fund_exchanges').replace('{n}', x.items.length)}</button>
            ${open ? `<div class="fund-list">${x.items.map(it => `<div class="fund-item">
              <span class="fund-item-date">${escapeHtml(formatShortDate(it.date))}</span>
              <span class="fund-item-main">${fmtForeign(it.amount, x.currency)} · ${fmtRate(it.rate)}${escapeHtml(hs)}</span>
              <span class="fund-item-home">${fmtHome(it.home, trip.homeCurrency)}</span>
            </div>`).join('')}</div>` : ''}
          </div>`;
        });
        // Các đơn vị còn lại (VND/tiền gốc, hoặc ngoại tệ chỉ có chi mà chưa có góp): giữ dòng "Còn lại" như cũ
        cashFundRemaining.filter(r => !exchangedCurrencies.has(r.currency)).forEach(r => {
          const cls = r.remaining >= 0 ? 'balance-pos' : 'balance-neg';
          const display = r.currency ? fmtForeign(r.remaining, r.currency) : fmtHome(r.remaining, trip.homeCurrency);
          html += `<div class="balance-row">
            <span class="balance-name">${t('remaining_label')} (${escapeHtml(r.label)})</span>
            <span class="balance-amt ${cls}">${display}</span>
          </div>`;
        });
        html += `</div>`;
      }

      html += `<div class="card" id="settlementCard">
        <div class="card-head">
          <span class="card-title">${t('settlement_title')}</span>
          <div class="row" style="gap:6px;">
            ${trip.paymentQR ? `<button data-action="viewTripQR" aria-label="${t('view_qr_btn')}" title="${t('view_qr_btn')}" style="font-size:12.5px; height:32px; padding:0 10px; display:inline-flex; align-items:center; gap:4px; font-weight:600;">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/><rect x="18" y="14" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/><rect x="14" y="18" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/></svg>
              QR
            </button>` : ''}
            <button data-action="openExportMenu" data-scope="trip" style="font-size:12.5px; height:32px; padding:0 12px; display:inline-flex; align-items:center; gap:5px; background:var(--accent-bg); color:var(--accent-text); border-color:var(--accent); font-weight:600;">📤 ${t('export_share_btn')}</button>
          </div>
        </div>`;
      if (settlements.length === 0) {
        html += `<p class="empty">${t('all_settled_full')}</p>`;
      } else {
        settlements.forEach(s => {
          html += `<div class="settlement-row">
            <strong>${escapeHtml(s.from)}</strong>
            <span class="settlement-arrow">→</span>
            <strong>${escapeHtml(s.to)}</strong>
            <span class="spacer"></span>
            <strong>${fmtHome(s.amount, currentHomeCurrency())}</strong>
            <button class="settle-btn" data-action="markSettled"
              data-from="${escapeHtml(s.from)}" data-to="${escapeHtml(s.to)}" data-amount="${s.amount}"
              title="${t('mark_settled_title')}">✓</button>
          </div>`;
        });
        
        // Add "Settle All" button
        if (settlements.length > 0) {
          html += `<div style="margin-top:12px; padding-top:12px; border-top:1px solid var(--border);">
            <button class="primary" style="width:100%; padding:10px; font-size:13px; font-weight:500;" onclick="window.app.settleAllTrip('${escapeHtml(activeTripId)}')">
              ${appLang === 'vi' ? '✓ Thanh toán tất cả' : '✓ Settle All'}
            </button>
          </div>`;
        }
      }
      html += `</div>`;
    }
  }

  app.innerHTML = html;

  // Bottom nav: highlight tab đang active + ẩn 1 số mục không hợp lệ với trạng
  // thái hiện tại (đang mở modal, hoặc đang ở chế độ khách bị khóa 1 trip).
  const bottomNav = document.getElementById('bottomNav');
  if (bottomNav) {
    bottomNav.style.display = modal ? 'none' : 'flex';
    const btns = bottomNav.querySelectorAll('.bottom-nav-btn');
    // Thứ tự nút: [0]=Trip, [1]=All Trips, [2]=+, [3]=Settlement, [4]=History
    btns.forEach(b => b.classList.remove('active'));
    if (btns[0]) btns[0].classList.toggle('active', activeTripId !== 'WORKSPACE' && activeTripId !== 'HISTORY');
    if (btns[1]) btns[1].classList.toggle('active', activeTripId === 'WORKSPACE');
    if (btns[4]) btns[4].classList.toggle('active', activeTripId === 'HISTORY');
    // Khách qua link share (TRIP_LOCKED_ID): ẩn All Trips + History, vì khách
    // không có quyền xem các trip khác hay lịch sử toàn workspace.
    if (btns[1]) btns[1].style.display = TRIP_LOCKED_ID ? 'none' : 'flex';
    if (btns[4]) btns[4].style.display = TRIP_LOCKED_ID ? 'none' : 'flex';

    // Chữ nhỏ dưới icon (nằm ngoài phần <script> nên không dùng được ${t(...)} lúc
    // render HTML tĩnh - cập nhật text theo ngôn ngữ ở đây bằng JS thật.
    const navLabelTrip = document.getElementById('navLabelTrip');
    if (navLabelTrip) navLabelTrip.textContent = appLang === 'vi' ? 'Trip' : 'Trip';
    const navLabelWorkspace = document.getElementById('navLabelWorkspace');
    if (navLabelWorkspace) navLabelWorkspace.textContent = appLang === 'vi' ? 'Tất cả' : 'All';
    const navLabelSettlement = document.getElementById('navLabelSettlement');
    if (navLabelSettlement) navLabelSettlement.textContent = appLang === 'vi' ? 'Chia tiền' : 'Split';
    const navLabelHistory = document.getElementById('navLabelHistory');
    if (navLabelHistory) navLabelHistory.textContent = appLang === 'vi' ? 'Lịch sử' : 'History';
  }

  app.querySelectorAll('[data-action]').forEach(el => el.addEventListener('click', handleAction));
  const mi = document.getElementById('memberInput');
  if (mi) mi.addEventListener('input', e => { memberInput = e.target.value; });

  const fp = document.getElementById('filterPerson');
  if (fp) fp.addEventListener('change', e => { expenseFilter.person = e.target.value; expensePage = 1; render(); });
  const fsm = document.getElementById('filterSplitMember');
  if (fsm) fsm.addEventListener('change', e => { expenseFilter.splitMember = e.target.value; expensePage = 1; render(); });
  const fc = document.getElementById('filterCategory');
  if (fc) fc.addEventListener('change', e => {
    expenseFilter.category = e.target.value === '__all__' ? '' : e.target.value;
    expensePage = 1;
    render();
  });
  const fdf = document.getElementById('filterDateFrom');
  if (fdf) fdf.addEventListener('change', e => { expenseFilter.dateFrom = e.target.value; expensePage = 1; render(); });
  const fdt = document.getElementById('filterDateTo');
  if (fdt) fdt.addEventListener('change', e => { expenseFilter.dateTo = e.target.value; expensePage = 1; render(); });
  const fdp = document.getElementById('filterDatePreset');
  if (fdp) fdp.addEventListener('change', e => {
    const preset = e.target.value;
    expenseFilter.datePreset = preset;
    if (preset === 'custom') {
      // Giữ nguyên from/to hiện có (nếu có) để người dùng tự chỉnh tiếp qua ô ngày;
      // nếu chưa có gì, gợi ý sẵn tuần này làm điểm bắt đầu.
      if (!expenseFilter.dateFrom && !expenseFilter.dateTo) {
        const wk = computeDatePreset('week');
        expenseFilter.dateFrom = wk.from;
        expenseFilter.dateTo = wk.to;
      }
    } else {
      const range = computeDatePreset(preset);
      expenseFilter.dateFrom = range.from;
      expenseFilter.dateTo = range.to;
    }
    expensePage = 1;
    render();
  });

  // Drag-to-reorder trips
  initTripDragSort();

  // Drag-to-reorder thành viên
  initMemberDragSort();

  const existingOverlay = document.getElementById('modalOverlay');
  if (existingOverlay) existingOverlay.remove();
  if (modal) renderModal();
}

// Optimistic update: áp dụng thay đổi vào state cục bộ NGAY, render ngay,
// rồi mới gửi request lên server ở dưới nền. Nếu lỗi, hoàn tác lại bằng snapshot.
// ===== Request queue: đảm bảo mọi thao tác gửi lên server theo đúng thứ tự =====
// Khi người dùng thao tác liên tiếp nhanh, các request không được gửi song song
// (dễ về sai thứ tự, ghi đè nhau trên Sheet). Thay vào đó, mỗi request được đẩy
// vào hàng đợi và xử lý tuần tự từng cái một. Sau khi queue trống, mới refresh
// 1 lần để lấy đúng dữ liệu thật từ Sheet — không refresh liên tục giữa chừng.
function hasUnsyncedWork() { return captureBusy > 0 || pendingOps.length > 0; }

// Deep clone dùng structuredClone() nếu trình duyệt hỗ trợ (nhanh hơn, xử lý
// đúng nhiều kiểu dữ liệu hơn JSON.stringify - vd Date, không lỗi với vòng lặp
// tham chiếu) - fallback về JSON.parse(JSON.stringify()) cho trình duyệt cũ
// (Safari <15.4, WebView Android đời cũ) chưa hỗ trợ structuredClone.
function deepClone(obj) {
  if (typeof structuredClone === 'function') {
    try { return structuredClone(obj); } catch (e) { /* rơi xuống fallback nếu có gì đó không clone được */ }
  }
  return JSON.parse(JSON.stringify(obj));
}

// Mọi thao tác ghi đi theo đường: áp dụng cục bộ + render NGAY -> THU thao tác -> ghi bền vào
// IndexedDB -> gửi tuần tự (syncPendingOps). Từ lúc bấm Lưu tới lúc thao tác nằm trong bộ nhớ
// máy chỉ mất vài mili giây (trước đây có thể vài giây nếu xếp sau các request chậm).
let captureChain = Promise.resolve();

function withSaving(applyLocal, sendRequest) {
  dataMutationSeq++; // đánh dấu có thay đổi cục bộ: refresh đang chạy dở sẽ bị coi là cũ
  hideFreshBanner(); // sau khi lưu app sẽ tự tải dữ liệu mới, không cần nút báo nữa
  if (applyLocal) applyLocal();
  render();
  setSyncDot('loading');
  captureBusy++;
  // Xếp hàng tuần tự để thứ tự thao tác luôn đúng như người dùng làm
  captureChain = captureChain.then(async () => {
    const ops = [];
    captureOps = ops;
    try {
      await sendRequest(); // chỉ thu payload, chưa gửi mạng (xem apiPost)
    } catch (err) {
      console.warn('[withSaving] capture failed:', err);
    } finally {
      captureOps = null;
    }
    // Lưu trạng thái cục bộ để mở lại app vẫn thấy ngay record vừa thêm
    await saveOffline(rawTrips, rawExpenses);
    if (ops.length > 0) {
      pendingOps.push(...ops);
      const ok = await savePendingOpsToDB();
      if (!ok) {
        showToast(appLang === 'vi'
          ? 'Cảnh báo: không lưu được dữ liệu tạm trên máy. Hãy giữ app mở cho tới khi đồng bộ xong.'
          : 'Warning: could not save a local backup. Keep the app open until sync finishes.');
      }
    }
  }).catch(err => {
    console.error('[withSaving] unexpected error:', err);
  }).then(() => {
    captureBusy--;
    syncPendingOps();
  });
  return captureChain;
}

function handleAction(e) {
  const action = e.currentTarget.dataset.action;
  const id = e.currentTarget.dataset.id;
  const name = e.currentTarget.dataset.name;
  const member = e.currentTarget.dataset.member;
  const url = e.currentTarget.dataset.url;
  const payload = e.currentTarget.dataset.payload;
  const scope = e.currentTarget.dataset.scope;
  const preset = e.currentTarget.dataset.preset;
  const filterKey = e.currentTarget.dataset.filterKey;

  if (action === 'openMemberDetail') { window.app.openMemberDetail(member); return; }
  if (action === 'viewReceipt') { window.app.viewReceipt(url); return; }
  if (action === 'restoreExpense') { window.app.restoreExpense(payload); return; }
  if (action === 'restoreTrip') { window.app.restoreTrip(payload); return; }
  if (action === 'quickAddMember') { window.app.addMember(name); return; }
  if (action === 'toggleMembersSection') { membersSectionExpanded = !membersSectionExpanded; render(); return; }
  if (action === 'toggleFiltersSection') { filtersSectionExpanded = !filtersSectionExpanded; render(); return; }
  if (action === 'removeFilterChip') {
    if (filterKey === 'person') expenseFilter.person = '';
    else if (filterKey === 'splitMember') expenseFilter.splitMember = '';
    else if (filterKey === 'category') expenseFilter.category = '';
    else if (filterKey === 'date') { expenseFilter.dateFrom = ''; expenseFilter.dateTo = ''; expenseFilter.datePreset = 'all'; }
    expensePage = 1;
    render();
    return;
  }
  if (action === 'openExportMenu') { window.app.openExportMenu(scope); return; }
  if (action === 'viewTripQR') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const local = trip ? getLocalTripQR(trip.trip_id, trip.paymentQR) : null;
    if (local) {
      viewTripQRDataUrl = local;
      viewTripQRLoading = false;
    } else {
      viewTripQRDataUrl = null;
      viewTripQRLoading = true;
      // Máy này chưa có cache local (không phải máy đã upload QR) - lấy bytes
      // gốc qua API JSON như cách generateSummaryImage đã làm, KHÔNG dùng
      // thẳng URL Drive làm src <img> (link đó hotlink không ổn định).
      fetchTripQRDataUrl(activeTripId, trip ? trip.paymentQR : null).then(dataUrl => {
        viewTripQRDataUrl = dataUrl;
        viewTripQRLoading = false;
        if (modal === 'viewTripQR') renderModal();
      });
    }
    modal = 'viewTripQR'; render(); return;
  }
  if (action === 'setDatePreset') {
    const range = computeDatePreset(preset);
    expenseFilter.dateFrom = range.from;
    expenseFilter.dateTo = range.to;
    expensePage = 1;
    render();
    return;
  }
  if (action === 'expensePagePrev') { expensePage = Math.max(1, expensePage - 1); render(); return; }
  if (action === 'expensePageNext') { expensePage = expensePage + 1; render(); return; }

  if (action === 'openWorkspaceSettleDialog') {
    const from = e.currentTarget.dataset.from;
    const to = e.currentTarget.dataset.to;
    const totalAmount = parseFloat(e.currentTarget.dataset.amount);
    
    // Get settlement details for this pair across trips (bao gồm cả chiều ngược)
    const details = getWorkspaceSettlementDetails(from, to);
    
    const overlay = document.createElement('div');
    overlay.id = 'settleDialogOverlay';
    overlay.className = 'modal-overlay';
    
    let detailsHtml = details.map((d, idx) => `
      <div style="display:flex; gap:10px; margin-bottom:10px; align-items:center;">
        <input type="number" id="settle_trip_${idx}" value="${d.amount}" 
               style="flex:1; padding:8px; border:1px solid var(--border); border-radius:var(--radius-sm);">
        <span style="font-size:12px; min-width:130px; color:var(--text-secondary);">${escapeHtml(d.payer)} → ${escapeHtml(d.receiver)} · ${escapeHtml(d.tripName)}</span>
      </div>
    `).join('');
    
    overlay.innerHTML = `<div class="modal" style="max-width:450px;">
      <h2 style="margin-bottom:12px;">${appLang === 'vi' ? 'Thanh toán' : 'Settlement'}</h2>
      
      <p style="font-size:13.5px; margin-bottom:14px;">
        ${escapeHtml(from)} → ${escapeHtml(to)}: <strong>${totalAmount.toLocaleString(numLocale())}</strong>
      </p>
      
      <p style="font-size:13px; color:var(--text-secondary); margin-bottom:10px;">
        ${appLang === 'vi' ? 'Phân chia thanh toán:' : 'Distribution:'}
      </p>
      
      <div style="background:var(--surface-2); padding:12px; border-radius:var(--radius-sm); margin-bottom:16px;">
        ${detailsHtml}
      </div>
      
      <div class="row" style="gap:8px; justify-content:flex-end;">
        <button onclick="document.getElementById('settleDialogOverlay').remove();" style="padding:10px 16px;">
          ${appLang === 'vi' ? 'Hủy' : 'Cancel'}
        </button>
        <button class="primary" onclick="window.app.confirmWorkspaceSettle('${escapeHtml(from)}', '${escapeHtml(to)}', ${details.length})" style="padding:10px 16px;">
          ${appLang === 'vi' ? 'Xác nhận' : 'Confirm'}
        </button>
      </div>
    </div>`;
    
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
    return;
  }

  if (action === 'markSettled') {
    const from = e.currentTarget.dataset.from;
    const to = e.currentTarget.dataset.to;
    const amount = parseFloat(e.currentTarget.dataset.amount);
    const now = new Date();
    const expenseData = {
      expense_id: uid(),
      trip_id: activeTripId,
      paid_by: from,
      amount,
      currency: '',
      desc: `${t('auto_payment_desc_prefix')} ${to}`,
      split_with: to,
      date: now.toISOString().slice(0, 10),
      time: nowTimeStr(),
      category: CATEGORY_PAYMENT,
    };
    withSaving(
      () => rawExpenses.push({ ...expenseData }),
      () => apiPost({ action: 'addExpense', ...expenseData })
    );
    showToast(`${from} → ${to}: ${fmtHome(amount, currentHomeCurrency())}`);
    return;
  }
  
  if (action === 'selectTrip') {
    activeTripId = id;
    if (id !== 'WORKSPACE' && id !== 'HISTORY') lastRealTripId = id;
    expenseFilter = { person: '', splitMember: '', category: '', dateFrom: '', dateTo: '', datePreset: 'all' };
    expensePage = 1;
    membersSectionExpanded = false;
    filtersSectionExpanded = false;
    render();
  }
  if (action === 'openNewTrip') { modal = 'newTrip'; newTripName = ''; tripExtraDraft = []; render(); }

  if (action === 'openRenameTrip') {
    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    renameTripDraft = trip.trip_name;
    const rawForeignCurrency = (trip.foreign_currency || '').toUpperCase();
    renameTripUseForeign = !!rawForeignCurrency;
    renameTripHomeCurrency = (trip.home_currency || 'VND').toUpperCase();
    const isKnownCurrency = CURRENCIES.some(c => c.code === rawForeignCurrency);
    if (rawForeignCurrency && !isKnownCurrency) {
      renameTripCurrency = '__custom__';
      renameTripCustomCurrency = rawForeignCurrency;
    } else {
      renameTripCurrency = rawForeignCurrency || 'USD';
      renameTripCustomCurrency = '';
    }
    renameTripRate = trip.exchange_rate ? String(trip.exchange_rate) : '';
    tripExtraDraft = Object.entries(parseExtraCurrencies(trip.extra_currencies)).map(([code, rate]) => ({ code, rate: String(rate) }));
    renameTripQRPreview = getLocalTripQR(trip.trip_id, trip.payment_qr) || trip.payment_qr || null;
    renameTripQRData = null;
    renameTripQRMime = null;
    renameTripRemoveQR = false;
    modal = 'renameTrip'; render();
  }

  if (action === 'toggleArchivedList') {
    showArchivedList = !showArchivedList; render();
  }

  if (action === 'archiveTrip') {
    if (!confirm(t('confirm_archive_trip'))) return;
    const trip = rawTrips.find(t => t.trip_id === id);
    withSaving(
      () => { trip.archived = 'true'; },
      () => apiPost({ action: 'setTripArchived', trip_id: id, archived: true })
    );
    showToast(t('archive_done'));
  }

  if (action === 'unarchiveTrip') {
    const trip = rawTrips.find(t => t.trip_id === id);
    withSaving(
      () => { trip.archived = ''; },
      () => apiPost({ action: 'setTripArchived', trip_id: id, archived: false })
    );
    showToast(t('unarchive_done'));
  }

  if (action === 'openEditMember') {
    editMemberDraft = { oldName: name, newName: name };
    modal = 'editMember'; render();
  }

  if (action === 'removeMember') {
    const hasExpenses = e.currentTarget.dataset.hasExpenses === 'true';
    if (hasExpenses) {
      const ok = confirm(`${name} ${t('remove_member_confirm_prefix')} ${name} ${t('remove_member_confirm_suffix')}`);
      if (!ok) return;
    }
    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    const newMembers = parseMembers(trip.members).filter(m => m !== name);
    const tripId = activeTripId;
    const expensesToDelete = rawExpenses.filter(ex => ex.trip_id === tripId && ex.paid_by === name);
    withSaving(
      () => {
        trip.members = newMembers.join(',');
        rawExpenses = rawExpenses.filter(ex => !(ex.trip_id === tripId && ex.paid_by === name));
      },
      async () => {
        await apiPost({ action: 'updateTripMembers', trip_id: tripId, members: newMembers.join(',') });
        for (const ex of expensesToDelete) {
          await apiPost({ action: 'deleteExpense', expense_id: ex.expense_id });
        }
      }
    );
  }

  if (action === 'openAddExpense') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const now = new Date();
    // Nếu trip đã có khoản góp quỹ (quỹ chung đã được khởi tạo),
    // mặc định chọn "Quỹ chung" làm người trả vì đa số chi tiêu sẽ từ quỹ.
    const hasFund = rawExpenses.some(e => e.trip_id === activeTripId && e.category === CATEGORY_FUND);
    expDraft = {
      id: null,
      paidBy: hasFund ? CASH_FUND_NAME : (trip.members[0] || ''),
      amount: '', currency: trip.foreignCurrency || '', amountInputRaw: '', desc: '', splitWith: [],
      date: now.toISOString().slice(0, 10),
      time: nowTimeStr(),
      category: '',
      receiptPreview: null, receiptData: null, receiptMime: null, removeReceipt: false,
      splitMode: 'equal', splitLocked: {}, rate: '', rateEdit: false,
    };
    modal = 'addExpense'; amountKeypadOpen = false; splitKeypadFor = null; numKeypadFor = null; render();
  }

  if (action === 'editExpense') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const exp = rawExpenses.find(ex => ex.expense_id === id);
    const currency = exp.currency || '';
    const amountNum = Number(exp.amount);
    const editSplitAmounts = parseSplitAmounts(exp.split_amounts);
    const editLocked = {};
    if (editSplitAmounts) Object.keys(editSplitAmounts).forEach(k => { editLocked[k] = String(editSplitAmounts[k]); });
    expDraft = {
      id: exp.expense_id,
      paidBy: exp.paid_by,
      amount: String(exp.amount),
      currency,
      amountInputRaw: String(amountNum),
      desc: exp.desc,
      splitWith: editSplitAmounts ? Object.keys(editSplitAmounts) : parseMembers(exp.split_with),
      date: exp.date,
      time: exp.time || nowTimeStr(),
      category: exp.category || '',
      receiptPreview: exp.receipt_url || null, receiptData: null, receiptMime: null, removeReceipt: false,
      // Khoản chia riêng: nạp tất cả số tiền đã lưu dưới dạng "đã nhập tay" để mở ra là thấy đúng như lúc lưu
      splitMode: editSplitAmounts ? 'custom' : 'equal', splitLocked: editLocked,
      rate: parseFloat(exp.rate) > 0 ? String(exp.rate) : '', rateEdit: false,
      rateGive: '', rateGiveCur: '', rateBuy: '', rateRaw: '',
      tripId: exp.trip_id || activeTripId, moveNotes: [], moveFromName: '',
    };
    modal = 'addExpense'; amountKeypadOpen = false; splitKeypadFor = null; numKeypadFor = null; render();
  }

  if (action === 'deleteExpense') {
    if (!confirm(t('confirm_delete_expense'))) return;
    withSaving(
      () => { rawExpenses = rawExpenses.filter(e => e.expense_id !== id); },
      () => apiPost({ action: 'deleteExpense', expense_id: id })
    );
  }

  if (action === 'deleteTrip') {
    if (!confirm(t('confirm_delete_trip'))) return;
    const tripIdToDelete = activeTripId;
    withSaving(
      () => {
        rawTrips = rawTrips.filter(t => t.trip_id !== tripIdToDelete);
        rawExpenses = rawExpenses.filter(e => e.trip_id !== tripIdToDelete);
        activeTripId = rawTrips.length > 0 ? rawTrips[0].trip_id : null;
      },
      () => apiPost({ action: 'deleteTrip', trip_id: tripIdToDelete })
    );
  }

  if (action === 'exportWorkspaceImage') {
    const { members, allExpenses, balances, homeCurrency } = getWorkspaceExportData();
    const { peopleBalances } = splitCashFundBalance(balances);
    const hasCashFund = allExpenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
    const cashFundRemaining = computeCashFundRemaining(allExpenses);
    const settlements = getWorkspaceSettlements().settlements;
    const netBalanceForImage = {};
    settlements.forEach(s => {
      netBalanceForImage[s.from] = (netBalanceForImage[s.from] || 0) - s.amount;
      netBalanceForImage[s.to] = (netBalanceForImage[s.to] || 0) + s.amount;
    });
    const optimizedForImage = simplifyDebts(netBalanceForImage, homeCurrency);
    const pseudoTrip = { name: t('workspace_summary') || 'All Trips', members, homeCurrency };
    generateSummaryImage(pseudoTrip, allExpenses, peopleBalances, settlements, hasCashFund ? cashFundRemaining : null, optimizedForImage);
  }

// Dựng mảng "rows" (2D array) cho toàn workspace (gộp mọi trip) - dùng chung
// cho cả export CSV và export Google Sheets.
function buildWorkspaceExportRows() {
  const { members, allExpenses, paid, usage, balances, homeCurrency } = getWorkspaceExportData();
  const { peopleBalances } = splitCashFundBalance(balances);
  const hasCashFund = allExpenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
  const cashFundRemaining = computeCashFundRemaining(allExpenses);
  const settlements = getWorkspaceSettlements().settlements;

  let rows = [];
  rows.push([
    t('csv_col_trip'), t('csv_col_date'), t('csv_col_time'), t('csv_col_category'), t('csv_col_payer'), t('csv_col_desc'),
    t('export_col_orig_amount'), t('export_col_orig_unit'), t('export_col_rate'), `${t('export_col_home_amount')} (${homeCurrency || 'VND'})`, t('export_col_split'),
    ...members.map(m => `${t('export_member_share_prefix')} ${m} (${homeCurrency || 'VND'})`),
    t('csv_col_receipt'),
  ]);
  allExpenses.slice().reverse().forEach(ex => {
    const isFund = ex.category === CATEGORY_FUND;
    const shareEntries = isFund ? [] : getShareEntries(ex, members);
    const memberShares = members.map(m => {
      if (isFund) return '';
      const hit = shareEntries.find(en => en[0] === m);
      return hit ? roundCurrency(hit[1], homeCurrency) : '';
    });
    rows.push([
      ex.tripName || '', ex.date, ex.time || '', categoryLabel(ex.category), ex.paidBy,
      ex.desc || '', ex.amount, ex.currency || (homeCurrency || 'VND'), ex.currency ? ex.rate : '', roundCurrency(ex.amountVND, homeCurrency),
      isFund ? t('export_no_split') : (ex.splitWith.length > 0 ? ex.splitWith.join(' | ') : t('split_with_everyone')),
      ...memberShares,
      ex.receiptUrl || '',
    ]);
  });

  const settlementsNet = computeSettlementsNet(members, allExpenses);

  rows.push([]);
  rows.push([t('overview_title'), t('export_col_paid'), t('export_col_used'), t('export_col_settled'), t('export_col_bal')]);
  members.forEach(m => {
    // Quy ước: dương = đã NHẬN thanh toán, âm = đã TRẢ thanh toán (ngược dấu với
    // settlementsNet nội bộ).
    const displaySettled = -(settlementsNet[m] || 0);
    rows.push([
      m,
      roundCurrency(paid[m] || 0, homeCurrency),
      roundCurrency(usage[m] || 0, homeCurrency),
      roundCurrency(displaySettled, homeCurrency),
      roundCurrency(peopleBalances[m] || 0, homeCurrency),
    ]);
  });

  if (hasCashFund) {
    rows.push([]);
    rows.push([t('cash_fund_remaining')]);
    cashFundRemaining.forEach(r => {
      rows.push([`${t('remaining_label')} (${r.label})`, r.currency ? r.remaining : roundCurrency(r.remaining, homeCurrency)]);
    });
  }

  rows.push([]);
  rows.push([t('settlement_title')]);
  if (settlements.length === 0) {
    rows.push([t('all_settled')]);
  } else {
    settlements.forEach(s => rows.push([s.from, t('export_transfers_for'), s.to, s.amount]));
  }

  const netBalanceForExport = {};
  settlements.forEach(s => {
    netBalanceForExport[s.from] = (netBalanceForExport[s.from] || 0) - s.amount;
    netBalanceForExport[s.to] = (netBalanceForExport[s.to] || 0) + s.amount;
  });
  const optimizedForExport = simplifyDebts(netBalanceForExport, homeCurrency);
  if (optimizedForExport.length > 0 && optimizedForExport.length < settlements.length) {
    rows.push([]);
    rows.push([appLang === 'vi' ? 'Cách chuyển tiền tối ưu (manual)' : 'Optimized Transfer (Manual)']);
    optimizedForExport.forEach(s => rows.push([s.from, t('export_transfers_for'), s.to, s.amount]));
  }

  return rows;
}

  if (action === 'exportWorkspaceCsv') {
    const rows = buildWorkspaceExportRows();
    downloadCsvRows(rows, `${String(t('workspace_summary') || 'All-Trips').replace(/[^\w\u00C0-\u1EF9 ]/g, '')}.csv`);
    showToast(t('toast_csv_done'));
  }

  if (action === 'exportToSheetWorkspace') {
    const rows = buildWorkspaceExportRows();
    exportRowsToGoogleSheet(rows, `TripSplit - ${t('workspace_summary') || 'All Trips'}`, '__WORKSPACE__');
  }

  if (action === 'exportImage') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const expenses = getExpensesForTrip(trip);
    const rawBalances = computeBalances(trip.members, expenses);
    const { peopleBalances } = splitCashFundBalance(rawBalances);
    const hasCashFund = expenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
    const cashFundRemaining = computeCashFundRemaining(expenses);
    const settlements = simplifyDebts(peopleBalances, trip.homeCurrency);
    const scope = getTripExportScope(trip, expenses);
    generateSummaryImage(trip, expenses, peopleBalances, settlements, hasCashFund ? cashFundRemaining : null, undefined,
      scope.active ? { viewExpenses: scope.view, viewBalances: scope.viewBalances, filterLabel: scope.label } : undefined);
  }

  if (action === 'toggleFundList') { fundListOpen[id] = !fundListOpen[id]; render(); return; }

  if (action === 'exportCsv') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const rows = buildTripExportRows(trip);
    downloadCsvRows(rows, `${trip.name.replace(/[^\w\u00C0-\u1EF9 ]/g, '')}.csv`);
    showToast(t('toast_csv_done'));
  }

  if (action === 'exportToSheetTrip') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const rows = buildTripExportRows(trip);
    exportRowsToGoogleSheet(rows, `TripSplit - ${trip.name}`, trip.trip_id);
  }

  if (action === 'copySummary') {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    const allExpenses = getExpensesForTrip(trip);
    const scope = getTripExportScope(trip, allExpenses);
    const expenses = scope.view;            // danh sách + tổng quan theo bộ lọc
    const peopleBalances = scope.viewBalances;
    const hasCashFund = allExpenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
    const cashFundRemaining = computeCashFundRemaining(allExpenses);
    const settlements = simplifyDebts(splitCashFundBalance(computeBalances(trip.members, allExpenses)).peopleBalances, trip.homeCurrency);
    const usage = computeUsage(trip.members, expenses);
    const paid = computePaid(trip.members, expenses);
    const settlementsNet = computeSettlementsNet(trip.members, expenses);

    let text = `${t('export_summary_header')} - ${trip.name}\n`;
    if (scope.active) text += `${appLang === 'vi' ? 'Đã lọc theo: ' : 'Filtered by: '}${scope.label}\n`;
    text += `\n`;

    // Danh sách chi tiêu
    expenses.slice().reverse().forEach(ex => {
      const amountText = ex.currency
        ? `${ex.amount.toLocaleString(numLocale())}${currencySymbol(ex.currency)} (≈${fmtHome(ex.amountHome, trip.homeCurrency)})`
        : fmtHome(ex.amountHome, trip.homeCurrency);
      text += `${ex.date}${ex.time ? ' ' + ex.time : ''} [${categoryLabel(ex.category)}] ${ex.paidBy} ${t('copy_paid_word')} ${amountText}${ex.desc ? ' ' + t('copy_for_word') + ' ' + ex.desc : ''}\n`;
    });

    // Bảng tổng quan — pad bằng tab để thẳng hàng trong monospace font
    text += `\n${t('overview_title')}:\n`;
    const maxNameLen = Math.max(...trip.members.map(m => m.length), 4);
    const pad = (s, n) => String(s).padEnd(n);
    text += `${pad('', maxNameLen + 2)}${pad(t('col_paid'), 10)}${pad(t('col_used'), 10)}${pad(t('col_net_payment'), 12)}${t('col_balance')}\n`;
    trip.members.forEach(m => {
      const bal = roundCurrency(peopleBalances[m] || 0, trip.homeCurrency);
      const TH = settleThreshold(trip.homeCurrency);
      const note = bal > TH ? ` ${t('will_receive')}` : bal < -TH ? ` ${t('needs_to_pay')}` : ` ${t('settled')}`;
      const balStr = (bal > 0 ? '+' : '') + fmtHome(bal, trip.homeCurrency) + note;
      // Quy ước: dương = đã nhận thanh toán, âm = đã trả (ngược dấu settlementsNet nội bộ)
      const displaySettled = -(settlementsNet[m] || 0);
      const settledStr = Math.abs(displaySettled) > 0.5 ? (displaySettled > 0 ? '+' : '') + fmtHome(displaySettled, trip.homeCurrency) : '—';
      text += `${pad(m, maxNameLen + 2)}${pad(fmtHome(paid[m] || 0, trip.homeCurrency), 10)}${pad(fmtHome(usage[m] || 0, trip.homeCurrency), 10)}${pad(settledStr, 12)}${balStr}\n`;
    });

    // Quỹ tiền mặt chung
    if (hasCashFund) {
      text += `\n${t('cash_fund_remaining')}:\n`;
      cashFundRemaining.forEach(r => {
        const display = r.currency ? fmtForeign(r.remaining, r.currency) : fmtHome(r.remaining, trip.homeCurrency);
        text += `  ${r.label}: ${display}\n`;
      });
    }

    // Kết quả thanh toán
    text += `\n${t('export_settlement_header')}:\n`;
    if (settlements.length === 0) text += t('all_settled') + '\n';
    else settlements.forEach(s => { text += `  ${s.from} → ${s.to}: ${fmtHome(s.amount, currentHomeCurrency())}\n`; });

    navigator.clipboard.writeText(text).then(() => showToast(t('toast_copy_done')));
  }

  if (action === 'copyWorkspaceSummary') {
    const { members, allExpenses, paid, usage, balances, homeCurrency } = getWorkspaceExportData();
    const { peopleBalances } = splitCashFundBalance(balances);
    const hasCashFund = allExpenses.some(e => e.category === CATEGORY_FUND || e.paidBy === CASH_FUND_NAME);
    const cashFundRemaining = computeCashFundRemaining(allExpenses);
    const settlements = getWorkspaceSettlements().settlements;
    const settlementsNet = computeSettlementsNet(members, allExpenses);
    const netBalanceForCopy = {};
    settlements.forEach(s => {
      netBalanceForCopy[s.from] = (netBalanceForCopy[s.from] || 0) - s.amount;
      netBalanceForCopy[s.to] = (netBalanceForCopy[s.to] || 0) + s.amount;
    });
    const optimizedForCopy = simplifyDebts(netBalanceForCopy, homeCurrency);
    const showOptimized = optimizedForCopy.length > 0 && optimizedForCopy.length < settlements.length;

    let text = `${t('export_summary_header')} - ${t('workspace_summary') || 'All Trips'}\n\n`;

    // Danh sách chi tiêu (gộp tất cả trip, có ghi tên trip cho rõ)
    allExpenses.slice().reverse().forEach(ex => {
      const amountText = ex.currency
        ? `${ex.amount.toLocaleString(numLocale())}${currencySymbol(ex.currency)} (≈${fmtHome(ex.amountHome, homeCurrency)})`
        : fmtHome(ex.amountHome, homeCurrency);
      text += `[${ex.tripName || ''}] ${ex.date}${ex.time ? ' ' + ex.time : ''} [${categoryLabel(ex.category)}] ${ex.paidBy} ${t('copy_paid_word')} ${amountText}${ex.desc ? ' ' + t('copy_for_word') + ' ' + ex.desc : ''}\n`;
    });

    // Bảng tổng quan — pad bằng tab để thẳng hàng trong monospace font
    text += `\n${t('overview_title')}:\n`;
    const maxNameLen = Math.max(...members.map(m => m.length), 4);
    const pad = (s, n) => String(s).padEnd(n);
    text += `${pad('', maxNameLen + 2)}${pad(t('col_paid'), 10)}${pad(t('col_used'), 10)}${pad(t('col_net_payment'), 12)}${t('col_balance')}\n`;
    members.forEach(m => {
      const bal = roundCurrency(peopleBalances[m] || 0, homeCurrency);
      const TH = settleThreshold(homeCurrency);
      const note = bal > TH ? ` ${t('will_receive')}` : bal < -TH ? ` ${t('needs_to_pay')}` : ` ${t('settled')}`;
      const balStr = (bal > 0 ? '+' : '') + fmtHome(bal, homeCurrency) + note;
      const displaySettled = -(settlementsNet[m] || 0);
      const settledStr = Math.abs(displaySettled) > 0.5 ? (displaySettled > 0 ? '+' : '') + fmtHome(displaySettled, homeCurrency) : '—';
      text += `${pad(m, maxNameLen + 2)}${pad(fmtHome(paid[m] || 0, homeCurrency), 10)}${pad(fmtHome(usage[m] || 0, homeCurrency), 10)}${pad(settledStr, 12)}${balStr}\n`;
    });

    // Quỹ tiền mặt chung
    if (hasCashFund) {
      text += `\n${t('cash_fund_remaining')}:\n`;
      cashFundRemaining.forEach(r => {
        const display = r.currency ? fmtForeign(r.remaining, r.currency) : fmtHome(r.remaining, homeCurrency);
        text += `  ${r.label}: ${display}\n`;
      });
    }

    // Kết quả thanh toán
    text += `\n${t('export_settlement_header')}:\n`;
    if (settlements.length === 0) text += t('all_settled') + '\n';
    else settlements.forEach(s => { text += `  ${s.from} → ${s.to}: ${fmtHome(s.amount, homeCurrency)}\n`; });

    // Cách chuyển tiền tối ưu (nếu có)
    if (showOptimized) {
      text += `\n${appLang === 'vi' ? 'Cách chuyển tiền tối ưu (manual)' : 'Optimized Transfer (Manual)'}:\n`;
      optimizedForCopy.forEach(s => { text += `  ${s.from} → ${s.to}: ${fmtHome(s.amount, homeCurrency)}\n`; });
    }

    navigator.clipboard.writeText(text).then(() => showToast(t('toast_copy_done')));
  }
}

function renderModal() {
  let existing = document.getElementById('modalOverlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.id = 'modalOverlay';
  overlay.className = 'modal-overlay';

  if (modal === 'newTrip') {
    overlay.innerHTML = `<div class="modal">
      <h2>${t('new_trip_title')}</h2>
      <div class="field">
        <label>${t('new_trip_name_label')}</label>
        <input id="newTripInput" placeholder="${t('new_trip_name_placeholder')}" value="${escapeHtml(newTripName)}">
      </div>
      <div class="field">
        <label>${t('home_currency_label')}</label>
        <select id="newTripHomeCurrencySelect">
          ${ALL_HOME_CURRENCIES.map(c => `<option value="${c.code}" ${c.code === newTripHomeCurrency ? 'selected' : ''}>${c.code} (${c.symbol})</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
          <input type="checkbox" id="useForeignCheckbox" ${newTripUseForeign ? 'checked' : ''} style="width:auto; height:auto;">
          ${t('has_foreign_currency')}
        </label>
      </div>
      ${newTripUseForeign ? `
      <div class="row" style="gap:8px;">
        <div class="field" style="flex:1;">
          <label>${t('foreign_currency_label')}</label>
          <select id="newTripCurrencySelect">
            ${CURRENCIES.map(c => `<option value="${c.code}" ${c.code === newTripCurrency ? 'selected' : ''}>${c.code} (${c.symbol})</option>`).join('')}
            <option value="__custom__" ${newTripCurrency === '__custom__' ? 'selected' : ''}>${t('custom_other')}</option>
          </select>
        </div>
        <div class="field" style="flex:1;">
          <label>1 ${escapeHtml(newTripCurrency === '__custom__' ? (newTripCustomCurrency || '?') : newTripCurrency)} = ? ${escapeHtml(newTripHomeCurrency || 'VND')}</label>
          <input id="newTripRateInput" type="number" step="any" placeholder="${t('rate_placeholder')}" value="${escapeHtml(newTripRate)}">
        </div>
      </div>
      ${newTripCurrency === '__custom__' ? `
      <div class="field">
        <label>${t('custom_currency_label')}</label>
        <input id="newTripCustomCurrencyInput" placeholder="${t('custom_currency_placeholder')}" value="${escapeHtml(newTripCustomCurrency)}">
      </div>` : ''}
      ${renderExtraCurrencyEditor(newTripHomeCurrency)}
      <div style="font-size:12px; color:var(--text-muted); margin-top:-6px; margin-bottom:12px;">
        ${t('trip_rate_hint')}
      </div>` : ''}
      <div class="row" style="justify-content:flex-end;">
        <button onclick="window.app.closeModal()">${t('btn_cancel')}</button>
        <button class="primary" onclick="window.app.createTrip()">${t('btn_create')}</button>
      </div>
    </div>`;
  }

  if (modal === 'renameTrip') {
    overlay.innerHTML = `<div class="modal">
      <h2>${t('rename_trip_title')}</h2>
      <div class="field">
        <label>${t('new_trip_name_label')}</label>
        <input id="renameTripInput" value="${escapeHtml(renameTripDraft)}">
      </div>
      <div class="field">
        <label>${t('home_currency_label')}</label>
        <select id="renameTripHomeCurrencySelect">
          ${ALL_HOME_CURRENCIES.map(c => `<option value="${c.code}" ${c.code === renameTripHomeCurrency ? 'selected' : ''}>${c.code} (${c.symbol})</option>`).join('')}
        </select>
      </div>
      <div class="field">
        <label style="display:flex; align-items:center; gap:8px; cursor:pointer;">
          <input type="checkbox" id="useForeignCheckbox2" ${renameTripUseForeign ? 'checked' : ''} style="width:auto; height:auto;">
          ${t('has_foreign_currency')}
        </label>
      </div>
      ${renameTripUseForeign ? `
      <div class="row" style="gap:8px;">
        <div class="field" style="flex:1;">
          <label>${t('foreign_currency_label')}</label>
          <select id="renameTripCurrencySelect">
            ${CURRENCIES.map(c => `<option value="${c.code}" ${c.code === renameTripCurrency ? 'selected' : ''}>${c.code} (${c.symbol})</option>`).join('')}
            <option value="__custom__" ${renameTripCurrency === '__custom__' ? 'selected' : ''}>${t('custom_other')}</option>
          </select>
        </div>
        <div class="field" style="flex:1;">
          <label>1 ${escapeHtml(renameTripCurrency === '__custom__' ? (renameTripCustomCurrency || '?') : renameTripCurrency)} = ? ${escapeHtml(renameTripHomeCurrency || 'VND')}</label>
          <input id="renameTripRateInput" type="number" step="any" placeholder="${t('rate_placeholder')}" value="${escapeHtml(renameTripRate)}">
        </div>
      </div>
      ${renameTripCurrency === '__custom__' ? `
      <div class="field">
        <label>${t('custom_currency_label')}</label>
        <input id="renameTripCustomCurrencyInput" placeholder="${t('custom_currency_placeholder')}" value="${escapeHtml(renameTripCustomCurrency)}">
      </div>` : ''}
      ${renderExtraCurrencyEditor(renameTripHomeCurrency)}
      <div style="font-size:12px; color:var(--text-muted); margin-top:-6px; margin-bottom:12px;">
        ${t('trip_rate_hint2')}
      </div>` : ''}
      <div class="field">
        <label>${t('trip_qr_label')}</label>
        <div class="row" style="gap:10px; align-items:center;">
          ${renameTripQRPreview && !renameTripRemoveQR ? `
            <div style="position:relative; width:56px; height:56px; flex-shrink:0;">
              <img src="${isValidReceiptUrl(renameTripQRPreview) ? escapeHtml(renameTripQRPreview) : ''}" style="width:56px; height:56px; object-fit:cover; border-radius:var(--radius-sm); border:1px solid var(--border); display:block;">
              <button type="button" id="removeTripQRBtn" aria-label="${t('remove_receipt_aria')}" style="position:absolute; top:-6px; right:-6px; width:18px; height:18px; border-radius:50%; background:var(--danger); color:#fff; border:none; font-size:10px; line-height:1; cursor:pointer;">✕</button>
            </div>
            <label for="tripQRInput" style="font-size:12.5px; color:var(--accent); font-weight:600; cursor:pointer;">${t('trip_qr_change')}</label>
          ` : `
            <label for="tripQRInput" title="${t('trip_qr_add')}" style="display:flex; align-items:center; justify-content:center; width:56px; height:56px; flex-shrink:0; border:1px dashed var(--border-strong); border-radius:var(--radius-sm); cursor:pointer; color:var(--text-muted);">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/><rect x="18" y="14" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/><rect x="14" y="18" width="3" height="3" rx="0.5" fill="currentColor" stroke="none"/></svg>
            </label>
            <label for="tripQRInput" style="font-size:12.5px; color:var(--text-secondary); cursor:pointer;">${t('trip_qr_add')}</label>
          `}
        </div>
        <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">${t('trip_qr_hint')}</div>
        <input type="file" id="tripQRInput" accept="image/*" style="display:none;">
      </div>
      <div class="row" style="justify-content:flex-end;">
        <button onclick="window.app.closeModal()">${t('btn_cancel')}</button>
        <button class="primary" onclick="window.app.renameTrip()">${t('btn_save')}</button>
      </div>
    </div>`;
  }

  if (modal === 'unsynced') {
    const vi = appLang === 'vi';
    const pendList = pendingOps.slice(0, 10).map(op => `<div class="unsynced-item" style="font-size:13.5px;">${escapeHtml(describeOp(op))}</div>`).join('');
    const pendMore = pendingOps.length > 10 ? `<div style="font-size:12px; color:var(--text-muted); padding-top:6px;">+${pendingOps.length - 10} ${vi ? 'thay đổi khác' : 'more'}</div>` : '';
    const pendBlock = pendingOps.length > 0 ? `
      <div style="margin-bottom:16px;">
        <div style="font-size:11px; color:var(--text-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:4px;">${vi ? 'Đang chờ gửi lên' : 'Waiting to be sent'} (${pendingOps.length})</div>
        ${pendList}${pendMore}
        <button class="primary" style="width:100%; margin-top:10px;" onclick="window.app.retryPendingNow()">${vi ? 'Gửi lại ngay' : 'Send now'}</button>
      </div>` : '';
    const failBlock = failedOps.length > 0 ? `
      <div>
        <div style="font-size:11px; color:var(--danger); font-weight:600; text-transform:uppercase; letter-spacing:0.08em; margin-bottom:4px;">${vi ? 'Chưa lưu được' : 'Not saved'} (${failedOps.length})</div>
        ${failedOps.map(f => `
          <div class="unsynced-item">
            <div style="font-size:13.5px; font-weight:600;">${escapeHtml(describeOp(f.op))}</div>
            <div style="font-size:12px; color:var(--text-muted); margin:2px 0 8px;">${vi ? 'Lý do' : 'Reason'}: ${escapeHtml(f.error || '—')}${f.retryable ? '' : (vi ? ' · không thể thêm lại (ảnh QR), hãy chọn lại ảnh' : ' · cannot re-add (QR image), pick the image again')}</div>
            <div class="row" style="gap:8px;">
              ${f.retryable ? `<button class="primary" style="padding:6px 12px; font-size:12.5px;" onclick="window.app.retryFailedOp('${f.id}')">${vi ? 'Thêm lại' : 'Add again'}</button>` : ''}
              <button style="padding:6px 12px; font-size:12.5px;" onclick="window.app.discardFailedOp('${f.id}')">${vi ? 'Bỏ' : 'Discard'}</button>
            </div>
          </div>`).join('')}
      </div>` : '';
    const emptyBlock = (pendingOps.length === 0 && failedOps.length === 0)
      ? `<p style="color:var(--text-secondary); font-size:14px; margin:8px 0 4px;">${vi ? 'Tất cả thay đổi đã được đồng bộ ✓' : 'Everything is synced ✓'}</p>` : '';
    overlay.innerHTML = `<div class="modal" style="max-width:420px; max-height:85vh; overflow:auto;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
        <h2 style="margin:0;">${vi ? 'Thay đổi chưa đồng bộ' : 'Unsynced changes'}</h2>
        <button class="icon-btn" onclick="window.app.closeModal()" aria-label="${t('aria_close')}">✕</button>
      </div>
      ${pendBlock}${failBlock}${emptyBlock}
    </div>`;
  }

  if (modal === 'accountSwitch') {
    overlay.innerHTML = `<div class="modal" style="max-width:360px;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <h2 style="margin:0;">${t('account_title')}</h2>
        <button class="icon-btn" onclick="window.app.closeModal()" aria-label="${t('aria_close')}">✕</button>
      </div>
      <div class="row" style="gap:12px; flex-wrap:nowrap; margin-bottom:16px;">
        <div class="avatar-lg">${escapeHtml(workspaceInitial(WORKSPACE_ID))}</div>
        <div style="min-width:0;">
          <div style="font-size:11px; color:var(--text-muted); font-weight:600; text-transform:uppercase; letter-spacing:0.08em;">${t('account_current')}</div>
          <div style="font-size:16px; font-weight:600; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${escapeHtml(WORKSPACE_ID)}</div>
        </div>
      </div>
      <div class="field">
        <label>${t('account_switch_label')}</label>
        <input id="accountSwitchInput" placeholder="${t('account_switch_placeholder')}" autocomplete="off" autocapitalize="off" spellcheck="false">
        <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">${t('account_switch_hint')}</div>
      </div>
      <div class="row" style="justify-content:flex-end;">
        <button class="primary" id="accountSwitchBtn" onclick="window.app.confirmAccountSwitch()">${t('account_switch_btn')}</button>
      </div>
    </div>`;
  }

  if (modal === 'viewTripQR') {
    overlay.innerHTML = `<div class="modal" style="max-width:340px; text-align:center;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <h2 style="margin:0;">${t('view_qr_btn')}</h2>
        <button class="icon-btn" onclick="window.app.closeModal()" aria-label="${t('aria_close')}">✕</button>
      </div>
      ${viewTripQRLoading ? `<p class="empty">${t('loading_text')}</p>` :
        (viewTripQRDataUrl && isValidReceiptUrl(viewTripQRDataUrl) ? `
        <img src="${escapeHtml(viewTripQRDataUrl)}" style="width:100%; max-width:260px; aspect-ratio:1; object-fit:contain; border-radius:var(--radius); border:1px solid var(--border); background:#fff;">
      ` : `<p class="empty">${t('trip_qr_missing')}</p>`)}
    </div>`;
  }

  if (modal === 'editMember') {
    overlay.innerHTML = `<div class="modal">
      <h2>${t('edit_member_title')}</h2>
      <div class="field">
        <label>${t('member_rename_label')}</label>
        <input id="editMemberInput" value="${escapeHtml(editMemberDraft.newName)}">
        <div style="font-size:12px; color:var(--text-muted); margin-top:6px;">
          ${t('member_rename_note_prefix')} <strong>${escapeHtml(editMemberDraft.oldName)}</strong> ${t('member_rename_note_suffix')}
        </div>
      </div>
      <div class="row" style="justify-content:flex-end;">
        <button onclick="window.app.closeModal()">${t('btn_cancel')}</button>
        <button class="primary" onclick="window.app.renameMember()">${t('btn_save')}</button>
      </div>
    </div>`;
  }

  if (modal === 'addExpense') {
    const trip = getDraftTrip();
    const isEditing = !!expDraft.id;
    const currencyChoices = getTripCurrencyList(trip).map(c => c.code);
    if (expDraft.currency && !currencyChoices.includes(expDraft.currency)) currencyChoices.push(expDraft.currency); // giao dịch cũ dùng mã không còn khai báo
    const hasForeign = currencyChoices.length > 0;
    const isForeign = !!expDraft.currency;
    const draftRate = getDraftRate(trip);
    // 3 tab kiểu Tricount: Chi tiêu / Góp quỹ / Thanh toán - suy ra từ category
    // hiện tại của expDraft (fund/payment là 2 loại đặc biệt, còn lại đều là "Chi tiêu").
    const currentTab = expDraft.category === CATEGORY_FUND ? CATEGORY_FUND : expDraft.category === CATEGORY_PAYMENT ? CATEGORY_PAYMENT : 'expense';
    const expenseOnlyCategories = CATEGORIES.filter(c => c.id !== CATEGORY_FUND && c.id !== CATEGORY_PAYMENT);
    overlay.innerHTML = `<div class="modal">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <h2 style="margin:0;">${expDraft && expDraft.id ? t('edit_expense_title') : t('add_expense_title')}</h2>
        <button type="button" class="icon-btn" onclick="window.app.closeModal()" aria-label="${t('aria_close')}" style="margin:-4px -4px 0 0;">✕</button>
      </div>
      <div class="field">
        <div class="row" style="background:var(--surface-2); border-radius:999px; padding:3px; gap:2px;">
          <button type="button" data-set-expense-tab="expense" style="flex:1; border:none; border-radius:999px; padding:8px 6px; font-size:12.5px; font-weight:600; cursor:pointer; ${currentTab === CATEGORY_EXPENSE_TAB ? 'background:var(--surface); box-shadow:0 2px 6px rgba(26,26,46,0.18); color:var(--accent-text); animation:tab-pop 0.15s ease-out;' : 'background:none; color:var(--text-secondary);'}">${t('tab_expense')}</button>
          <button type="button" data-set-expense-tab="fund" style="flex:1; border:none; border-radius:999px; padding:8px 6px; font-size:12.5px; font-weight:600; cursor:pointer; ${currentTab === CATEGORY_FUND ? 'background:var(--surface); box-shadow:0 2px 6px rgba(26,26,46,0.18); color:var(--accent-text); animation:tab-pop 0.15s ease-out;' : 'background:none; color:var(--text-secondary);'}">${t('tab_fund')}</button>
          <button type="button" data-set-expense-tab="payment" style="flex:1; border:none; border-radius:999px; padding:8px 6px; font-size:12.5px; font-weight:600; cursor:pointer; ${currentTab === CATEGORY_PAYMENT ? 'background:var(--surface); box-shadow:0 2px 6px rgba(26,26,46,0.18); color:var(--accent-text); animation:tab-pop 0.15s ease-out;' : 'background:none; color:var(--text-secondary);'}">${t('tab_payment')}</button>
        </div>
      </div>
      ${renderMoveTripField(trip)}
      <div class="row" style="gap:8px;">
        <div class="field" style="flex:${currentTab === CATEGORY_EXPENSE_TAB ? '1.1' : '1'};">
          <label>${formIconUser()} ${t('paid_by_label')}</label>
          <select id="paidBySelect">
            ${expDraft.paidBy ? '' : `<option value="" selected disabled>${t('move_pick_payer')}</option>`}
            ${trip.members.map(m => `<option value="${escapeHtml(m)}" ${m === expDraft.paidBy ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}
            <option value="${CASH_FUND_NAME}" ${expDraft.paidBy === CASH_FUND_NAME ? 'selected' : ''}>${t('cash_fund_payer_option')}</option>
          </select>
        </div>
        ${currentTab === CATEGORY_EXPENSE_TAB ? `
        <div class="field" style="flex:1;">
          <label>${formIconTag()} ${t('cat_label')}</label>
          <select id="categorySelect">
            ${expenseOnlyCategories.map(c => `<option value="${c.id}" ${c.id === expDraft.category ? 'selected' : ''}>${c.icon} ${escapeHtml(categoryLabel(c.id))}</option>`).join('')}
          </select>
        </div>` : ''}
      </div>
      ${hasForeign ? `
      <div class="field">
        <label>${t('currency_label')}</label>
        <div class="row">
          <span class="pill ${!isForeign ? 'active' : ''}" data-set-currency="">${trip.homeCurrency || 'VND'}</span>
          ${currencyChoices.map(c => `<span class="pill ${expDraft.currency === c ? 'active' : ''}" data-set-currency="${escapeHtml(c)}">${escapeHtml(c)} (${escapeHtml(currencySymbol(c))})</span>`).join('')}
        </div>
      </div>` : ''}
      <div class="field">
        <div class="label-row">
          <label>${formIconMoney()} ${t('amount_label')} ${isForeign ? `<span style="color:var(--text-muted); font-weight:400;">${t('amount_hint_unit_prefix')} ${escapeHtml(expDraft.currency)})</span>` : ''}</label>
          <span class="expr-result ${exprResultInfo(expDraft.amountInputRaw, splitDecimalsFor(expDraft.currency, trip.homeCurrency)).cls}" id="amountExpr">${escapeHtml(exprResultInfo(expDraft.amountInputRaw, splitDecimalsFor(expDraft.currency, trip.homeCurrency)).text)}</span>
        </div>
        <div style="position:relative;">
          <input id="amountInput" type="text" inputmode="${hasPrecisePointer() ? 'decimal' : 'none'}" ${hasPrecisePointer() ? '' : 'readonly'} placeholder="${isForeign ? t('amount_placeholder_foreign') : t('amount_placeholder_vnd')}" value="${escapeHtml(formatExprDisplay(expDraft.amountInputRaw))}" class="amount-input-large" style="caret-color:var(--accent); cursor:${hasPrecisePointer() ? 'text' : 'pointer'}; padding-right:${expDraft.amount ? '92px' : '12px'}; ${expDraft.amount ? '' : 'border-color:var(--accent); background:var(--accent-bg);'}">
          <span style="position:absolute; top:50%; right:12px; transform:translateY(-50%); font-size:13px; font-weight:500; color:var(--text-muted); pointer-events:none; white-space:nowrap;" id="amountPreview">${expDraft.amount ? '≈' + fmtHome(isForeign ? parseFloat(expDraft.amount) * draftRate : parseFloat(expDraft.amount), trip.homeCurrency) : ''}</span>
        </div>
        ${isForeign ? renderRateRow(trip) : ''}
        ${amountKeypadOpen ? amountKeypadHtml() : ''}
      </div>
      <div class="field">
        <label>${formIconNote()} ${t('desc_label')}</label>
        <div class="row" style="gap:8px; align-items:flex-start;">
          <textarea id="descInput" class="desc-input" rows="1" enterkeyhint="done" placeholder="${t('desc_placeholder')}" style="flex:1;">${escapeHtml(expDraft.desc)}</textarea>
          ${expDraft.receiptPreview ? `
            <div style="position:relative; width:40px; height:40px; flex-shrink:0;">
              <img id="receiptThumb" src="${isValidReceiptUrl(expDraft.receiptPreview) ? escapeHtml(expDraft.receiptPreview) : ''}" style="width:40px; height:40px; object-fit:cover; border-radius:var(--radius-sm); border:1px solid var(--border); cursor:pointer; display:block;">
              <button type="button" id="removeReceiptBtn" aria-label="${t('remove_receipt_aria')}" style="position:absolute; top:-6px; right:-6px; width:18px; height:18px; border-radius:50%; background:var(--danger); color:#fff; border:none; font-size:10px; line-height:1; cursor:pointer;">✕</button>
            </div>
          ` : `
            <label for="receiptInput" title="${t('add_receipt_btn')}" style="display:flex; align-items:center; justify-content:center; width:40px; height:40px; flex-shrink:0; border:1px dashed var(--border-strong); border-radius:var(--radius-sm); cursor:pointer; font-size:17px;">
              📷
            </label>
          `}
        </div>
        <input type="file" id="receiptInput" accept="image/*" style="display:none;">
      </div>
      ${currentTab === CATEGORY_EXPENSE_TAB ? `
      <div class="field">
        <div class="row" style="justify-content:space-between; align-items:baseline; margin-bottom:6px;">
          <label style="margin:0;">${t('split_label')}</label>
          <span data-action="toggleSelectAllSplit" style="font-size:12px; font-weight:600; color:var(--accent-text); cursor:pointer; text-decoration:underline; text-underline-offset:2px;">
            ${trip.members.length > 0 && trip.members.every(m => expDraft.splitWith.includes(m)) ? t('deselect_all_btn') : t('select_all_btn')}
          </span>
        </div>
        <div class="row">
          ${trip.members.map(m => `<span class="pill ${expDraft.splitWith.includes(m) ? 'active' : ''}" data-toggle-member="${escapeHtml(m)}">${escapeHtml(m)}</span>`).join('')}
        </div>
        <div class="split-mode" role="tablist">
          <button type="button" class="${expDraft.splitMode !== 'custom' ? 'active' : ''}" data-split-mode="equal">${t('split_mode_equal')}</button>
          <button type="button" class="${expDraft.splitMode === 'custom' ? 'active' : ''}" data-split-mode="custom">${t('split_mode_custom')}</button>
        </div>
        ${expDraft.splitMode === 'custom' ? renderCustomSplitRows(trip) : ''}
      </div>` : currentTab === CATEGORY_FUND ? `
      <div style="font-size:12px; color:var(--text-muted); margin:-6px 0 14px;">
        ${t('fund_contribution_note')}
      </div>` : `
      <div class="field">
        <label>${t('payment_recipient_label')} <span style="color:var(--danger); font-size:11px;">${t('payment_recipient_hint')}</span></label>
        <div class="row">
          ${trip.members.map(m => m === expDraft.paidBy ? '' : `<span class="pill ${expDraft.splitWith.includes(m) ? 'active' : ''}" data-toggle-member="${escapeHtml(m)}">${escapeHtml(m)}</span>`).join('')}
        </div>
        <div style="font-size:11.5px; color:var(--text-muted); margin-top:6px;">${t('payment_note')}</div>
      </div>`}
      <div class="row" style="gap:6px; margin:10px 0 4px;">
        <input id="dateInput" type="date" value="${escapeHtml(expDraft.date)}" class="datetime-input-compact" style="flex:1.3;">
        <input id="timeInput" type="time" value="${escapeHtml(expDraft.time)}" class="datetime-input-compact" style="flex:1;">
      </div>
      <div class="row" style="justify-content:flex-end; margin-top: 8px;">
        <button onclick="window.app.closeModal()">${t('btn_cancel')}</button>
        <button class="primary" onclick="window.app.submitExpense()">${expDraft && expDraft.id ? t('save_changes_btn') : t('save_expense_btn')}</button>
      </div>
    </div>`;
  }

  document.body.appendChild(overlay);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) window.app.closeModal(); });
  bindExtraCurrencyEditor(overlay);

  if (modal === 'accountSwitch') {
    const accInp = document.getElementById('accountSwitchInput');
    if (accInp) {
      accInp.addEventListener('keydown', e => { if (e.key === 'Enter') window.app.confirmAccountSwitch(); });
      accInp.focus();
    }
  }

  if (modal === 'newTrip') {
    const inp = document.getElementById('newTripInput');
    inp.addEventListener('input', e => newTripName = e.target.value);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') window.app.createTrip(); });
    inp.focus();

    const useForeignCb = document.getElementById('useForeignCheckbox');
    if (useForeignCb) useForeignCb.addEventListener('change', e => { newTripUseForeign = e.target.checked; renderModal(); });
    const curSelect = document.getElementById('newTripCurrencySelect');
    if (curSelect) curSelect.addEventListener('change', e => { newTripCurrency = e.target.value; renderModal(); });
    const rateInput = document.getElementById('newTripRateInput');
    if (rateInput) rateInput.addEventListener('input', e => newTripRate = e.target.value);
    const customCurInput = document.getElementById('newTripCustomCurrencyInput');
    if (customCurInput) {
      customCurInput.addEventListener('input', e => {
        newTripCustomCurrency = e.target.value.trim().toUpperCase();
        const labelEl = rateInput && rateInput.closest('.field').querySelector('label');
        if (labelEl) labelEl.innerHTML = `1 ${escapeHtml(newTripCustomCurrency || '?')} = ? ${escapeHtml(newTripHomeCurrency || 'VND')}`;
      });
      customCurInput.focus();
    }
    const homeSelNew = document.getElementById('newTripHomeCurrencySelect');
    if (homeSelNew) homeSelNew.addEventListener('change', e => { newTripHomeCurrency = e.target.value; renderModal(); });
  }
  if (modal === 'renameTrip') {
    const inp = document.getElementById('renameTripInput');
    inp.addEventListener('input', e => renameTripDraft = e.target.value);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') window.app.renameTrip(); });
    inp.focus();

    const useForeignCb2 = document.getElementById('useForeignCheckbox2');
    if (useForeignCb2) useForeignCb2.addEventListener('change', e => { renameTripUseForeign = e.target.checked; renderModal(); });
    const curSelect2 = document.getElementById('renameTripCurrencySelect');
    if (curSelect2) curSelect2.addEventListener('change', e => { renameTripCurrency = e.target.value; renderModal(); });
    const homeSelRename = document.getElementById('renameTripHomeCurrencySelect');
    if (homeSelRename) homeSelRename.addEventListener('change', e => { renameTripHomeCurrency = e.target.value; renderModal(); });
    const rateInput2 = document.getElementById('renameTripRateInput');
    if (rateInput2) rateInput2.addEventListener('input', e => renameTripRate = e.target.value);
    const customCurInput2 = document.getElementById('renameTripCustomCurrencyInput');
    if (customCurInput2) {
      customCurInput2.addEventListener('input', e => {
        renameTripCustomCurrency = e.target.value.trim().toUpperCase();
        const labelEl = rateInput2 && rateInput2.closest('.field').querySelector('label');
        if (labelEl) labelEl.innerHTML = `1 ${escapeHtml(renameTripCustomCurrency || '?')} = ? ${escapeHtml(renameTripHomeCurrency || 'VND')}`;
      });
      customCurInput2.focus();
    }

    const tripQRInput = document.getElementById('tripQRInput');
    if (tripQRInput) {
      tripQRInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          const dataUrl = await compressQRImage(file);
          renameTripQRPreview = dataUrl;
          renameTripQRData = dataUrl.split(',')[1] || '';
          renameTripQRMime = 'image/png';
          renameTripRemoveQR = false;
          renderModal();
        } catch (err) {
          console.warn('[TripQR] compress failed:', err);
          showToast(t('receipt_error'));
        }
      });
    }
    const removeTripQRBtn = document.getElementById('removeTripQRBtn');
    if (removeTripQRBtn) {
      removeTripQRBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        renameTripQRPreview = null;
        renameTripQRData = null;
        renameTripQRMime = null;
        renameTripRemoveQR = true;
        renderModal();
      });
    }
  }
  if (modal === 'editMember') {
    const inp = document.getElementById('editMemberInput');
    inp.addEventListener('input', e => editMemberDraft.newName = e.target.value);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') window.app.renameMember(); });
    inp.focus();
    inp.select();
  }
  if (modal === 'addExpense') {
    const trip = getDraftTrip();
    const moveSel = document.getElementById('moveTripSelect');
    if (moveSel) moveSel.addEventListener('change', e => { applyDraftTripMove(e.target.value); renderModal(); });
    document.getElementById('paidBySelect').addEventListener('change', e => {
      expDraft.paidBy = e.target.value;
      // Nếu người vừa chọn làm "Ai trả" đang có trong danh sách "Người nhận" đã
      // chọn trước đó (từ lúc paidBy còn là người khác), phải bỏ chọn luôn -
      // không thể vừa là người trả vừa là người nhận trong cùng 1 thanh toán.
      expDraft.splitWith = expDraft.splitWith.filter(m => m !== expDraft.paidBy);
      // Cần render lại ngay vì danh sách "Người nhận" (tab Thanh toán) loại trừ
      // đúng người đang được chọn ở "Ai trả" - nếu không render lại, danh sách
      // vẫn hiện theo người trả CŨ cho tới khi người dùng bấm vào 1 pill khác.
      renderModal();
    });
    document.getElementById('dateInput').addEventListener('input', e => expDraft.date = e.target.value);
    document.getElementById('timeInput').addEventListener('input', e => expDraft.time = e.target.value);

    // Cập nhật tại chỗ (không render lại để không mất focus): placeholder = số tự chia, dòng tổng kết
    function refreshCustomSplitUI() {
      if (expDraft.splitMode !== 'custom') return;
      const st = calcDraftSplit(trip);
      overlay.querySelectorAll('[data-split-input]').forEach(inp => {
        const m = inp.dataset.splitInput;
        if (st.locked[m] === undefined) {
          inp.placeholder = st.total > 0 ? fmtSplitNumber(st.res.values[m] || 0, st.decimals) : '';
          if (document.activeElement !== inp && !inp.readOnly) inp.value = '';
          else if (inp.readOnly) inp.value = '';
        }
      });
      const doneBtn = document.getElementById('keypadDone');
      if (doneBtn && splitKeypadFor) {
        const di = splitDoneInfo((expDraft.splitLocked || {})[splitKeypadFor], st.decimals);
        doneBtn.textContent = di.label || t('keypad_done');
        if (di.err) doneBtn.setAttribute('data-err', '1'); else doneBtn.removeAttribute('data-err');
      }
      overlay.querySelectorAll('[data-split-expr]').forEach(el => {
        const info = exprResultInfo((expDraft.splitLocked || {})[el.dataset.splitExpr], st.decimals);
        el.textContent = info.text; el.className = 'expr-result ' + info.cls;
      });
      const sum = document.getElementById('splitSummary');
      if (sum) { const r = splitSummaryText(trip); sum.textContent = r.text; sum.className = 'split-summary ' + r.cls; }
    }

    function updateAmountFromRaw() {
      const isForeign = !!expDraft.currency;
      const decimals = splitDecimalsFor(expDraft.currency, trip.homeCurrency);
      const typed = exprValue(expDraft.amountInputRaw, decimals);
      expDraft.amount = isNaN(typed) ? '' : String(typed);
      const amtEl = document.getElementById('amountInput');
      if (amtEl) {
        // Biểu thức dài: thu nhỏ chữ và cuộn tới cuối để luôn thấy số đang gõ
        const long = /[+\-*/]/.test(expDraft.amountInputRaw || '');
        amtEl.style.fontSize = long ? '19px' : '';
        amtEl.scrollLeft = amtEl.scrollWidth;
      }
      const exprEl = document.getElementById('amountExpr');
      if (exprEl) { const info = exprResultInfo(expDraft.amountInputRaw, decimals); exprEl.textContent = info.text; exprEl.className = 'expr-result ' + info.cls; }
      const preview = document.getElementById('amountPreview');
      if (preview) {
        if (isNaN(typed) || typed <= 0) {
          preview.textContent = '';
        } else {
          const vnd = isForeign ? typed * getDraftRate(trip) : typed;
          preview.textContent = '≈' + fmtHome(vnd, trip.homeCurrency);
        }
      }
      const requiredCue = document.getElementById('amountInput');
      if (requiredCue) {
        if (expDraft.amount) {
          requiredCue.style.borderColor = '';
          requiredCue.style.background = '';
        } else {
          requiredCue.style.borderColor = 'var(--accent)';
          requiredCue.style.background = 'var(--accent-bg)';
        }
      }
      refreshCustomSplitUI();
    }

    // Thiết bị có chuột/trackpad (laptop/desktop): gõ trực tiếp bằng bàn phím
    // thật như input bình thường, không ép mở bàn phím tùy chỉnh (bất tiện hơn
    // trên máy có sẵn bàn phím vật lý). Thiết bị chỉ có cảm ứng: bấm vào ô sẽ
    // mở bàn phím số tùy chỉnh riêng bên dưới, có nút "000" tiện gõ số tròn.
    const amountInputEl = document.getElementById('amountInput');
    if (amountInputEl) {
      if (hasPrecisePointer()) {
        // QUAN TRỌNG: khi đang gõ trực tiếp bằng bàn phím thật, KHÔNG tự chèn
        // dấu phân cách hàng nghìn vào giữa lúc gõ - vì lần gõ tiếp theo sẽ đọc
        // lại đúng chuỗi đã có dấu chấm đó, hiểu nhầm dấu chấm mình vừa tự thêm
        // thành dấu thập phân (gõ 12000 -> hiện "1.200" rồi gõ "0" tiếp -> đọc
        // nhầm "1.2000" thành số thập phân 1.2 -> ra kết quả sai be bét).
        // Chỉ định dạng đẹp (có dấu phân cách) lúc rời khỏi ô (blur) - an toàn vì
        // lúc đó không còn gõ tiếp gì nữa; lúc bấm vào lại (focus) thì trả về
        // dạng số sạch để gõ tiếp không bị lỗi tương tự.
        amountInputEl.addEventListener('input', e => {
          // Chỉ giữ chữ số, dấu chấm (1 dấu mỗi số) và + - × ÷ - lọc bỏ mọi ký tự khác.
          const raw = sanitizeExprRaw(e.target.value);
          expDraft.amountInputRaw = raw;
          updateAmountFromRaw();
          e.target.style.paddingRight = expDraft.amount ? '92px' : '12px';
        });
        amountInputEl.addEventListener('blur', e => {
          // Rời ô: biểu thức được thay bằng kết quả cho gọn
          expDraft.amountInputRaw = collapseExpr(expDraft.amountInputRaw, splitDecimalsFor(expDraft.currency, trip.homeCurrency));
          updateAmountFromRaw();
          e.target.value = formatExprDisplay(expDraft.amountInputRaw);
        });
        amountInputEl.addEventListener('focus', e => {
          e.target.value = exprRawToSymbols(expDraft.amountInputRaw);
        });
      } else {
        amountInputEl.addEventListener('click', () => {
          if (!amountKeypadOpen) { amountKeypadOpen = true; splitKeypadFor = null; numKeypadFor = null; renderModal(); }
        });
      }
    }
    overlay.querySelectorAll('[data-keypad-key]').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.keypadKey;
        if (numKeypadFor) { // đang nhập ô tỷ giá / số đã đưa / giá mua bằng cùng bàn phím này
          const which = numKeypadFor, fname = numFieldName(which);
          let nraw = expDraft[fname] || '';
          if (key === 'done') {
            if (evalAmountExpr(nraw).error) return;
            nraw = collapseExpr(nraw, 4);
            expDraft[fname] = nraw;
            if (which === 'rate') { expDraft.rate = numVal(nraw) > 0 ? String(numVal(nraw)) : ''; updateAmountFromRaw(); }
            else recalcFromGive();
            numKeypadFor = null; renderModal(); return;
          }
          nraw = key === 'eq' ? collapseExpr(nraw, 4) : applyKeypadKey(nraw, key);
          expDraft[fname] = nraw;
          const el = document.getElementById(which === 'rate' ? 'rateInput' : which === 'give' ? 'rateGiveInput' : 'rateBuyInput');
          if (el) el.value = formatExprDisplay(nraw);
          const doneBtn2 = document.getElementById('keypadDone');
          if (doneBtn2) { const di = splitDoneInfo(nraw, 4); doneBtn2.textContent = di.label || t('keypad_done'); if (di.err) doneBtn2.setAttribute('data-err', '1'); else doneBtn2.removeAttribute('data-err'); }
          if (which === 'rate') { const v = numVal(nraw); expDraft.rate = v > 0 ? String(v) : ''; updateAmountFromRaw(); }
          else { if (giveSel) expDraft.rateGiveCur = giveSel.value; recalcFromGive(); }
          return;
        }
        const target = splitKeypadFor; // null = ô tổng tiền, ngược lại = tên người đang nhập số riêng
        const decimals = splitDecimalsFor(expDraft.currency, trip.homeCurrency);
        let raw = target ? ((expDraft.splitLocked || {})[target] || '') : (expDraft.amountInputRaw || '');
        if (key === 'done') {
          if (evalAmountExpr(raw).error) return; // chia cho 0: phải sửa lại, chưa cho chốt
          raw = collapseExpr(raw, decimals);
          if (target) { if (raw === '') delete expDraft.splitLocked[target]; else expDraft.splitLocked[target] = raw; }
          else { expDraft.amountInputRaw = raw; updateAmountFromRaw(); }
          amountKeypadOpen = false;
          splitKeypadFor = null;
          renderModal();
          return;
        }
        raw = key === 'eq' ? collapseExpr(raw, decimals) : applyKeypadKey(raw, key);
        if (target) {
          if (raw === '') delete expDraft.splitLocked[target]; else expDraft.splitLocked[target] = raw;
          const inp = Array.from(overlay.querySelectorAll('[data-split-input]')).find(x => x.dataset.splitInput === target);
          if (inp) { inp.value = formatExprDisplay(raw); inp.style.fontSize = /[+\-*/]/.test(raw) ? '14px' : ''; inp.scrollLeft = inp.scrollWidth; }
          refreshCustomSplitUI();
          return;
        }
        expDraft.amountInputRaw = raw;
        updateAmountFromRaw();
        const inputEl = document.getElementById('amountInput');
        if (inputEl) {
          inputEl.value = formatExprDisplay(raw);
          // Chừa chỗ bên phải cho badge "≈..." khi có giá trị hợp lệ, tránh đè lên số đang gõ
          inputEl.style.paddingRight = expDraft.amount ? '92px' : '12px';
        }
      });
    });

    // ----- Chia số tiền riêng: chế độ + ô nhập từng người -----
    overlay.querySelectorAll('[data-split-mode]').forEach(el => {
      el.addEventListener('click', () => {
        const mode = el.dataset.splitMode;
        if (expDraft.splitMode === mode) return;
        expDraft.splitMode = mode;
        splitKeypadFor = null;
        // Chưa chọn ai mà chuyển sang chia riêng: mặc định chọn cả nhóm cho đỡ thao tác
        if (mode === 'custom' && expDraft.splitWith.length === 0) expDraft.splitWith = [...trip.members];
        renderModal();
      });
    });
    overlay.querySelectorAll('[data-split-input]').forEach(inp => {
      const m = inp.dataset.splitInput;
      if (hasPrecisePointer()) {
        inp.addEventListener('input', e => {
          const raw = sanitizeExprRaw(e.target.value);
          if (raw === '') delete expDraft.splitLocked[m]; else expDraft.splitLocked[m] = raw;
          refreshCustomSplitUI();
        });
        inp.addEventListener('focus', e => { e.target.value = exprRawToSymbols((expDraft.splitLocked || {})[m] || ''); });
        inp.addEventListener('blur', e => {
          const c = collapseExpr((expDraft.splitLocked || {})[m] || '', splitDecimalsFor(expDraft.currency, trip.homeCurrency));
          if (c === '') delete expDraft.splitLocked[m]; else expDraft.splitLocked[m] = c;
          e.target.value = formatExprDisplay(c);
          refreshCustomSplitUI();
        });
      } else {
        inp.addEventListener('click', () => {
          if (!(parseFloat(expDraft.amount) > 0)) return;
          if (splitKeypadFor !== m || amountKeypadOpen) { splitKeypadFor = m; amountKeypadOpen = false; numKeypadFor = null; renderModal(); }
        });
      }
    });

    // ----- Tỷ giá riêng của giao dịch -----
    const finishRateEdit = () => {
      const v = parseFloat(expDraft.rate);
      if (!(v > 0)) {
        if (expDraft.rate !== '') { showToast(t('toast_rate_invalid')); return; }
        expDraft.rate = '';
      } else if (!isDraftRateCustom(trip)) {
        expDraft.rate = ''; // giống tỷ giá của trip => coi như không chỉnh
      }
      expDraft.rateEdit = false; expDraft.rateGive = ''; expDraft.rateRaw = ''; numKeypadFor = null;
      renderModal();
    };
    const rateEditBtn = overlay.querySelector('[data-rate-edit]');
    if (rateEditBtn) rateEditBtn.addEventListener('click', () => {
      expDraft.rateEdit = true;
      if (!(parseFloat(expDraft.rate) > 0)) expDraft.rate = String(getTripRate(trip, expDraft.currency));
      expDraft.rateRaw = expDraft.rate;
      if (!hasPrecisePointer()) { numKeypadFor = 'rate'; amountKeypadOpen = false; splitKeypadFor = null; }
      renderModal();
      const ri = document.getElementById('rateInput');
      if (ri && hasPrecisePointer()) { ri.focus(); ri.select(); }
    });
    const rateInputEl = document.getElementById('rateInput');
    if (rateInputEl) {
      rateInputEl.addEventListener('input', e => {
        let raw = e.target.value.replace(/,/g, '.').replace(/[^\d.]/g, '');
        const fd = raw.indexOf('.');
        if (fd !== -1) raw = raw.slice(0, fd + 1) + raw.slice(fd + 1).replace(/\./g, '');
        e.target.value = raw;
        expDraft.rate = raw; expDraft.rateRaw = raw;
        updateAmountFromRaw(); // cập nhật "≈" theo tỷ giá đang gõ
      });
      rateInputEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finishRateEdit(); } });
      if (!hasPrecisePointer()) rateInputEl.addEventListener('click', () => { if (numKeypadFor !== 'rate' || amountKeypadOpen || splitKeypadFor) { numKeypadFor = 'rate'; amountKeypadOpen = false; splitKeypadFor = null; renderModal(); } });
    }
    // Tính tỷ giá từ số tiền đã đưa: cập nhật tại chỗ (không render lại để không mất focus)
    const giveInput = document.getElementById('rateGiveInput');
    const giveSel = document.getElementById('rateGiveCur');
    const buyInput = document.getElementById('rateBuyInput');
    const cleanNum = (raw) => {
      raw = raw.replace(/,/g, '.').replace(/[^\d.]/g, ''); // chấp nhận cả dấu phẩy là dấu thập phân
      const fd = raw.indexOf('.');
      return fd !== -1 ? raw.slice(0, fd + 1) + raw.slice(fd + 1).replace(/\./g, '') : raw;
    };
    // Tính lại từ expDraft.rateGive / rateBuy rồi cập nhật dòng gợi ý + ô tỷ giá
    const recalcFromGive = () => {
      const gc = giveSel ? giveSel.value : '';
      if (parseFloat(expDraft.rateBuy) > 0) saveBuyRate(trip, gc, expDraft.rateBuy); // nhớ cho lần đổi sau
      const r = calcRateFromGive(trip, expDraft.rateGive, gc);
      const hintEl = document.getElementById('rateCalcHint');
      if (hintEl) hintEl.textContent = rateCalcHint(trip, expDraft.currency, gc);
      if (r !== null) {
        expDraft.rate = String(r); expDraft.rateRaw = String(r);
        const ri = document.getElementById('rateInput');
        if (ri) ri.value = formatExprDisplay(String(r));
        updateAmountFromRaw();
      }
    };
    if (giveInput && giveSel) {
      if (hasPrecisePointer()) {
        const applyGive = () => {
          const raw = cleanNum(giveInput.value);
          if (raw !== giveInput.value) giveInput.value = raw;
          expDraft.rateGive = raw;
          expDraft.rateGiveCur = giveSel.value;
          if (buyInput) {
            const bv = cleanNum(buyInput.value);
            if (bv !== buyInput.value) buyInput.value = bv;
            expDraft.rateBuy = bv;
          }
          recalcFromGive();
        };
        giveInput.addEventListener('input', applyGive);
        if (buyInput) buyInput.addEventListener('input', applyGive);
        giveInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finishRateEdit(); } });
        if (buyInput) buyInput.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); finishRateEdit(); } });
      } else {
        // Điện thoại: chạm ô thì mở bàn phím số của app
        giveInput.addEventListener('click', () => { if (numKeypadFor !== 'give' || amountKeypadOpen || splitKeypadFor) { numKeypadFor = 'give'; amountKeypadOpen = false; splitKeypadFor = null; renderModal(); } });
        if (buyInput) buyInput.addEventListener('click', () => { if (numKeypadFor !== 'buy' || amountKeypadOpen || splitKeypadFor) { numKeypadFor = 'buy'; amountKeypadOpen = false; splitKeypadFor = null; renderModal(); } });
      }
      // Đổi đơn vị "đã đưa": dựng lại để hiện/ẩn ô giá mua và nạp giá mua đã nhớ của đơn vị đó
      giveSel.addEventListener('change', () => {
        expDraft.rateGiveCur = giveSel.value;
        expDraft.rateBuy = giveSel.value === (trip.homeCurrency || 'VND') ? '' : loadBuyRate(trip, giveSel.value);
        if (numKeypadFor === 'buy' && !expDraft.rateBuy && giveSel.value === (trip.homeCurrency || 'VND')) numKeypadFor = 'give';
        renderModal();
      });
    }
    const rateOkBtn = overlay.querySelector('[data-rate-ok]');
    if (rateOkBtn) rateOkBtn.addEventListener('click', finishRateEdit);
    const rateResetBtn = overlay.querySelector('[data-rate-reset]');
    if (rateResetBtn) rateResetBtn.addEventListener('click', () => { expDraft.rate = ''; expDraft.rateRaw = ''; expDraft.rateEdit = false; numKeypadFor = null; renderModal(); });

    overlay.querySelectorAll('[data-set-currency]').forEach(el => {
      el.addEventListener('click', () => {
        if (expDraft.currency !== el.dataset.setCurrency) { expDraft.splitLocked = {}; splitKeypadFor = null; expDraft.rate = ''; expDraft.rateRaw = ''; expDraft.rateEdit = false; numKeypadFor = null; }
        expDraft.currency = el.dataset.setCurrency;
        renderModal();
      });
    });

    // Ô mô tả: mặc định 1 dòng, gõ dài thì tự cao thêm (tối đa ~5 dòng rồi mới cuộn).
    // Vẫn là 1 đoạn liền: Enter không xuống dòng, ký tự xuống dòng khi dán được đổi thành dấu cách.
    const descEl = document.getElementById('descInput');
    const fitDesc = () => {
      descEl.style.height = 'auto';
      const maxH = 5 * 22.4 + 20; // ~5 dòng (16px x 1.4) + padding
      descEl.style.height = Math.min(descEl.scrollHeight, maxH) + 'px';
      descEl.style.overflowY = descEl.scrollHeight > maxH ? 'auto' : 'hidden';
    };
    descEl.addEventListener('input', e => {
      if (/[\r\n]/.test(e.target.value)) e.target.value = e.target.value.replace(/\s*[\r\n]+\s*/g, ' ');
      expDraft.desc = e.target.value;
      fitDesc();
    });
    descEl.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); descEl.blur(); } });
    fitDesc();
    const categorySelect = document.getElementById('categorySelect');
    if (categorySelect) categorySelect.addEventListener('change', e => { expDraft.category = e.target.value; renderModal(); });
    overlay.querySelectorAll('[data-set-expense-tab]').forEach(el => {
      el.addEventListener('click', () => {
        const tab = el.dataset.setExpenseTab;
        if (tab === CATEGORY_FUND) {
          expDraft.category = CATEGORY_FUND;
        } else if (tab === CATEGORY_PAYMENT) {
          expDraft.category = CATEGORY_PAYMENT;
        } else if (expDraft.category === CATEGORY_FUND || expDraft.category === CATEGORY_PAYMENT) {
          // Chuyển từ Góp quỹ/Thanh toán về Chi tiêu thường - reset về category mặc định
          expDraft.category = '';
        }
        renderModal();
      });
    });
    overlay.querySelectorAll('[data-toggle-member]').forEach(el => {
      el.addEventListener('click', () => {
        const m = el.dataset.toggleMember;
        if (expDraft.splitWith.includes(m)) {
          expDraft.splitWith = expDraft.splitWith.filter(x => x !== m);
          if (expDraft.splitLocked) delete expDraft.splitLocked[m];
          if (splitKeypadFor === m) splitKeypadFor = null;
        } else expDraft.splitWith.push(m);
        renderModal();
      });
    });
    const selectAllBtn = overlay.querySelector('[data-action="toggleSelectAllSplit"]');
    if (selectAllBtn) {
      selectAllBtn.addEventListener('click', () => {
        const allSelected = trip.members.length > 0 && trip.members.every(m => expDraft.splitWith.includes(m));
        expDraft.splitWith = allSelected ? [] : [...trip.members];
        if (allSelected) { expDraft.splitLocked = {}; splitKeypadFor = null; }
        renderModal();
      });
    }

    const receiptInput = document.getElementById('receiptInput');
    if (receiptInput) {
      receiptInput.addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (!file) return;
        try {
          const dataUrl = await compressReceiptImage(file);
          expDraft.receiptPreview = dataUrl;
          expDraft.receiptData = dataUrl.split(',')[1] || '';
          expDraft.receiptMime = 'image/jpeg';
          expDraft.removeReceipt = false;
          renderModal();
        } catch (err) {
          console.warn('[Receipt] compress failed:', err);
          showToast(t('receipt_error'));
        }
      });
    }
    const removeReceiptBtn = document.getElementById('removeReceiptBtn');
    if (removeReceiptBtn) {
      removeReceiptBtn.addEventListener('click', (ev) => {
        ev.stopPropagation();
        expDraft.receiptPreview = null;
        expDraft.receiptData = null;
        expDraft.receiptMime = null;
        expDraft.removeReceipt = true;
        renderModal();
      });
    }
    const receiptThumb = document.getElementById('receiptThumb');
    if (receiptThumb) {
      receiptThumb.addEventListener('click', () => window.app.viewReceipt(expDraft.receiptPreview));
    }
  }
}

window.app = {
  retry() { isLoading = true; render(); refreshData(true); },

  scrollToSettlement() {
    const el = document.getElementById('settlementCard');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  },

  // ===== Bottom navigation bar (kiểu Money Lover) =====
  navGoToTrip() {
    if (lastRealTripId) {
      activeTripId = lastRealTripId;
      expenseFilter = { person: '', splitMember: '', category: '', dateFrom: '', dateTo: '', datePreset: 'all' };
      expensePage = 1;
      render();
    } else {
      showToast(appLang === 'vi' ? 'Chưa có trip nào' : 'No trip yet');
    }
  },

  navGoToWorkspace() {
    activeTripId = 'WORKSPACE';
    render();
  },

  navGoToHistory() {
    activeTripId = 'HISTORY';
    render();
  },

  navGoToSettlement() {
    // Nếu trang hiện tại không có card settlement (vd đang ở tab Lịch sử), chuyển
    // về trip gần nhất (hoặc All Trips) trước rồi mới cuộn tới.
    if (!document.getElementById('settlementCard')) {
      activeTripId = lastRealTripId || 'WORKSPACE';
      render();
    }
    window.app.scrollToSettlement();
  },

  navQuickAddExpense() {
    if (!lastRealTripId) {
      showToast(appLang === 'vi' ? 'Chưa có trip nào, tạo trip trước đã' : 'No trip yet, create one first');
      return;
    }
    if (activeTripId !== lastRealTripId) {
      activeTripId = lastRealTripId;
      expenseFilter = { person: '', splitMember: '', category: '', dateFrom: '', dateTo: '', datePreset: 'all' };
      expensePage = 1;
    }
    handleAction({ currentTarget: { dataset: { action: 'openAddExpense' } } });
  },

  openExportMenu(scope) {
    const existing = document.getElementById('exportMenuOverlay');
    if (existing) existing.remove();

    const itemStyle = 'width:100%; display:flex; align-items:center; justify-content:flex-start; gap:10px; margin-bottom:8px; font-size:14px;';
    const overlay = document.createElement('div');
    overlay.id = 'exportMenuOverlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `<div class="modal" style="max-width:340px;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:14px;">
        <h2 style="margin:0;">${t('export_share_label')}</h2>
        <button class="icon-btn" onclick="this.closest('.modal-overlay').remove()" aria-label="${t('aria_close')}">✕</button>
      </div>
      <button style="${itemStyle}" onclick="window.app.runExportMenuItem('sheets','${scope}')">${sheetsIconSvg()}<span>${t('export_sheets_aria')}</span></button>
      <button style="${itemStyle}" onclick="window.app.runExportMenuItem('image','${scope}')">🖼️<span>${t('export_image_aria')}</span></button>
      <button style="${itemStyle}" onclick="window.app.runExportMenuItem('csv','${scope}')">⬇️<span>${t('export_csv_aria')}</span></button>
      <button style="${itemStyle} margin-bottom:0;" onclick="window.app.runExportMenuItem('copy','${scope}')">📋<span>${t('settlement_copy')}</span></button>
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
  },

  runExportMenuItem(kind, scope) {
    const overlay = document.getElementById('exportMenuOverlay');
    if (overlay) overlay.remove();
    const actionMap = {
      trip: { sheets: 'exportToSheetTrip', image: 'exportImage', csv: 'exportCsv', copy: 'copySummary' },
      workspace: { sheets: 'exportToSheetWorkspace', image: 'exportWorkspaceImage', csv: 'exportWorkspaceCsv', copy: 'copyWorkspaceSummary' },
    };
    const action = actionMap[scope] && actionMap[scope][kind];
    if (!action) return;
    handleAction({ currentTarget: { dataset: { action } } });
  },

  openLastSheetExport() {
    if (lastSheetExportUrl) window.open(lastSheetExportUrl, '_blank');
  },

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  viewReceipt(url) {
    if (!url || !isValidReceiptUrl(url)) { showToast(t('invalid_receipt_url')); return; }
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.style.cssText = 'display:flex; align-items:center; justify-content:center; padding:24px; z-index:9999;';
    overlay.innerHTML = `
      <div style="position:relative; max-width:92vw; max-height:92vh;">
        <img src="${escapeHtml(url)}" style="max-width:92vw; max-height:92vh; border-radius:var(--radius); display:block; box-shadow:var(--shadow-modal);">
        <button aria-label="${t('aria_close')}" style="position:absolute; top:-14px; right:-14px; width:32px; height:32px; border-radius:50%; background:var(--surface); border:1px solid var(--border); font-size:16px; cursor:pointer;" onclick="this.closest('.modal-overlay').remove()">✕</button>
      </div>`;
    overlay.addEventListener('click', (e) => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
  },

  restoreExpense(payloadJson) {
    let fd;
    try { fd = JSON.parse(payloadJson); } catch (err) { return; }
    if (!fd || !fd.expense_id) return;
    if (rawExpenses.some(e => e.expense_id === fd.expense_id)) {
      showToast(t('restore_already_exists'));
      return;
    }
    if (!rawTrips.some(tr => tr.trip_id === fd.trip_id)) {
      showToast(t('restore_need_trip_first'));
      return;
    }
    withSaving(
      () => { rawExpenses.push({ ...fd }); },
      () => apiPost({ action: 'restoreExpense', trip_id: fd.trip_id, full_data: fd })
    );
  },

  restoreTrip(payloadJson) {
    let fd;
    try { fd = JSON.parse(payloadJson); } catch (err) { return; }
    if (!fd || !fd.trip || !fd.trip.trip_id) return;
    if (rawTrips.some(tr => tr.trip_id === fd.trip.trip_id)) {
      showToast(t('restore_already_exists'));
      return;
    }
    withSaving(
      () => {
        rawTrips.push({ ...fd.trip });
        (fd.expenses || []).forEach(ex => {
          if (!rawExpenses.some(e => e.expense_id === ex.expense_id)) rawExpenses.push({ ...ex });
        });
      },
      () => apiPost({ action: 'restoreTrip', trip_id: fd.trip.trip_id, full_data: fd })
    );
  },

  async manualRefresh() { await syncNow('button'); },

  // Nút Reload app (giữ lại để dùng thủ công): hỏi service worker kiểm tra bản mới ngay (chờ tối đa 3 giây,
  // mất mạng thì bỏ qua) rồi tải lại. Bản mới đã nằm trong bộ nhớ nên tải lại là dùng được ngay.
  async hardReloadApp() {
    showToast(appLang === 'vi' ? 'Đang tải lại...' : 'Reloading...');
    try {
      const ctrl = ('serviceWorker' in navigator) && navigator.serviceWorker.controller;
      if (ctrl) {
        await new Promise((resolve) => {
          const done = () => { navigator.serviceWorker.removeEventListener('message', on); clearTimeout(tm); resolve(); };
          const on = (e) => { if (e.data && e.data.type === 'LATEST_BUILD') done(); };
          const tm = setTimeout(done, 3000);
          navigator.serviceWorker.addEventListener('message', on);
          ctrl.postMessage({ type: 'CHECK_UPDATE' });
        });
      }
    } catch (e) { /* bỏ qua */ }
    reloadPage();
  },

  openHelp() {
    const overlay = document.createElement('div');
    overlay.id = 'helpOverlay';
    overlay.className = 'modal-overlay';
    const groupIds = ['g1', 'g2', 'g3', 'g4', 'g5'];
    const groupsHtml = groupIds.map((g, i) => `
      <div style="${i > 0 ? 'margin-top:10px; padding-top:10px; border-top:1px solid var(--border);' : ''}">
        <p style="font-weight:600; margin:0 0 6px; font-size:13.5px;">${t('help_' + g + '_title')}</p>
        <ul style="margin:0; padding-left:18px; color:var(--text-secondary); font-size:13px; line-height:1.55;">
          ${t('help_' + g + '_body').replace(/\{\{ICON_SHARE\}\}/g, helpIconShare()).replace(/\{\{ICON_SYNC\}\}/g, helpIconSync())}
        </ul>
      </div>
    `).join('');

    overlay.innerHTML = `<div class="modal" style="max-width:480px;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
        <h2 style="margin:0;">${t('help_title')}</h2>
        <button class="icon-btn" onclick="window.app.closeHelp()" aria-label="${t('aria_close')}">✕</button>
      </div>

      ${groupsHtml}

      <div style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
        <p style="font-weight:600; margin-bottom:4px; font-size:13.5px;">${t('help_reload_title')}</p>
        <p style="margin:0; font-size:13px; color:var(--text-secondary);">${t('help_reload_body')}</p>
      </div>

      <div style="margin-top:14px; padding-top:14px; border-top:1px solid var(--border);">
        <p style="font-weight:600; margin-bottom:4px; font-size:13.5px;">${t('help_feedback_title')}</p>
        <p style="margin:0; font-size:13px; color:var(--text-secondary);">
          ${t('help_feedback_body')} <a href="mailto:bryanindata@gmail.com" style="color:var(--accent-text); font-weight:600;">bryanindata@gmail.com</a>
        </p>
      </div>

      <div class="row" style="justify-content:flex-end; margin-top:14px;">
        <button class="primary" onclick="window.app.closeHelp()">${t('help_got_it')}</button>
      </div>
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) window.app.closeHelp(); });
  },

  closeHelp() {
    const overlay = document.getElementById('helpOverlay');
    if (overlay) overlay.remove();
  },

  openShare() {
    const baseUrl = window.location.origin + window.location.pathname.replace(/index\.html$/, '');
    const landingUrl = baseUrl + 'landing.html';
    const currentTrip = (activeTripId && activeTripId !== 'WORKSPACE' && activeTripId !== 'HISTORY')
      ? getTripObjects().find(tr => tr.trip_id === activeTripId)
      : null;

    const overlay = document.createElement('div');
    overlay.id = 'shareOverlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `<div class="modal" style="max-width:480px;">
      <div class="row" style="justify-content:space-between; align-items:flex-start; margin-bottom:12px;">
        <h2 style="margin:0;">${t('share_heading')}</h2>
        <button class="icon-btn" onclick="window.app.closeShare()" aria-label="${t('aria_close')}">✕</button>
      </div>

      ${currentTrip ? `
        <div style="margin-bottom:16px;">
          <p style="font-size:13.5px; font-weight:600; margin:0 0 4px;">🔒 ${t('share_trip_heading')}</p>
          <p style="font-size:12.5px; color:var(--text-secondary); margin:0 0 10px;">${t('share_trip_desc')}</p>
          <div style="display:flex; gap:8px; margin-bottom:8px;">
            <input id="tripShareUrlInput" type="text" readonly value="${t('share_trip_loading')}" style="
              flex:1; padding:10px 12px; border:1px solid var(--border); border-radius:var(--radius-sm);
              font-size:13px; font-family:monospace; background:var(--surface-2); color:var(--text-primary);
            ">
            <button class="primary" id="tripShareCopyBtn" onclick="window.app.copyShareLink('tripShareUrlInput','tripShareCopyBtn')" style="min-width:auto; padding:10px 16px;">
              ${t('share_copy_btn')}
            </button>
          </div>
          <button class="icon-btn" onclick="window.app.regenerateTripShare()" style="font-size:12px; padding:4px 10px; border:1px solid var(--border-strong); border-radius:var(--radius-sm); width:fit-content; ${TRIP_LOCKED_ID ? 'display:none;' : ''}">
            🔄 ${t('share_trip_regenerate')}
          </button>
        </div>
        <hr style="border:none; border-top:1px solid var(--border); margin:14px 0;">
        <p style="font-size:13px; font-weight:600; margin:0 0 4px;">👥 ${t('share_workspace_heading')}</p>
      ` : ''}

      <p style="font-size:13.5px; color:var(--text-secondary); margin:0 0 12px;">${t('share_desc')}</p>

      <div style="display:flex; gap:8px; margin-bottom:12px;">
        <input id="shareUrlInput" type="text" readonly value="${escapeHtml(landingUrl)}" style="
          flex:1;
          padding:10px 12px;
          border:1px solid var(--border);
          border-radius:var(--radius-sm);
          font-size:13px;
          font-family:monospace;
          background:var(--surface-2);
          color:var(--text-primary);
        ">
        <button class="primary" id="shareCopyBtn" onclick="window.app.copyShareLink()" style="min-width:auto; padding:10px 16px;">
          ${t('share_copy_btn')}
        </button>
      </div>
      
      <div style="font-size:12px; color:var(--text-muted); background:var(--surface-2); padding:10px; border-radius:var(--radius-sm);">
        🔗 ${appLang === 'vi' ? 'Chia sẻ link này trên Messenger, Zalo, hoặc bất kỳ đâu' : 'Share this link on Messenger, email, or anywhere'}
      </div>

      <div style="font-size:12px; color:var(--text-muted); background:var(--accent-bg); padding:10px; border-radius:var(--radius-sm); margin-top:8px;">
        💡 ${t('share_export_hint')}
      </div>
      
      <div class="row" style="justify-content:flex-end; margin-top:14px;">
        <button class="primary" onclick="window.app.closeShare()">${appLang === 'vi' ? 'Đóng' : 'Close'}</button>
      </div>
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) window.app.closeShare(); });

    if (currentTrip) {
      window.app.loadTripShareLink(currentTrip.trip_id);
    }
  },

  async loadTripShareLink(tripId) {
    const input = document.getElementById('tripShareUrlInput');
    try {
      const result = await apiPost({ action: 'getOrCreateTripShare', trip_id: tripId });
      if (input) {
        if (result && result.token) {
          const baseUrl = window.location.origin + window.location.pathname.replace(/index\.html$/, '') + 'index.html';
          input.value = `${baseUrl}?ts=${result.token}`;
        } else {
          input.value = t('share_trip_error');
        }
      }
    } catch (err) {
      if (input) input.value = t('share_trip_error');
    }
  },

  async regenerateTripShare() {
    if (TRIP_LOCKED_ID) return; // chỉ chủ trip (không phải khách qua link share) mới được tạo lại link
    const currentTrip = (activeTripId && activeTripId !== 'WORKSPACE' && activeTripId !== 'HISTORY')
      ? getTripObjects().find(tr => tr.trip_id === activeTripId)
      : null;
    if (!currentTrip) return;
    if (!confirm(t('share_trip_regenerate_confirm'))) return;
    const input = document.getElementById('tripShareUrlInput');
    if (input) input.value = t('share_trip_loading');
    try {
      const result = await apiPost({ action: 'regenerateTripShare', trip_id: currentTrip.trip_id });
      if (input) {
        if (result && result.token) {
          const baseUrl = window.location.origin + window.location.pathname.replace(/index\.html$/, '') + 'index.html';
          input.value = `${baseUrl}?ts=${result.token}`;
        } else {
          input.value = t('share_trip_error');
        }
      }
    } catch (err) {
      if (input) input.value = t('share_trip_error');
    }
  },

  closeShare() {
    const overlay = document.getElementById('shareOverlay');
    if (overlay) overlay.remove();
  },

  copyShareLink(inputId, btnId) {
    const input = document.getElementById(inputId || 'shareUrlInput');
    if (!input) return;
    
    input.select();
    try {
      document.execCommand('copy');
      const btn = document.getElementById(btnId || 'shareCopyBtn');
      const originalText = btn.textContent;
      btn.textContent = t('share_copied');
      setTimeout(() => {
        btn.textContent = originalText;
      }, 1500);
    } catch (err) {
      console.warn('Copy failed:', err);
    }
  },

  // Mở modal người dùng: hiện người dùng hiện tại + ô nhập tên để chuyển/tạo mới.
  // Cố ý KHÔNG liệt kê các người dùng khác - truy cập chỉ dựa trên tên, nên liệt kê
  // sẽ lộ tên (và dữ liệu) của người khác cho bất kỳ ai mở app.
  switchWorkspace() {
    if (TRIP_LOCKED_ID) return;
    modal = 'accountSwitch';
    render();
  },

  openUnsynced() { modal = 'unsynced'; render(); },

  async applyFreshData() {
    if (freshBannerKind === 'version') { await window.app.applyNewVersion(); return; }
    hideFreshBanner();
    await syncNow('banner'); // còn thay đổi chờ gửi thì gửi trước, rồi tải dữ liệu mới
  },

  // Chạm banner "Có phiên bản mới": gửi nốt thay đổi chưa lên (nếu có) rồi tải lại trang.
  // Bản mới đã nằm sẵn trong bộ nhớ nên tải lại gần như tức thì.
  async applyNewVersion() {
    showToast(appLang === 'vi' ? 'Đang cập nhật...' : 'Updating...');
    try {
      try { await captureChain; } catch (e) { /* bỏ qua */ }
      if (pendingOps.length > 0) { cancelSyncRetry(); await syncPendingOps(); }
    } catch (e) { /* thay đổi chưa gửi vẫn nằm trong bộ nhớ máy, an toàn khi tải lại */ }
    hideFreshBanner(true);
    reloadPage();
  },

  dismissFreshBanner() {
    if (freshBannerKind === 'version') {
      versionDismissedBuild = versionBannerBuild;
      hideFreshBanner(true);
      return;
    }
    freshDismissedSig = freshServerSig;
    hideFreshBanner();
  },

  async retryPendingNow() {
    cancelSyncRetry();
    showToast(appLang === 'vi' ? 'Đang gửi lại...' : 'Sending...');
    await syncPendingOps();
    if (modal === 'unsynced') render();
  },

  retryFailedOp(id) {
    const i = failedOps.findIndex(f => f.id === id);
    if (i < 0) return;
    const f = failedOps[i];
    if (!f.retryable) return;
    const op = f.op;
    dataMutationSeq++;
    // Hiện lại record trên màn hình (server đã bỏ khỏi dữ liệu thật khi từ chối)
    const { action, ...fields } = op;
    if (action === 'addExpense' && !rawExpenses.some(e => e.expense_id === op.expense_id)) rawExpenses.push({ ...fields });
    if (action === 'createTrip' && !rawTrips.some(t => t.trip_id === op.trip_id)) rawTrips.push({ ...fields });
    failedOps.splice(i, 1);
    saveFailedOps();
    pendingOps.push(op);
    savePendingOpsToDB();
    saveOffline(rawTrips, rawExpenses);
    render();
    syncPendingOps();
  },

  discardFailedOp(id) {
    failedOps = failedOps.filter(f => f.id !== id);
    saveFailedOps();
    updateUnsyncedBadge();
    if (modal === 'unsynced') render();
  },

  async confirmAccountSwitch() {
    const input = document.getElementById('accountSwitchInput');
    const name = input ? input.value.trim() : '';
    if (!name) { showToast(t('workspace_required')); return; }
    if (!/^[a-zA-Z0-9_-]+$/.test(name)) { showToast(t('workspace_invalid')); return; }
    if (name === WORKSPACE_ID) { modal = null; render(); return; }
    // Thao tác chưa đồng bộ chỉ lưu payload, workspace được gắn lúc gửi (apiPost) -
    // đổi người dùng lúc này sẽ gửi nhầm thao tác của người cũ sang người mới.
    if (pendingOps.length > 0 || captureBusy > 0) { showToast(t('account_switch_busy')); return; }

    const btn = document.getElementById('accountSwitchBtn');
    if (btn) btn.disabled = true;
    const previous = WORKSPACE_ID;
    let existed = false;
    try {
      WORKSPACE_ID = name; // tạm gán để apiPost kiểm tra đúng workspace mới
      // Gọi hàm gửi gốc (không qua hàng đợi offline): mất mạng phải báo lỗi và ở lại
      // người dùng cũ, không được "giả thành công" rồi chuyển sang tên chưa kiểm tra.
      const result = await originalApiPost({ action: 'checkWorkspaceExists' });
      existed = !!(result && result.exists);
    } catch (err) {
      WORKSPACE_ID = previous;
      if (btn) btn.disabled = false;
      showToast(t('connect_error') + err.message);
      return;
    }
    // Xóa sạch dữ liệu của người dùng cũ trong bộ nhớ trước khi nạp người dùng mới
    rawTrips = []; rawExpenses = []; rawActivityLog = [];
    activeTripId = null; lastRealTripId = null;
    expenseFilter = { person: '', splitMember: '', category: '', dateFrom: '', dateTo: '', datePreset: 'all' };
    expensePage = 1;
    isLoading = true;
    modal = null;
    startApp(name);
    render();
    showToast(`${existed ? t('account_switched') : t('account_created')} ${name}`);
  },

  openMemberDetail(memberName) {
    const trip = getTripObjects().find(t => t.trip_id === activeTripId);
    if (!trip) return;
    const expenses = getExpensesForTrip(trip);
    const paid = computePaid(trip.members, expenses);
    const usage = computeUsage(trip.members, expenses);
    const rawBal = computeBalances(trip.members, expenses);
    const { peopleBalances } = splitCashFundBalance(rawBal);

    // Lọc ra các giao dịch người này có phần (được chia vào, không tính góp quỹ)
    const myExpenses = expenses
      .filter(e => {
        if (isNonSpending(e.category)) return false;
        const splitMembers = e.splitWith.length > 0 ? e.splitWith : trip.members;
        return splitMembers.includes(memberName);
      })
      .slice() // giữ nguyên order (mới nhất trước)

    const bal = roundCurrency(peopleBalances[memberName] || 0, trip.homeCurrency);
    const TH = settleThreshold(trip.homeCurrency);
    const balCls = bal > TH ? 'color:#1A9461' : bal < -TH ? 'color:#D6453A' : 'color:var(--text-muted)';
    const balSign = bal > 0 ? '+' : '';
    const balNote = bal > TH ? t('will_receive').replace(/[()]/g,'') : bal < -TH ? t('needs_to_pay').replace(/[()]/g,'') : t('settled').replace(/[()]/g,'');

    let rowsHtml = '';
    myExpenses.forEach(e => {
      const splitMembers = e.splitWith.length > 0 ? e.splitWith : trip.members;
      const myShare = getMemberShare(e, memberName, trip.members);
      const isPayer = e.paidBy === memberName;
      rowsHtml += `<div style="padding:10px 0; border-bottom:1px solid var(--border);">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:8px;">
          <div style="flex:1; min-width:0;">
            <span class="cat-badge" style="${categoryBadgeStyle(e.category)}">${categoryIcon(e.category)} ${escapeHtml(categoryLabel(e.category))}</span>
            <span style="font-size:13.5px;">${e.desc ? escapeHtml(e.desc) : escapeHtml(e.paidBy) + ' ' + t('paid_suffix')}</span>
            ${isPayer ? `<span style="font-size:11px; color:var(--accent-text); background:var(--accent-bg); padding:1px 5px; border-radius:4px; margin-left:4px;">${t('payer_badge')}</span>` : ''}
            <div style="font-size:11.5px; color:var(--text-muted); margin-top:2px;">${escapeHtml(e.date)} · ${escapeHtml(e.paidBy)} ${t('export_transfers_for')} ${fmtHome(e.amountHome, trip.homeCurrency || currentHomeCurrency())} · ${t('share_for')} ${splitMembers.length}</div>
          </div>
          <div style="text-align:right; flex-shrink:0;">
            <div style="font-size:14px; font-weight:600;">−${fmtHome(myShare, currentHomeCurrency())}</div>
            <div style="font-size:11px; color:var(--text-muted);">${t('my_share_label')}</div>
          </div>
        </div>
      </div>`;
    });

    if (myExpenses.length === 0) {
      rowsHtml = `<p style="color:var(--text-muted); font-size:13.5px; text-align:center; padding:24px 0;">${t('no_transactions_yet')}</p>`;
    }

    const overlay = document.createElement('div');
    overlay.id = 'memberDetailOverlay';
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `<div class="modal" style="max-width:480px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
        <h2 style="margin:0;">👤 ${escapeHtml(memberName)}</h2>
        <button class="icon-btn" onclick="window.app.closeMemberDetail()" aria-label="${t('aria_close')}">✕</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr 1fr 1fr; gap:8px; margin:12px 0; padding:12px; background:var(--surface-2); border-radius:var(--radius-sm);">
        <div style="text-align:center;">
          <div style="font-size:11px; color:var(--text-muted); margin-bottom:3px;">${t('overview_paid')}</div>
          <div style="font-size:15px; font-weight:600;">${fmtHome(paid[memberName] || 0, currentHomeCurrency())}</div>
        </div>
        <div style="text-align:center; border-left:1px solid var(--border); border-right:1px solid var(--border);">
          <div style="font-size:11px; color:var(--text-muted); margin-bottom:3px;">${t('overview_used')}</div>
          <div style="font-size:15px; font-weight:600;">${fmtHome(usage[memberName] || 0, currentHomeCurrency())}</div>
        </div>
        <div style="text-align:center;">
          <div style="font-size:11px; color:var(--text-muted); margin-bottom:3px;">${t('overview_balance')}</div>
          <div style="font-size:15px; font-weight:600; ${balCls}">${balSign}${fmtHome(bal, currentHomeCurrency())}</div>
        </div>
      </div>
      <div style="font-size:11.5px; color:var(--text-muted); text-align:center; margin-bottom:12px;">${balNote}</div>

      <div style="font-weight:600; font-size:13px; color:var(--text-secondary); margin-bottom:4px; text-transform:uppercase; letter-spacing:0.03em;">${t('transactions_involved')} (${myExpenses.length})</div>
      <div style="max-height:50vh; overflow-y:auto;">
        ${rowsHtml}
      </div>

      <div class="row" style="justify-content:flex-end; margin-top:14px;">
        <button class="primary" onclick="window.app.closeMemberDetail()">${t('close_btn')}</button>
      </div>
    </div>`;
    document.body.appendChild(overlay);
    overlay.addEventListener('click', e => { if (e.target === overlay) window.app.closeMemberDetail(); });
  },

  closeMemberDetail() {
    const overlay = document.getElementById('memberDetailOverlay');
    if (overlay) overlay.remove();
  },

  confirmWorkspaceSettle(from, to, tripCount) {
    const details = getWorkspaceSettlementDetails(from, to);
    const now = new Date();
    let anyAdded = false;
    
    // Đọc số tiền người dùng nhập trong dialog và tạo thanh toán cho từng dòng
    details.forEach((d, idx) => {
      const input = document.getElementById(`settle_trip_${idx}`);
      if (!input) return;
      
      const amount = parseFloat(input.value);
      if (amount <= 0) return;
      
      // Dùng đúng payer/receiver của TỪNG dòng (có thể ngược chiều nhau giữa các
      // trip khác nhau) - không dùng chung from/to của cả cặp workspace.
      const expenseData = {
        expense_id: uid(),
        trip_id: d.tripId,
        paid_by: d.payer,
        amount,
        currency: '',
        desc: `${t('auto_payment_desc_prefix')} ${d.receiver}`,
        split_with: d.receiver,
        date: now.toISOString().slice(0, 10),
        time: nowTimeStr(),
        category: CATEGORY_PAYMENT,
      };
      
      // Đồng bộ lên server (trước đây chỉ lưu tạm local, mất khi tải lại trang)
      withSaving(
        () => { rawExpenses.push({ ...expenseData }); },
        () => apiPost({ action: 'addExpense', ...expenseData })
      );
      anyAdded = true;
    });
    
    if (!anyAdded) {
      showToast(appLang === 'vi' ? 'Không có khoản thanh toán nào' : 'No payments to create');
      document.getElementById('settleDialogOverlay')?.remove();
      return;
    }
    
    document.getElementById('settleDialogOverlay')?.remove();
    showToast(`${from} → ${to}: ${appLang === 'vi' ? 'Đã tạo thanh toán' : 'Payment created'}`);
  },

  payAllWorkspaceSettlements() {
    const ws = getWorkspaceSettlements();
    if (!ws.settlements || ws.settlements.length === 0) return;
    
    // Confirm dialog
    if (!confirm(appLang === 'vi' 
      ? `Thanh toán tất cả ${ws.settlements.length} giao dịch?` 
      : `Pay all ${ws.settlements.length} settlements?`)) {
      return;
    }
    
    const now = new Date();
    let count = 0;
    
    // Create and sync each payment like markSettled does
    ws.settlements.forEach(s => {
      const details = getWorkspaceSettlementDetails(s.from, s.to);
      
      details.forEach(d => {
        if (!d.tripId || d.amount <= 0) return;
        
        // Dùng đúng payer/receiver của từng dòng (có thể ngược chiều giữa các trip)
        const expenseData = {
          expense_id: uid(),
          trip_id: d.tripId,
          paid_by: d.payer,
          amount: Math.round(d.amount),
          currency: '',
          desc: `${t('auto_payment_desc_prefix')} ${d.receiver}`,
          split_with: d.receiver,
          date: now.toISOString().slice(0, 10),
          time: nowTimeStr(),
          category: CATEGORY_PAYMENT
        };
        
        // Use withSaving to sync to server (like markSettled)
        withSaving(
          () => rawExpenses.push({ ...expenseData }),
          () => apiPost({ action: 'addExpense', ...expenseData })
        );
        count++;
      });
    });
    
    if (count > 0) {
      showToast(appLang === 'vi' 
        ? `✓ Đã tạo ${count} thanh toán` 
        : `✓ Created ${count} payments`);
    }
  },

  settleAllTrip(tripId) {
    const trip = rawTrips.find(t => t.trip_id === tripId);
    if (!trip) return;
    
    const tripObj = getTripObjects().find(t => t.trip_id === tripId);
    if (!tripObj) return;
    
    const expenses = getExpensesForTrip(trip);
    
    // Calculate settlements like individual trip does
    const rawBalances = computeBalances(tripObj.members, expenses);
    const { peopleBalances } = splitCashFundBalance(rawBalances);
    const settlements = simplifyDebts(peopleBalances, tripObj.homeCurrency);
    
    if (!settlements || settlements.length === 0) return;
    
    // Confirm dialog
    if (!confirm(appLang === 'vi' 
      ? `Thanh toán tất cả ${settlements.length} giao dịch?` 
      : `Pay all ${settlements.length} settlements?`)) {
      return;
    }
    
    const now = new Date();
    let count = 0;
    
    // Create and sync each payment - EXACT same logic as All Trips
    settlements.forEach(s => {
      const expenseData = {
        expense_id: uid(),
        trip_id: tripId,
        paid_by: s.from,
        amount: Math.round(s.amount),
        currency: '',
        desc: `${t('auto_payment_desc_prefix')} ${s.to}`,
        split_with: s.to,
        date: now.toISOString().slice(0, 10),
        time: nowTimeStr(),
        category: CATEGORY_PAYMENT
      };
      
      // Use withSaving to sync to server (like markSettled & All Trips)
      withSaving(
        () => rawExpenses.push({ ...expenseData }),
        () => apiPost({ action: 'addExpense', ...expenseData })
      );
      count++;
    });
    
    if (count > 0) {
      showToast(appLang === 'vi' 
        ? `✓ Đã tạo ${count} thanh toán` 
        : `✓ Created ${count} payments`);
    }
  },

  addMember(explicitName) {
    const name = (explicitName !== undefined ? explicitName : memberInput).trim();
    if (!name) return;
    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    const currentMembers = parseMembers(trip.members);
    if (currentMembers.includes(name)) { memberInput = ''; render(); return; }
    const newMembers = [...currentMembers, name];
    memberInput = '';
    withSaving(
      () => { trip.members = newMembers.join(','); },
      () => apiPost({ action: 'updateTripMembers', trip_id: activeTripId, members: newMembers.join(',') })
    );
  },

  closeModal() { modal = null; render(); },

  createTrip() {
    const name = newTripName.trim();
    if (!name) return;
    if (newTripUseForeign && newTripCurrency === '__custom__' && !newTripCustomCurrency.trim()) {
      showToast(t('toast_need_name'));
      return;
    }
    const id = uid();
    const resolvedCurrency = newTripCurrency === '__custom__' ? newTripCustomCurrency.trim().toUpperCase() : newTripCurrency;
    const foreignCurrency = newTripUseForeign ? resolvedCurrency : '';
    const exchangeRate = newTripUseForeign ? (parseFloat(newTripRate) || '') : '';
    const homeCurrency = newTripHomeCurrency || 'VND';
    const extraResult = newTripUseForeign ? collectExtraCurrencies(foreignCurrency, homeCurrency) : { ok: true, json: '' };
    if (!extraResult.ok) { showToast(extraResult.msg); return; }
    const extraJson = extraResult.json;
    modal = null;
    withSaving(
      () => {
        rawTrips.push({ trip_id: id, trip_name: name, members: '', foreign_currency: foreignCurrency, exchange_rate: exchangeRate, extra_currencies: extraJson, home_currency: homeCurrency });
        activeTripId = id;
      },
      () => apiPost({ action: 'createTrip', trip_id: id, trip_name: name, members: '', foreign_currency: foreignCurrency, exchange_rate: exchangeRate, extra_currencies: extraJson, home_currency: homeCurrency })
    );
    newTripUseForeign = false;
    newTripCurrency = 'USD';
    newTripCustomCurrency = '';
    newTripRate = '';
    newTripHomeCurrency = 'VND';
    tripExtraDraft = [];
  },

  renameTrip() {
    const name = renameTripDraft.trim();
    if (!name) return;
    if (renameTripUseForeign && renameTripCurrency === '__custom__' && !renameTripCustomCurrency.trim()) {
      showToast(t('toast_need_name2'));
      return;
    }
    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    const oldCurrency = trip.foreign_currency || '';
    const resolvedCurrency = renameTripCurrency === '__custom__' ? renameTripCustomCurrency.trim().toUpperCase() : renameTripCurrency;
    const newCurrency = renameTripUseForeign ? resolvedCurrency : '';
    const newRate = renameTripUseForeign ? (parseFloat(renameTripRate) || '') : '';

    // Nếu trip đã có chi tiêu dùng ngoại tệ cũ, không cho đổi sang mã khác
    // (vì các dòng cũ vẫn lưu currency cũ, đổi mã sẽ làm sai lệch quy đổi VNĐ).
    if (oldCurrency && newCurrency && oldCurrency !== newCurrency) {
      const hasOldCurrencyExpenses = rawExpenses.some(e => e.trip_id === activeTripId && e.currency === oldCurrency);
      if (hasOldCurrencyExpenses) {
        showToast(`${t('toast_cant_change_currency')} ${oldCurrency}${t('toast_cant_change_suffix')} ${newCurrency}`);
        return;
      }
    }

    const newHomeCurrency = renameTripHomeCurrency || 'VND';
    const extraResult = renameTripUseForeign ? collectExtraCurrencies(newCurrency, newHomeCurrency) : { ok: true, map: {}, json: '' };
    if (!extraResult.ok) { showToast(extraResult.msg); return; }
    // Không cho bỏ 1 ngoại tệ khai báo thêm nếu đã có chi tiêu dùng nó (quy đổi sẽ sai)
    const oldExtras = parseExtraCurrencies(trip.extra_currencies);
    for (const code of Object.keys(oldExtras)) {
      const stillThere = extraResult.map[code] > 0 || code === newCurrency;
      if (!stillThere && rawExpenses.some(e => e.trip_id === activeTripId && String(e.currency || '').toUpperCase() === code)) {
        showToast(`${t('toast_cant_remove_currency')} ${code}`);
        return;
      }
    }
    const extraJson = extraResult.json;
    const qrDataToSend = renameTripQRData;
    const qrMimeToSend = renameTripQRMime;
    const shouldRemoveQR = renameTripRemoveQR;
    modal = null;
    withSaving(
      () => {
        trip.trip_name = name;
        trip.foreign_currency = newCurrency;
        trip.exchange_rate = newRate;
        trip.extra_currencies = extraJson;
        trip.home_currency = newHomeCurrency;
        if (qrDataToSend) {
          trip.payment_qr = `data:image/png;base64,${qrDataToSend}`; // tạm thời hiện local, server trả về link Drive thật ở lần refresh kế tiếp
          setLocalTripQR(activeTripId, trip.payment_qr, trip.payment_qr);
        } else if (shouldRemoveQR) {
          trip.payment_qr = '';
          removeLocalTripQR(activeTripId);
        }
      },
      () => {
        let chain = apiPost({ action: 'renameTrip', trip_id: activeTripId, trip_name: name }).then(() =>
          apiPost({ action: 'setTripCurrency', trip_id: activeTripId, foreign_currency: newCurrency, exchange_rate: newRate, extra_currencies: extraJson, home_currency: newHomeCurrency })
        );
        if (qrDataToSend) {
          chain = chain.then(() => apiPost({ action: 'setTripQR', trip_id: activeTripId, qr_data: qrDataToSend, qr_mime: qrMimeToSend || 'image/png' }));
        } else if (shouldRemoveQR) {
          chain = chain.then(() => apiPost({ action: 'setTripQR', trip_id: activeTripId, remove_qr: true }));
        }
        return chain;
      }
    );
  },

  renameMember() {
    const newName = editMemberDraft.newName.trim();
    const oldName = editMemberDraft.oldName;
    if (!newName || newName === oldName) { modal = null; render(); return; }

    const trip = rawTrips.find(t => t.trip_id === activeTripId);
    const currentMembers = parseMembers(trip.members);
    if (currentMembers.includes(newName)) {
      showToast(t('toast_dup_member'));
      return;
    }
    const newMembers = currentMembers.map(m => m === oldName ? newName : m);
    const tripId = activeTripId;

    // Tìm mọi expense liên quan tới tên cũ (đã trả, hoặc trong danh sách chia)
    const affectedExpenses = rawExpenses.filter(ex =>
      ex.trip_id === tripId && (ex.paid_by === oldName || parseMembers(ex.split_with).includes(oldName))
    );

    modal = null;
    withSaving(
      () => {
        trip.members = newMembers.join(',');
        affectedExpenses.forEach(ex => {
          if (ex.paid_by === oldName) ex.paid_by = newName;
          const splitList = parseMembers(ex.split_with);
          if (splitList.includes(oldName)) {
            ex.split_with = splitList.map(m => m === oldName ? newName : m).join(',');
          }
          if (ex.split_amounts) ex.split_amounts = renameSplitAmountKey(ex.split_amounts, oldName, newName);
        });
      },
      async () => {
        await apiPost({ action: 'updateTripMembers', trip_id: tripId, members: newMembers.join(',') });
        for (const ex of affectedExpenses) {
          await apiPost({
            action: 'editExpense',
            expense_id: ex.expense_id,
            paid_by: ex.paid_by,
            amount: ex.amount,
            desc: ex.desc,
            split_with: ex.split_with,
            split_amounts: ex.split_amounts || '',
            // Phải gửi kèm currency: server ghi đè cột này, thiếu là mất đơn vị tiền của khoản chi
            currency: ex.currency || '',
            date: ex.date,
            time: ex.time,
            category: ex.category,
          });
        }
      }
    );
  },

  submitExpense() {
    const amt = parseFloat(expDraft.amount);
    if (!expDraft.paidBy || !amt || amt <= 0 || !expDraft.date) {
      showToast(t('fill_required'));
      return;
    }
    if (expDraft.currency && expDraft.rate !== '' && !(parseFloat(expDraft.rate) > 0)) {
      showToast(t('toast_rate_invalid'));
      return;
    }
    const isPayment = expDraft.category === CATEGORY_PAYMENT;
    if (isPayment && expDraft.splitWith.length !== 1) {
      showToast(t('payment_error'));
      return;
    }
    modal = null;
    const isEditing = !!expDraft.id;
    const isFund = expDraft.category === CATEGORY_FUND;
    // Khoản góp quỹ chỉ cộng cho người góp, không chia cho ai khác -
    // tận dụng cơ chế splitWith sẵn có bằng cách gán đúng 1 người là chính họ.
    const tripForRate = getDraftTrip();
    const movedToTrip = isEditing && isDraftTripMoved() ? expDraft.tripId : null;
    const movedFromTrip = movedToTrip ? activeTripId : null;
    const rateToSave = (tripForRate && isDraftRateCustom(tripForRate)) ? parseFloat(expDraft.rate) : '';
    let splitWith = isFund ? [] : expDraft.splitWith;
    let splitAmountsJson = '';
    if (!isFund && !isPayment && expDraft.splitMode === 'custom') {
      const trip = getDraftTrip();
      const st = calcDraftSplit(trip);
      if (st.members.length === 0) { modal = 'addExpense'; showToast(t('split_err_pick')); renderModal(); return; }
      if (!st.res.ok) { modal = 'addExpense'; showToast(t('split_err_mismatch')); renderModal(); return; }
      const amounts = {};
      st.members.forEach(m => { if (st.res.values[m] > 0) amounts[m] = st.res.values[m]; });
      if (Object.keys(amounts).length === 0) { modal = 'addExpense'; showToast(t('split_err_pick')); renderModal(); return; }
      splitAmountsJson = JSON.stringify(amounts);
      splitWith = Object.keys(amounts);
    }
    const expenseData = {
      expense_id: isEditing ? expDraft.id : uid(),
      trip_id: movedToTrip || activeTripId,
      paid_by: expDraft.paidBy,
      amount: amt,
      currency: expDraft.currency || '',
      desc: expDraft.desc.trim(),
      split_with: splitWith.join(','),
      split_amounts: splitAmountsJson,
      rate: rateToSave,
      date: expDraft.date,
      time: expDraft.time || '',
      category: expDraft.category || '',
    };

    // Receipt photo (optional): only touch it if the user attached a new photo
    // or explicitly removed one — otherwise leave the existing value untouched.
    const existingExp = isEditing ? rawExpenses.find(x => x.expense_id === expDraft.id) : null;
    let localReceiptUrl = existingExp ? (existingExp.receipt_url || '') : '';
    const networkExtra = {};
    if (expDraft.receiptData) {
      networkExtra.receipt_data = expDraft.receiptData;
      networkExtra.receipt_mime = expDraft.receiptMime || 'image/jpeg';
      // Show the local compressed preview immediately; refreshData() will replace
      // it with the real Drive URL once the backend finishes uploading it.
      localReceiptUrl = expDraft.receiptPreview;
    } else if (expDraft.removeReceipt) {
      networkExtra.remove_receipt = true;
      localReceiptUrl = '';
    }
    const localExpenseData = { ...expenseData, receipt_url: localReceiptUrl };

    if (isEditing) {
      withSaving(
        () => {
          const idx = rawExpenses.findIndex(e => e.expense_id === expDraft.id);
          if (idx !== -1) rawExpenses[idx] = localExpenseData;
        },
        () => apiPost({ action: 'editExpense', ...expenseData, ...networkExtra, ...(movedFromTrip ? { move_from_trip_id: movedFromTrip } : {}) })
      );
      if (movedToTrip) {
        const dest = getTripObjects().find(t => t.trip_id === movedToTrip);
        showToast(t('toast_moved_trip').replace('{b}', dest ? dest.name : ''));
      }
    } else {
      withSaving(
        () => { rawExpenses.push(localExpenseData); },
        () => apiPost({ action: 'addExpense', ...expenseData, ...networkExtra })
      );
    }
  }
};

// ===== Xác định workspace trước khi khởi động app =====
const WORKSPACE_STORAGE_KEY = 'tripsplit_workspace_id';
let WORKSPACE_ID = '';
let TRIP_SHARE_TOKEN = ''; // nếu có: đang ở chế độ share riêng 1 trip (link ?ts=...)
let TRIP_LOCKED_ID = null; // trip_id bị khóa khi ở chế độ trip-share (server xác nhận sau khi tải data)

function getOfflineCacheKey() {
  // Chế độ trip-share dùng key cache riêng (theo token), tách biệt với workspace chính
  return TRIP_SHARE_TOKEN ? ('share_' + TRIP_SHARE_TOKEN) : WORKSPACE_ID;
}

function getWorkspaceFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const ws = params.get('ws');
  return ws ? ws.trim() : '';
}

function getTripShareTokenFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const ts = params.get('ts');
  return ts ? ts.trim() : '';
}

// Khởi động app ở chế độ "share riêng 1 trip" - không đi qua màn hình tạo/nhập
// workspace, chỉ tải đúng 1 trip mà token trỏ tới (server đã lọc sẵn).
function startTripShareApp(token) {
  TRIP_SHARE_TOKEN = token;
  TRIP_LOCKED_ID = 'pending'; // giá trị tạm để ẩn ngay các nút/tab không phù hợp, tránh nháy UI trước khi có data thật
  document.getElementById('app').innerHTML = '';

  loadOffline().then(async cachedData => {
    if (cachedData.trips && cachedData.trips.length > 0) {
      rawTrips = cachedData.trips;
      rawExpenses = cachedData.expenses || [];
      rawActivityLog = [];
      if (rawTrips[0]) {
        TRIP_LOCKED_ID = rawTrips[0].trip_id;
        activeTripId = rawTrips[0].trip_id;
      }
      isLoading = false;
      render();
    }

    // Khôi phục thao tác chưa kịp đồng bộ từ phiên trước (guest cũng có thể thêm
    // chi tiêu) - xem giải thích chi tiết ở startApp().
    loadFailedOps();
    updateUnsyncedBadge();
    requestPersistentStorage();
    const restoredOps = await loadPendingOpsFromDB();
    if (restoredOps.length > 0) {
      pendingOps = [...restoredOps, ...pendingOps.filter(o => !restoredOps.includes(o))];
      await syncPendingOps();
      if (pendingOps.length > 0) return;
    }

    refreshData(true);
  }).catch(() => {
    refreshData(true);
  });

  startPolling();
}

// Chữ cái đầu của tên người dùng (workspace) để làm avatar - viết hoa, bỏ ký tự đặc biệt đầu tên.
function workspaceInitial(name) {
  const m = String(name || '').match(/[A-Za-z0-9]/);
  return m ? m[0].toUpperCase() : '?';
}

function startApp(workspaceId) {
  WORKSPACE_ID = workspaceId;
  localStorage.setItem(WORKSPACE_STORAGE_KEY, workspaceId);
  const url = new URL(window.location.href);
  url.searchParams.set('ws', workspaceId);
  window.history.replaceState({}, '', url);

  // Load custom trip order from localStorage
  const savedOrder = localStorage.getItem(`tripOrder_${workspaceId}`);
  tripOrder = savedOrder ? JSON.parse(savedOrder) : [];

  document.getElementById('app').innerHTML = '';
  loadFailedOps();
  updateUnsyncedBadge();
  requestPersistentStorage();
  
  // 🚀 OPTIMIZATION: Load cached data immediately, then fetch fresh
  loadOffline().then(async cachedData => {
    if (cachedData.trips && cachedData.trips.length > 0) {
      // Show cached data immediately
      rawTrips = cachedData.trips;
      rawExpenses = cachedData.expenses || [];
      rawActivityLog = cachedData.activityLog || [];
      
      // Auto-select first ACTIVE trip theo drag-drop order (Option A)
      if (!activeTripId) {
        const sortedTrips = getSortedTrips(rawTrips);
        const activeTrip = sortedTrips.find(t => !(t.archived === 'true' || t.archived === true));
        if (activeTrip) {
          activeTripId = activeTrip.trip_id;
        }
      }
      if (activeTripId && activeTripId !== 'WORKSPACE' && activeTripId !== 'HISTORY') lastRealTripId = activeTripId;
      
      isLoading = false;
      render();
    }

    // Khôi phục lại các thao tác CHƯA kịp đồng bộ từ phiên trước (vd người dùng
    // sửa chi tiêu lúc mất mạng rồi tắt app trước khi có mạng lại). Nếu không làm
    // bước này TRƯỚC refreshData(), dữ liệu mới từ server (chưa có thay đổi đó)
    // sẽ âm thầm ghi đè lên, coi như mất thay đổi của người dùng mà không ai biết.
    const restoredOps = await loadPendingOpsFromDB();
    if (restoredOps.length > 0) {
      // Gộp (không ghi đè): người dùng có thể đã thêm record trong lúc đang nạp
      pendingOps = [...restoredOps, ...pendingOps.filter(o => !restoredOps.includes(o))];
      console.log(`[Offline] Restored ${restoredOps.length} pending operation(s) from previous session`);
      await syncPendingOps(); // tự gọi refreshData(false) ở cuối nếu đồng bộ hết thành công
      if (pendingOps.length > 0) {
        // Vẫn còn thao tác chưa gửi được (vd vẫn đang offline) - không refreshData
        // ngay để tránh ghi đè, sẽ tự thử lại khi có mạng (event 'online').
        return;
      }
    }

    // Then fetch fresh data in background
    refreshData(true);
  }).catch(() => {
    // Fallback: just fetch fresh
    refreshData(true);
  });
  
  startPolling();
}

function renderWorkspaceSetup(existingWarning) {
  const app = document.getElementById('app');
  // Chưa có workspace/trip nào cả ở màn hình này - ẩn bottom nav và nút ↑ đi,
  // tránh người dùng bấm vào các mục điều hướng chưa có gì để dẫn tới.
  const bottomNav = document.getElementById('bottomNav');
  if (bottomNav) bottomNav.style.display = 'none';
  const scrollTopBtn = document.getElementById('scrollToTopBtn');
  if (scrollTopBtn) scrollTopBtn.style.display = 'none';
  const langBtn = document.getElementById('langToggleBtn');
  if (langBtn) { langBtn.textContent = appLang === 'vi' ? 'EN' : 'VI'; langBtn.title = appLang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt'; }
  const wsTitle = appLang === 'en' ? 'Your workspace' : 'Tạo không gian của bạn';
  const wsDesc = appLang === 'en'
    ? 'Choose a unique name to store your trips, separate from other users. Example: your name or a unique alias (e.g. <em>phong-2026</em>).'
    : 'Đặt một tên riêng để lưu trữ trip của bạn, tách biệt với người khác cùng dùng app này. Ví dụ: tên bạn hoặc một biệt danh không trùng với ai (vd: <em>phong-2026</em>).';
  const wsLabel = appLang === 'en' ? 'Workspace name' : 'Tên không gian';
  const wsPlaceholder = appLang === 'en' ? 'e.g. phong-2026' : 'vd: phong-2026';
  const wsContinue = appLang === 'en' ? 'Continue' : 'Tiếp tục';
  app.innerHTML = `
    <div class="card" style="max-width:420px; margin:2rem auto;">
      <div class="card-head"><span class="card-title">${wsTitle}</span></div>
      <p style="font-size:13.5px; color:var(--text-secondary); margin-top:0;">${wsDesc}</p>
      <div class="field">
        <label>${wsLabel}</label>
        <input id="workspaceInput" placeholder="${wsPlaceholder}" autocomplete="off">
      </div>
      <div id="workspaceWarning"></div>
      <div class="row" style="justify-content:flex-end; margin-top:10px;">
        <button class="primary" onclick="window.app.confirmWorkspace()">${wsContinue}</button>
      </div>
    </div>
  `;
  if (existingWarning) {
    document.getElementById('workspaceWarning').innerHTML = `
      <div class="setup-banner" style="margin-bottom:0;">
        ${appLang === 'en' ? `The name "<strong>${escapeHtml(existingWarning)}</strong>" already has trip data. If this is not your workspace, please choose a different name.` : `Tên "<strong>${escapeHtml(existingWarning)}</strong>" đã có dữ liệu trip từ trước. Nếu đây không phải không gian của bạn, hãy đổi sang tên khác.`}
      </div>`;
  }
  document.getElementById('workspaceInput').focus();
}

window.app.confirmWorkspace = async function() {
  const input = document.getElementById('workspaceInput');
  const name = input.value.trim();
  if (!name) {
    showToast(t('workspace_required'));
    return;
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(name)) {
    showToast(t('workspace_invalid'));
    return;
  }
  try {
    WORKSPACE_ID = name; // tạm gán để apiPost gửi đúng workspace khi check
    const result = await apiPost({ action: 'checkWorkspaceExists' });
    if (result.exists && !input.dataset.confirmed) {
      input.dataset.confirmed = 'true';
      renderWorkspaceSetup(name);
      const newInput = document.getElementById('workspaceInput');
      newInput.value = name;
      newInput.dataset.confirmed = 'true';
      return;
    }
    startApp(name);
  } catch (err) {
    showToast(t('connect_error') + err.message);
  }
};

// ===== Khởi động =====
// Nút "quay về đầu trang": chỉ hiện khi đã cuộn xuống đủ xa (>300px), độc lập
// với chu trình render() vì phụ thuộc vị trí cuộn chứ không phải state của app.
window.addEventListener('scroll', () => {
  const btn = document.getElementById('scrollToTopBtn');
  if (btn) btn.style.display = window.scrollY > 300 ? 'flex' : 'none';
}, { passive: true });

// Pull-to-refresh: kéo xuống khi đang ở đầu trang để đồng bộ dữ liệu mới nhất -
// gắn listener ĐÚNG 1 LẦN (không theo từng render, vì document không bị tạo lại
// và hành vi này không phụ thuộc nội dung DOM hiện tại).
// Thiết kế theo phong cách app lớn (iOS Mail/Gmail/Twitter): vòng tròn tiến
// trình vẽ dần theo đúng % đã kéo, dùng màu thương hiệu, KHÔNG dùng chữ - và có
// lực cản tăng dần (rubber-band) thay vì kéo tỉ lệ thẳng, cảm giác tự nhiên hơn.
const PULL_REFRESH_READY_RATIO = 0.88; // đạt tỉ lệ này của vòng tròn thì coi là "đủ ý định" để thả ra là refresh
const PULL_REFRESH_RING_CIRC = 65.97; // chu vi vòng tròn tiến trình (2 * π * 10.5), khớp với giá trị r trong SVG

function initPullToRefresh() {
  const indicator = document.getElementById('pullRefreshIndicator');
  const ring = document.getElementById('pullRefreshRing');
  const progress = document.getElementById('pullRefreshProgress');
  const centerIcon = document.getElementById('pullRefreshCenterIcon');
  if (!indicator || !ring || !progress || !centerIcon) return;

  let startY = 0, pulling = false, refreshing = false, currentPull = 0, wasReady = false;

  // Đường cong lực cản kiểu rubber-band: kéo càng xa càng "nặng tay" hơn (không
  // tỉ lệ thẳng với khoảng cách ngón tay di chuyển) - dy càng lớn, tỉ lệ quy đổi
  // càng giảm dần, tiệm cận nhưng không bao giờ vượt quá 1 (100%). Hằng số 55
  // được chọn để đạt ~90% ở khoảng kéo 130px - vừa đủ "có lực cản" nhưng vẫn
  // trong tầm kéo thoải mái bằng ngón tay cái, không quá xa tay.
  function pullRatio(dy) {
    return 1 - Math.exp(-dy / 55);
  }

  document.addEventListener('touchstart', e => {
    // Chỉ bắt đầu theo dõi kéo khi đang ở ĐÚNG đầu trang (kéo xuống lúc đã cuộn
    // xuống giữa trang sẽ bị hiểu nhầm thành cuộn thường, không phải pull-to-refresh).
    if (window.scrollY <= 0 && !refreshing) {
      startY = e.touches[0].clientY;
      pulling = true;
      wasReady = false;
    } else {
      pulling = false;
    }
  }, { passive: true });

  document.addEventListener('touchmove', e => {
    if (!pulling || refreshing) return;
    const dy = e.touches[0].clientY - startY;
    if (dy <= 0) { currentPull = 0; indicator.style.height = '0px'; ring.style.opacity = '0'; return; }
    // Vẫn đang ở đầu trang (không phải đã cuộn xuống rồi kéo ngược lên) mới tính là pull
    if (window.scrollY > 0) return;

    e.preventDefault();
    const ratio = pullRatio(dy); // 0 -> 1, có lực cản tăng dần
    currentPull = ratio; // lưu lại tỉ lệ (không phải px) để dùng ở touchend
    const ready = ratio >= PULL_REFRESH_READY_RATIO; // gần đầy vòng thì coi như "sẵn sàng thả ra"

    indicator.style.height = Math.min(dy * 0.4, 56) + 'px';
    ring.style.opacity = Math.min(ratio * 1.6, 1); // hiện dần ngay từ sớm, không đợi gần đầy mới thấy
    progress.setAttribute('stroke-dashoffset', String(PULL_REFRESH_RING_CIRC * (1 - ratio)));
    ring.style.transform = `scale(${0.75 + 0.25 * ratio})`;
    if (ready && !wasReady && navigator.vibrate) navigator.vibrate(15); // rung nhẹ đúng lúc vừa đạt ngưỡng
    wasReady = ready;
  }, { passive: false });

  document.addEventListener('touchend', async () => {
    if (!pulling || refreshing) { pulling = false; return; }
    pulling = false;
    if (wasReady) {
      refreshing = true;
      // Vòng tròn chuyển sang dạng "cung xoay liên tục" (indeterminate spinner) -
      // giống spinner tròn quen thuộc trên iOS/Material - kèm icon ↻ xoay ở giữa.
      // Không thể hiện đúng % tải thật (fetch API không có cách lấy % tiến trình
      // cho 1 request JSON đơn), nên dùng dạng "đang chạy" quen mắt thay vì đứng yên.
      progress.setAttribute('stroke-dashoffset', String(PULL_REFRESH_RING_CIRC * 0.72)); // để lại 1 cung ngắn nhìn rõ đang xoay
      ring.style.opacity = '1';
      ring.style.transform = 'scale(1)';
      ring.style.animation = 'spin 0.8s linear infinite';
      centerIcon.style.opacity = '1';
      centerIcon.style.animation = 'spin 0.7s linear infinite';
      indicator.style.height = '46px';
      try {
        await syncNow('pull');
      } finally {
        ring.style.animation = '';
        centerIcon.style.animation = '';
        centerIcon.style.opacity = '0';
        indicator.style.height = '0px';
        ring.style.opacity = '0';
        progress.setAttribute('stroke-dashoffset', String(PULL_REFRESH_RING_CIRC));
        refreshing = false;
        currentPull = 0;
      }
    } else {
      indicator.style.height = '0px';
      ring.style.opacity = '0';
      currentPull = 0;
    }
  });
}

(function initWorkspace() {
  initPullToRefresh();
  const shareToken = getTripShareTokenFromUrl();
  if (shareToken) {
    startTripShareApp(shareToken);
    return;
  }
  const fromUrl = getWorkspaceFromUrl();
  if (fromUrl) {
    startApp(fromUrl);
    return;
  }
  const fromStorage = localStorage.getItem(WORKSPACE_STORAGE_KEY);
  if (fromStorage) {
    startApp(fromStorage);
    return;
  }
  renderWorkspaceSetup(null);
})();
</script>
</body>
</html>
