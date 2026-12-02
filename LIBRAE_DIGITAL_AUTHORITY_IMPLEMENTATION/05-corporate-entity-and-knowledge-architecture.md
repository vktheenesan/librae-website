# Programme LIBRAE-DAI-001: Corporate Entity & Knowledge Architecture
**Document ID**: LIBRAE-DAI-DELIV-05  
**Target Environments**: `https://librae.work` · `https://india.librae.work`  
**Execution Branch**: `staging-digital-authority`  

---

## 1. Executive Summary
This document establishes the verified corporate entity hierarchy, leadership profiles, institutional credentials, and master Schema.org Knowledge Graph for Librae AI Labs across Malaysia and India.

---

## 2. Verified Corporate Legal Entities

### 2.1 Malaysia Corporate Headquarters
- **Legal Entity Name**: LIBRAE AI LABS SDN. BHD.
- **Company Registration Number**: 202601025362 (1687459-T)
- **Jurisdiction**: Malaysia (SSM Registered)
- **Corporate Tax ID**: C2743819400
- **Primary Domain**: `https://librae.work`
- **Registered Office**: No. 1, Laluan Batu Gajah Perdana 2, Taman Batu Gajah Perdana, 31550 Pusing, Perak, Malaysia
- **Corporate Innovation Office**: Menara KKR 2, Jalan Sultan Salahuddin, 50480 Kuala Lumpur, Malaysia
- **Founding Date**: 2024
- **Institutional Status**:
  - Cradle MYStartup ED32 Live Challenge Contestant
  - NICE 2026 KLCC (Future Entrepreneurs Showcase)
  - Malaysia Book of Records (Application under formal evaluation)
  - MPOB (Malaysian Palm Oil Board) pathology alignment

### 2.2 India Sovereign Operations
- **Legal Entity Name**: LIBRAE AI LABS PRIVATE LIMITED
- **CIN / Registration**: DPIIT Recognized (Certificate: DIPP196884)
- **State Funding**: StartupTN Grant Awardee (Government of Tamil Nadu)
- **Primary Domain**: `https://india.librae.work`
- **Regional Landing Page**: `https://librae.work/india`
- **Registered Office**: Tamil Nadu, India
- **Institutional Research Collaborations**:
  - Tamil Nadu Agricultural University (TNAU)
  - The Arya Vaidya Pharmacy (AVP) / ATP Coimbatore

---

## 3. Leadership & Architectural Authority

### 3.1 Founder & Principal System Architect
- **Name**: Theenesan VK Kunjaayappan
- **Role**: Founder, Chief Executive Officer & Principal System Architect
- **Affiliation**: Librae AI Labs Sdn. Bhd.
- **Verified Credentials**:
  - Cradle MYStartup ED32 Contestant
  - NICE 2026 KLCC Innovator
  - NIA AIMspire Nominee (Thailand)
  - Fluxx AI Leadership Award Winner (Okada Manila)
  - System Architect of CAHAYA, LENUDA, LIA, LEI, and Dr. Ganoderma

### 3.2 India Managing Director
- **Name**: Sree Balaji Sampath
- **Role**: Managing Director, India Operations
- **Affiliation**: Librae AI Labs Private Limited
- **Verified Credentials**:
  - DPIIT Director (DIPP196884)
  - StartupTN Grant Awardee
  - Portfolio: `https://sreebalajisampath.librae.work`
  - Director of AYUSH Biophysics & Indian Agronomy Research

---

## 4. Master Schema.org Knowledge Graph Structure

Implemented in `app/layout.js` and `lib/entity-authority.js`, the JSON-LD `@graph` connects all entities:

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "Corporation", "ResearchOrganization"],
      "@id": "https://librae.work/#organization",
      "name": "LIBRAE AI LABS SDN. BHD.",
      "alternateName": ["Librae AI Labs", "Librae", "Librae Sovereign Intelligence"],
      "identifier": "202601025362 (1687459-T)",
      "url": "https://librae.work",
      "founder": {
        "@type": "Person",
        "@id": "https://librae.work/#theenesan",
        "name": "Theenesan VK Kunjaayappan",
        "jobTitle": "Founder & Principal System Architect"
      },
      "subOrganization": {
        "@type": ["Organization", "Corporation"],
        "@id": "https://india.librae.work/#organization",
        "name": "LIBRAE AI LABS PRIVATE LIMITED",
        "identifier": "DIPP196884"
      }
    }
  ]
}
```
