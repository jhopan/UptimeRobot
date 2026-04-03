const CSS_CONTENT = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
  
  :root {
    --bg-color: #09090b;
    --surface-color: rgba(255, 255, 255, 0.03);
    --border-color: rgba(255, 255, 255, 0.08);
    --text-primary: #f8fafc;
    --text-secondary: #94a3b8;
    --accent: #3b82f6;
    --accent-hover: #2563eb;
    --success: #10b981;
    --danger: #ef4444;
    --success-bg: rgba(16, 185, 129, 0.1);
    --danger-bg: rgba(239, 68, 68, 0.1);
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  
  body {
    font-family: 'Inter', sans-serif;
    background-color: var(--bg-color);
    color: var(--text-primary);
    line-height: 1.5;
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  .container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 2rem;
    width: 100%;
  }

  /* Glassmorphism Classes */
  .glass {
    background: var(--surface-color);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid var(--border-color);
    border-radius: 16px;
  }

  /* Typography */
  h1, h2, h3 { color: var(--text-primary); font-weight: 600; }
  h1 { font-size: 2rem; margin-bottom: 0.5rem; }
  p { color: var(--text-secondary); }

  /* Navbar */
  .nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 0;
    border-bottom: 1px solid var(--border-color);
    margin-bottom: 2rem;
  }
  
  .nav-brand {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 1.25rem;
    font-weight: 600;
  }
  
  .nav-links {
    display: flex;
    gap: 1rem;
    align-items: center;
  }
  
  .nav-links a {
    color: var(--text-secondary);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }
  
  .nav-links a:hover, .nav-links a.active {
    color: var(--text-primary);
  }

  /* Inputs & Buttons */
  button, input, select {
    font-family: 'Inter', sans-serif;
  }

  input, select {
    width: 100%;
    padding: 0.75rem 1rem;
    background: rgba(0,0,0,0.2);
    border: 1px solid var(--border-color);
    border-radius: 8px;
    color: var(--text-primary);
    font-size: 0.95rem;
    transition: border-color 0.2s;
  }
  
  input:focus, select:focus {
    outline: none;
    border-color: var(--accent);
  }

  select option {
    background: var(--bg-color);
    color: var(--text-primary);
  }

  button {
    background: var(--accent);
    color: white;
    border: none;
    padding: 0.75rem 1.5rem;
    border-radius: 8px;
    font-weight: 500;
    cursor: pointer;
    transition: background-color 0.2s, transform 0.1s;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
  }
  
  button:hover { background: var(--accent-hover); }
  button:active { transform: scale(0.98); }
  
  button.danger { background: var(--danger); }
  button.danger:hover { background: #dc2626; }
  
  button.icon-btn {
    padding: 0.5rem;
    border-radius: 6px;
    background: transparent;
    border: 1px solid var(--border-color);
    color: var(--text-secondary);
  }
  button.icon-btn:hover {
    background: rgba(255,255,255,0.05);
    color: var(--text-primary);
  }

  /* Forms */
  .form-group {
    margin-bottom: 1.5rem;
  }
  .form-group label {
    display: block;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }

  /* Dashboard Cards */
  .card-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
    gap: 1.5rem;
    margin-top: 2rem;
  }
  
  .monitor-card {
    padding: 1.5rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.2s;
  }
  
  .monitor-card:hover {
    transform: translateY(-2px);
  }

  .monitor-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
  }
  
  .monitor-title {
    font-size: 1.1rem;
    font-weight: 600;
    word-break: break-all;
  }
  
  .monitor-url {
    font-size: 0.85rem;
    color: var(--text-secondary);
    margin-top: 4px;
    word-break: break-all;
  }

  .status-badge {
    padding: 4px 10px;
    border-radius: 20px;
    font-size: 0.75rem;
    font-weight: 600;
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  
  .status-badge::before {
    content: '';
    display: block;
    width: 6px;
    height: 6px;
    border-radius: 50%;
  }

  .status-up {
    color: var(--success);
    background: var(--success-bg);
  }
  .status-up::before { background: var(--success); box-shadow: 0 0 8px var(--success); }
  
  .status-down {
    color: var(--danger);
    background: var(--danger-bg);
  }
  .status-down::before { background: var(--danger); box-shadow: 0 0 8px var(--danger); }
  
  .status-unknown {
    color: var(--text-secondary);
    background: var(--surface-color);
  }
  .status-unknown::before { background: var(--text-secondary); }

  .monitor-stats {
    display: flex;
    justify-content: space-between;
    background: rgba(0,0,0,0.2);
    padding: 0.75rem;
    border-radius: 8px;
    font-size: 0.85rem;
  }
  
  .stat-item {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  
  .stat-label { color: var(--text-secondary); font-size: 0.75rem; }
  .stat-value { font-weight: 600; }

  .monitor-actions {
    display: flex;
    gap: 8px;
    justify-content: flex-end;
    margin-top: auto;
  }

  /* Layout Utilities */
  .flex-between { display: flex; justify-content: space-between; align-items: center; }
  .mb-1 { margin-bottom: 1rem; }
  .mb-2 { margin-bottom: 2rem; }
  
  /* Modal */
  .modal-overlay {
    position: fixed;
    top: 0; left: 0; right: 0; bottom: 0;
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 50;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.2s;
  }
  .modal-overlay.active {
    opacity: 1;
    pointer-events: auto;
  }
  .modal-content {
    width: 100%;
    max-width: 400px;
    padding: 2rem;
    transform: translateY(20px);
    transition: transform 0.2s;
  }
  .modal-overlay.active .modal-content {
    transform: translateY(0);
  }

  /* Center Container (Login) */
  .center-container {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 2rem;
  }
  .login-card {
    width: 100%;
    max-width: 360px;
    padding: 2.5rem;
    text-align: center;
  }
  
  @media (max-width: 600px) {
    .container { padding: 1rem; }
    .nav { flex-direction: column; gap: 1rem; align-items: flex-start; }
    .card-grid { grid-template-columns: 1fr; }
  }
`;

const SVG_ICONS = {
  add: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>`,
  activity: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>`,
  logOut: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>`,
  settings: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`
};

const HTML_WRAPPER = (title, bodyHtml, scriptHtml = "") => {
  const iconB64 = btoa(SVG_ICONS.activity);
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>${CSS_CONTENT}</style>
  <link rel="manifest" href="/manifest.json">
  <meta name="theme-color" content="#09090b">
  <link rel="icon" href="data:image/svg+xml;base64,${iconB64}">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
</head>
<body>
  ${bodyHtml}
  ${scriptHtml}
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(err => console.log('SW Reg failed:', err));
      });
    }
  </script>
</body>
</html>
`;
};

// ================= CORE APP LOGIC =================

const DEFAULT_CONFIG = {
  username: "jhopanstore",
  password: "sukadukabersamau",
  tgToken: "",
  tgChatId: ""
};

async function getConfig(env) {
  try {
    const raw = await env.KV_NAME.get("config");
    if (raw) return { ...DEFAULT_CONFIG, ...JSON.parse(raw) };
  } catch (e) { }
  return DEFAULT_CONFIG;
}

function isLoggedIn(request) {
  const cookie = request.headers.get("Cookie") || "";
  return cookie.includes("auth=1");
}

async function sendTelegramAlert(config, urlObj, newStatus, newCode) {
  if (!config.tgToken || !config.tgChatId) return;
  const emoji = newStatus === "UP" ? "✅" : "🔴";
  const message = `${emoji} <b>Monitor Alert</b>

<b>Monitor:</b> ${urlObj.name || urlObj.url}
<b>URL:</b> ${urlObj.url}
<b>Status:</b> ${newStatus}
<b>Code:</b> ${newCode}
<b>Time:</b> ${new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })}`;

  const tgUrl = `https://api.telegram.org/bot${config.tgToken}/sendMessage`;
  try {
    await fetch(tgUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: config.tgChatId, text: message, parse_mode: "HTML" })
    });
  } catch (e) {
    console.error("Failed to send TG alert", e);
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const config = await getConfig(env);

    // ================= PWA ROUTES =================
    if (url.pathname === "/manifest.json") {
      const manifest = {
        name: "Uptime Robot Premium",
        short_name: "Uptime",
        start_url: "/",
        display: "standalone",
        background_color: "#09090b",
        theme_color: "#09090b",
        icons: [{
          src: "data:image/svg+xml;base64," + btoa(SVG_ICONS.activity.replace(/var\(--accent\)/g, '#3b82f6')),
          sizes: "192x192",
          type: "image/svg+xml",
          purpose: "any maskable"
        }]
      };
      return new Response(JSON.stringify(manifest), { headers: { "Content-Type": "application/json" } });
    }

    if (url.pathname === "/sw.js") {
      const swCode = `
        self.addEventListener('install', e => self.skipWaiting());
        self.addEventListener('fetch', e => {
          if (e.request.method === 'GET' && e.request.url.startsWith(self.location.origin)) {
            e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
          }
        });
      `;
      return new Response(swCode, { headers: { "Content-Type": "application/javascript" } });
    }


    // ================= PUBLIC STATUS PAGE =================
    let rawData = await env.KV_NAME.get("urls");
    let data = rawData ? (function(){try{return JSON.parse(rawData);}catch(e){return [];}})() : [];
    
    let rawIncidents = await env.KV_NAME.get("incidents");
    let incidents = rawIncidents ? (function(){try{return JSON.parse(rawIncidents);}catch(e){return [];}})() : [];

    if (url.pathname === "/status") {
      const cardsHtml = data.map(x => `
        <div class="glass monitor-card">
          <div class="monitor-header">
            <div>
              <div class="monitor-title">${x.name || x.url}</div>
              <span class="monitor-url">${x.url}</span>
            </div>
            <div class="status-badge ${x.status === 'UP' ? 'status-up' : (x.status === 'DOWN' ? 'status-down' : 'status-unknown')}">
              ${x.status}
            </div>
          </div>
          
          <div class="monitor-stats" style="margin-top:auto">
            <div class="stat-item">
              <span class="stat-label">Response</span>
              <span class="stat-value">${x.latency}${x.latency !== '-' ? 'ms' : ''}</span>
            </div>
            <div class="stat-item" style="text-align: right;">
              <span class="stat-label">Last Checked</span>
              <span class="stat-value">${x.last.split(', ')[1] || x.last}</span>
            </div>
          </div>
        </div>
      `).join("");

      const incsHtml = incidents.length === 0 
        ? '<div style="text-align:center; color:var(--text-secondary); padding: 1rem 0">All systems operational. No recent incidents. 🚀</div>'
        : incidents.slice(0, 10).map(inc => `
            <div style="padding: 12px 16px; border-bottom: 1px solid var(--border-color); display:flex; justify-content:space-between; align-items:center">
              <div>
                <strong style="color:var(--text-primary)">${inc.name}</strong> 
                <span style="color:var(--danger)"> was DOWN</span>
                <div style="font-size:0.8rem; color:var(--text-secondary); margin-top:4px">Durasi: ${inc.duration === null ? 'Ongoing...' : inc.duration}</div>
              </div>
              <div style="font-size:0.8rem; color:var(--text-secondary)">${inc.date}</div>
            </div>
          `).join("");

      const bodyHtml = `
        <div class="container">
          <div class="flex-between mb-2 pb-2" style="border-bottom: 1px solid var(--border-color); padding-bottom: 1rem">
            <div class="nav-brand">${SVG_ICONS.activity} System Status</div>
            ${isLoggedIn(request) ? '<a href="/" style="color: var(--accent); font-size:0.9rem; text-decoration:none; font-weight:600">Dashboard &rarr;</a>' : '<a href="/login" style="color: var(--text-secondary); font-size:0.9rem; text-decoration:none">Login Worker</a>'}
          </div>

          <div class="card-grid mb-2">
            ${cardsHtml}
          </div>

          <h3 class="mb-1" style="margin-top: 3rem">Incident History</h3>
          <div class="glass" style="overflow:hidden">
            ${incsHtml}
          </div>
        </div>
      `;
      return new Response(HTML_WRAPPER("Public Status", bodyHtml), { headers: { "Content-Type": "text/html" } });
    }

    // ================= LOGIN PAGE =================
    if (url.pathname === "/login" && request.method === "GET") {
      const body = `
        <div class="center-container">
          <div class="glass login-card">
            ${SVG_ICONS.activity}
            <h2 class="mb-1" style="margin-top:1rem">Welcome Back</h2>
            <p class="mb-2">Sign in to manage your monitors</p>
            <form method="POST" action="/login">
              <div class="form-group text-left">
                <input name="u" placeholder="Username" required autofocus />
              </div>
              <div class="form-group text-left mb-2">
                <input name="p" type="password" placeholder="Password" required />
              </div>
              <label style="display:flex; align-items:center; gap:8px; margin-bottom:1.5rem; font-size:0.9rem; color:var(--text-secondary)">
                <input type="checkbox" checked disabled style="width:auto; cursor:not-allowed"> Remember me (1 year)
              </label>
              <button style="width:100%">Sign In</button>
            </form>
          </div>
        </div>
      `;
      return new Response(HTML_WRAPPER("Login - Uptime Monitor", body), { headers: { "Content-Type": "text/html" } });
    }

    if (url.pathname === "/login" && request.method === "POST") {
      const body = await request.formData();
      if (body.get("u") === config.username && body.get("p") === config.password) {
        return new Response(null, {
          status: 302,
          headers: {
            "Set-Cookie": "auth=1; Path=/; HttpOnly; Max-Age=31536000",
            "Location": new URL("/", request.url)
          }
        });
      }
      return Response.redirect(new URL("/login?error=1", request.url));
    }

    if (url.pathname === "/logout") {
      return new Response(null, {
        status: 302,
        headers: { "Set-Cookie": "auth=0; Path=/; Max-Age=0", "Location": new URL("/login", request.url) }
      });
    }

    // ================= PROTECT =================
    if (!isLoggedIn(request)) {
      return Response.redirect(new URL("/login", request.url));
    }

    // ================= API ENDPOINTS =================
    if (url.pathname === "/api/add" && request.method === "POST") {
      const body = await request.json();
      data.push({
        id: Date.now(),
        name: body.name || new URL(body.url).hostname,
        url: body.url,
        method: body.method || "GET",
        headers: body.headers || "{}",
        status: "unknown",
        fails: 0,
        last: "-",
        code: "-",
        latency: "-"
      });
      await env.KV_NAME.put("urls", JSON.stringify(data));
      return new Response("OK");
    }

    if (url.pathname === "/api/delete" && request.method === "POST") {
      const { id } = await request.json();
      data = data.filter(x => x.id !== id);
      await env.KV_NAME.put("urls", JSON.stringify(data));
      return new Response("OK");
    }

    if (url.pathname === "/api/edit" && request.method === "POST") {
      const body = await request.json();
      data = data.map(x => x.id === body.id ? { 
        ...x, 
        name: body.name, 
        url: body.url, 
        method: body.method || "GET", 
        headers: body.headers || "{}" 
      } : x);
      await env.KV_NAME.put("urls", JSON.stringify(data));
      return new Response("OK");
    }

    if (url.pathname === "/api/settings" && request.method === "POST") {
      const body = await request.json();
      const newConfig = {
        ...config,
        username: body.username || config.username,
        tgToken: body.tgToken !== undefined ? body.tgToken : config.tgToken,
        tgChatId: body.tgChatId !== undefined ? body.tgChatId : config.tgChatId
      };
      if (body.password) newConfig.password = body.password;
      await env.KV_NAME.put("config", JSON.stringify(newConfig));
      return new Response("OK");
    }

    // ================= VIEWS =================

    const navHtml = `
      <nav class="nav">
        <div class="nav-brand">${SVG_ICONS.activity} Uptime Monitor</div>
        <div class="nav-links">
          <a href="/status" class="flex-between" style="gap:6px; color:var(--text-secondary); margin-right:8px" target="_blank">
             Public Status
          </a>
          <a href="/" class="${url.pathname === '/' ? 'active' : ''}">Dashboard</a>
          <a href="/settings" class="${url.pathname === '/settings' ? 'active' : ''} flex-between" style="gap:6px">
            ${SVG_ICONS.settings} Settings
          </a>
          <a href="/logout" class="flex-between" style="gap:6px; color: var(--danger)">
            ${SVG_ICONS.logOut} Logout
          </a>
        </div>
      </nav>
    `;

    // --- DASHBOARD VIEW ---
    if (url.pathname === "/") {
      const cardsHtml = data.map(x => `
        <div class="glass monitor-card">
          <div class="monitor-header">
            <div>
              <div class="monitor-title">${x.name || x.url}</div>
              <a href="${x.url}" target="_blank" class="monitor-url">${x.url}</a>
              ${x.fails > 0 && x.status === 'UP' ? `<div style="font-size:0.75rem; color:orange; margin-top:4px">⚠️ Failing (${x.fails}/3)...</div>` : ''}
            </div>
            <div class="status-badge ${x.status === 'UP' ? 'status-up' : (x.status === 'DOWN' ? 'status-down' : 'status-unknown')}">
              ${x.status}
            </div>
          </div>
          
          <div class="monitor-stats">
            <div class="stat-item">
              <span class="stat-label">Response</span>
              <span class="stat-value">${x.latency}${x.latency !== '-' ? 'ms' : ''}</span>
            </div>
            <div class="stat-item">
              <span class="stat-label">HTTP Code</span>
              <span class="stat-value">${x.code}</span>
            </div>
            <div class="stat-item" style="text-align: right;">
              <span class="stat-label">Last Checked</span>
              <span class="stat-value">${x.last.split(', ')[1] || x.last}</span>
            </div>
          </div>

          <div class="monitor-actions">
            <button class="icon-btn" onclick="openEditModal(${JSON.stringify(x).replace(/"/g, '&quot;')})" title="Edit">
              ${SVG_ICONS.edit}
            </button>
            <button class="icon-btn" onclick="deleteMonitor(${x.id})" title="Delete">
              ${SVG_ICONS.trash}
            </button>
          </div>
        </div>
      `).join("");

      const bodyHtml = `
        <div class="container">
          ${navHtml}
          
          <div class="flex-between mb-1">
            <h2>Your Monitors</h2>
            <button onclick="document.getElementById('addModal').classList.add('active')">${SVG_ICONS.add} Add Monitor</button>
          </div>

          ${data.length === 0 ? '<div class="glass" style="padding: 3rem; text-align: center; color: var(--text-secondary)">No monitors added yet. Click "Add Monitor" to begin.</div>' : ''}
          
          <div class="card-grid">
            ${cardsHtml}
          </div>
        </div>

        <!-- Add Modal -->
        <div class="modal-overlay" id="addModal">
          <div class="glass modal-content">
            <h3 class="mb-1">Add Monitor</h3>
            <div class="form-group">
              <label>Friendly Name</label>
              <input id="addName" placeholder="e.g. My Portfolio" />
            </div>
            <div class="form-group">
              <label>URL (Include https://)</label>
              <input id="addUrl" placeholder="https://example.com" />
            </div>
            <div class="form-group">
              <label>HTTP Method</label>
              <select id="addMethod">
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="HEAD">HEAD</option>
              </select>
            </div>
            <div class="form-group mb-2">
              <label>Custom Headers (JSON)</label>
              <input id="addHeaders" placeholder='{"Authorization": "Bearer token"}' />
            </div>
            <div class="flex-between">
              <button class="icon-btn" style="border:none" onclick="document.getElementById('addModal').classList.remove('active')">Cancel</button>
              <button onclick="addMonitor()">Save Monitor</button>
            </div>
          </div>
        </div>

        <!-- Edit Modal -->
        <div class="modal-overlay" id="editModal">
          <div class="glass modal-content">
            <h3 class="mb-1">Edit Monitor</h3>
            <input type="hidden" id="editId" />
            <div class="form-group">
              <label>Friendly Name</label>
              <input id="editName" />
            </div>
            <div class="form-group">
              <label>URL</label>
              <input id="editUrl" />
            </div>
            <div class="form-group">
              <label>HTTP Method</label>
              <select id="editMethod">
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
                <option value="HEAD">HEAD</option>
              </select>
            </div>
            <div class="form-group mb-2">
              <label>Custom Headers (JSON)</label>
              <input id="editHeaders" placeholder='{"Authorization": "Bearer token"}' />
            </div>
            <div class="flex-between">
              <button class="icon-btn" style="border:none" onclick="document.getElementById('editModal').classList.remove('active')">Cancel</button>
              <button onclick="saveEditMonitor()">Save Changes</button>
            </div>
          </div>
        </div>
      `;

      const scriptHtml = `
        <script>
          async function requestWrap(url, data) {
            await fetch(url, { method: "POST", body: JSON.stringify(data), headers: {"Content-Type":"application/json"} });
            location.reload();
          }

          async function addMonitor() {
            const name = document.getElementById("addName").value;
            const url = document.getElementById("addUrl").value;
            const method = document.getElementById("addMethod").value;
            const headers = document.getElementById("addHeaders").value;
            if(!url) return alert("URL is required");
            if(headers) {
              try { JSON.parse(headers); } catch(e) { return alert("Headers must be valid JSON"); }
            }
            await requestWrap("/api/add", { name, url, method, headers: headers || "{}" });
          }

          async function deleteMonitor(id) {
            if(!confirm("Are you sure you want to delete this monitor?")) return;
            await requestWrap("/api/delete", { id });
          }

          function openEditModal(monitor) {
            document.getElementById("editId").value = monitor.id;
            document.getElementById("editName").value = monitor.name || '';
            document.getElementById("editUrl").value = monitor.url;
            document.getElementById("editMethod").value = monitor.method || 'GET';
            document.getElementById("editHeaders").value = monitor.headers === "{}" || !monitor.headers ? "" : monitor.headers;
            document.getElementById("editModal").classList.add("active");
          }

          async function saveEditMonitor() {
            const id = Number(document.getElementById("editId").value);
            const name = document.getElementById("editName").value;
            const url = document.getElementById("editUrl").value;
            const method = document.getElementById("editMethod").value;
            const headers = document.getElementById("editHeaders").value;
            if(!url) return alert("URL is required");
            if(headers) {
              try { JSON.parse(headers); } catch(e) { return alert("Headers must be valid JSON"); }
            }
            await requestWrap("/api/edit", { id, name, url, method, headers: headers || "{}" });
          }
        </script>
      `;

      return new Response(HTML_WRAPPER("Dashboard - Uptime Monitor", bodyHtml, scriptHtml), { headers: { "Content-Type": "text/html" } });
    }

    // --- SETTINGS VIEW ---
    if (url.pathname === "/settings") {
      const bodyHtml = `
        <div class="container">
          ${navHtml}
          
          <div class="glass" style="padding: 2rem; max-width: 600px; margin: 0 auto">
            <h2 class="mb-2">Application Settings</h2>
            
            <h3 class="mb-1" style="font-size:1.1rem; border-bottom:1px solid var(--border-color); padding-bottom:8px">Telegram Notifications</h3>
            <p class="mb-1" style="font-size:0.85rem">Get instant alerts via Telegram when a monitor goes down or comes back up.</p>
            
            <div class="form-group">
              <label>Bot Token</label>
              <input id="tgToken" placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11" value="${config.tgToken || ''}" />
            </div>
            <div class="form-group mb-2">
              <label>Chat ID</label>
              <input id="tgChatId" placeholder="-1001234567890 or 123456789" value="${config.tgChatId || ''}" />
            </div>

            <h3 class="mb-1" style="font-size:1.1rem; border-bottom:1px solid var(--border-color); padding-bottom:8px; margin-top:2rem">Admin Credentials</h3>
            <div class="form-group">
              <label>Username</label>
              <input id="username" value="${config.username}" />
            </div>
            <div class="form-group mb-2">
              <label>New Password (Leave blank to keep current)</label>
              <input id="password" type="password" placeholder="••••••••" />
            </div>

            <div style="text-align: right">
              <button onclick="saveSettings()">Save Configuration</button>
            </div>
          </div>
        </div>
      `;

      const scriptHtml = `
        <script>
          async function saveSettings() {
            const payload = {
              tgToken: document.getElementById("tgToken").value,
              tgChatId: document.getElementById("tgChatId").value,
              username: document.getElementById("username").value
            };
            const pwd = document.getElementById("password").value;
            if(pwd) payload.password = pwd;

            const btn = document.querySelector('button');
            const ogText = btn.innerText;
            btn.innerText = "Saving...";
            
            await fetch("/api/settings", { 
              method: "POST", 
              body: JSON.stringify(payload), 
              headers: {"Content-Type":"application/json"} 
            });
            
            btn.innerText = "Saved!";
            setTimeout(() => btn.innerText = ogText, 2000);
          }
        </script>
      `;

      return new Response(HTML_WRAPPER("Settings - Uptime Monitor", bodyHtml, scriptHtml), { headers: { "Content-Type": "text/html" } });
    }

    return new Response("Not Found", { status: 404 });
  },

  // ================= CRON SCHEDULE =================
  async scheduled(event, env, ctx) {
    const rawData = await env.KV_NAME.get("urls");
    if (!rawData) return;
    let data = JSON.parse(rawData);
    const config = await getConfig(env);

    let changed = false;
    let newIncidents = [];
    let resolvedIncidents = [];

    await Promise.all(data.map(async (item) => {
      let currentLatency = "-";
      let resOk = false;
      let resCode = "ERR";
      
      const start = Date.now();
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout
      
      try {
        let parsedHeaders = { "User-Agent": "Mini-Uptime-Monitor/1.0" };
        try {
          if (item.headers && item.headers !== "{}") {
            const customHeaders = JSON.parse(item.headers);
            parsedHeaders = { ...parsedHeaders, ...customHeaders };
          }
        } catch(e) {}

        const res = await fetch(item.url, { 
          method: item.method || "GET",
          headers: parsedHeaders,
          signal: controller.signal
        });
        clearTimeout(timeoutId);
        
        currentLatency = Date.now() - start;
        resOk = res.ok;
        resCode = res.status;
      } catch (err) {
        // Will be treated as fail
      }

      // Initialize fails if undefined
      if (item.fails === undefined) item.fails = 0;
      
      let newStatus = item.status || "unknown";
      
      if (resOk) {
        item.fails = 0;
        newStatus = "UP";
      } else {
        item.fails++;
        if (item.fails >= 3 || item.status === "unknown") {
          newStatus = "DOWN"; // Set to DOWN after 3 consecutive failures
        }
      }

      // Check for state flipping -> Save KV
      if (item.status !== newStatus || item.code !== resCode) {
        
        if (item.status !== newStatus) {
           await sendTelegramAlert(config, item, newStatus, resCode);
           
           if (newStatus === "DOWN" && item.status === "UP") newIncidents.push(item);
           if (newStatus === "UP" && item.status === "DOWN") resolvedIncidents.push(item);
           
           item.latency = currentLatency; 
           item.last = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
        }
        
        item.status = newStatus;
        item.code = resCode;
        changed = true;
      } else if (item.fails > 0 && item.fails < 3 && item.status === "UP") {
        // We update KV just to preserve the fails counter, but don't consider it fully DOWN yet
        // This is safe because fails reset to 0 quickly on success.
        changed = true;
      }
    }));

    if (changed) {
      await env.KV_NAME.put("urls", JSON.stringify(data));
    }
    
    // Append to History Log cleanly without race condition
    if (newIncidents.length > 0 || resolvedIncidents.length > 0) {
       let incidents = [];
       try { const rawInc = await env.KV_NAME.get("incidents"); if(rawInc) incidents = JSON.parse(rawInc); } catch(e){}
       
       newIncidents.forEach(item => {
           incidents.unshift({
             monitorId: item.id,
             name: item.name || item.url,
             downAt: Date.now(),
             date: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
             duration: null
           });
       });
       
       resolvedIncidents.forEach(item => {
           let inc = incidents.find(x => x.monitorId === item.id && x.duration === null);
           if (inc) {
             const diff = Date.now() - inc.downAt;
             const mins = Math.floor(diff / 60000);
             inc.duration = mins < 1 ? "< 1 min" : mins + " mins";
           }
       });
       
       if(incidents.length > 50) incidents = incidents.slice(0, 50); // Keep last 50
       await env.KV_NAME.put("incidents", JSON.stringify(incidents));
    }
  }
};
