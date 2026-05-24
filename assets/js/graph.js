window.KG_GRAPH = (() => {
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const { splitLabel, getEntityClass, getRelationLabel } = window.KG_UTILS;

  function getNode(documentData, id) {
    return documentData.nodes.find((node) => node.id === id);
  }

  function getConnectedTriples(documentData, nodeId) {
    return documentData.triples.filter(([source, , target]) => source === nodeId || target === nodeId);
  }

  function getNodeDegree(documentData, nodeId) {
    return getConnectedTriples(documentData, nodeId).length;
  }

  function getNodeRadius(documentData, node) {
    const degree = getNodeDegree(documentData, node.id);
    const baseRadius = node.id.length > 22 ? 48 : 42;
    return Math.min(baseRadius + degree * 6, 66);
  }

  function createSvgElement(name, attributes = {}) {
    const element = document.createElementNS(SVG_NS, name);
    Object.entries(attributes).forEach(([key, value]) => element.setAttribute(key, value));
    return element;
  }

  function renderGraph({ graphElement, tooltipElement, documentData }) {
    if (!graphElement || !tooltipElement || !documentData) return;

    const edges = documentData.triples
      .map(([source, relation, target]) => ({
        source: getNode(documentData, source),
        sourceId: source,
        relation,
        target: getNode(documentData, target),
        targetId: target
      }))
      .filter((edge) => edge.source && edge.target);

    graphElement.innerHTML = `
      <defs>
        <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L9,3 z" fill="#94a3b8"></path>
        </marker>
      </defs>
    `;

    const edgeGroups = [];

    edges.forEach((edge) => {
      const sx = edge.source.x;
      const sy = edge.source.y;
      const tx = edge.target.x;
      const ty = edge.target.y;
      const mx = (sx + tx) / 2;
      const my = (sy + ty) / 2;

      const group = createSvgElement('g', {
        'data-source': edge.sourceId,
        'data-target': edge.targetId,
        class: 'edge-group'
      });

      group.appendChild(createSvgElement('line', {
        x1: sx,
        y1: sy,
        x2: tx,
        y2: ty,
        class: 'edge'
      }));

      const labelText = getRelationLabel(edge.relation);
      const width = Math.max(92, labelText.length * 7.5);
      group.appendChild(createSvgElement('rect', {
        x: mx - width / 2,
        y: my - 18,
        width,
        height: 26,
        rx: 13,
        class: 'edge-label-bg'
      }));

      const text = createSvgElement('text', {
        x: mx,
        y: my - 1,
        class: 'edge-label'
      });
      text.textContent = labelText;
      group.appendChild(text);

      graphElement.appendChild(group);
      edgeGroups.push(group);
    });

    documentData.nodes.forEach((node) => {
      const className = getEntityClass(node.type);
      const group = createSvgElement('g', {
        class: `node ${className}`,
        'data-node-id': node.id
      });

      const radius = getNodeRadius(documentData, node);
      group.appendChild(createSvgElement('circle', {
        cx: node.x,
        cy: node.y,
        r: radius
      }));

      splitLabel(node.id, node.id.length > 22 ? 17 : 14).forEach((line, index, lines) => {
        const text = createSvgElement('text', {
          x: node.x,
          y: node.y - ((lines.length - 1) * 8) + index * 16
        });
        text.textContent = line;
        group.appendChild(text);
      });

      const type = createSvgElement('text', {
        x: node.x,
        y: node.y + (radius - 13),
        class: 'type-label'
      });
      type.textContent = node.type;
      group.appendChild(type);

      group.addEventListener('mouseenter', () => {
        const connected = getConnectedTriples(documentData, node.id);
        const entityLabel = window.KG_SCHEMA.entities[node.type]?.label || node.type;
        tooltipElement.innerHTML = `<strong>${node.id} · ${node.type}</strong><span>${entityLabel}. Direct connections: ${connected.length}.</span>`;
        tooltipElement.classList.add('show');

        edgeGroups.forEach((edgeGroup) => {
          const related = edgeGroup.getAttribute('data-source') === node.id || edgeGroup.getAttribute('data-target') === node.id;
          edgeGroup.style.opacity = related ? '1' : '0.22';
        });
      });

      group.addEventListener('mouseleave', () => {
        tooltipElement.classList.remove('show');
        edgeGroups.forEach((edgeGroup) => {
          edgeGroup.style.opacity = '1';
        });
      });

      graphElement.appendChild(group);
    });
  }

  return { renderGraph };
})();
