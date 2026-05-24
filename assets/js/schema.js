/*
  Controlled schema for a presentation demo.
  These are intentionally conservative and generic, avoiding ad-hoc verb phrases.
*/
window.KG_SCHEMA = {
  entities: {
    PER: { className: 'per', label: 'Person', description: 'Named person or public figure.' },
    ORG: { className: 'org', label: 'Organization', description: 'Institution, company, team, agency, or formal group.' },
    GPE: { className: 'gpe', label: 'Political area', description: 'Country, city, province, or administrative territory.' },
    LOC: { className: 'loc', label: 'Location', description: 'Physical place that is not primarily a political area.' },
    TITLE: { className: 'title', label: 'Role / Title', description: 'Office, job title, rank, or role.' }
  },
  relations: {
    PER_TITLE: {
      label: 'holds title',
      description: 'A person holds a role, title, office, or position.',
      grounding: 'Comparable to TACRED per:title and Wikidata position held.'
    },
    PER_AFFILIATED_WITH_ORG: {
      label: 'affiliated with',
      description: 'A person is professionally or institutionally affiliated with an organization.',
      grounding: 'Comparable to ACE EMP-ORG and TACRED per:employee_of style relations.'
    },
    ORG_AFFILIATED_WITH_ORG: {
      label: 'institutionally linked to',
      description: 'An organization is institutionally associated with another organization.',
      grounding: 'A conservative ORG-ORG affiliation relation for demo use.'
    },
    ENTITY_LOCATED_AT: {
      label: 'located at',
      description: 'An entity or event participant is physically present at a location.',
      grounding: 'Comparable to ACE PHYS/Located-style relations.'
    },
    LOCATED_IN: {
      label: 'located in',
      description: 'A place or entity is spatially contained in a GPE or location.',
      grounding: 'Comparable to spatial containment relations such as Wikidata located in.'
    }
  }
};
