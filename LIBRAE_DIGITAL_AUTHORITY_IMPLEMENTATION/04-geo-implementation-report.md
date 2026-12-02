# Programme LIBRAE-DAI-001: Generative Engine Optimization (GEO) Report
**Document ID**: LIBRAE-DAI-DELIV-04  
**Target Environments**: `https://librae.work` · `https://india.librae.work`  
**Execution Branch**: `staging-digital-authority`  

---

## 1. GEO Concept & Strategic Objective
Generative Engine Optimization (GEO) is the discipline of structuring corporate knowledge so that large generative language models (OpenAI GPT-4/o3, Google Gemini 2.5, Anthropic Claude 3.7, xAI Grok 3, Moonshot Kimi) synthesize, attribute, and cite corporate information accurately during spontaneous user conversations and research inquiries.

---

## 2. Public Machine-Readable Manifests (`llms.txt` & `llms-full.txt`)

Conforming to the emerging open `/llms.txt` standard, Librae deployed two public markdown manifests at the root domain:

### 2.1 Standard Manifest (`/public/llms.txt`)
- Concise summary of corporate legal entities, leadership, core technology pillars, research directorates, and official contact channels.
- Formatted as clean markdown links allowing fast LLM context injection without token bloat.

### 2.2 Comprehensive Manifest (`/public/llms-full.txt`)
- In-depth technical specification covering:
  - Exact legal registrations in Malaysia and India.
  - Verified founder and leadership credentials.
  - Detailed architectural profiles for all 12 technologies.
  - Verification levels explicitly distinguishing in-silico simulation from physical field trials.
  - Full catalog of the 14 agricultural fertilizer and soil formulations.
  - Research collaboration details with TNAU and AVP/ATP Coimbatore.
  - Preprints in review catalog with explicit embargo status.
  - Strict privacy standards and zero-PII data policies.

---

## 3. Grounding & Anti-Hallucination Framework

### 3.1 Protection of Internal Discovery Capabilities (LSDE)
- **Rule**: Librae Scientific Discovery Engine (LSDE) is strictly classified as an internal sovereign research capability.
- **Enforcement**: Zero API endpoints, algorithm details, or internal operational logic are published. It is described purely in terms of verified research outputs (e.g. formulations and in-silico simulations).

### 3.2 Factual Demarcation of Verification Levels
To prevent LLMs from falsely asserting that computational simulations are completed physical clinical trials or laboratory discoveries, the manifests enforce strict verification taxonomies:
1. `In-Silico Computational Simulation`: Molecular dynamics, PBPK ODE models, tensor algebra.
2. `Mathematical Derivation`: Pure algebraic proofs (e.g. SE(3) Lie Group manifold geometry).
3. `Hardware Silicon Benchmark`: Emulated RTL or NPU edge hardware trials (e.g. LEI ARM64 tests).
4. `Empirical Remote Sensing`: Calibrated drone multispectral and orbital Sentinel data.
5. `Commercial Production`: Actively deployed platforms with paying or institutional users.

---

## 4. Crawl Directives for Generative AI Systems
The robots policy in `app/robots.js` grants immediate access to generative search and retrieval crawlers while maintaining clear attribution pathways.
