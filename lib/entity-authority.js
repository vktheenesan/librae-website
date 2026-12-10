/**
 * Corporate Entity & Knowledge Architecture Registry
 * Programme ID: LIBRAE-DAI-001
 * 
 * Defines official legal entity relationships, leadership credentials, 
 * product categories, and commercial discovery mappings for GEO and AEO.
 */

import { EXTERNAL_PROFILES, getOrganizationSameAs, getFounderSameAs } from './external-profiles';

export const CORPORATE_ENTITIES = {
  malaysia: {
    legalName: 'LIBRAE AI LABS SDN. BHD.',
    tradingName: 'Librae AI Labs',
    registrationNumber: '202601025362 (1687459-T)',
    taxId: '202601025362',
    jurisdiction: 'Malaysia',
    registeredOffice: {
      streetAddress: 'No. 21, Jalan Melur 4, Taman Cempaka',
      locality: 'Batu Gajah',
      region: 'Perak',
      postalCode: '31000',
      country: 'MY',
    },
    primaryDomain: 'https://librae.work',
    contactEmail: 'theenesanvk@librae.work',
    contactPhone: '+6018-2639800',
    institutionalRecognitions: [
      'Cradle Fund MYStartup ED32 Challenge Live Contestant',
      'NICE 2026 KLCC Future Entrepreneurs Showcase',
      'Malaysia Book of Records (Application under formal evaluation)',
      'Malaysian Palm Oil Board (MPOB) pathology alignment for Ganoderma defense',
      'NIA AIMspire Nominee (Thailand)',
      'Fluxx AI Leadership Award Winner (Okada Manila)',
    ],
  },
  india: {
    legalName: 'LIBRAE AI LABS PRIVATE LIMITED',
    tradingName: 'Librae India',
    dpiitRecognition: 'DIPP196884',
    jurisdiction: 'India',
    headquarters: 'Tamil Nadu, India',
    primaryDomain: 'https://india.librae.work',
    localMirrorPath: 'https://librae.work/india',
    contactEmail: 'sreebalajisampath@librae.work',
    description: 'Librae AI Labs Private Limited develops India-focused agricultural intelligence, computational research and technology transfer programmes.',
    researchFocus: [
      'Indian agricultural intelligence',
      'computational agronomy',
      'AYUSH formulation research',
      'scientific computing',
    ],
    institutionalRecognitions: [
      'StartupTN Grant Awardee (Government of Tamil Nadu)',
      'DPIIT Certified Sovereign Deep-Tech Enterprise (DIPP196884)',
      'Collaborative Research with Tamil Nadu Agricultural University (TNAU)',
      'Classical Formulation Biophysical Modeling with AVP / ATP Coimbatore',
      'Computational Research Partner to Premier Tamil Nadu Universities',
    ],
  },
};

export const LEADERSHIP = {
  founder: {
    name: 'Theenesan VK Kunjaayappan',
    jobTitle: 'Founder & Principal Systems Architect',
    affiliation: 'LIBRAE AI LABS SDN. BHD.',
    email: 'theenesanvk@librae.work',
    phone: '+6018-2639800',
    credentials: [
      'Cradle MYStartup ED32 Challenge Live Contestant',
      'NICE 2026 KLCC Future Entrepreneurs Showcase',
      'System Architect of Decoupled SE(3) Lie Group Tensor Engine',
      'Inventor / Architect of CAHAYA, LENUDA, and LIA Sovereign Stacks',
    ],
    sameAs: getFounderSameAs(),
  },
  indiaManagingDirector: {
    name: 'Sree Balaji Sampath',
    jobTitle: 'Managing Director, India Operations',
    affiliation: 'LIBRAE AI LABS PRIVATE LIMITED',
    email: 'sreebalajisampath@librae.work',
    credentials: [
      'StartupTN Grant Awardee',
      'DPIIT Deep-Tech Director (DIPP196884)',
      'Director of Subcontinent Computational Agronomy & Shastric Biophysics',
    ],
  },
};

