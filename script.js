'use strict';

const cases = {
  "reporting": {
    "category": "Bosch · Data Analytics Internship",
    "title": "Bringing regional reporting into one global view",
    "sections": [
      [
        "The project",
        "During my internship at Bosch, I helped bring six regional Power BI reports into one global report. The regional reports used different KPI definitions, which made it difficult to compare performance across regions."
      ],
      [
        "What I worked on",
        "I standardised DAX measures, discussed reporting requirements with internal stakeholders and checked the KPIs against the existing reports. I also worked on customer service dashboards covering service levels, availability, agent productivity and contact volumes."
      ],
      [
        "The finished report",
        "The six regional reports were brought together in one global view, with consistent measures for regional and year-over-year comparisons. My work included calculating and validating KPIs for 2023–2025."
      ]
    ]
  },
  "process": {
    "category": "Infosys · Senior Systems Engineer",
    "title": "Working with SAP data in Celonis",
    "sections": [
      [
        "The project",
        "At Infosys, I was part of a team supporting a Celonis implementation across 26 SAP systems. The work covered order-to-cash, purchase-to-pay and inventory management processes."
      ],
      [
        "My work",
        "I worked on data extraction, transformation and modelling, and helped build process dashboards. I wrote and tested SQL queries to check the data and investigate process inefficiencies."
      ],
      [
        "Working with the business",
        "I gathered requirements, discussed gaps in the processes and proposed further use cases. This helped connect the technical work in Celonis with the questions teams wanted to answer about their day-to-day operations."
      ]
    ]
  },
  "research": {
    "category": "Bauhaus-Universität Weimar · Master’s Thesis",
    "title": "Finding claims and reasons in online discussions",
    "sections": [
      [
        "My thesis",
        "For my master’s thesis, I studied how language models can identify claims and the reasons that support them in online discussions. I worked with a corpus of 345 Reddit posts."
      ],
      [
        "The experiments",
        "I compared five language models with a supervised transformer pipeline in Python. Each approach was evaluated on its ability to extract claims and supporting reasons from the text."
      ],
      [
        "Evaluation",
        "I checked the extracted arguments against the reference annotations to see what each approach captured and where it made mistakes. The focus was on finding the right claims and reasons, and understanding the differences between the approaches."
      ]
    ]
  }
};

const dialog = document.querySelector('#case-dialog');
let lastTrigger;

function addSection(heading, content) {
  const section = document.createElement('section');
  const title = document.createElement('h3');
  title.textContent = heading;
  section.append(title);
  if (Array.isArray(content)) {
    const list = document.createElement('ul');
    content.forEach(text => {
      const item = document.createElement('li');
      item.textContent = text;
      list.append(item);
    });
    section.append(list);
  } else {
    const paragraph = document.createElement('p');
    paragraph.textContent = content;
    section.append(paragraph);
  }
  return section;
}

function openCase(key, trigger) {
  const entry = cases[key];
  if (!entry || !dialog) return;
  lastTrigger = trigger || document.querySelector(`[data-case="${key}"]`);
  document.querySelector('#case-category').textContent = entry.category;
  document.querySelector('#case-title').textContent = entry.title;
  const container = document.querySelector('#case-content');
  container.replaceChildren(...entry.sections.map(([title, text]) => addSection(title, text)));
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add('modal-open');
  if (location.hash !== `#case-${key}`) history.replaceState(null, '', `#case-${key}`);
}

document.querySelectorAll('[data-case]').forEach(button => {
  button.addEventListener('click', () => openCase(button.dataset.case, button));
});

document.querySelector('.close-dialog')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog?.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  if (location.hash.startsWith('#case-')) history.replaceState(null, '', '#work');
  lastTrigger?.focus();
});

function openCaseFromHash() {
  const match = location.hash.match(/^#case-(\w+)$/);
  if (match && cases[match[1]]) {
    document.querySelector('#work')?.scrollIntoView();
    openCase(match[1]);
  }
}
window.addEventListener('hashchange', openCaseFromHash);
openCaseFromHash();

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('#site-nav');
function setMenu(open) {
  siteNav?.classList.toggle('open', open);
  menuToggle?.setAttribute('aria-expanded', String(open));
  if (menuToggle) menuToggle.textContent = open ? 'Close' : 'Menu';
}
menuToggle?.addEventListener('click', () => setMenu(!siteNav.classList.contains('open')));
siteNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', event => { if (event.key === 'Escape') setMenu(false); });

document.querySelector('#year').textContent = String(new Date().getFullYear());
