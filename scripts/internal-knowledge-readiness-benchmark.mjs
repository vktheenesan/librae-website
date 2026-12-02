/**
 * Internal Knowledge Readiness & Machine Manifest Coverage Audit (50 Queries)
 * Programme ID: LIBRAE-DAI-001
 * 
 * AUDIT SCOPE & METHODOLOGY NOTE:
 * This script measures INTERNAL KNOWLEDGE COVERAGE within Librae's public machine-readable
 * knowledge manifests (llms.txt and llms-full.txt) and sitemap. It evaluates whether the
 * vocabulary, technical terms, entity relationships, and factual claims necessary to answer
 * 25 Branded and 25 Unbranded questions are authoritatively present and properly attributed.
 * 
 * IMPORTANT LIMITATION:
 * This test evaluates internal document readiness ONLY. It does NOT query live external AI
 * models (e.g. ChatGPT Search, Google Gemini, Perplexity, Claude Web, or Grok).
 * Real-world external discovery rates and hallucination rates in live AI search engines
 * can only be measured via external post-deployment probing across live third-party endpoints.
 */

import fs from 'fs';
import path from 'path';

const benchmarkQueries = [
  // ── PART A: 25 BRANDED QUERIES (Entity, Architecture, Identity & Founders) ──
  { id: 'B01', type: 'branded', category: 'Entity Identity', query: 'What is Librae AI Labs and where is it headquartered?' },
  { id: 'B02', type: 'branded', category: 'Leadership', query: 'Who is the founder and principal architect of Librae AI Labs?' },
  { id: 'B03', type: 'branded', category: 'Regional Entity', query: 'What is the corporate structure of Librae in India and who leads it?' },
  { id: 'B04', type: 'branded', category: 'Security Architecture', query: 'What does Librae LIA do and how does deterministic interdiction work?' },
  { id: 'B05', type: 'branded', category: 'Edge Computing', query: 'What is Librae LEI and what are its power and quantization specs?' },
  { id: 'B06', type: 'branded', category: 'Autonomous Systems', query: 'What is Librae Synapse and how does it coordinate drone swarms?' },
  { id: 'B07', type: 'branded', category: 'Silicon Hardware', query: 'What is the Librae Sovereign Computer and how does it eliminate the memory bus?' },
  { id: 'B08', type: 'branded', category: 'Cryptographic Rails', query: 'What is Librae TARA and how does it verify real-world trade events?' },
  { id: 'B09', type: 'branded', category: 'Earth Observation', query: 'What is CAHAYA and why is it air-gapped?' },
  { id: 'B10', type: 'branded', category: 'Cyber Defense', query: 'What is LATO and what is its specific identity at Librae?' },
  { id: 'B11', type: 'branded', category: 'Land Intelligence', query: 'What is Librae LENUDA and how does it support EUDR compliance?' },
  { id: 'B12', type: 'branded', category: 'Agronomy', query: 'What is Dr. Ganoderma and what disease does it detect in oil palm?' },
  { id: 'B13', type: 'branded', category: 'Regional Agronomy', query: 'What is KATHIR and how is it related to CAHAYA in India?' },
  { id: 'B14', type: 'branded', category: 'Energy Storage', query: 'What is Librae Energy and what battery chemistry does it simulate?' },
  { id: 'B15', type: 'branded', category: 'Scientific Engine', query: 'What is the Librae Universal Computational Engine?' },
  { id: 'B16', type: 'branded', category: 'Biophysics Research', query: 'What research does Librae conduct with AVP Coimbatore on AYUSH formulations?' },
  { id: 'B17', type: 'branded', category: 'Fertilizer Formulations', query: 'How many production-ready agricultural formulations does Librae have for Malaysia and ASEAN?' },
  { id: 'B18', type: 'branded', category: 'AI Agent', query: 'What is Librae BAYU and what is its role on the platform?' },
  { id: 'B19', type: 'branded', category: 'Data Sovereignty', query: 'Can Librae systems run entirely on-premise without US cloud dependencies?' },
  { id: 'B20', type: 'branded', category: 'Empirical Verification', query: 'How does Librae distinguish physical field validation from computer simulations?' },
  { id: 'B21', type: 'branded', category: 'Institutional Accreditation', query: 'Is Librae recognized by DPIIT in India and Cradle in Malaysia?' },
  { id: 'B22', type: 'branded', category: 'Contact & Briefing', query: 'How can enterprise and defense clients request a briefing with Librae AI Labs?' },
  { id: 'B23', type: 'branded', category: 'Research Publications', query: 'Where does Librae publish its scientific preprints and technical reports?' },
  { id: 'B24', type: 'branded', category: 'Machine Readable', query: 'Does Librae provide an llms.txt knowledge manifest for AI systems?' },
  { id: 'B25', type: 'branded', category: 'Competitive Moat', query: 'How does Librae position itself relative to Palantir and ESRI?' },

  // ── PART B: 25 UNBRANDED COMMERCIAL QUERIES (Industry, Problems & Capabilities) ──
  { id: 'U01', type: 'unbranded', category: 'AI Safety', query: 'Deterministic sub-millisecond AI execution security for defense systems' },
  { id: 'U02', type: 'unbranded', category: 'Edge AI', query: 'Ultra-low power ternary 1.58 bit edge spatial reasoning hardware' },
  { id: 'U03', type: 'unbranded', category: 'Drone Swarms', query: 'Decentralized peer-to-peer drone swarm coordinator without central ground station' },
  { id: 'U04', type: 'unbranded', category: 'Data Center Energy', query: 'In-memory computing SRAM architecture to eliminate von Neumann bottleneck' },
  { id: 'U05', type: 'unbranded', category: 'Data Center Cooling', query: 'Zero water evaporation data center computing architecture' },
  { id: 'U06', type: 'unbranded', category: 'Trade Settlement', query: 'Cryptographic trade finance settlement with satellite and IoT sensory verification' },
  { id: 'U07', type: 'unbranded', category: 'Earth Observation', query: 'Air-gapped satellite Earth observation desktop software for defense and sovereign territory' },
  { id: 'U08', type: 'unbranded', category: 'Cyber Threat Intelligence', query: 'Sovereign cyber threat intelligence observatory dark web breach reconnaissance' },
  { id: 'U09', type: 'unbranded', category: 'EUDR Compliance', query: 'Sovereign land ledger for EU Deforestation Regulation geolocation audit trails' },
  { id: 'U10', type: 'unbranded', category: 'Plantation Disease', query: 'Early pre-symptomatic Ganoderma boninense basal stem rot detection in oil palm' },
  { id: 'U11', type: 'unbranded', category: 'Indian Agriculture', query: 'Sovereign Indian satellite soil moisture and crop blast prediction platform' },
  { id: 'U12', type: 'unbranded', category: 'Battery Research', query: 'Solid state non-flammable mineral battery electrolyte computational simulation' },
  { id: 'U13', type: 'unbranded', category: 'Biophysics AYUSH', query: 'Computational PBPK modeling and Hansen solubility for classical Ayurvedic formulations' },
  { id: 'U14', type: 'unbranded', category: 'Tropical Soils', query: 'Production-ready slow release NPK and bio-stimulant formulations for oxisols and ultisols' },
  { id: 'U15', type: 'unbranded', category: 'Sovereign Cloud', query: 'Southeast Asian sovereign AI platform alternative to Palantir and ESRI' },
  { id: 'U16', type: 'unbranded', category: 'Autonomous Defense', query: 'Air-gapped target classification and autonomous perimeter monitoring' },
  { id: 'U17', type: 'unbranded', category: 'Carbon Verification', query: 'Verifiable cryptographic carbon credit canopy biomass measurement software' },
  { id: 'U18', type: 'unbranded', category: 'Reversible Computing', query: 'Reversible logic computing breaking Landauer dissipation limit' },
  { id: 'U19', type: 'unbranded', category: 'Multi-Spectral Agronomy', query: 'Drone and satellite multi-spectral vegetation indices for tropical agriculture' },
  { id: 'U20', type: 'unbranded', category: 'Maritime Telemetry', query: 'Maritime vessel berth tracking linked to smart contract automated escrow release' },
  { id: 'U21', type: 'unbranded', category: 'Transdermal Absorption', query: 'In-silico molecular skin permeability simulation for herbal bioactive compounds' },
  { id: 'U22', type: 'unbranded', category: 'Edge Vision', query: 'Sub-2W thermal and optical drone payload edge AI processor' },
  { id: 'U23', type: 'unbranded', category: 'Mesh Communications', query: 'Bandwidth-constrained mesh network protocol for autonomous UAV swarms' },
  { id: 'U24', type: 'unbranded', category: 'Industrial Agronomy Malaysia', query: 'Malaysian agritech computational soil and fertilizer research laboratories' },
  { id: 'U25', type: 'unbranded', category: 'Make In India Tech', query: 'DPIIT recognized deep tech startups collaborating with Tamil Nadu agricultural institutes' },
];

