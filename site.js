/* Shared header and language toggle (EN / PT-BR) for every page.
   To add a page: create the .html file (copy any page), then add one line in NAV below. */
const NAV = [
  { id: "home", en: "Home", pt: "Início", href: "index.html" },
  { id: "concepts", en: "Concepts", pt: "Conceitos", items: [
    { id: "about", en: "What is QA (roles & STLC)", pt: "O que é QA (papéis e STLC)", href: "about.html" },
    { id: "methodology", en: "Agile & Scrum", pt: "Ágil e Scrum", href: "methodology.html" },
    { id: "principles", en: "Testing principles", pt: "Princípios de teste", href: "principles.html" },
    { id: "levels", en: "Test levels & the pyramid", pt: "Níveis de teste e a pirâmide", href: "levels.html" },
    { id: "quality-models", en: "Quality models (ISO 25010)", pt: "Modelos de qualidade (ISO 25010)", href: "quality-models.html" },
    { id: "risk-based", en: "Risk-based testing", pt: "Testes baseados em risco", href: "risk-based.html" },
    { id: "static-testing", en: "Static testing & reviews", pt: "Testes estáticos e revisões", href: "static-testing.html" },
    { id: "agile-devops-testing", en: "Testing in Agile & DevOps", pt: "Testes em times Ágeis e DevOps", href: "agile-devops-testing.html" },
    { id: "famous-failures", en: "Famous software failures", pt: "Falhas famosas de software", href: "famous-failures.html" },
  ] },
  { id: "tests", en: "Test types", pt: "Tipos de teste", items: [
    { id: "funcionais", en: "Functional tests", pt: "Testes funcionais", href: "funcionais.html" },
    { id: "nao-funcionais", en: "Non-functional tests", pt: "Testes não funcionais", href: "nao-funcionais.html" },
    { id: "regressao", en: "Regression, smoke & sanity", pt: "Regressão, smoke e sanity", href: "regressao.html" },
    { id: "exploratorios", en: "Exploratory tests", pt: "Testes exploratórios", href: "exploratorios.html" },
    { id: "automatizados", en: "Automated testing", pt: "Testes automatizados", href: "automatizados.html" },
    { id: "usability", en: "Usability & UX testing", pt: "Testes de usabilidade e UX", href: "usability.html" },
    { id: "localization", en: "Localization & i18n testing", pt: "Testes de localização e i18n", href: "localization.html" },
    { id: "compatibility", en: "Compatibility & visual testing", pt: "Testes de compatibilidade e visuais", href: "compatibility.html" },
    { id: "uat-release", en: "UAT & release testing", pt: "UAT e testes de release", href: "uat-release.html" },
  ] },
  { id: "design", en: "Test design", pt: "Projeto de testes", items: [
    { id: "techniques", en: "Test design techniques", pt: "Técnicas de teste", href: "techniques.html" },
    { id: "heuristics-oracles", en: "Heuristics & test oracles", pt: "Heurísticas e oráculos de teste", href: "heuristics-oracles.html" },
    { id: "test-cases", en: "Writing test cases", pt: "Escrevendo casos de teste", href: "test-cases.html" },
    { id: "bug-report", en: "Bug reports", pt: "Relatos de bug", href: "bug-report.html" },
    { id: "test-plan", en: "Test plan & strategy", pt: "Plano e estratégia de teste", href: "test-plan.html" },
    { id: "test-data", en: "Test data & environments", pt: "Dados e ambientes de teste", href: "test-data.html" },
    { id: "metrics", en: "QA metrics & reporting", pt: "Métricas e relatórios de QA", href: "metrics.html" },
  ] },
  { id: "tech", en: "Tools & tech", pt: "Ferramentas e técnica", items: [
    { id: "web-fundamentals", en: "How the web works", pt: "Como a web funciona", href: "web-fundamentals.html" },
    { id: "api-testing", en: "API testing (HTTP/REST)", pt: "Testes de API (HTTP/REST)", href: "api-testing.html" },
    { id: "backend-testing", en: "Microservices, queues & GraphQL", pt: "Microsserviços, filas e GraphQL", href: "backend-testing.html" },
    { id: "data-formats", en: "Data formats & regex", pt: "Formatos de dados e regex", href: "data-formats.html" },
    { id: "sql", en: "SQL for QA", pt: "SQL para QA", href: "sql.html" },
    { id: "git-terminal", en: "Git & terminal", pt: "Git e terminal", href: "git-terminal.html" },
    { id: "devtools", en: "Browser DevTools", pt: "DevTools do navegador", href: "devtools.html" },
    { id: "programming", en: "Programming for QA", pt: "Programação para QA", href: "programming.html" },
    { id: "unit-testing", en: "Unit testing & TDD", pt: "Testes unitários e TDD", href: "unit-testing.html" },
    { id: "web-automation", en: "Web automation (Playwright/Cypress/Selenium)", pt: "Automação web (Playwright/Cypress/Selenium)", href: "web-automation.html" },
    { id: "automation-strategy", en: "Automation strategy & frameworks", pt: "Estratégia e frameworks de automação", href: "automation-strategy.html" },
    { id: "bdd", en: "BDD & Gherkin", pt: "BDD e Gherkin", href: "bdd.html" },
    { id: "contract-testing", en: "Contract testing", pt: "Testes de contrato", href: "contract-testing.html" },
    { id: "ci-cd", en: "CI/CD for testers", pt: "CI/CD para testers", href: "ci-cd.html" },
    { id: "docker-cloud", en: "Docker & cloud basics", pt: "Docker e nuvem (noções)", href: "docker-cloud.html" },
    { id: "test-management", en: "Jira & test management tools", pt: "Jira e ferramentas de gestão de testes", href: "test-management.html" },
    { id: "observability", en: "Logs, monitoring & testing in production", pt: "Logs, monitoramento e testes em produção", href: "observability.html" },
    { id: "ai-for-qa", en: "Using AI as a QA", pt: "Usando IA como QA", href: "ai-for-qa.html" },
  ] },
  { id: "special", en: "Specializations", pt: "Especializações", items: [
    { id: "performance", en: "Performance testing", pt: "Testes de performance", href: "performance.html" },
    { id: "security", en: "Security testing", pt: "Testes de segurança", href: "security.html" },
    { id: "accessibility", en: "Accessibility testing", pt: "Testes de acessibilidade", href: "accessibility.html" },
    { id: "mobile", en: "Mobile testing", pt: "Testes mobile", href: "mobile.html" },
    { id: "game", en: "Game QA", pt: "QA de games", href: "game.html" },
    { id: "data-testing", en: "Data / ETL testing", pt: "Testes de dados / ETL", href: "data-testing.html" },
    { id: "ai-testing", en: "Testing AI systems", pt: "Testando sistemas de IA", href: "ai-testing.html" },
    { id: "domains-compliance", en: "Domains & compliance (LGPD…)", pt: "Domínios e conformidade (LGPD…)", href: "domains-compliance.html" },
  ] },
  { id: "career", en: "Career", pt: "Carreira", items: [
    { id: "roles", en: "QA jobs & career paths", pt: "Vagas e trilhas de carreira em QA", href: "roles.html" },
    { id: "soft-skills", en: "Soft skills & working in a team", pt: "Soft skills e trabalho em equipe", href: "soft-skills.html" },    { id: "certifications", en: "Certifications (ISTQB…)", pt: "Certificações (ISTQB…)", href: "certifications.html" },    { id: "glossary", en: "Glossary", pt: "Glossário", href: "glossary.html" },
  ] },
  { id: "practice", en: "Practice", pt: "Prática", items: [
    { id: "study-plan", en: "Study plan", pt: "Plano de estudos", href: "study-plan.html" },
    { id: "cheatsheets", en: "Cheat sheets", pt: "Folhas de consulta rápida", href: "cheatsheets.html" },
    { id: "examples", en: "Examples & templates", pt: "Exemplos e modelos", href: "examples.html" },
    { id: "exercises", en: "Exercises & practice sites", pt: "Exercícios e sites de prática", href: "exercises.html" },
  ] },
];

