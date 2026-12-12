/* Shared header, language toggle (EN / PT-BR) and study progress for every page.
   To add a page: create the .html file (copy any page), then add one line in NAV below. */
const NAV = [
  { id: "home", en: "Home", pt: "Início", href: "index.html" },
  { id: "concepts", en: "Concepts", pt: "Conceitos", items: [
    { id: "about", en: "What is QA (roles & STLC)", pt: "O que é QA (papéis e STLC)", href: "about.html" },
    { id: "methodology", en: "Agile & Scrum", pt: "Ágil e Scrum", href: "methodology.html" },
    { id: "principles", en: "Testing principles", pt: "Princípios de teste", href: "principles.html", soon: 1 },
    { id: "levels", en: "Test levels & the pyramid", pt: "Níveis de teste e a pirâmide", href: "levels.html", soon: 1 },
    { id: "quality-models", en: "Quality models (ISO 25010)", pt: "Modelos de qualidade (ISO 25010)", href: "quality-models.html", soon: 1 },
  ] },
  { id: "tests", en: "Test types", pt: "Tipos de teste", items: [
    { id: "funcionais", en: "Functional tests", pt: "Testes funcionais", href: "funcionais.html" },
    { id: "nao-funcionais", en: "Non-functional tests", pt: "Testes não funcionais", href: "nao-funcionais.html" },
    { id: "regressao", en: "Regression, smoke & sanity", pt: "Regressão, smoke e sanity", href: "regressao.html" },
    { id: "exploratorios", en: "Exploratory tests", pt: "Testes exploratórios", href: "exploratorios.html" },
    { id: "automatizados", en: "Automated testing", pt: "Testes automatizados", href: "automatizados.html" },
  ] },
  { id: "design", en: "Test design", pt: "Projeto de testes", items: [
    { id: "techniques", en: "Test design techniques", pt: "Técnicas de teste", href: "techniques.html" },
    { id: "test-cases", en: "Writing test cases", pt: "Escrevendo casos de teste", href: "test-cases.html", soon: 1 },
    { id: "bug-report", en: "Bug reports", pt: "Relatos de bug", href: "bug-report.html" },
    { id: "test-plan", en: "Test plan & strategy", pt: "Plano e estratégia de teste", href: "test-plan.html", soon: 1 },
  ] },
  { id: "tech", en: "Tools & tech", pt: "Ferramentas e técnica", items: [
    { id: "api-testing", en: "API testing (HTTP/REST)", pt: "Testes de API (HTTP/REST)", href: "api-testing.html" },
    { id: "sql", en: "SQL for QA", pt: "SQL para QA", href: "sql.html" },
    { id: "git-terminal", en: "Git & terminal", pt: "Git e terminal", href: "git-terminal.html", soon: 1 },
    { id: "devtools", en: "Browser DevTools", pt: "DevTools do navegador", href: "devtools.html", soon: 1 },
    { id: "web-automation", en: "Web automation (Playwright/Cypress/Selenium)", pt: "Automação web (Playwright/Cypress/Selenium)", href: "web-automation.html", soon: 1 },
    { id: "bdd", en: "BDD & Gherkin", pt: "BDD e Gherkin", href: "bdd.html", soon: 1 },
    { id: "ci-cd", en: "CI/CD for testers", pt: "CI/CD para testers", href: "ci-cd.html", soon: 1 },
  ] },
  { id: "special", en: "Specializations", pt: "Especializações", items: [
    { id: "performance", en: "Performance testing", pt: "Testes de performance", href: "performance.html", soon: 1 },
    { id: "security", en: "Security testing", pt: "Testes de segurança", href: "security.html", soon: 1 },
    { id: "accessibility", en: "Accessibility testing", pt: "Testes de acessibilidade", href: "accessibility.html", soon: 1 },
    { id: "mobile", en: "Mobile testing", pt: "Testes mobile", href: "mobile.html", soon: 1 },
    { id: "game", en: "Game QA", pt: "QA de games", href: "game.html", soon: 1 },
    { id: "data-testing", en: "Data / ETL testing", pt: "Testes de dados / ETL", href: "data-testing.html", soon: 1 },
    { id: "ai-testing", en: "Testing AI systems", pt: "Testando sistemas de IA", href: "ai-testing.html", soon: 1 },
  ] },
  { id: "career", en: "Career", pt: "Carreira", items: [
    { id: "roles", en: "QA jobs & career paths", pt: "Vagas e trilhas de carreira em QA", href: "roles.html", soon: 1 },
    { id: "certifications", en: "Certifications (ISTQB…)", pt: "Certificações (ISTQB…)", href: "certifications.html", soon: 1 },
    { id: "interview", en: "Interview prep", pt: "Preparação para entrevistas", href: "interview.html", soon: 1 },
    { id: "glossary", en: "Glossary", pt: "Glossário", href: "glossary.html" },
  ] },
  { id: "practice", en: "Practice", pt: "Prática", items: [
    { id: "examples", en: "Examples & templates", pt: "Exemplos e modelos", href: "examples.html", soon: 1 },
    { id: "exercises", en: "Exercises & practice sites", pt: "Exercícios e sites de prática", href: "exercises.html", soon: 1 },
  ] },
];