/**
 * Product & Capability Portfolio Register
 * Maps commercial status, readiness, and target unbranded search terms.
 */
export const PRODUCT_CATALOG = {
  lia: {
    id: 'lia',
    name: 'Librae LIA',
    fullName: 'Librae Interdiction Architecture (LIA)',
    category: 'Cybersecurity & Autonomous AI Execution Guardrails',
    headline: 'The organizations that lead with AI should never lose control of it.',
    problem: 'Autonomous agents and LLMs executing real-world code can be hijacked via prompt injections, model poisoning, or lateral API escalations.',
    solution: 'Hardware-anchored, zero-latency execution firewall that deterministically intercepts unauthorized autonomous agent actions before execution.',
    readiness: 'Commercial Deployment / Production Ready',
    targetIndustries: ['Banking & Finance', 'Defense & National Security', 'Critical Infrastructure', 'Autonomous Enterprise'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'autonomous AI execution security',
      'AI agent firewall',
      'deterministic execution sandbox',
      'LLM guardrail software',
      'Bank Negara Malaysia RMiT compliance',
    ],
  },
  lato: {
    id: 'lato',
    name: 'Librae LATO',
    fullName: 'Librae Advanced Threat Observatory (LATO)',
    category: 'Cyber Threat Intelligence & Sovereign Infrastructure Defense',
    headline: 'See the threats others have yet to recognize.',
    problem: 'Enterprise networks face state-sponsored, stealthy lateral movements that bypass conventional signature-based SIEMs.',
    solution: 'Continuous graph-theoretic threat observatory analyzing network topology, covert channels, and zero-day threat telemetry in real time.',
    readiness: 'Commercial Deployment / Operational',
    targetIndustries: ['Government Ministries', 'Telecommunications', 'Financial Systems', 'Data Centers'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'cyber threat intelligence Malaysia',
      'sovereign threat observatory',
      'advanced persistent threat detection',
      'graph theoretic network defense',
    ],
  },
  lei: {
    id: 'lei',
    name: 'Librae LEI',
    fullName: 'Librae Edge Intelligence (LEI)',
    category: 'Embedded Robotics & Low-Power Edge AI',
    headline: 'Give your machines the independence to think for themselves.',
    problem: 'Autonomous drones, robots, and field vehicles lose navigation and perception when cloud connections are jammed, delayed, or unavailable.',
    solution: 'Ultra-low-power 1.58-bit SIMD matrix perception kernel executing multi-modal sensor fusion (LiDAR, SAR, optical) in 0.056s on local silicon.',
    readiness: 'Commercial Pilot / Field Tested',
    targetIndustries: ['Robotics OEMs', 'Commercial Drone Operators', 'Precision Agriculture', 'Defense Logistics'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'low-power edge intelligence for robotics',
      'embedded sensor fusion kernel',
      '1.58-bit SIMD AI edge',
      'autonomous drone navigation offline',
    ],
  },
  synapse: {
    id: 'synapse',
    name: 'Librae Synapse',
    fullName: 'Librae Synapse Swarm Mesh',
    category: 'Distributed Machine Intelligence & Swarm Coordination',
    headline: 'Imagine machines working together as one intelligence.',
    problem: 'Autonomous machine fleets fail to coordinate dynamically in GPS-denied, electronically contested, or high-latency environments.',
    solution: 'Decentralized consensus and spatial synchronization mesh enabling heterogeneous autonomous agents to act in unified collective harmony.',
    readiness: 'Pilot Deployment / Empirical Benchmarks Available',
    targetIndustries: ['Autonomous Swarm Robotics', 'Disaster Response Fleets', 'Smart Agriculture Fleets', 'Defense Swarms'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'distributed autonomous machine intelligence',
      'swarm robotics coordination mesh',
      'decentralized machine consensus',
      'GPS-denied fleet synchronization',
    ],
  },
  cahaya: {
    id: 'cahaya',
    name: 'CAHAYA',
    fullName: 'CAHAYA Desktop Spatial Intelligence (MPOB Edition)',
    category: 'Air-Gapped Sovereign Geospatial Intelligence',
    headline: 'See your world differently. Decide with greater intelligence.',
    problem: 'Organizations handling classified terrain, mining reserves, or national boundaries cannot upload confidential geospatial data to US cloud platforms.',
    solution: 'Completely air-gapped desktop spatial engine running local Lie Group tensor geometry and natural language spatial queries with 100% data sovereignty.',
    readiness: 'Commercial General Availability (macOS, Windows, Linux)',
    targetIndustries: ['Plantations & Agriculture', 'Mining & Resources', 'Defense & SCIFs', 'National Land Registries'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'sovereign geospatial intelligence platform',
      'air-gapped GIS software',
      'local satellite SAR analysis',
      'EUDR boundary compliance software',
    ],
  },
  lenuda: {
    id: 'lenuda',
    name: 'LENUDA',
    fullName: 'LENUDA Environmental Digital Twin & Ledger',
    category: 'Environmental Digital Twins & Cryptographic ESG Auditing',
    headline: 'Know what is changing before it becomes a problem.',
    problem: 'Forestry concessions and agricultural supply chains face stringent deforestation regulations (EUDR) and ESG greenwashing scrutiny.',
    solution: 'Continuous orbital digital twin verifying canopy volume, carbon fluxes, and boundary integrity, anchored by SHA-256 Merkle root proofs.',
    readiness: 'Commercial SaaS (lenuda.librae.work)',
    targetIndustries: ['Timber & Forestry', 'Palm Oil Concessions', 'Institutional ESG Funds', 'Government Regulators'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'environmental digital twin ledger',
      'EUDR automated compliance audit',
      'satellite canopy height model',
      'cryptographic carbon credit MRV',
    ],
  },
  drGanoderma: {
    id: 'drGanoderma',
    name: 'Dr. Ganoderma',
    fullName: 'Dr. Ganoderma Hyperspectral Pathology Early Warning',
    category: 'Agricultural Pathology & Crop Health Remote Sensing',
    headline: 'Understand the risks you cannot yet see from the ground.',
    problem: 'Basal Stem Rot (Ganoderma boninense) destroys oil palms from within; visual detection only occurs after 50% internal rot, causing massive economic loss.',
    solution: 'Hyperspectral red-edge satellite and drone telemetry detecting pre-visual physiological stress up to 12 months before canopy collapse.',
    readiness: 'Commercial Platform (drganoderma.librae.work) · MPOB Benchmark Aligned',
    targetIndustries: ['Palm Oil Conglomerates', 'Plantation Cooperatives', 'Agricultural Ministries'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'satellite oil palm disease risk assessment',
      'Ganoderma boninense early detection',
      'multispectral red-edge palm oil monitoring',
      'plantation pathology remote sensing',
    ],
  },
  computer: {
    id: 'computer',
    name: 'Librae Computer',
    fullName: 'Librae Sovereign Computing Architecture',
    category: 'Sovereign High-Performance Hardware & ASIC Research',
    headline: 'What if computing no longer had to follow yesterday\'s rules?',
    problem: 'Sovereign entities rely on offshore silicon architectures with proprietary microcode, supply chain risks, and excessive thermal footprints.',
    solution: 'Radically simplified mathematical tensor execution architectures optimized for geometric algebra and integer-quantized neural models.',
    readiness: 'Architecture Research & Computational Simulation',
    targetIndustries: ['National Supercomputing Centers', 'Hardware Foundries', 'Advanced Research Institutes'],
    schemaType: 'Product',
    unbrandedKeywords: [
      'advanced computing architecture research',
      'sovereign semiconductor design',
      'geometric tensor processor architecture',
      'ternary 1.58-bit computing hardware',
    ],
  },
  energy: {
    id: 'energy',
    name: 'Librae Energy',
    fullName: 'Librae Computational Battery & Energy Directorate',
    category: 'Computational Materials Science & Solid-State Batteries',
    headline: 'Tomorrow\'s energy breakthroughs begin with better questions today.',
    problem: 'Physical battery synthesis and cycling trials take years and millions of dollars to test minor chemical dopant variations.',
    solution: 'Quantum-mechanical and molecular dynamics simulation of solid-state electrolyte interfaces, dendrite suppression, and thermal runaway kinetics in silico.',
    readiness: 'Computational Simulation & Mathematical Modeling',
    targetIndustries: ['Battery Manufacturers', 'EV OEMs', 'Grid Storage Operators', 'Materials Labs'],
    schemaType: 'Product',
    unbrandedKeywords: [
      'computational battery research',
      'solid-state electrolyte simulation',
      'battery degradation mathematical modeling',
      'in-silico materials discovery',
    ],
  },
  tara: {
    id: 'tara',
    name: 'Librae TARA',
    fullName: 'Librae TARA Sovereign Autonomous Settlement',
    category: 'Cross-Border Sovereign Settlement & Digital Asset Assurance',
    headline: 'Your business crosses borders. Why shouldn\'t your financial infrastructure?',
    problem: 'Cross-border enterprise trade and resource delivery face multi-day settlement friction, counterparty insolvency risk, and currency volatility.',
    solution: 'Deterministic cryptographic settlement network linking physical sensor verification (CAHAYA/LENUDA) directly with atomic fund release.',
    readiness: 'Architecture & Protocol Prototype',
    targetIndustries: ['International Commodities Trading', 'Cross-Border Logistics', 'Trade Finance Banks'],
    schemaType: 'SoftwareApplication',
    unbrandedKeywords: [
      'cross-border sovereign settlement',
      'IoT verified trade finance',
      'cryptographic commodity settlement',
    ],
  },
  kathir: {
    id: 'kathir',
    name: 'KATHIR',
    fullName: 'KATHIR Agricultural Intelligence Engine (India)',
    category: 'Sovereign Agronomy & Smallholder Crop Intelligence',
    headline: 'Preserving the crops that sustain a nation.',
    problem: 'Indian farmers and agricultural cooperatives face erratic monsoon patterns, soil salinity ingress, and unpredicted pest infestations.',
    solution: 'Localized agro-meteorological forecasting, soil chemistry modeling, and paddy blast early warning designed specifically for Indian soil microclimates.',
    readiness: 'Pilot Research & University Evaluation (in collaboration with TNAU)',
    targetIndustries: ['Agricultural Universities', 'State Farming Cooperatives', 'Agri-Tech Enterprises'],
    schemaType: 'Product',
    unbrandedKeywords: [
      'Indian agricultural intelligence engine',
      'paddy blast predictive modeling',
      'TNAU agricultural modeling collaboration',
      'soil salinity computational agronomy',
    ],
  },
};