const T = {
  en: { title: "My QA Learning Journey", footer: "Built while studying QA", skip: "Skip to content", nav: "Main menu", switch: "Mudar para português", cover: "Illustration of a QA analyst at a laptop, surrounded by icons for bugs, checklists, code, databases and metrics" },
  pt: { title: "Minha Jornada de Aprendizado em QA", footer: "Feito durante os estudos de QA", skip: "Pular para o conteúdo", nav: "Menu principal", switch: "Switch to English", cover: "Ilustração de uma analista de QA no notebook, cercada por ícones de bugs, checklists, código, banco de dados e métricas" },
};

const pageId = document.body.dataset.page || "home";
let lang = localStorage.getItem("qa-lang") || ((navigator.language || "en").toLowerCase().startsWith("pt") ? "pt" : "en");
const flat = () => NAV.flatMap((g) => g.items || [g]);
const label = (o) => o[lang];

function inGroup(g) { return g.id === pageId || (g.items || []).some((i) => i.id === pageId); }

function render() {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  document.documentElement.dataset.lang = lang;
  const here = flat().find((p) => p.id === pageId);
  document.title = (here && pageId !== "home" ? label(here) + " · " : "") + T[lang].title;

  const cur = (i) => (i.id === pageId ? ' aria-current="page"' : "");
  const menu = NAV.map((g) => {
    if (!g.items) return `<li><a href="${g.href}" class="${inGroup(g) ? "active" : ""}"${cur(g)}>${label(g)}</a></li>`;
    const subs = g.items.map((i) => `<li><a href="${i.href}"${cur(i)}>${label(i)}</a></li>`).join("");
    return `<li class="dropdown"><button type="button" class="group-btn ${inGroup(g) ? "active" : ""}" aria-expanded="false" aria-haspopup="true">${label(g)} ▾</button><ul class="submenu">${subs}</ul></li>`;
  }).join("");
  const header = document.getElementById("site-header");
  header.innerHTML = `
    <a class="skip" href="#main">${T[lang].skip}</a>
    <div class="bar">
      <a class="logo" href="index.html" aria-label="${label(NAV[0])}"><img src="logo.webp" alt="" width="48" height="48"></a>
      <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="nav" aria-label="Menu">☰</button>
      <nav id="nav" aria-label="${T[lang].nav}"><ul class="menu">${menu}<li><button type="button" class="lang-toggle" id="lang-toggle" lang="${lang === "en" ? "pt-BR" : "en"}" aria-label="${T[lang].switch}">${lang === "en" ? "PT" : "EN"}</button></li></ul></nav>
    </div>`;
  document.getElementById("lang-toggle").onclick = () => { lang = lang === "en" ? "pt" : "en"; localStorage.setItem("qa-lang", lang); render(); };

  const nav = header.querySelector("nav");
  const toggle = header.querySelector(".nav-toggle");
  toggle.onclick = () => { toggle.setAttribute("aria-expanded", nav.classList.toggle("open")); };
  const groups = [...header.querySelectorAll(".dropdown")];
  const closeAll = (except) => groups.forEach((d) => { if (d !== except) { d.classList.remove("open"); d.firstElementChild.setAttribute("aria-expanded", "false"); } });
  groups.forEach((d) => { d.firstElementChild.onclick = () => { closeAll(d); d.firstElementChild.setAttribute("aria-expanded", d.classList.toggle("open")); }; });
  // keep an open list inside the window (the menu wraps on mid-size screens)
  const place = (d) => {
    const s = d.querySelector(".submenu");
    s.style.left = "0px";
    const over = s.getBoundingClientRect().right - (innerWidth - 8);
    if (over > 0) s.style.left = -Math.min(over, d.getBoundingClientRect().left - 8) + "px";
  };
  groups.forEach((d) => ["mouseenter", "focusin", "click"].forEach((ev) => d.addEventListener(ev, () => requestAnimationFrame(() => place(d)))));  header.onkeydown = (e) => { if (e.key === "Escape") closeAll(); };
  document.onclick = (e) => { if (!header.contains(e.target)) closeAll(); };

  const cover = document.getElementById("cover");
  if (cover) cover.alt = T[lang].cover;
  const foot = document.getElementById("site-footer");
  if (foot) foot.innerHTML = `${T[lang].footer} · <a href="https://github.com/IandraRC/QA">GitHub</a>`;
}
render();
