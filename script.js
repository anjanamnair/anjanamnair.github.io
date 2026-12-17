'use strict';

const cases = {
  reporting: {
    category: 'Bosch · Data Analytics Internship',
    title: 'A shared view of global performance',
    sections: [
      ['The question', 'How can regional performance be compared consistently when reports use different KPI definitions?'],
      ['My contribution', ['Consolidated six regional Power BI reports into one global solution.', 'Standardised DAX measures and clarified reporting requirements with internal stakeholders.', 'Calculated KPIs for 2023–2025 and checked them against the existing regional reports.', 'Developed customer service dashboards covering service levels, availability, agent productivity and contact volumes.']],
      ['The result', 'The number of separate regional reports fell from six to one, an approximately 83% reduction in report count. The consolidated solution supported year-over-year and cross-regional comparisons. This figure describes report consolidation, not a measured reduction in time or cost.'],
      ['Tools & approach', 'Power BI, DAX, stakeholder requirements, KPI definition and validation against existing reports.']
    ],
    note: 'Professional experience summary. Internal dashboards, company datasets and source code are not published here.'
  },
  process: {
    category: 'Infosys · Senior Systems Engineer',
    title: 'Understanding enterprise processes',
    sections: [
      ['The question', 'How can SAP-connected data help teams understand process performance and investigate inefficiencies?'],
      ['My contribution', ['Supported a Celonis implementation across 26 SAP systems.', 'Worked on data extraction, transformation, modelling and KPI dashboards for order-to-cash, purchase-to-pay and inventory management.', 'Designed and tested SQL queries to validate data and detect inefficiencies.', 'Gathered business requirements, identified process gaps and proposed further use cases.']],
      ['What this demonstrates', 'Experience connecting business process questions with enterprise data, validation and process mining. The scope was a team implementation; the 26-system figure describes that implementation, rather than systems I independently delivered.'],
      ['Tools & approach', 'Celonis, SQL, SAP-connected data, requirements analysis and process KPIs.']
    ],
    note: 'Professional experience summary. Client data and implementation materials are not included. No unsupported efficiency or savings figures are claimed.'
  },
  research: {
    category: 'Bauhaus-Universität Weimar · Master’s Thesis',
    title: 'Argument mining in online persuasive discussions',
    sections: [
      ['The research question', 'How can language models and a supervised transformer pipeline identify claims and supporting reasons in online persuasive discussions?'],
      ['My work', ['Worked with a corpus of 345 Reddit posts.', 'Compared five language models with a supervised transformer pipeline in Python.', 'Evaluated extraction of claims and supporting reasons rather than relying only on fluent model output.']],
      ['Why it matters', 'The project connects natural language processing with systematic evaluation: defining the extraction task, comparing approaches and examining whether model output captures the intended argumentative structure.'],
      ['Tools & approach', 'Python, natural language processing, language models, transformer-based extraction and evaluation.']
    ],
    note: 'Research summary. The public Thesis repository was empty when reviewed on 17 December 2026, so this portfolio does not present it as a working code release or link to a code demo.'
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

document.querySelectorAll('[data-case]').forEach(button => {
  button.addEventListener('click', () => {
    const entry = cases[button.dataset.case];
    if (!entry || !dialog) return;
    lastTrigger = button;
    document.querySelector('#case-category').textContent = entry.category;
    document.querySelector('#case-title').textContent = entry.title;
    const container = document.querySelector('#case-content');
    container.replaceChildren(...entry.sections.map(([title, text]) => addSection(title, text)));
    const note = document.createElement('p');
    note.className = 'case-footnote';
    note.textContent = entry.note;
    container.append(note);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add('modal-open');
  });
});

document.querySelector('.close-dialog')?.addEventListener('click', () => dialog.close());
dialog?.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
dialog?.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  lastTrigger?.focus();
});
document.querySelector('#year').textContent = String(new Date().getFullYear());
