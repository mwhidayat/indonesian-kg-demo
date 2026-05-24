(() => {
  const documents = window.KG_DEMO_DOCUMENTS || [];
  const schema = window.KG_SCHEMA;
  const utils = window.KG_UTILS;
  const graph = window.KG_GRAPH;

  let activeIndex = 0;

  const elements = {
    errorBox: document.getElementById('errorBox'),
    documentTabs: document.getElementById('documentTabs'),
    entityLegend: document.getElementById('entityLegend'),
    relationSchema: document.getElementById('relationSchema'),
    documentCount: document.getElementById('documentCount'),
    relationSchemaCount: document.getElementById('relationSchemaCount'),
    textTitle: document.getElementById('textTitle'),
    textLead: document.getElementById('textLead'),
    sampleTag: document.getElementById('sampleTag'),
    sampleText: document.getElementById('sampleText'),
    entitySummary: document.getElementById('entitySummary'),
    triples: document.getElementById('triples'),
    tripleCount: document.getElementById('tripleCount'),
    toolbarActions: document.getElementById('toolbarActions'),
    graph: document.getElementById('graph'),
    tooltip: document.getElementById('tooltip')
  };

  function showError(message) {
    elements.errorBox.textContent = message;
    elements.errorBox.classList.add('show');
  }

  function highlightText(text, entities) {
    const matches = [];

    entities.forEach((entity) => {
      const re = new RegExp(utils.escapeRegExp(entity.text), 'g');
      let match;
      while ((match = re.exec(text)) !== null) {
        matches.push({
          start: match.index,
          end: match.index + entity.text.length,
          text: entity.text,
          label: entity.label
        });
      }
    });

    const selected = [];
    matches
      .sort((a, b) => (a.start - b.start) || ((b.end - b.start) - (a.end - a.start)))
      .forEach((candidate) => {
        const overlaps = selected.some((item) => candidate.start < item.end && candidate.end > item.start);
        if (!overlaps) selected.push(candidate);
      });

    selected.sort((a, b) => a.start - b.start);

    let output = '';
    let cursor = 0;

    selected.forEach((entity) => {
      output += utils.escapeHtml(text.slice(cursor, entity.start));
      const className = utils.getEntityClass(entity.label);
      const safeEntity = utils.escapeHtml(entity.text);
      output += `<mark class="${className}" title="${entity.label}: ${safeEntity}">${safeEntity} <small>${entity.label}</small></mark>`;
      cursor = entity.end;
    });

    output += utils.escapeHtml(text.slice(cursor));
    return output;
  }

  function getNodeType(documentData, id) {
    return documentData.nodes.find((node) => node.id === id)?.type || 'ORG';
  }

  function renderDocumentTabs() {
    elements.documentTabs.innerHTML = documents.map((documentData, index) => `
      <button class="tab ${index === activeIndex ? 'active' : ''}" type="button" data-sample-index="${index}">
        <div class="tab-top">
          <span class="tab-title">${documentData.title}</span>
          <span class="tag">${documentData.triples.length}</span>
        </div>
        <span class="tab-desc">${documentData.desc}</span>
      </button>
    `).join('');
  }

  function renderToolbarActions() {
    elements.toolbarActions.innerHTML = documents.map((documentData, index) => `
      <button class="ghost-button" type="button" data-sample-index="${index}">${documentData.tag}</button>
    `).join('');
  }

  function renderEntityLegend() {
    elements.entityLegend.innerHTML = Object.entries(schema.entities).map(([label, meta]) => `
      <div class="legend-item" title="${meta.description}"><span class="dot ${meta.className}"></span> ${label} — ${meta.label}</div>
    `).join('');
  }

  function renderRelationSchema() {
    elements.relationSchema.innerHTML = Object.entries(schema.relations).map(([relationId, meta], index) => `
      <div class="flow-step" title="${meta.grounding}">
        <span class="num">${index + 1}</span>
        <span><strong>${relationId}</strong>: ${meta.description}</span>
      </div>
    `).join('');
  }

  function renderEntitySummary(documentData) {
    const counts = Object.fromEntries(Object.keys(schema.entities).map((label) => [label, 0]));

    documentData.entities.forEach((entity) => {
      if (counts[entity.label] !== undefined) counts[entity.label] += 1;
    });

    elements.entitySummary.innerHTML = Object.keys(schema.entities).map((label) => {
      const className = utils.getEntityClass(label);
      return `
        <div class="entity-count">
          <strong style="color: var(--${className});">${counts[label]}</strong>
          <span>${label}</span>
        </div>
      `;
    }).join('');
  }

  function renderTriples(documentData) {
    elements.tripleCount.textContent = `${documentData.triples.length} relations`;
    elements.triples.innerHTML = documentData.triples.map(([subject, relation, object]) => {
      const subjectClass = utils.getEntityClass(getNodeType(documentData, subject));
      const objectClass = utils.getEntityClass(getNodeType(documentData, object));
      const relationLabel = utils.getRelationLabel(relation);
      const relationDescription = utils.getRelationDescription(relation);

      return `
        <div class="triple">
          <div class="node-chip ${subjectClass}">${utils.escapeHtml(subject)}</div>
          <div class="rel-chip" title="${utils.escapeHtml(relationDescription)}">${utils.escapeHtml(relationLabel)}</div>
          <div class="node-chip ${objectClass}">${utils.escapeHtml(object)}</div>
        </div>
      `;
    }).join('');
  }

  function renderActiveDocument() {
    const documentData = documents[activeIndex];
    if (!documentData) return;

    elements.textTitle.textContent = documentData.title;
    elements.textLead.textContent = documentData.desc;
    elements.sampleTag.textContent = documentData.tag;
    elements.sampleText.innerHTML = highlightText(documentData.text, documentData.entities);

    renderDocumentTabs();
    renderToolbarActions();
    renderEntitySummary(documentData);
    renderTriples(documentData);
    graph.renderGraph({
      graphElement: elements.graph,
      tooltipElement: elements.tooltip,
      documentData
    });
  }

  function setActive(index) {
    if (!documents[index]) return;
    activeIndex = index;
    renderActiveDocument();
  }

  function bindEvents() {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-sample-index]');
      if (!button) return;
      setActive(Number(button.dataset.sampleIndex));
    });
  }

  function init() {
    if (!documents.length) {
      showError('No demo document found. Check assets/js/data.js.');
      return;
    }

    elements.documentCount.textContent = String(documents.length);
    elements.relationSchemaCount.textContent = String(Object.keys(schema.relations).length);
    renderEntityLegend();
    renderRelationSchema();
    bindEvents();
    renderActiveDocument();
  }

  init();
})();
