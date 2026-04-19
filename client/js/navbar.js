// ============================================================
//  NAVBAR.JS  –  Injects navbar + sidebar into every page
// ============================================================

function injectNavbar(activePage) {
  const navHTML = `
  <!-- ── TOP NAVBAR ── -->
  <nav class="navbar" id="mainNav">
    <div class="nav-inner">
      <!-- Logo -->
      <a href="home.html" class="nav-logo">
        <span class="logo-icon">🏥</span>
        <span class="logo-text">CrowdCare</span>
      </a>

      <!-- Desktop Links -->
      <ul class="nav-links" id="navLinks">
        <li><a href="home.html"           class="${activePage==='home'         ?'active':''}">Home</a></li>
        <li><a href="hospital-check.html" class="${activePage==='hospital'     ?'active':''}">Hospital Check</a></li>
        <li><a href="suggestions.html"    class="${activePage==='suggestions'  ?'active':''}">Suggestions</a></li>
        <li><a href="contact.html"        class="${activePage==='contact'      ?'active':''}">Contact Us</a></li>
        <li><a href="profile.html"        class="${activePage==='profile'      ?'active':''}">Profile</a></li>
      </ul>

      <!-- Right Controls -->
      <div class="nav-right">
        <img class="nav-avatar" src="" alt="User" onclick="window.location.href='profile.html'" />
        <button class="hamburger" onclick="toggleSidebar()" aria-label="Menu">
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </nav>

  <!-- ── RIGHT SIDEBAR ── -->
  <div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>
  <aside class="sidebar" id="sidebar">
    <div class="sidebar-header">
      <div class="sidebar-user">
        <img class="nav-avatar sidebar-avatar" src="" alt="User"/>
        <div>
          <div class="nav-username sidebar-name">Loading...</div>
          <div class="sidebar-role" id="sidebarRole">User</div>
        </div>
      </div>
      <button class="sidebar-close" onclick="closeSidebar()">✕</button>
    </div>

    <nav class="sidebar-nav">
      <a href="home.html"           class="sidebar-link ${activePage==='home'        ?'active':''}"><span>🏠</span> Home</a>
      <a href="hospital-check.html" class="sidebar-link ${activePage==='hospital'    ?'active':''}"><span>🏥</span> Hospital Check</a>
      <a href="suggestions.html"    class="sidebar-link ${activePage==='suggestions' ?'active':''}"><span>💡</span> Suggestions</a>
      <a href="contact.html"        class="sidebar-link ${activePage==='contact'     ?'active':''}"><span>📞</span> Contact Us</a>
      <a href="profile.html"        class="sidebar-link ${activePage==='profile'     ?'active':''}"><span>👤</span> Profile</a>
      <a href="admin.html"          class="sidebar-link admin-link" id="adminLink"   style="display:none"><span>🔐</span> Admin Panel</a>
    </nav>

    <div class="sidebar-footer">
      <button class="logout-btn" onclick="logout()">
        <span>🚪</span> Logout
      </button>
    </div>
  </aside>
  `;

  // Inject before first child of body
  document.body.insertAdjacentHTML("afterbegin", navHTML);

  // Show admin link if user is admin
  setTimeout(() => {
    if (window.isAdmin) {
      const adminLink = document.getElementById("adminLink");
      const roleEl    = document.getElementById("sidebarRole");
      if (adminLink) adminLink.style.display = "flex";
      if (roleEl)    roleEl.textContent = "Admin";
    }
  }, 1500);
}

function toggleSidebar() {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarOverlay").classList.toggle("open");
  document.body.classList.toggle("sidebar-open");
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("open");
  document.body.classList.remove("sidebar-open");
}

// Close sidebar on ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeSidebar();
});