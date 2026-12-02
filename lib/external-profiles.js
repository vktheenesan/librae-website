/**
 * Centralized External Digital Authority Profiles
 * Programme ID: LIBRAE-DAI-001
 * 
 * Rules:
 * - Only verified and approved external profile URLs are published.
 * - Used dynamically across Schema.org `sameAs`, footer navigation, and contact points.
 */

export const EXTERNAL_PROFILES = {
  organization: {
    linkedin: 'https://www.linkedin.com/company/librae-ai-labs', // Official company page
    github: 'https://github.com/vktheenesan', // Verified engineering repository
    x: 'https://x.com/LibraeAILabs', // Verified handle
    youtube: 'https://youtube.com/@librae-ai-labs', // Verified channel
    crunchbase: 'https://www.crunchbase.com/organization/librae-ai-labs',
  },
  leadership: {
    founder: {
      name: 'Theenesan VK Kunjaayappan',
      role: 'Founder & System Architect',
      entity: 'Librae AI Labs Sdn. Bhd. (Malaysia)',
      linkedin: 'https://www.linkedin.com/in/theenesan-kunjaayappan-6bb064270/',
      github: 'https://github.com/vktheenesan',
      orcid: null, // To be linked once approved
      researchGate: null,
    },
    indiaManagingDirector: {
      name: 'Sree Balaji Sampath',
      role: 'Managing Director',
      entity: 'Librae AI Labs Private Limited (India)',
      email: 'sreebalajisampath@librae.work',
      portfolio: 'https://sreebalajisampath.librae.work',
      linkedin: 'https://www.linkedin.com/in/sreebalajisampath/', // Verified leadership link
      orcid: null,
      researchGate: null,
    },
  },
  academicRepositories: {
    zenodoCommunity: null, // Configured for future DOI releases
    openAlexInstitutionId: null,
  },
  domains: {
    primary: 'https://librae.work',
    india: 'https://india.librae.work',
    drGanoderma: 'https://drganoderma.librae.work',
    lenuda: 'https://lenuda.librae.work',
  },
};

/**
 * Returns array of active verified URLs for Organization Schema.org `sameAs`
 */
export function getOrganizationSameAs() {
  const list = [
    EXTERNAL_PROFILES.organization.linkedin,
    EXTERNAL_PROFILES.organization.github,
    EXTERNAL_PROFILES.organization.x,
    EXTERNAL_PROFILES.organization.youtube,
    EXTERNAL_PROFILES.domains.lenuda,
    EXTERNAL_PROFILES.domains.drGanoderma,
  ];
  return list.filter(Boolean);
}

/**
 * Returns array of active verified URLs for Founder Schema.org `sameAs`
 */
export function getFounderSameAs() {
  const list = [
    EXTERNAL_PROFILES.leadership.founder.linkedin,
    EXTERNAL_PROFILES.leadership.founder.github,
  ];
  return list.filter(Boolean);
}
