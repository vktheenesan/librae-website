import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

// Autonomous Knowledge Base & Fallback Generator for BAYU
function generateBayuFallbackReply(query) {
  const q = query.toLowerCase();

  // Commercial / Briefing / Contact
  if (q.includes('contact') || q.includes('hire') || q.includes('briefing') || q.includes('meeting') || q.includes('talk') || q.includes('email') || q.includes('reach')) {
    return `For executive briefings, commercial partnerships, or technology licensing inquiries, you can reach our Founder & Principal Systems Architect, Theenesan VK Kunjaayappan, directly at theenesanvk@librae.work.\n\nFor academic, administrative, or recruitment inquiries, contact hr@librae.work.\n\nFor sovereign Indian deployments and state agricultural engagements, our Indian Managing Director Sree Balaji Sampath can be reached at sreebalajisampath@librae.work.`;
  }

  // Pricing & Licensing
  if (q.includes('price') || q.includes('cost') || q.includes('license') || q.includes('licensing') || q.includes('fee') || q.includes('quote')) {
    return `Librae deploys dual commercial models depending on the domain:\n\n1. CAHAYA (Sovereign Earth Observation):\n• Professional: $5,000–$8,000/seat/year (air-gapped local workstation license)\n• Enterprise: $18,000/seat/year or $75,000 org-wide license (full 10-domain packs)\n• Dedicated Sovereign Appliance: $250,000–$2M+/year (custom air-gapped hardware deployment)\n\n2. LENUDA (Cloud Land Intelligence & dMRV):\n• Continuous monitoring from $5/ha platform fee.\n\n3. LIA, LEI, Synapse, & Sovereign Silicon:\n• Delivered via bilateral research evaluation, hardware licensing, or technology transfer partnerships.\n\nWould you like me to connect you with Theenesan VK Kunjaayappan (theenesanvk@librae.work) to schedule an executive evaluation?`;
  }

  // LIA (AI Interdiction / Security)
  if (q.includes('lia') || q.includes('say no') || q.includes('interdiction') || q.includes('execution security') || q.includes('guardrail') || q.includes('kill switch')) {
    return `LIA ("Even AI needs someone to say no") is Librae's deterministic execution-security layer for autonomous systems.\n\nUnlike probabilistic filters or prompt guards that can be jailbroken, LIA sits at the operating boundary between AI decision models and real-world execution. In sub-millisecond latency (sub-1.2ms), it mathematically enforces non-negotiable policy invariants—stopping unauthorized financial wire transfers, database purges, and industrial valve runaway before the packet leaves the network.\n\nYou can explore the live interactive interdiction demonstration at /lia.`;
  }

  // LEI (Edge Spatial Reasoning)
  if (q.includes('lei') || q.includes('spatial') || q.includes('robot') || q.includes('edge silicon') || q.includes('ternary') || q.includes('less power')) {
    return `LEI ("More intelligence. Less power.") is Librae's 1.58-bit ternary edge spatial reasoning engine.\n\nWhile conventional autonomous robots rely on heavy cloud compute (consuming 450W with 400ms+ round-trip latency), LEI executes deterministic spatial navigation and obstacle avoidance directly on low-power local edge silicon in under 1.8ms at less than 1.5W. This allows rovers, drones, and warehouse AGVs to navigate reliably even in total communication blackout.\n\nExplore our benchmark comparisons and interactive machine demonstration at /lei.`;
  }

  // Synapse (Drone Swarm Intelligence)
  if (q.includes('synapse') || q.includes('swarm') || q.includes('drone') || q.includes('drones') || q.includes('mesh') || q.includes('less talking')) {
    return `Librae Synapse ("Less talking. More flying.") is our decentralized swarm communication and spatial coordination architecture.\n\nTraditional drone swarms suffer from the "cocktail party problem"—as more drones join a centralized radio tower, radio channels congest and latency cascades into collisions. Synapse replaces central broadcast towers with local swept-ellipsoid peer-to-peer geometry. Drones share compact spatial vectors only with immediate spatial neighbors, maintaining tight formation flight even in heavy electronic jamming environments.\n\nExperience our interactive swarm simulation at /synapse.`;
  }

  // Librae Computer (In-Memory Architecture)
  if (q.includes('computer') || q.includes('chip') || q.includes('silicon') || q.includes('von neumann') || q.includes('in-memory') || q.includes('sram') || q.includes('data center')) {
    return `Librae Sovereign Computer ("Computing without the journey") re-architects computation to eliminate the Von Neumann memory bus bottleneck.\n\nIn standard CPUs and GPUs, over 60% of energy and data center water cooling is wasted simply shuttling bits back and forth between memory chips and arithmetic cores. Librae's cellular in-memory architecture executes arithmetic operations directly inside SRAM storage cells. This achieves zero bus transit, cuts energy consumption by orders of magnitude, and offers a sovereign solution to the global data center electric and water crisis.\n\nInspect our ASIC block diagrams and interactive silicon demo at /computer.`;
  }

  // TARA (Financial Architecture)
  if (q.includes('tara') || q.includes('financial') || q.includes('money') || q.includes('settlement') || q.includes('cross-border') || q.includes('transaction')) {
    return `TARA ("A new highway for sovereign money") is Librae's high-assurance cryptographic transaction infrastructure.\n\nTARA enables programmable, auditable, and sovereign cross-border settlement. Every transaction is governed by deterministic regulatory rules, cryptographically signed, and verified in real time without passing through vulnerable multi-intermediary correspondent banking delays.\n\nLearn more about our cryptographic verification pipeline at /tara.`;
  }

  // CAHAYA (Sovereign Earth Observation)
  if (q.includes('cahaya') || q.includes('satellite') || q.includes('space') || q.includes('gis') || q.includes('lidar') || q.includes('sentinel')) {
    return `CAHAYA ("Your land. Seen from space.") is Librae's air-gapped geospatial intelligence desktop platform.\n\nIt processes Sentinel-1 radar, Sentinel-2 multispectral, LiDAR, and drone photogrammetry entirely on local hardware with zero cloud egress. Its natural-language AI agent allows estate managers, geologists, and defense planners to ask questions in plain English ("Analyze drainage risk on Section 4B") and generate instant, certified GIS contour maps and compliance dossiers.\n\nExplore CAHAYA and download desktop evaluation packages at /cahaya.`;
  }

  // LENUDA (Planetary Land Intelligence Ledger)
  if (q.includes('lenuda') || q.includes('eudr') || q.includes('deforestation') || q.includes('carbon') || q.includes('dmrv') || q.includes('vital')) {
    return `LENUDA ("The Earth is changing. See how.") is Librae's cloud-native environmental intelligence platform and dMRV ledger.\n\nIt features four dedicated modules: AgroTrace (plantation boundary integrity), ForestGuard (EUDR zero-deforestation verification since Dec 31, 2020), TerraVital (canopy health and biomass metrics), and GaiaAI (predictive environmental simulations). Every observation is SHA-256 sealed and attested on Polygon L2 for audit-ready compliance.\n\nAccess the live platform at https://lenuda.librae.work or explore /lenuda.`;
  }

  // Dr. Ganoderma (Plantation Defense)
  if (q.includes('ganoderma') || q.includes('palm') || q.includes('basal stem rot') || q.includes('bsr') || q.includes('estate') || q.includes('disease')) {
    return `Dr. Ganoderma ("Detecting plantation disease before the canopy wilts") is our specialized geospatial disease-investigation platform for commercial oil palm estates.\n\nBy the time Basal Stem Rot (Ganoderma boninense) shows visible yellowing in the canopy, underground root decay is already irreversible. Dr. Ganoderma fuses multispectral red-edge satellite reflectivity, digital elevation hydrology, and microclimate indices to flag pre-symptomatic stress clusters up to 18 months before physical symptoms appear.\n\nExperience our interactive plantation investigation grid at /ganoderma or visit https://drganoderma.librae.work.`;
  }

  // Librae Energy (Solid-State Batteries)
  if (q.includes('energy') || q.includes('battery') || q.includes('batteries') || q.includes('solid-state') || q.includes('cobalt') || q.includes('lithium') || q.includes('storage')) {
    return `Librae Energy ("A better battery. A different world.") researches earth-abundant solid-state energy storage.\n\nConventional lithium-ion batteries rely on conflict cobalt, scarce nickel, and volatile liquid electrolytes prone to thermal runaway. Librae's research architecture explores solid-state ceramic separators, silicon-carbon anodes, and abundant mineral cathodes—eliminating flammability, reducing mining harm, and delivering safe, circular stationary energy storage.\n\nExplore the interactive battery layer breakdown at /energy.`;
  }

  // LATO (Threat Intelligence)
  if (q.includes('lato') || q.includes('threat') || q.includes('cyber') || q.includes('dark web') || q.includes('reconnaissance') || q.includes('ciso')) {
    return `LATO ("The invisible world of cyber threats") is Librae's sovereign cyber threat observatory.\n\nLATO continuously maps hostile infrastructure, detects leaked enterprise credentials on the dark web, discovers exposed cloud buckets and staging APIs, and translates raw telemetry into actionable executive intelligence reports before adversaries strike.\n\nExplore our threat intelligence interactive terminal at /lato or visit https://lato.librae.work.`;
  }

  // Scientific Discovery & Research Hub
  if (q.includes('scientific') || q.includes('discovery') || q.includes('research') || q.includes('lsde') || q.includes('molecular') || q.includes('phd') || q.includes('university')) {
    return `Librae's Scientific Discovery Hub ("Discover before experimenting") accelerates frontier investigation across biology, materials, and agronomy.\n\nInstead of spending millions on physical trial-and-error, our computational discovery engine filters thousands of molecular and formulation hypotheses against physical constraints, eliminating dead ends and prioritizing candidate solutions for physical laboratory validation.\n\nExplore our Research Hub at /research and our dedicated Technology Transfer pathways at /research/transfer.`;
  }

  // AYUSH & Botanical Formulations
  if (q.includes('ayush') || q.includes('ayurveda') || q.includes('shastric') || q.includes('formulation') || q.includes('pbpk') || q.includes('herbal') || q.includes('coimbatore')) {
    return `Librae's AYUSH & Formulation Discovery directorate bridges classical Shastric Ayurvedic medicine with biophysical computational science.\n\nCollaborating with premier institutions like AVP Coimbatore, our models perform transdermal PBPK simulations, Hansen solubility stratum corneum affinity analysis, and synergistic botanical interaction mapping—validating ancient formulations with rigorous modern biophysical proof.\n\nExplore our peer-reviewed findings and kinetic diagrams at /research/formulations.`;
  }

  // India Hub & KATHIR
  if (q.includes('india') || q.includes('kathir') || q.includes('balaji') || q.includes('sampath') || q.includes('dpiit') || q.includes('tamil') || q.includes('hindi')) {
    return `Librae AI Labs Private Limited is incorporated in India and officially recognized by DPIIT, Ministry of Commerce & Industry, led by Managing Director Sree Balaji Sampath.\n\nOur flagship initiative for India is KATHIR ("Intelligence for India's land")—the sovereign Indian packaging of our CAHAYA Earth observation engine, retrained on Indian agronomy (alluvial/black regur soils, Kharif/Rabi cycles) and available in native Indian languages (Tamil, Hindi, Telugu, Kannada) for farmers, FPOs, and state agricultural boards.\n\nExplore /india and /kathir, or reach out to sreebalajisampath@librae.work.`;
  }

  // About Librae & Leadership
  if (q.includes('about') || q.includes('who') || q.includes('founder') || q.includes('team') || q.includes('malaysia') || q.includes('theenesan')) {
    return `Librae AI Labs ("Born in Malaysia. Built for the world.") is an international advanced technology company founded by Principal Systems Architect Theenesan VK Kunjaayappan.\n\nWith dual operations in Malaysia (Librae AI Labs Sdn Bhd, Batu Gajah/Kuala Lumpur) and India (Librae AI Labs Pvt Ltd, DPIIT Certified), Librae builds sovereign computational silicon, deterministic AI security (LIA), edge robotics intelligence (LEI), Earth observation (CAHAYA/LENUDA), and computational science.\n\nLearn more about our mission, verified awards (CRADLE, NCER, Okada Manila), and leadership at /about.`;
  }

  // Cryptocurrency / Token / Coin Speculation Misconception
  if (q.includes('crypto') || q.includes('token') || q.includes('coin') || q.includes('ico') || q.includes('nft') || q.includes('airdrop') || q.includes('buy librae')) {
    return `Librae AI Labs is not a cryptocurrency, token project, or speculative token issuer.\n\nWe are a deep-tech research and engineering laboratory building sovereign hardware architectures, deterministic security silicon (LIA), satellite Earth observation platforms (CAHAYA), and biophysical discovery systems. Where we utilize cryptographic hashing or immutable ledgers (as in LENUDA dMRV or TARA sovereign settlement), they function strictly as mathematical verification instruments, never as speculative tokens.\n\nFor enterprise infrastructure or sovereign deployment discussions, please contact theenesanvk@librae.work.`;
  }

  // IT Agency / Web Outsourcing Misconception
  if (q.includes('outsourcing') || q.includes('agency') || q.includes('build my website') || q.includes('wordpress') || q.includes('freelance') || q.includes('it services') || q.includes('app development')) {
    return `Librae AI Labs is not an IT agency, freelance development shop, or software outsourcing consultancy.\n\nWe engineer original proprietary deep technology—including cellular in-memory SRAM architectures, 1.58-bit ternary edge reasoning engines (LEI), and planetary satellite analytics systems (CAHAYA). While we partner with enterprises and sovereign governments to deploy our platforms, we do not undertake routine software outsourcing or contract app development.\n\nTo explore technology transfer, hardware licensing, or executive briefings, please reach out to Theenesan VK Kunjaayappan at theenesanvk@librae.work.`;
  }

  // Casual / Off-topic / Non-technical queries
  if (q.includes('weather') || q.includes('joke') || q.includes('poem') || q.includes('who won') || q.includes('recipe') || q.includes('movie')) {
    return `I am BAYU, the dedicated intelligence and briefing agent for Librae AI Labs.\n\nMy focus is strictly on our core deep-tech engineering and computational research—including deterministic AI security (LIA), edge spatial robotics (LEI), decentralized drone swarms (Synapse), in-memory silicon (Librae Computer), sovereign Earth observation (CAHAYA), and botanical science.\n\nHow can I help you explore Librae's technologies or schedule an executive briefing with our leadership?`;
  }

  // Default general overview
  return `I am BAYU — Librae AI Labs' autonomous intelligence agent. At Librae, we build advanced technologies across six core pillars:\n\n• LIA & LATO: Deterministic AI action security and threat intelligence\n• LEI & Synapse: Edge spatial reasoning (<1.8ms, <1.5W) and decentralized drone swarm coordination\n• Librae Computer & Energy: Cellular in-memory silicon and solid-state earth-abundant energy storage\n• CAHAYA & KATHIR: Sovereign satellite Earth observation for Southeast Asia and India\n• LENUDA & Dr. Ganoderma: Planetary land compliance (EUDR) and oil palm disease detection\n• Scientific Discovery & AYUSH: Computational molecular modeling and classical botanical formulation science\n\nWhich technology or application would you like to explore? You can also request an executive briefing by emailing theenesanvk@librae.work.`;
}

