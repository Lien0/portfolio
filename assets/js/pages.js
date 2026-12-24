import { projects } from "./data/projects.js";

const bullets = (items) =>
  `<ul class="bullets">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;

const externalLink = (href, label) =>
  `<a class="text-link" href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;

const home = ({ home }) => `
  <h1 class="page-title">${home.title}</h1>
  <p class="home__text">${home.text}</p>
  <a class="home__button" href="/assets/pages/information.html" aria-label="${home.button}">
    <img src="/assets/img/liera-portada.jpg" alt="" width="673" height="297" />
  </a>
`;

const job = ({ title, meta, items, link }) => `
  <article class="job">
    <h3 class="job__title">${title}</h3>
    <p class="job__meta">${meta}</p>
    ${bullets(items)}
    ${link ? externalLink(link.href, link.label) : ""}
  </article>
`;

const information = ({ information: info }) => `
  <h1 class="page-title">${info.title}</h1>
  <div class="information">
    <section class="card card--wide">
      <h2 class="card__title">${info.experience.title}</h2>
      ${info.experience.jobs.map(job).join("")}
    </section>
    <section class="card card--wide">
      <h2 class="card__title">${info.skills.title}</h2>
      ${bullets(info.skills.items)}
    </section>
    <section class="card">
      <h2 class="card__title">${info.education.title}</h2>
      ${bullets(info.education.items)}
    </section>
    <section class="card">
      <h2 class="card__title">${info.certifications.title}</h2>
      ${bullets(info.certifications.items)}
    </section>
    <section class="card card--wide story">
      <h2 class="card__title">${info.story.title}</h2>
      ${info.story.paragraphs.map((text) => `<p>${text}</p>`).join("")}
    </section>
  </div>
`;

const projectCard = ({ id, url, isRepo, isFeatured, width, height, tags }, text) => `
  <article class="card project ${isFeatured ? "project--featured" : ""}">
    <img class="project__img" src="/assets/img/project-${id}.webp" alt="${text.items[id].alt}" width="${width}" height="${height}" loading="lazy" />
    <h2 class="card__title">${text.items[id].title}</h2>
    <ul class="project__tags">${tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
    <p>${text.items[id].description}</p>
    ${externalLink(url, `${isRepo ? text.viewCode : text.viewSite}: ${text.items[id].title}`)}
  </article>
`;

const projectsPage = ({ projects: text }) => `
  <h1 class="page-title">${text.title}</h1>
  <div class="projects">
    ${projects.map((project) => projectCard(project, text)).join("")}
  </div>
  <p class="card projects__note">${text.note}</p>
`;

const collaborations = ({ collaborations: text }) => `
  <h1 class="page-title">${text.title}</h1>
  <p>${text.empty}</p>
`;

/** Each page is a function that turns the active language's content into HTML. */
export const pages = { home, information, projects: projectsPage, collaborations };