const T = {
  en: { title: "My QA Learning Journey", studied: "I studied this page", soon: "soon", progress: "Your progress", of: "of", pages: "pages studied", footer: "Built while studying QA", road: "Study roadmap" },
  pt: { title: "Minha Jornada de Aprendizado em QA", studied: "Já estudei esta página", soon: "em breve", progress: "Seu progresso", of: "de", pages: "páginas estudadas", footer: "Feito durante os estudos de QA", road: "Roteiro de estudos" },
};

const pageId = document.body.dataset.page || "home";
let lang = localStorage.getItem("qa-lang") || ((navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
const studied = new Set(JSON.parse(localStorage.getItem("qa-studied") || "[]"));
const flat = () => NAV.flatMap((g) => g.items || [g]);
const label = (o) => o[lang];

function inGroup(g) { return g.id === pageId || (g.items || []).some((i) => i.id === pageId); }

function render() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.documentElement.dataset.lang = lang;
  const here = flat().find((p) => p.id === pageId);
  document.title = (here && pageId !== "home" ? label(here) + " · " : "") + T[lang].title;

  const menu = NAV.map((g) => {
    if (!g.items) return `<li><a href="${g.href}" class="${inGroup(g) ? "active" : ""}">${label(g)}</a></li>`;
    const subs = g.items.map((i) => i.soon
      ? `<li class="soon"><span>${label(i)} <small>${T[lang].soon}</small></span></li>`
      : `<li><a href="${i.href}">${label(i)}</a></li>`).join("");
    return `<li class="dropdown"><a href="#" class="${inGroup(g) ? "active" : ""}">${label(g)} ▾</a><ul class="submenu">${subs}</ul></li>`;
  }).join("");
  document.getElementById("site-header").innerHTML = `
    <div class="logo"><a href="index.html"><img src="emoji-iandra.png" alt="Iandra" width="45"></a></div>
    <nav><ul class="menu">${menu}<li><button class="lang-toggle" id="lang-toggle" aria-label="Language">${lang === "en" ? "PT" : "EN"}</button></li></ul></nav>`;
  document.getElementById("lang-toggle").onclick = () => { lang = lang === "en" ? "pt" : "en"; localStorage.setItem("qa-lang", lang); render(); };

  // "I studied this" checkbox at the end of every content page
  const box = document.getElementById("studied-box");
  if (box && here) {
    box.innerHTML = `<label><input type="checkbox" ${studied.has(pageId) ? "checked" : ""}> ${T[lang].studied}</label>`;
    box.querySelector("input").onchange = (e) => { e.target.checked ? studied.add(pageId) : studied.delete(pageId); localStorage.setItem("qa-studied", JSON.stringify([...studied])); };
  }

  // Roadmap on the home page
  const road = document.getElementById("roadmap");
  if (road) {
    const real = flat().filter((p) => p.items === undefined && p.id !== "home" && !p.soon);
    const done = real.filter((p) => studied.has(p.id)).length;
    road.innerHTML = `<h2>${T[lang].road}</h2><p class="progress">${T[lang].progress}: <strong>${done}</strong> ${T[lang].of} ${real.length} ${T[lang].pages}</p>` +
      NAV.filter((g) => g.items).map((g) => `<div class="road-group"><h3>${label(g)}</h3><ul>` + g.items.map((i) => i.soon
        ? `<li class="soon">○ ${label(i)} <small>${T[lang].soon}</small></li>`
        : `<li>${studied.has(i.id) ? "✅" : "⬜"} <a href="${i.href}">${label(i)}</a></li>`).join("") + `</ul></div>`).join("");
  }
  const foot = document.getElementById("site-footer");
  if (foot) foot.innerHTML = `${T[lang].footer} · <a href="https://github.com/IandraRC/QA">GitHub</a>`;
}
render();