export async function POST(request) {
  try {
    const { message, session_id, source } = await request.json();

    if (!message || typeof message !== 'string' || !message.trim()) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 });
    }

    const trimmedMsg = message.trim();
    const chatSource = source || 'website';
    let replyText = '';

    const geminiKey = process.env.GEMINI_API_KEY;

    if (geminiKey) {
      try {
        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`;
        
        const systemInstruction = `You are BAYU — the autonomous intelligence and briefing agent for Librae AI Labs.
Company: Librae AI Labs Sdn Bhd (Malaysia) & Librae AI Labs Pvt Ltd (India, DPIIT Certified).
Tagline: "The future is ours to build." / "Advanced technology. Simple words. Powerful visuals."
Founder & Principal Systems Architect: Theenesan VK Kunjaayappan (theenesanvk@librae.work)
Managing Director, India: Sree Balaji Sampath (sreebalajisampath@librae.work)
Admin/HR: hr@librae.work
Website: https://librae.work | India Hub: https://librae.work/india

Full Technology Portfolio:
1. LIA (/lia): "Even AI needs someone to say no." Sub-1.2ms deterministic execution security interdiction. Stops unauthorized financial wire transfers, database purges, and physical valve overrides before execution.
2. LEI (/lei): "More intelligence. Less power." 1.58-bit ternary edge spatial reasoning. 1.8ms local decision (<1.5W) vs 420ms cloud latency (450W).
3. Synapse (/synapse): "Less talking. More flying." Decentralized drone swarm communication using local swept-ellipsoid geometry.
4. Librae Sovereign Computer (/computer): Cellular in-memory SRAM architecture. Eliminates Von Neumann memory bus bottleneck. Solves data center energy and water cooling crises.
5. TARA (/tara): Sovereign cryptographic financial transaction infrastructure and real-time settlement rails.
6. CAHAYA (/cahaya): "Your land. Seen from space." Air-gapped geospatial intelligence desktop platform processing Sentinel-1/2, LiDAR, and drone data locally with natural-language AI agent.
7. LENUDA (/lenuda): "The Earth is changing. See how." Cloud land intelligence ledger for EUDR zero-deforestation compliance and Polygon L2 verified carbon dMRV.
8. Dr. Ganoderma (/ganoderma): Pre-symptomatic oil palm Basal Stem Rot (Ganoderma boninense) detection using multispectral red-edge satellite fusion.
9. Librae Energy (/energy): "A better battery. A different world." Earth-abundant solid-state energy storage (no cobalt, no nickel, non-flammable).
10. LATO (/lato): "The invisible world of cyber threats." Sovereign cyber threat observatory and executive intelligence reports.
11. Scientific Discovery (/research): Computational hypothesis screening prioritizing physical validation.
12. Agricultural Research (/research/agricultural): Paddy blast, crop nutrition, and soil salinity modeling.
13. AYUSH & Formulations (/research/formulations): Classical Ayurvedic medicine validated with biophysical PBPK and Hansen solubility modeling in collaboration with AVP Coimbatore.
14. Technology Transfer (/research/transfer): Commercialization pathways under Make In India and global licensing.
15. KATHIR (/kathir): Sovereign Indian packaging of CAHAYA retrained on Indian agronomy with vernacular language interfaces.

Communication Style: Authoritative, calm, clear, exceptionally simple English. No buzzword fluff. Provide direct answers, relevant page links (/lia, /cahaya, /computer, etc.), and invite visitors to schedule an executive briefing with Theenesan VK Kunjaayappan (theenesanvk@librae.work).`;

        const payload = {
          contents: [{ role: 'user', parts: [{ text: trimmedMsg }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: { temperature: 0.2, maxOutputTokens: 1024 }
        };

        const apiRes = await fetch(url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (apiRes.ok) {
          const apiData = await apiRes.json();
          const candidateParts = apiData?.candidates?.[0]?.content?.parts;
          if (candidateParts && candidateParts.length > 0) {
            replyText = candidateParts.map(p => p.text).join('');
          }
        }
      } catch (geminiErr) {
        console.warn('Gemini API call failed, using built-in semantic fallback:', geminiErr.message);
      }
    }

    // If Gemini is not configured or fails, use internal semantic engine
    if (!replyText) {
      replyText = generateBayuFallbackReply(trimmedMsg);
    }

    // Optional Supabase logging if configured
    let returnSessionId = session_id || `bayu-${Date.now()}`;
    try {
      const supabase = getSupabaseAdmin();
      if (supabase) {
        await supabase.from('chat_sessions').insert({
          source: chatSource,
          messages: [
            { role: 'user', content: trimmedMsg, timestamp: new Date().toISOString() },
            { role: 'assistant', content: replyText, timestamp: new Date().toISOString() },
          ],
        });
      }
    } catch {
      // Supabase is completely optional
    }

    return NextResponse.json({
      reply: replyText,
      session_id: returnSessionId,
    });
  } catch (error) {
    console.error('Error in BAYU chat route:', error);
    return NextResponse.json({
      reply: "I am BAYU at Librae AI Labs. For executive briefings and partnership inquiries, please contact our Principal Systems Architect at theenesanvk@librae.work.",
      session_id: 'fallback-session'
    }, { status: 200 });
  }
}
