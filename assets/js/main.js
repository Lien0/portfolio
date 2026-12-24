import { getLanguage, getContent, setLanguage } from "./i18n.js";
import { renderFooter, renderHeader } from "./layout.js";
import { pages } from "./pages.js";

const LOADER_MIN_MS = 500;
const page = document.body.dataset.page;

/** Draws the whole page in the active language. */
function render() {
  const content = getContent();

  document.documentElement.lang = getLanguage();
  document.title = `${content.meta[page].title} | Enrique Liera`;
  document
    .querySelector('meta[name="description"]')
    .setAttribute("content", content.meta[page].description);

  // The home page is a landing screen: it has no navigation bar
  if (page !== "home") renderHeader(content, page);
  document.querySelector(".main").innerHTML = pages[page](content);
  renderFooter(content, switchLanguage);
}

function switchLanguage() {
  setLanguage(getLanguage() === "en" ? "es" : "en");
  render();
  // The button was redrawn, so give keyboard focus back to it
  document.querySelector(".footer__lang").focus({ preventScroll: true });
}

render();
setTimeout(
  () => document.querySelector(".loader").classList.add("loader--hidden"),
  LOADER_MIN_MS
);