/**
 * Generates global Organization Schema.org Graph
 */
export function buildMasterKnowledgeGraph() {
  const org = CORPORATE_ENTITIES.malaysia;
  const india = CORPORATE_ENTITIES.india;
  const founder = LEADERSHIP.founder;
  const sameAsList = getOrganizationSameAs();

  return {
    '@context': 'https://schema.org',
    '@graph': [
      // Primary Organization: Librae AI Labs Sdn. Bhd.
      {
        '@type': ['Organization', 'Corporation', 'ResearchOrganization'],
        '@id': `${org.primaryDomain}/#organization`,
        'name': org.legalName,
        'alternateName': ['Librae AI Labs', 'Librae', 'Librae Sovereign Intelligence'],
        'identifier': org.registrationNumber,
        'taxID': org.taxId,
        'url': org.primaryDomain,
        'logo': `${org.primaryDomain}/librae-logo-nav.png`,
        'image': `${org.primaryDomain}/media/librae_ai_labs_technology_across_frontiers-all_in_one.png`,
        'slogan': 'Voice of Nature · Sovereign Infrastructure',
        'foundingDate': '2024',
        'address': {
          '@type': 'PostalAddress',
          'streetAddress': org.registeredOffice.streetAddress,
          'addressLocality': org.registeredOffice.locality,
          'addressRegion': org.registeredOffice.region,
          'postalCode': org.registeredOffice.postalCode,
          'addressCountry': org.registeredOffice.country,
        },
        'contactPoint': [
          {
            '@type': 'ContactPoint',
            'contactType': 'Founder & System Architect',
            'telephone': org.contactPhone,
            'email': org.contactEmail,
            'areaServed': ['MY', 'SG', 'ID', 'IN', 'US', 'GB', 'EU'],
            'availableLanguage': ['English', 'Malay', 'Tamil'],
          },
          {
            '@type': 'ContactPoint',
            'contactType': 'AI Commercial Briefing',
            'name': 'BAYU',
            'url': `${org.primaryDomain}/contact`,
          },
        ],
        'founder': { '@id': `${org.primaryDomain}/#founder` },
        'subOrganization': { '@id': `${india.primaryDomain}/#organization` },
        'sameAs': sameAsList,
      },

      // Subsidiary Entity: Librae AI Labs Private Limited (India)
      {
        '@type': ['Organization', 'Corporation', 'ResearchOrganization'],
        '@id': `${india.primaryDomain}/#organization`,
        'name': india.legalName,
        'alternateName': [india.tradingName, 'Librae Labs India'],
        'identifier': india.dpiitRecognition,
        'url': india.primaryDomain,
        'parentOrganization': { '@id': `${org.primaryDomain}/#organization` },
        'address': {
          '@type': 'PostalAddress',
          'addressRegion': 'Tamil Nadu',
          'addressCountry': 'IN',
        },
        'contactPoint': {
          '@type': 'ContactPoint',
          'contactType': 'Managing Director',
          'email': india.contactEmail,
          'areaServed': 'IN',
          'availableLanguage': ['English', 'Tamil'],
        },
      },

      // Person: Theenesan VK Kunjaayappan
      {
        '@type': 'Person',
        '@id': `${org.primaryDomain}/#founder`,
        'name': founder.name,
        'jobTitle': founder.jobTitle,
        'worksFor': { '@id': `${org.primaryDomain}/#organization` },
        'email': founder.email,
        'telephone': founder.phone,
        'sameAs': founder.sameAs,
      },

      // Primary WebSite
      {
        '@type': 'WebSite',
        '@id': `${org.primaryDomain}/#website`,
        'url': org.primaryDomain,
        'name': 'Librae AI Labs',
        'publisher': { '@id': `${org.primaryDomain}/#organization` },
        'inLanguage': 'en',
      },
    ],
  };
}

export function buildIndiaEntitySchema() {
  const india = CORPORATE_ENTITIES.india;
  const md = LEADERSHIP.indiaManagingDirector;

  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://india.librae.work/#organization',
    'name': india.legalName,
    'alternateName': india.tradingName,
    'url': 'https://india.librae.work',
    'logo': 'https://librae.work/librae-emblem.png',
    'description': india.description,
    'email': india.contactEmail,
    'founder': {
      '@type': 'Person',
      'name': LEADERSHIP.founder.name,
      'jobTitle': LEADERSHIP.founder.jobTitle,
      'url': 'https://www.linkedin.com/in/theenesanvk/',
    },
    'employee': {
      '@type': 'Person',
      'name': md.name,
      'jobTitle': md.jobTitle,
      'email': md.email,
      'url': 'https://sreebalajisampath.librae.work',
      'sameAs': [
        'https://sreebalajisampath.librae.work',
        'https://www.linkedin.com/in/sreebalajisampath/',
      ],
    },
    'knowsAbout': india.researchFocus,
  };
}
