window.KG_DEMO_DOCUMENTS = [
  {
    id: 'megawati-sultan-keraton-yogyakarta',
    tag: 'MEGAWATI–SULTAN',
    title: 'Teks — Megawati Bertemu Sri Sultan',
    desc: 'Dua kalimat berita natural dengan pemisahan jelas antara TITLE, ORG, GPE, LOC, dan PER.',
    text: [
      'Presiden ke-5 Republik Indonesia sekaligus Ketua Umum PDI Perjuangan, Megawati Soekarnoputri, melakukan pertemuan dan santap malam bersama Raja Keraton Ngayogyakarta Hadiningrat, Sri Sultan Hamengku Buwono X, di Keraton Yogyakarta, pada Jumat 22 Mei 2026.',
      'Megawati tiba bersama rombongan sekitar pukul 19.15 WIB dan disambut langsung oleh Sri Sultan Hamengku Buwono X yang juga Gubernur Daerah Istimewa Yogyakarta.'
    ].join(' '),
    entities: [
      { text: 'Presiden ke-5 Republik Indonesia', label: 'TITLE' },
      { text: 'Ketua Umum', label: 'TITLE' },
      { text: 'PDI Perjuangan', label: 'ORG' },
      { text: 'Megawati Soekarnoputri', label: 'PER' },
      { text: 'Megawati', label: 'PER', canonical: 'Megawati Soekarnoputri' },
      { text: 'Raja', label: 'TITLE' },
      { text: 'Keraton Ngayogyakarta Hadiningrat', label: 'ORG' },
      { text: 'Sri Sultan Hamengku Buwono X', label: 'PER' },
      { text: 'Keraton Yogyakarta', label: 'LOC' },
      { text: 'Gubernur', label: 'TITLE' },
      { text: 'Daerah Istimewa Yogyakarta', label: 'GPE' }
    ],
    triples: [
      ['Megawati Soekarnoputri', 'PER_TITLE', 'Presiden ke-5 Republik Indonesia'],
      ['Megawati Soekarnoputri', 'PER_TITLE', 'Ketua Umum'],
      ['Megawati Soekarnoputri', 'PER_AFFILIATED_WITH_ORG', 'PDI Perjuangan'],
      ['Megawati Soekarnoputri', 'ENTITY_LOCATED_AT', 'Keraton Yogyakarta'],
      ['Sri Sultan Hamengku Buwono X', 'PER_TITLE', 'Raja'],
      ['Sri Sultan Hamengku Buwono X', 'PER_AFFILIATED_WITH_ORG', 'Keraton Ngayogyakarta Hadiningrat'],
      ['Sri Sultan Hamengku Buwono X', 'PER_TITLE', 'Gubernur'],
      ['Sri Sultan Hamengku Buwono X', 'ENTITY_LOCATED_AT', 'Keraton Yogyakarta'],
      ['Keraton Yogyakarta', 'LOCATED_IN', 'Daerah Istimewa Yogyakarta']
    ],
    nodes: [
      { id: 'Megawati Soekarnoputri', type: 'PER', x: 250, y: 305 },
      { id: 'Presiden ke-5 Republik Indonesia', type: 'TITLE', x: 145, y: 120 },
      { id: 'Ketua Umum', type: 'TITLE', x: 365, y: 120 },
      { id: 'PDI Perjuangan', type: 'ORG', x: 140, y: 500 },
      { id: 'Keraton Yogyakarta', type: 'LOC', x: 510, y: 320 },
      { id: 'Daerah Istimewa Yogyakarta', type: 'GPE', x: 800, y: 320 },
      { id: 'Sri Sultan Hamengku Buwono X', type: 'PER', x: 730, y: 485 },
      { id: 'Raja', type: 'TITLE', x: 635, y: 120 },
      { id: 'Keraton Ngayogyakarta Hadiningrat', type: 'ORG', x: 815, y: 150 },
      { id: 'Gubernur', type: 'TITLE', x: 520, y: 520 }
    ]
  }
];
