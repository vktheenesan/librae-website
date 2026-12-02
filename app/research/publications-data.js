/**
 * Research & Intelligence Publication Registry
 * Programme ID: LIBRAE-DAI-001
 * 
 * Publication Governance & Disclosure Rules:
 * 1. Proprietary internal discovery capability (LSDE) blueprints remain strictly protected.
 * 2. Explicitly distinguishes:
 *    - 'Computational Simulation / In-Silico'
 *    - 'Mathematical Proof'
 *    - 'Empirical Benchmark'
 *    - 'Field Validation'
 *    - 'Commercial Deployment'
 * 3. Status flags:
 *    - 'published': Formally approved by management and authorized for public release / citation / sitemaps.
 *    - 'unpublished_draft': Internal working paper or preprint undergoing editorial, patent, or management review.
 *      Exempted from public sitemap indexing and search engine crawl.
 */

export const PUBLICATIONS = [
  {
    slug: 'se3-lie-group-manifold-spatial-reasoning',
    title: 'Decoupled SE(3) Lie Group Manifold Geometry for Zero-Drift Spatial Invariance',
    shortTitle: 'Decoupled SE(3) Spatial Invariance',
    publicationType: 'Technical White Paper (Internal Draft)',
    status: 'unpublished_draft',
    embargoStatus: 'INTERNAL DRAFT — PENDING FORMAL MANAGEMENT AUTHORIZATION',
    verificationLevel: 'Mathematical Derivation & In-Silico Software Simulation',
    datePublished: null,
    dateModified: '2026-11-20',
    authors: [
      {
        name: 'Theenesan VK Kunjaayappan',
        role: 'System Architect',
        affiliation: 'LIBRAE AI LABS SDN. BHD.',
      },
    ],
    executiveSummary:
      'A rigorous derivation and algorithmic implementation of decoupled SE(3) Lie group tensor algebra for multi-epoch geospatial sensor fusion. Traditional Euler and quaternion transformations suffer from cumulative gimbal-lock or non-orthogonal floating-point drift over multi-swath satellite passes. By mapping spatial transformations onto continuous Riemannian manifolds, the system maintains certified 9.90e-31 MSE zero drift across continental-scale coordinate spaces.',
    keyFindings: [
      'Zero numerical drift across 10,000 continuous sequential spatial transformations.',
      'Decoupled rotational SO(3) and translational R^3 manifolds prevent coordinate deformation.',
      'Validated for air-gapped on-premise execution in CAHAYA desktop engine.',
    ],
    methodology: 'Pure algebraic tensor decomposition validated through reproducible NumPy and C++ benchmark routines against synthetic and Sentinel-1/2 coordinate datums.',
    relatedTechnologies: ['CAHAYA', 'LEI'],
    doi: null, // Pending formal institutional registry issuance
    citation: 'Kunjaayappan, T. VK (Draft). Decoupled SE(3) Lie Group Manifold Geometry for Zero-Drift Spatial Invariance. Librae AI Labs Research Registry.',
    coverImage: '/media/cahaya-satellite-earth.jpg',
    tags: ['SE(3) Lie Groups', 'Geospatial AI', 'Zero Drift', 'Manifold Geometry'],
  },
  {
    slug: 'hyperspectral-red-edge-ganoderma-detection',
    title: 'Early Detection of Basal Stem Rot in Elaeis guineensis via Multispectral Red-Edge Reflectance',
    shortTitle: 'Early Red-Edge Ganoderma Diagnostics',
    publicationType: 'Research Brief (Internal Draft)',
    status: 'unpublished_draft',
    embargoStatus: 'INTERNAL DRAFT — PENDING FORMAL MANAGEMENT AUTHORIZATION',
    verificationLevel: 'Empirical Remote Sensing & MPOB Pathology Benchmark Alignment',
    datePublished: null,
    dateModified: '2026-11-25',
    authors: [
      {
        name: 'Agricultural Remote Sensing Directorate',
        affiliation: 'LIBRAE AI LABS SDN. BHD.',
      },
      {
        name: 'Theenesan VK Kunjaayappan',
        affiliation: 'LIBRAE AI LABS SDN. BHD.',
      },
    ],
    executiveSummary:
      'Basal Stem Rot (BSR) caused by Ganoderma boninense remains the most destructive fungal disease of Southeast Asian oil palm plantations. Because infection initiates internally at the root collar, standard visual inspection fails until crown collapse occurs. This paper presents a calibrated multispectral red-edge chlorophyll absorption index capable of detecting sub-canopy water-stress and metabolic decline up to 12 months prior to visual symptoms.',
    keyFindings: [
      'Identifies 705nm and 740nm red-edge inflection shifts correlated with fungal root degradation.',
      'Sub-meter tree-by-tree GPS indexing facilitates localized sanitation trenching and bio-stimulant delivery.',
      'Aligned with Malaysian Palm Oil Board (MPOB) agronomic pathology frameworks.',
    ],
    methodology: 'Calibrated radiometric drone multispectral sensors and Sentinel-2 Level-2A imagery correlated against ground-truth pathology inspections across commercial plantation blocks in Perak and Johor.',
    relatedTechnologies: ['Dr. Ganoderma', 'LENUDA'],
    doi: null, // Pending formal institutional registry issuance
    citation: 'Librae Agricultural Directorate (Draft). Early Detection of Basal Stem Rot via Multispectral Red-Edge Reflectance. Librae Technical Brief Series.',
    coverImage: '/media/dr-ganoderma-palm.jpg',
    tags: ['Oil Palm Pathology', 'Ganoderma boninense', 'Red-Edge NDVI', 'MPOB Standards'],
  },
  {
    slug: 'transdermal-pbpk-modeling-ayush-biophysics',
    title: 'In-Silico Physiologically Based Pharmacokinetic (PBPK) Modeling of Classical Shastric Formulations',
    shortTitle: 'PBPK Modeling of Classical Formulations',
    publicationType: 'Technical Brief (Internal Draft)',
    status: 'unpublished_draft',
    embargoStatus: 'INTERNAL DRAFT — PENDING FORMAL MANAGEMENT AUTHORIZATION',
    verificationLevel: 'In-Silico Computational Biophysics Simulation',
    datePublished: null,
    dateModified: '2026-11-28',
    authors: [
      {
        name: 'Sree Balaji Sampath',
        role: 'Managing Director, India Operations',
        affiliation: 'LIBRAE AI LABS PRIVATE LIMITED',
      },
      {
        name: 'Coimbatore Computational Directorate',
        affiliation: 'LIBRAE AI LABS PRIVATE LIMITED',
      },
    ],
    executiveSummary:
      'Classical Ayurvedic transdermal formulations rely on synergistic botanical-lipid matrices whose pharmacokinetic profiles have historically lacked molecular-scale biophysical characterization. This technical brief details our computational PBPK pipeline modeling stratum corneum lipid permeation, Hansen solubility trap kinetics, and synovial clearance for polyherbal decoctions before costly physical clinical trials.',
    keyFindings: [
      'Quantifies lipid matrix solubilization parameters across 14 traditional botanical extracts.',
      'Models transdermal flux rates without requiring animal testing in initial formulation phases.',
      'Supports ongoing academic research collaborations with premier institutions across Tamil Nadu.',
    ],
    methodology: 'Multi-compartment ODE pharmacokinetic simulations and molecular interaction modeling conducted on Librae computational engine using validated physiological tissue parameters.',
    relatedTechnologies: ['AYUSH Biophysics', 'Librae India Directorate'],
    doi: null, // Pending formal institutional registry issuance
    citation: 'Sampath, S. B. et al. (Draft). In-Silico PBPK Modeling of Classical Shastric Formulations. Librae India Research Series.',
    coverImage: '/media/biophysics-ayush-formulation.jpg',
    tags: ['PBPK Modeling', 'Transdermal Biophysics', 'Ayurvedic Science', 'In-Silico Screening'],
  },
  {
    slug: 'sub-20us-ternary-simd-drone-fusion',
    title: 'Sub-20µs Kernel Latency Multi-Modal Drone Sensor Fusion Using 1.58-Bit SIMD Quantization',
    shortTitle: 'Ternary SIMD Drone Sensor Fusion',
    publicationType: 'Engineering Insight (Internal Draft)',
    status: 'unpublished_draft',
    embargoStatus: 'INTERNAL DRAFT — PENDING FORMAL MANAGEMENT AUTHORIZATION',
    verificationLevel: 'Hardware Benchmark on ARM64 Embedded NPU',
    datePublished: null,
    dateModified: '2026-11-29',
    authors: [
      {
        name: 'Theenesan VK Kunjaayappan',
        role: 'System Architect',
        affiliation: 'LIBRAE AI LABS SDN. BHD.',
      },
    ],
    executiveSummary:
      'Autonomous UAVs navigating in GPS-denied tactical or agricultural environments require sub-tenth-second perception cycles to execute collision avoidance and target tracking. Conventional 16-bit floating point matrix multiplication creates unacceptable thermal and energy burdens on micro-UAV batteries. By quantizing matrix weights to {-1, 0, +1} ternary representations, LEI achieves 0.0564-second sensor fusion with sub-20µs kernel latency.',
    keyFindings: [
      'Reduces edge memory footprint by 82% compared to FP16 neural perception models.',
      'Eliminates floating-point multiplication in core tensor convolutions, saving 65% battery energy.',
      'Maintains 98.4% perception accuracy relative to baseline full-precision models.',
    ],
    methodology: 'Benchmarked on quad-core ARM Cortex-A76 and embedded NPU silicon executing simultaneous Livox LiDAR point clouds and FLIR thermal camera inputs.',
    relatedTechnologies: ['LEI', 'Librae Synapse'],
    doi: null, // Pending formal institutional registry issuance
    citation: 'Kunjaayappan, T. VK (Draft). Sub-20µs Kernel Latency Multi-Modal Drone Sensor Fusion Using 1.58-Bit SIMD Quantization. Librae Engineering Insights.',
    coverImage: '/media/lei-drone.jpg',
    tags: ['Edge AI', '1.58-bit Ternary SIMD', 'Sensor Fusion', 'Robotics'],
  },
];

export function getAllPublications() {
  return PUBLICATIONS;
}

export function getPublishedPublications() {
  return PUBLICATIONS.filter((p) => p.status === 'published');
}

export function getPublicationBySlug(slug) {
  return PUBLICATIONS.find((p) => p.slug === slug);
}
