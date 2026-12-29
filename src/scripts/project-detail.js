import { PROJECTS, createAction, createTechChip, i18nText, make } from "./projects.js";

function createScreenCard(screen, index) {
  const figure = make("figure", "screen-card");
  figure.setAttribute("data-reveal", "");
  figure.setAttribute("data-tilt-card", "");

  const stage = make("div", "screen-card__media");
  const img = document.createElement("img");
  img.className = "screen-card__image";
  img.src = screen.src;
  img.width = 1440;
  img.height = 900;
  img.loading = index === 0 ? "eager" : "lazy";
  img.decoding = "async";
  img.setAttribute("data-i18n-alt", screen.titleKey);

  const overlay = make("div", "screen-card__overlay");
  overlay.append(
    i18nText("p", "screen-card__overlay-title", screen.titleKey),
    i18nText("p", "screen-card__overlay-desc", screen.descKey),
  );

  const toggle = make("button", "screen-card__touch-btn");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("data-i18n-label", "pages.projects.touchToggleLabel");
  toggle.append(i18nText("span", "screen-card__touch-hint", "pages.projects.touchHint"));

  toggle.addEventListener("click", () => {
    const open = stage.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  stage.append(img, overlay, toggle);

  const caption = make("figcaption", "screen-card__caption");
  const num = make("span", "screen-card__index");
  num.setAttribute("aria-hidden", "true");
  num.textContent = String(index + 1).padStart(2, "0");

  const meta = make("div", "screen-card__meta");
  meta.append(
    i18nText("h3", "screen-card__title", screen.titleKey),
    i18nText("p", "screen-card__desc", screen.descKey),
  );

  caption.append(num, meta);
  figure.append(stage, caption);
  return figure;
}

export function initProjectDetail() {
  if (document.body.dataset.page !== "projectDetail") return;

  const container = document.getElementById("project-detail-root");
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const requestedId = params.get("id");
  const project = PROJECTS.find((item) => item.id === requestedId) || PROJECTS[0];
  if (!project) return;

  const baseKey = `pages.projects.items.${project.key}`;

  const header = make("header", "detail-hero");
  header.append(
    i18nText("p", "detail-hero__eyebrow", "pages.projectDetail.eyebrow"),
    i18nText("h1", "detail-hero__title", `${baseKey}.name`),
    i18nText("p", "detail-hero__purpose", `${baseKey}.purpose`),
    i18nText("p", "detail-hero__desc", `${baseKey}.description`),
  );

  const metaGrid = make("div", "detail-meta");
  const roleBox = make("div", "detail-meta__box");
  roleBox.append(
    i18nText("h2", "detail-meta__label", "pages.projectDetail.roleLabel"),
    i18nText("p", "detail-meta__value", `${baseKey}.role`),
  );

  const techBox = make("div", "detail-meta__box");
  techBox.append(i18nText("h2", "detail-meta__label", "pages.projects.techLabel"));
  const techList = make("ul", "detail-meta__techs");
  techList.setAttribute("role", "list");
  for (const tech of project.tech || []) {
    const chip = createTechChip(tech);
    if (chip) techList.append(chip);
  }
  techBox.append(techList);
  metaGrid.append(roleBox, techBox);

  const actions = make("div", "detail-actions");
  const demo = createAction(project.demoUrl, "pages.projects.demo", "primary", `${baseKey}.name`);
  const code = createAction(project.codeUrl, "pages.projects.code", "secondary", `${baseKey}.name`);
  if (demo) actions.append(demo);
  if (code) actions.append(code);

  const fragment = document.createDocumentFragment();
  fragment.append(header, metaGrid);
  if (actions.children.length) fragment.append(actions);

  if (Array.isArray(project.featureKeys) && project.featureKeys.length > 0) {
    const featuresSection = make("section", "detail-features");
    featuresSection.setAttribute("aria-labelledby", "features-heading");
    const featuresHeading = i18nText("h2", "detail-features__heading", "pages.projectDetail.featuresTitle");
    featuresHeading.id = "features-heading";

    const featureList = make("ul", "detail-features__list");
    featureList.setAttribute("role", "list");
    project.featureKeys.forEach((key, index) => {
      const item = make("li", "detail-features__item");
      const num = make("span", "detail-features__index");
      num.setAttribute("aria-hidden", "true");
      num.textContent = String(index + 1).padStart(2, "0");
      item.append(num, i18nText("p", "detail-features__text", key));
      featureList.append(item);
    });

    featuresSection.append(featuresHeading, featureList);
    fragment.append(featuresSection);
  }

  if (Array.isArray(project.screens) && project.screens.length > 0) {
    const screensSection = make("section", "detail-screens");
    screensSection.setAttribute("aria-labelledby", "screens-heading");
    const screensHeading = i18nText("h2", "detail-screens__heading", "pages.projectDetail.screensTitle");
    screensHeading.id = "screens-heading";
    const screensLead = i18nText("p", "detail-screens__lead", "pages.projectDetail.screensLead");

    const grid = make("div", "detail-screens__grid");
    project.screens.forEach((screen, index) => {
      grid.append(createScreenCard(screen, index));
    });

    screensSection.append(screensHeading, screensLead, grid);
    fragment.append(screensSection);
  } else {
    const highlightsSection = make("section", "detail-screens");
    highlightsSection.setAttribute("aria-labelledby", "highlights-heading");
    const heading = i18nText("h2", "detail-screens__heading", "pages.projectDetail.highlightsTitle");
    heading.id = "highlights-heading";
    const lead = i18nText("p", "detail-screens__lead", `${baseKey}.touchDesc`);
    highlightsSection.append(heading, lead);
    fragment.append(highlightsSection);
  }

  container.replaceChildren(fragment);

  const fallback = document.querySelector("[data-detail-fallback]");
  if (fallback) fallback.hidden = true;
}