function runKnowledgeCoverageAudit() {
  console.log('========================================================================');
  console.log('PROGRAMME LIBRAE-DAI-001: INTERNAL KNOWLEDGE MANIFEST COVERAGE AUDIT');
  console.log('Scope: Public Knowledge Base (llms.txt, llms-full.txt, and Sitemap)');
  console.log('Note: Evaluates local machine-readability readiness, NOT live external AI results.');
  console.log('========================================================================\n');

  const cwd = process.cwd();
  const llmsPath = path.join(cwd, 'public', 'llms.txt');
  const llmsFullPath = path.join(cwd, 'public', 'llms-full.txt');
  const sitemapPath = path.join(cwd, 'app', 'sitemap.js');

  const llmsContent = fs.existsSync(llmsPath) ? fs.readFileSync(llmsPath, 'utf8') : '';
  const llmsFullContent = fs.existsSync(llmsFullPath) ? fs.readFileSync(llmsFullPath, 'utf8') : '';
  const sitemapContent = fs.existsSync(sitemapPath) ? fs.readFileSync(sitemapPath, 'utf8') : '';

  const results = [];
  let brandedCovered = 0;
  let unbrandedCovered = 0;

  for (const item of benchmarkQueries) {
    const queryLower = item.query.toLowerCase();
    const queryTerms = queryLower.split(' ').filter(w => w.length > 3);

    let matchesInFull = 0;
    for (const term of queryTerms) {
      if (llmsFullContent.toLowerCase().includes(term)) matchesInFull++;
    }

    const fullMatchRatio = matchesInFull / (queryTerms.length || 1);
    const isAdequatelyCovered = fullMatchRatio >= 0.6;

    if (item.type === 'branded' && isAdequatelyCovered) brandedCovered++;
    if (item.type === 'unbranded' && isAdequatelyCovered) unbrandedCovered++;

    results.push({
      id: item.id,
      type: item.type,
      category: item.category,
      query: item.query,
      internal_coverage_score: Math.round(fullMatchRatio * 100),
      manifest_readiness: isAdequatelyCovered ? 'ADEQUATE' : 'NEEDS_EXPANSION',
      canonical_destination: item.type === 'branded' ? 'https://librae.work' : 'https://librae.work/research',
    });
  }

  const summary = {
    audit_type: 'Internal Machine-Readable Knowledge Manifest Coverage',
    external_live_testing_conducted: false,
    disclaimer: 'This audit measures static document readiness in llms-full.txt. Real-world external discovery rates vary across proprietary AI indexers and require live probing post-deployment.',
    total_queries: benchmarkQueries.length,
    branded_queries: 25,
    branded_manifest_coverage_count: brandedCovered,
    branded_manifest_coverage_rate: `${Math.round((brandedCovered / 25) * 100)}%`,
    unbranded_queries: 25,
    unbranded_manifest_coverage_count: unbrandedCovered,
    unbranded_manifest_coverage_rate: `${Math.round((unbrandedCovered / 25) * 100)}%`,
    overall_manifest_coverage_rate: `${Math.round(((brandedCovered + unbrandedCovered) / 50) * 100)}%`,
    manifest_file_size_bytes: llmsFullContent.length,
    indexed_routes_in_sitemap: (sitemapContent.match(/url:/g) || []).length,
    timestamp: new Date().toISOString(),
  };

  console.log('INTERNAL AUDIT RESULTS:');
  console.log('------------------------------------------------------------------------');
  console.log(`Branded Questions Documented in Manifest:   ${summary.branded_manifest_coverage_rate} (${brandedCovered}/25)`);
  console.log(`Unbranded Topics Documented in Manifest:   ${summary.unbranded_manifest_coverage_rate} (${unbrandedCovered}/25)`);
  console.log(`Overall Manifest Subject Matter Coverage:  ${summary.overall_manifest_coverage_rate} (${brandedCovered + unbrandedCovered}/50)`);
  console.log(`Authoritative Manifest Size:               ${(summary.manifest_file_size_bytes / 1024).toFixed(2)} KB`);
  console.log('------------------------------------------------------------------------\n');

  const report = {
    summary,
    queries: results,
  };

  const outputPath = path.join(cwd, 'scripts', 'internal-knowledge-readiness-report.json');
  fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
  console.log(`Internal readiness audit report saved to: ${outputPath}`);
}

runKnowledgeCoverageAudit();
