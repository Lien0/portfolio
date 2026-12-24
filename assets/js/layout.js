const LINKS = [
  { id: "information", href: "/assets/pages/information.html" },
  { id: "projects", href: "/assets/pages/projects.html" },
  { id: "collaborations", href: "/assets/pages/collaborations.html" },
];

/** Renders the navigation bar and wires the mobile menu. */
export function renderHeader({ nav }, currentPage) {
  const header = document.querySelector(".header");

  header.innerHTML = `
    <a class="header__logo" href="/" aria-label="${nav.home}">
      <img src="/assets/icons/liera-icon.jpg" alt="" width="906" height="405" />
    </a>
    <button class="menu__toggle" type="button" aria-label="${nav.menu}" aria-expanded="false" aria-controls="menu">
      <span class="menu__bars"></span>
    </button>
    <nav class="menu" id="menu" aria-label="${nav.label}">
      <ul class="menu__list">
        ${LINKS.map(({ id, href }) => `
          <li>
            <a class="menu__link" href="${href}" ${id === currentPage ? 'aria-current="page"' : ""}>${nav[id]}</a>
          </li>`).join("")}
      </ul>
    </nav>
  `;

  const toggle = header.querySelector(".menu__toggle");
  const menu = header.querySelector(".menu");

  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    menu.classList.toggle("menu--open", open);
    document.body.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () =>
    setOpen(toggle.getAttribute("aria-expanded") !== "true")
  );
  header.onkeydown = (event) => {
    if (event.key === "Escape" && menu.classList.contains("menu--open")) {
      setOpen(false);
      toggle.focus();
    }
  };
}

/** Renders the footer, including the language button. */
export function renderFooter({ footer }, onSwitchLanguage) {
  const element = document.querySelector(".footer");

  element.innerHTML = `
    <div class="footer__social">
      <a href="https://www.linkedin.com/in/enrique-liera-99a970222/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
        <i class="fa-brands fa-linkedin" aria-hidden="true"></i>
      </a>
      <a href="https://github.com/Lien0" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
        <i class="fa-brands fa-github" aria-hidden="true"></i>
      </a>
    </div>
    <a class="footer__email" href="mailto:lic0231@gmail.com?subject=${encodeURIComponent(footer.emailSubject)}">lic0231@gmail.com</a>
    <button class="footer__lang" type="button" lang="${footer.switchTo.code}">${footer.switchTo.label}</button>
    <p class="footer__copy">&copy; 2026 Enrique Liera Chávez. ${footer.rights}</p>
  `;

  element.querySelector(".footer__lang").addEventListener("click", onSwitchLanguage);
}
