class SiteHeader extends HTMLElement {
  static observedAttributes = ["title", "subtitle", "image"];

  connectedCallback() {
    this.render();
    this.resizeObserver = new ResizeObserver(() => this.updatePageOffset());
    this.resizeObserver.observe(this.querySelector("header"));
    this.updatePageOffset();
  }

  disconnectedCallback() {
    this.resizeObserver.disconnect();
    document.documentElement.style.removeProperty("--site-header-height");
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (
      this.isConnected &&
      this.querySelector("header") &&
      oldValue !== newValue
    ) {
      this.updateContent(name);
    }
  }

  render() {
    // Keep the drawer and its listeners intact when the header reconnects.
    if (!this.querySelector("header")) {
      this.innerHTML = `
<header>
    <div class="header-container">
        <div class="info-container">
            <h1 class="nadpis"></h1>
            <h4 class="podnadpis-container nadpis"></h4>
        </div>
        <div class="menu-container">
            <button type="button" class="menu-toggle" aria-label="Hlavní nabídka"
                aria-controls="sideMenu" aria-expanded="false" onclick="toggleMenu()" disabled>
                <img class="menu-btn menu" alt="">
            </button>
        </div>
    </div>
    <site-menu class="side-menu" id="sideMenu" inert></site-menu>
</header>`;
    }
    this.updateContent();
  }

  updateContent(name) {
    if (!name || name === "title") {
      this.querySelector("h1").textContent =
        this.getAttribute("title") || "LARP";
    }
    if (!name || name === "subtitle") {
      const subtitle = this.getAttribute("subtitle") || "";
      const element = this.querySelector(".podnadpis-container");
      // Page-authored subtitles can contain links to related events.
      element.innerHTML = subtitle;
      element.hidden = !subtitle;
    }
    if (!name || name === "image") {
      this.querySelector(".menu-btn").src = this.getAttribute("image") || "";
    }
  }

  updatePageOffset() {
    // CSS handles horizontal layout; only the fixed header's height needs JS.
    document.documentElement.style.setProperty(
      "--site-header-height",
      `${this.querySelector("header").getBoundingClientRect().height}px`,
    );
  }
}

customElements.define("site-header", SiteHeader);
