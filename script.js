'use strict';

const cases = {
  "reporting": {
    "category": "Bosch · Data Analytics Internship",
    "title": "Bringing regional reporting into one global view",
    "sections": [
      [
        "The result",
        [
          "Six regional reports consolidated into one global Power BI report—83% fewer separate reports for global analysis.",
          "Consistent KPI calculations across six regions, with historical comparisons covering 2023–2025."
        ]
      ],
      [
        "What changed",
        "The global report brought regional performance into one place, so results could be compared using consistent measures. I validated the consolidated calculations against the existing regional reports."
      ],
      [
        "My contribution",
        "I integrated the regional data models and standardised DAX measures while accommodating local reporting rules. I also developed customer-service dashboards for service levels, availability, productivity and contact volumes."
      ],
      [
        "How the reporting was used",
        "The reporting supported cross-regional and year-over-year performance analysis. Related customer-service dashboards covered three languages and two lines of business."
      ]
    ]
  },
  "process": {
    "category": "Infosys · Senior Systems Engineer",
    "title": "Working with SAP data in Celonis",
    "sections": [
      [
        "Project scope",
        "I was part of a Celonis implementation covering 26 SAP systems. The dashboards brought connected process data into a global view for analysing orders, purchasing, inventory and financial processes."
      ],
      [
        "What the work supported",
        "The dashboards and validated data supported investigation of process gaps and new business use cases across order-to-cash, purchase-to-pay, accounts payable and accounts receivable."
      ],
      [
        "My contribution",
        "I worked on data extraction, transformation, modelling and KPI dashboards. I wrote and tested SQL queries to check data integrity, gathered business requirements and discussed process gaps with stakeholders."
      ]
    ]
  },
  "research": {
    "category": "Bauhaus-Universität Weimar · Master’s Thesis",
    "title": "Finding claims and reasons in online discussions",
    "sections": [
      [
        "The main result",
        "Single-stage prompting with GPT-5.4 Mini achieved the highest end-to-end bundle F1 in the shared 312-post manual-annotation comparison: 0.378, ahead of the best two-stage prompting result of 0.324 by 0.054 F1."
      ],
      [
        "Results on the same evaluation subset",
        [
          "Single-stage prompting · GPT-5.4 Mini: 0.378 bundle F1.",
          "Two-stage prompting · GPT-5.4 Mini: 0.324 bundle F1.",
          "Selected supervised pipeline · ModernBERT-large and DeBERTa-v3-large: 0.262 bundle F1."
        ]
      ],
      [
        "What the scores measure",
        "These results use the same 312-post subset and manual annotations, scored with strict-structure bundle F1 at a matching threshold of 0.5. The task is to recover claims together with their supporting reasons. F1 runs from 0 to 1; higher is better."
      ],
      [
        "What I learned",
        "Supplying the two-stage model with annotated argument units raised its bundle F1 from 0.324 to 0.684 in a separate diagnostic. This showed how strongly the quality of the extracted text affected the final result. That diagnostic supplied annotated inputs, so it measured a different condition from the end-to-end runs."
      ],
      [
        "My work",
        "I compared five language models with a supervised transformer pipeline, using a corpus of 345 Reddit posts. I built the evaluation workflow and examined extraction errors, matching thresholds and the effect of the annotation scheme."
      ]
    ],
    "links": [
      {
        "label": "Single-stage results",
        "href": "https://github.com/anjanamnair/Thesis/blob/main/Experiment1_Final/scores_historical312.csv"
      },
      {
        "label": "Two-stage results",
        "href": "https://github.com/anjanamnair/Thesis/blob/main/Experiment2_Final/RESULTS_HISTORICAL312.csv"
      },
      {
        "label": "Supervised results",
        "href": "https://github.com/anjanamnair/Thesis/blob/main/Experiment3/03_Results/Verified_Summary_Tables/PRIMARY_RESULTS.csv"
      }
    ]
  },
  "classification": {
    "category": "Bosch · Applied AI",
    "title": "Technical failure classification",
    "sections": [
      [
        "The workflow",
        "At Bosch, I built a Python, Pandas and Azure OpenAI workflow for approximately 1,200 technical failure records. It processed failure descriptions, service tickets and comments, then wrote the predicted failure codes into an Excel-based reporting workflow."
      ],
      [
        "What changed",
        "Data processing, classification and reporting became part of a repeatable workflow. Comparing predictions with existing codes made disagreements visible for review and provided a structured way to investigate classification errors."
      ],
      [
        "My contribution",
        "I added retrieval of similar historical cases using cosine similarity, refined prompts, validated predicted categories and built fallback handling for unclassified outputs."
      ],
      [
        "Benchmarking",
        "I developed the logic to compare predicted failure codes with existing classifications. The comparisons supported error analysis and further refinement of the prompts and category handling."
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
  if (entry.links?.length) {
    const sources = document.createElement('section');
    const heading = document.createElement('h3');
    heading.textContent = 'Explore the results';
    sources.append(heading);
    const list = document.createElement('ul');
    entry.links.forEach(({label, href}) => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.textContent = label;
      link.href = href;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      item.append(link);
      list.append(item);
    });
    sources.append(list);
    container.append(sources);
  }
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
