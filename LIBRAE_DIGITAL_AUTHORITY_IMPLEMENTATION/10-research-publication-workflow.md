# Programme LIBRAE-DAI-001: Research Publication Workflow & Embargo Policy
**Document ID**: LIBRAE-DAI-DELIV-10  
**Target Environments**: `https://librae.work` · `https://india.librae.work`  
**Execution Branch**: `staging-digital-authority`  

---

## 1. Governance & Purpose
The Librae Research Directorate produces technical white papers, computational benchmarks, and sovereign scientific preprints. 

Because scientific publications represent intellectual property and can be cited as commercial evidence by institutional partners, no research document may be published publicly without multi-tier review and formal executive authorization.

---

## 2. 5-Tier Verification Taxonomy
Every research document must explicitly declare its exact scientific tier to prevent computational models from being misrepresented as completed physical discoveries:

1. **In-Silico Computational Simulation**:
   - Description: Molecular interaction modeling, PBPK pharmacokinetic ODE simulations, tensor algebra benchmarks.
   - Example: AYUSH transdermal lipid matrix penetration modeling.
2. **Mathematical Derivation & Proof**:
   - Description: Pure algebraic derivations and continuous manifold invariants.
   - Example: Decoupled SE(3) Lie Group manifold geometry for zero spatial drift.
3. **Hardware Silicon Benchmark**:
   - Description: Silicon emulations or physical tests on embedded NPUs and microcontrollers.
   - Example: 1.58-bit ternary SIMD kernel execution on ARM64 Cortex-A76.
4. **Empirical Remote Sensing**:
   - Description: Calibrated multispectral drone or satellite reflectance correlated against ground-truth pathology.
   - Example: Red-edge 705nm/740nm chlorophyll inflection shifts in Ganoderma-infected palms.
5. **Physical Field Validation & Deployment**:
   - Description: Multi-hectare commercial plantation or clinical hospital trials.
   - Example: Commercial block sanitation trenching and bio-stimulant field trials.

---

## 3. Publication Lifecycle & State Machine

```
[Draft Authoring] 
       │
       ▼
[Scientific Peer & Patent Clearance]
       │
       ▼
[Executive Management Review] ── (Rejected / Embargoed) ──► [status: 'unpublished_draft']
       │                                                         (noindex, no sitemap)
       ▼ (Formally Authorized)
[Public Publication & DOI Registration] ─────────────────► [status: 'published']
                                                                 (sitemap, Schema.org)
```

### 3.1 Policy for Unpublished Drafts
- `status: 'unpublished_draft'`
- `doi: null`
- Excluded from `/sitemap.xml`.
- Injected with `robots: { index: false, follow: false, nocache: true, noarchive: true }`.
- Display a prominent red embargo warning banner at the top of the detail page.
- Available for institutional preview only under mutual non-disclosure agreements (NDA).

---

## 4. Current Registry Status (Initial 4 Preprints)
All four initial preprints (`se3-lie-group-manifold-spatial-reasoning`, `hyperspectral-red-edge-ganoderma-detection`, `transdermal-pbpk-modeling-ayush-biophysics`, and `sub-20us-ternary-simd-drone-fusion`) are currently held under `status: 'unpublished_draft'` awaiting executive management disclosure approval.
