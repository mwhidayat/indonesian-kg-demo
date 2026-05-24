window.KG_UTILS = {
  escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  },

  escapeRegExp(value) {
    return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  },

  getEntityClass(label) {
    return window.KG_SCHEMA.entities[label]?.className || 'org';
  },

  getRelationLabel(relationId) {
    return window.KG_SCHEMA.relations[relationId]?.label || relationId;
  },

  getRelationDescription(relationId) {
    const relation = window.KG_SCHEMA.relations[relationId];
    if (!relation) return relationId;
    return `${relation.description} ${relation.grounding}`;
  },

  splitLabel(label, maxLength = 18) {
    const words = String(label).split(' ');
    const lines = [];
    let current = '';

    words.forEach((word) => {
      const candidate = current ? `${current} ${word}` : word;
      if (candidate.length > maxLength && current) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    });

    if (current) lines.push(current);
    return lines.slice(0, 3);
  }
};
