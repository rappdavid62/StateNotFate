/* State Not Fate: Recovery Roadmap layer details (Layers 0-9).
 * Shared by /recovery-roadmap (public page) and the Progression Dashboard timeline in app.js.
 *
 * Layer numbers, titles, one-line descriptions and Floor Win thresholds (req) are copied
 * verbatim from ROADMAP_LAYERS in app.js (lines 434-445 on branch SNF, commit eb49d9a).
 * Detail fields (goal, anchors, tracking, evidence) are project synthesis that maps the
 * Drive docs "State_Not_Fate_Recovery_Roadmap_v1_12.md" and "State_Not_Fate_Recovery_Roadmap_v1_14.md" (Phases 0-4) onto those 10 layers.
 * Evidence items keep the claim labels used in the source docs (v1.14 additions are marked in the page provenance).
 * Educational only. Adjunctive, not a replacement for clinical care. Crisis: 988 / 911.
 */
(function (root) {
  "use strict";

  var LAYERS = [
    {
      num: 0,
      title: "Trust Building",
      desc: "Establish basic credibility, blunt honest framing, and buy-in.",
      req: 0,
      phase: "Phase 0 (Immediate Stabilization, Crisis Routing)",
      goal: "Start from an honest frame: depression is a state that disrupts energy, sleep, reward and follow-through, not a character verdict. Nothing is asked of you yet except knowing where safety lives.",
      anchors: [
        "Read the frame once: action before motivation. The first move is small on purpose.",
        "Know the exits: 911 for immediate danger, 988 (call or text) in the U.S. and Canada.",
        "If you already have a safety plan or a clinician, keep both. This program sits beside them."
      ],
      tracking: "No tracking required. The Progression tab starts at Layer 0 until intake is complete.",
      evidence: [
        { label: "ESTABLISHED", text: "Reducing immediate access to lethal means during acute distress is one of the highest-impact protective actions; pair it with a written safety plan made outside a crisis (WHO LIVE LIFE 2021; CDC 2022)." },
        { label: "BOUNDARY", text: "Per NICE NG225, no score, checklist or questionnaire is used to predict suicide risk or decide who deserves help." }
      ],
      atlas: "INT (Clinical interventions, crisis transitions, care systems); ACE upstream load"
    },
    {
      num: 1,
      title: "Intake & Reality Map",
      desc: "Progressive mapping of burden, daily rhythms, and barriers.",
      req: 1,
      phase: "Phase 0.2 (Medical mimics, somatic pacing gates) and intake",
      goal: "Map what is actually in the way: burden, rhythms, startup drag, rumination, isolation, and possible physical contributors, before adding effort.",
      anchors: [
        "Complete the Main Frame intake and write your Minimum Viable Day (MVD).",
        "Take a baseline PHQ-9 if you want a number to compare against later. It tracks symptom severity; it does not diagnose.",
        "Bring possible physical drains to a clinician: fatigue, thyroid, anemia, medication side effects, sleep apnea, concussion history, ADHD or autistic burnout patterns."
      ],
      tracking: "PHQ-9 baseline recorded in the Progression tab. Floor Wins start counting.",
      evidence: [
        { label: "ESTABLISHED", text: "PHQ-9 is for symptom severity tracking and provisional screening only, never diagnosis and never suicide prediction." },
        { label: "ESTABLISHED / TIER 1 RCT + META-ANALYSIS", text: "Mild subclinical thyroid bumps alone rarely explain mood; overt hypothyroidism is the treatable target, decided with a prescriber (Loh et al., PMC6325749; TRUST ancillary RCT, PMC7876592)." },
        { label: "ESTABLISHED / TIER 1 RCT", text: "Vitamin D3 supplements did not prevent depression in adults 50 and older (VITAL-DEP, N=18,353, HR 0.97); a confirmed deficiency is a separate question for a clinician (PMC7403921). Added in roadmap v1.13." },
        { label: "BOUNDARY", text: "Heavy or dependent alcohol use is never stopped abruptly without medical supervision; withdrawal can be dangerous. Raise it with a clinician (PMC6799954). Added in roadmap v1.13." },
      ],
      atlas: "DIF (Differential and mimics), UP (Upstream load), SL (Sleep)"
    },
    {
      num: 2,
      title: "First Traction",
      desc: "Secure the first matched move to prove that one contained action still alters the day.",
      req: 3,
      phase: "Phase 2.1 (Energy-calibrated action menu, survival floor)",
      goal: "Get one finished action on record. Proof comes before motivation.",
      anchors: [
        "On a collapse day, use the survival floor: drink water, open curtains, eat one simple item, confirm safety contacts. Stopping there is allowed.",
        "On a low-battery day, do one 2-to-5 minute micro-action: step outside for 3 minutes, wash your face, send one short text to a safe person, move one dish.",
        "Write the action down after it is done so a bad hour cannot erase it.",
        "Shrink the first step until it takes under 5 to 10 minutes, and stopping after that step is allowed.",
        "If you use grounding, keep it pain-free: a slow paced exhale, or a cool or textured object in your palm. Do not press on the arteries in your neck, snap rubber bands on your wrist, pinch your skin, jerk your neck, or strain while holding your breath.",
      ],
      tracking: "Each completed floor day counts as a Floor Win. Layer 2 unlocks at 3 Floor Wins.",
      evidence: [
        { label: "ESTABLISHED / SYNTHESIS", text: "Behavioral Activation directly engages reward-processing networks; schedule tiny, predictable, high-completion actions (PMC11220350)." },
        { label: "ESTABLISHED", text: "Psychomotor retardation is a core melancholic feature that raises the physical startup barrier before action (PMC3646325, PMC3830759); frame the first move as action-before-motivation—very small started actions, stopping allowed." },
        { label: "HYPOTHESIS", text: "Reduced dorsal striatal dopamine signaling is a proposed contributor to melancholic psychomotor slowing (PMC12782176), not established fact." },
        { label: "SYNTHESIS", text: "Low energy is physiological load, not a willpower flaw; stabilize or pace before loading skills." },
        { label: "BOUNDARY", text: "Roadmap v1.14 Safety Fence 7: grounding stays non-painful. Unsupervised carotid sinus pressure, tight front-of-neck wraps, ballistic neck jerks, unscreened breath-hold straining, rubber-band snapping and skin pinching are excluded." },
      ],
      atlas: "BH (Behavior), FB (Feedback and reward)"
    },
    {
      num: 3,
      title: "Anchor Building",
      desc: "Build a stable, minimal daily floor (MVD) to protect self-trust.",
      req: 5,
      phase: "Phase 2.1 (Minimum Viable Dose) and daily floor",
      goal: "Turn single actions into a repeatable minimum day that survives weak days.",
      anchors: [
        "Pick a wake time you can actually defend.",
        "Keep the MVD to a few items: wake, water, medication if prescribed, food, light, hygiene minimums.",
        "If a bigger plan fails, fall back to the floor instead of dropping everything."
      ],
      tracking: "Floor Wins accumulate toward 5. Resilience rate starts to mean something once missed days and restarts exist.",
      evidence: [
        { label: "PROJECT SYNTHESIS", text: "Small kept promises rebuild self-trust; this is a program design principle, not a trial result." }
      ],
      atlas: "BH (Behavior), LF (Life functioning)"
    },
    {
      num: 4,
      title: "Startup Repair",
      desc: "Reduce task-entry thresholds, pre-position items, and eliminate negotiation.",
      req: 8,
      phase: "Phase 2 (Capacity scaffolding)",
      goal: "Make starting cheaper so the first action does not depend on a debate with yourself.",
      anchors: [
        "Pre-position supplies the night before: water, food, hygiene items, checklist, medication if prescribed.",
        "Use the Startup Drag Ladder: sit up, feet on floor, drink water, open curtain or stand near light, stand for 30 seconds.",
        "Decide the first move in advance; do not renegotiate it in the morning."
      ],
      tracking: "Floor Wins toward 8. Watch whether missed starts are followed by a restart the next day.",
      evidence: [
        { label: "SYNTHESIS", text: "Frame low-battery limits around physiological load, sleep debt, sensory or post-exertional load, and decision friction, not depleted willpower." },
        { label: "ESTABLISHED", text: "Melancholic psychomotor slowing is a core motor-initiation barrier (PMC3646325, PMC3830759); pre-positioned cues support action-before-motivation with very small started actions, and stopping is allowed." },
        { label: "HYPOTHESIS", text: "Reduced dorsal striatal dopamine is a candidate mechanism for psychomotor slowing in melancholia (PMC12782176), not established fact." }
      ],
      atlas: "BH (Behavior), FB (Feedback)"
    },
    {
      num: 5,
      title: "Stabilization",
      desc: "Coordinate circadian light signals, nutrition, sleep timing, and medical care.",
      req: 12,
      phase: "Phase 1 (Circadian anchoring, sleep stabilization, Minimum Viable Dose)",
      goal: "Stabilize the body clock and sleep before asking for high-effort cognitive work.",
      anchors: [
        "Keep wake time inside a 30-to-60 minute window daily; keep naps short (20 to 30 minutes) and before mid-afternoon.",
        "Get 15 to 30 minutes of outdoor daylight within an hour of waking.",
        "In the hour before bed, swap late-night scrolling for low-stimulus wind-down.",
        "Persistent insomnia belongs with a clinician; CBT-I is first-line care. Never try unguided sleep deprivation."
      ],
      tracking: "Floor Wins toward 12. Compare PHQ-9 scores over weeks, not days, alongside sleep timing.",
      evidence: [
        { label: "ESTABLISHED", text: "CBT-I is first-line treatment for chronic insomnia (VA/DoD 2025; NICE NG222)." },
        { label: "MIXED", text: "Brief online sleep counseling plus diaries did not beat sleep diaries alone in shift workers; escalate persistent circadian problems to clinical care (Retzer et al., 2026, PMC13421542)." },
        { label: "BOUNDARY", text: "Unguided sleep deprivation or wake therapy is prohibited outside clinical supervision (PMC3265574)." }
      ],
      atlas: "SL (Sleep and circadian), LF (Life functioning), IM (Immune and metabolic)"
    },
    {
      num: 6,
      title: "Graded Expansion",
      desc: "Widen routine into low-friction exercise, simple administration, and creative goals.",
      req: 17,
      phase: "Phase 2 (Energy-calibrated Behavioral Activation) and Phase 3 (Care coordination)",
      goal: "Add load gradually, matched to the capacity you actually have that day.",
      anchors: [
        "At baseline capacity: one scheduled 15-to-30 minute values-aligned activity or light walk, plus one low-friction life task.",
        "At high capacity: therapy homework, appointments, harder movement (only if post-exertional crashes are not a problem), while protecting the evening wind-down.",
        "Pick the lowest-friction skill to start; no single technique has to be perfect.",
        "Keep clinical care in the loop and match intensity to severity with your clinician (stepped care)."
      ],
      tracking: "Floor Wins toward 17. PHQ-9 trend shows whether expansion is holding or costing too much.",
      evidence: [
        { label: "ESTABLISHED", text: "Stepped care matches treatment intensity to severity, duration, impairment and prior response (NICE NG222)." },
        { label: "ESTABLISHED / EXPLORATORY RCT", text: "No single CBT component outperformed the others in a smartphone factorial trial; start with the lowest-friction skill (Ogasawara et al., 2026, PMC12983422)." },
        { label: "ESTABLISHED", text: "Problem-solving therapy shows a small, reliable effect on depression: g 0.79 across 30 RCTs falls to g 0.34 in the 9 trials at low risk of bias (Cuijpers et al., 2018, PMID 29331596)." },
        { label: "BOUNDARY", text: "If activity is followed by post-exertional crashes, pace within limits instead of pushing through (NICE NG206)." },
      ],
      atlas: "BH (Behavior), FB (Feedback), INT (Care systems)"
    },
    {
      num: 7,
      title: "Social Reintegration",
      desc: "Gradual, low-stakes reconnection to safe contacts with zero performative pressure.",
      req: 23,
      phase: "Phase 2.2 (Supported delivery channels) and Phase 3 (Structural stressors)",
      goal: "Rebuild contact at low stakes, and treat practical pressures (work, money, housing) as part of the load.",
      anchors: [
        "Send one short message to a safe person; no reply required to count it.",
        "Prefer structured support or peer settings over venting alone.",
        "If money, housing or job loss is part of the picture, pair support with practical benefits or financial navigation."
      ],
      tracking: "Floor Wins toward 23. Note withdrawal streaks of 3 or more days as an early warning sign.",
      evidence: [
        { label: "SYNTHESIS / OBSERVATIONAL", text: "Self-efficacy and social support tracked with lower depression, anxiety and stress; social withdrawal and unstructured venting tracked with higher distress (Guillot-Valdes et al., 2026, PMC12984765)." },
        { label: "QUALITATIVE", text: "Peer remote Behavioral Activation supported mutual skill reinforcement when clinical supervision was present (Lambert et al., 2026, PMC13455365)." },
        { label: "ESTABLISHED", text: "Group peer support helps personal recovery and belonging; pooled effects on depression symptom scores were not significant (PMC8220835). Treat it as an adjunct to clinical care, not a substitute. Added in roadmap v1.13." },
        { label: "STRONG INFERENCE", text: "After remission, social functioning predicted later depressive symptoms more strongly than the reverse, so low-demand social ties are worth protecting (PMC11929172). Added in roadmap v1.13." },
      ],
      atlas: "LF (Life functioning), INT (Care systems), FB (Feedback)"
    },
    {
      num: 8,
      title: "Relapse & Restart",
      desc: "Master the emergency rescue protocol. Relapse is measured by restart speed.",
      req: 29,
      phase: "Phase 4 (Relapse prevention, selective boosters)",
      goal: "Expect dips and measure recovery by how fast you restart, not by an unbroken streak.",
      anchors: [
        "Write down 3 personal early warning signs (for example sleep drift, skipped meals, bill avoidance, doom-scrolling, several days of withdrawal).",
        "When a warning sign shows up, return to the wake anchor and the Minimum Viable Day.",
        "Plan maintenance with a clinician when risk is higher: repeated episodes, residual symptoms, chronic pain, ongoing financial strain."
      ],
      tracking: "Resilience rate = successful restarts after missed days. Floor Wins toward 29.",
      evidence: [
        { label: "ESTABLISHED, TIER 1 NMA", text: "MBCT, CBT, BA and IPT outperform supportive counseling for preventing relapse at different follow-up points (Zhou et al., 2023, PMC10539522; 25 RCTs, N=2,871)." },
        { label: "SYNTHESIS", text: "Acute remission alone does not remove recurrence vulnerability (Taylor et al., 2026, PMC12888046)." },
        { label: "ESTABLISHED", text: "After treatment ends, psychotherapy alone and combined treatment had lower relapse and recurrence than antidepressant medication alone (Voderholzer et al., 2024, 19 RCTs, n=1,154; RR 0.58 and RR 0.60; PMC11632389)." },
        { label: "ESTABLISHED", text: "MBCT lowered relapse versus no MBCT (38% vs 49% within 60 weeks) in recurrent depression, and its preventive benefit faded over longer follow-up, which supports periodic boosters (Kuyken et al., IPD meta-analysis, PMC6640038)." },
        { label: "BOUNDARY", text: "Never stop or taper prescribed medication on your own; any change is decided with the prescriber." },
      ],
      atlas: "FB (Feedback), INT (Care systems), UP (Upstream load)"
    },
    {
      num: 9,
      title: "Trust Repair",
      desc: "Sustain cumulative floor wins to permanently rewrite negative programming scripts.",
      req: 36,
      phase: "Phase 4 (Relapse prevention past year one)",
      goal: "Keep the floor going long enough that completed actions, not old predictions, become the default record.",
      anchors: [
        "Keep the MVD running even when things feel fine.",
        "Keep your 3 early warning signs visible.",
        "Plan deliberate check-ins past the 12-month mark with your clinician when higher-risk factors are present."
      ],
      tracking: "Floor Wins at 36 or more. PHQ-9 history and resilience rate show whether gains are holding.",
      evidence: [
        { label: "ESTABLISHED", text: "Allocate boosters or maintenance MBCT, CBT, BA or IPT selectively to higher-risk profiles (Hlynsson et al., 2025, PMC12236458; NICE NG222 1.8.2)." },
        { label: "CLAIM NOTE", text: "The word \"permanently\" in the layer description is program language. The cited evidence supports lower relapse risk with maintenance care, not a permanent rewrite." },
        { label: "SYNTHESIS", text: "Most recurrences in trials lasting two years or more happen in the first year of maintenance, so the first year after recovery gets the most protection (PMC10539522)." },
      ],
      atlas: "FB (Feedback), INT (Care systems)"
    }
  ];

  var THRESHOLDS = [
    { layer: 0, req: 0 }, { layer: 1, req: 1 }, { layer: 2, req: 3 }, { layer: 3, req: 5 }, { layer: 4, req: 8 },
    { layer: 5, req: 12 }, { layer: 6, req: 17 }, { layer: 7, req: 23 }, { layer: 8, req: 29 }, { layer: 9, req: 36 }
  ];

  var ATLAS_DOMAINS = {
    UP: { code: "UP", label: "1 · Upstream (ACE & load)", href: "/depression-atlas?layer=UP#map" },
    SL: { code: "SL", label: "2 · Sleep & circadian", href: "/depression-atlas?layer=SL#map" },
    IM: { code: "IM", label: "3 · Immediate state", href: "/depression-atlas?layer=IM#map" },
    BH: { code: "BH", label: "4 · Behavior", href: "/depression-atlas?layer=BH#map" },
    LF: { code: "LF", label: "5 · Life functioning", href: "/depression-atlas?layer=LF#map" },
    FB: { code: "FB", label: "6 · Feedback loops", href: "/depression-atlas?layer=FB#map" },
    DIF: { code: "DIF", label: "7 · Differentials & mimics", href: "/depression-atlas?layer=DIF#map" },
    INT: { code: "INT", label: "8 · Levers & care systems", href: "/depression-atlas?layer=INT#map" }
  };

  function parseAtlasDomains(atlasText) {
    var text = String(atlasText || "");
    var found = [];
    var seen = {};
    var re = /\b(UP|SL|IM|BH|LF|FB|DIF|INT)\b/g;
    var m;
    while ((m = re.exec(text)) !== null) {
      var code = m[1];
      if (!seen[code] && ATLAS_DOMAINS[code]) {
        seen[code] = true;
        found.push(ATLAS_DOMAINS[code]);
      }
    }
    if (/\bACE\b/.test(text) && !seen.UP && ATLAS_DOMAINS.UP) {
      seen.UP = true;
      found.push(ATLAS_DOMAINS.UP);
    }
    return found;
  }

  function getActiveLayerForFloorWins(floorWins) {
    var wins = Number(floorWins);
    if (!Number.isFinite(wins) || wins < 0) wins = 0;
    var active = 0;
    for (var i = 0; i < THRESHOLDS.length; i++) {
      if (wins >= THRESHOLDS[i].req) active = THRESHOLDS[i].layer;
    }
    return active;
  }

  function getPhq9BandRecommendation(score) {
    if (score === null || score === undefined || score === "") return null;
    var n = Number(score);
    if (!Number.isFinite(n) || n < 0 || n > 27) return null;
    var band, layer;
    if (n <= 4) {
      band = "Minimal (0-4)";
      layer = 9;
    } else if (n <= 9) {
      band = "Mild (5-9)";
      layer = 6;
    } else if (n <= 14) {
      band = "Moderate (10-14)";
      layer = 4;
    } else if (n <= 19) {
      band = "Moderately severe (15-19)";
      layer = 2;
    } else {
      band = "Severe (20-27)";
      layer = 1;
    }
    var targetLayer = LAYERS[layer];
    return {
      score: n,
      band: band,
      recommendedLayer: layer,
      layerTitle: targetLayer ? targetLayer.title : "",
      href: "/recovery-roadmap#layer-" + layer,
      note: "Education only: PHQ-9 tracks symptom severity over time, never diagnosis and never suicide risk."
    };
  }

  function getRoadmapLayersForAtlasCode(code) {
    var upper = String(code || "").toUpperCase();
    var matches = [];
    for (var i = 0; i < LAYERS.length; i++) {
      var domains = parseAtlasDomains(LAYERS[i].atlas);
      for (var j = 0; j < domains.length; j++) {
        if (domains[j].code === upper) {
          matches.push({
            num: LAYERS[i].num,
            title: LAYERS[i].title,
            req: LAYERS[i].req,
            href: "/recovery-roadmap#layer-" + LAYERS[i].num
          });
          break;
        }
      }
    }
    return matches;
  }

  root.SNF_ROADMAP_DETAILS = {
    layers: LAYERS,
    thresholds: THRESHOLDS,
    atlasDomains: ATLAS_DOMAINS,
    parseAtlasDomains: parseAtlasDomains,
    getActiveLayerForFloorWins: getActiveLayerForFloorWins,
    getPhq9BandRecommendation: getPhq9BandRecommendation,
    getRoadmapLayersForAtlasCode: getRoadmapLayersForAtlasCode,
    source: "app.js ROADMAP_LAYERS + State_Not_Fate_Recovery_Roadmap_v1_12.md + v1_14.md + Depression Atlas DCE-16 bundle 2026-12-24"
  };
})(typeof window !== "undefined" ? window : globalThis);
