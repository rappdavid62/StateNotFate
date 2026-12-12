# Depression Cause-and-Effect Atlas & Suicide Prevention Compendium Integration

**Canonical Data Artifact:** `data/depression_atlas_compendium_crosslinks.json`  
**Canonical Reservoir Read Path:** `E:\My Drive\David Work Desk\SNF_Knowledge_Reservoir\engine\snf_unified_reservoir.json` (`1,541` `clinical_evidence` entries; `58` `ops_non_clinical` Living-Memory/ops rows stripped at the query layer)  
**Clinical Safety Fence:** Educational systems literacy and adjunctive self-management infrastructure only — never medical diagnosis, treatment, or crisis care. In acute distress or danger, call or text **988** (Suicide & Crisis Lifeline, 24/7, free, confidential in the US & Canada) or call **911**.

---

## 1. Epistemological & Clinical Endpoint Boundaries

1. **Strict Endpoint Separation:** Improvements in **depressive mood, circadian phase alignment, or somatic arousal** (`endpoint_tier: mood_function`) must never be conflated with **suicidal ideation reduction** (`ideation_literacy`), **suicide-attempt/mortality prevention** (`attempt_prevention_evidence`), or **acute crisis intervention** (`crisis_routing_988`).
2. **Citation Gating (`[VERIFIED]` vs `[UNVERIFIED_LLM_CONSENSUS]`):** Claims carry `[VERIFIED]` only when backed by a verbatim Plane 02/05 primary identifier (`KB-01`, `KB-08`, `ANC-*`, `TOOL-*`, `SPC-*`, `TRIAL-*`, `PMID`/`PMC`/`DOI`). Uncited model summaries default to `[UNVERIFIED_LLM_CONSENSUS]`, `[STRONG INFERENCE]`, `[HYPOTHESIS]`, or `[OPEN]`.
3. **Means-Safety vs Unvalidated Waiting Timers (`FLAG-S4`):** Environmental time-and-distance barriers between impulse peaks and lethal means are `[VERIFIED]` (`KB-08`, `SPC-20260814-04`), whereas arbitrary self-timed crisis countdown rules are `[OPEN / UNVALIDATED]` and replaced by immediate Stanley-Brown Safety Planning steps, external human contact, and **988 / 911** routing.

---

## 2. Ten-Loop Depression Atlas ↔ Suicide Compendium Bridge Matrix

| Loop | Functional Mechanism Silo | Depression Atlas Causal Domains | Linked Levers & Primary IDs | Mood / Function Endpoint | Suicidality Endpoint Boundary & Compendium Link | Tier |
|---|---|---|---|---|---|---|
| **L01** | `circadian_photic` | SCN photic entrainment, morning cortisol curve, phase delay | `TOOL-CIR-001`, `ANC-CIR-001`, `KB-01` | `[VERIFIED]` Depressive symptom & phase-advance support | `[OPEN]` Standalone light therapy not established for attempt reduction → *Compendium Mod 4* | `mood_function` |
| **L02** | `sleep_adenosine` | Adenosine debt, nocturnal wakefulness (`00:00–04:00`), Triple Chronotherapy | `TOOL-SLP-001`, `KB-01`, `KB-08` | `[VERIFIED]` Supervised chronotherapy & sleep architecture | `[STRONG INFERENCE]` Nocturnal wakefulness risk window (`KB-08`) → *Compendium Mod 6 & Overnight 988* | `ideation_literacy` |
| **L03** | `autonomic_somatic` | Vagal tone (CN IX/X), polyvagal shutdown/panic, dive reflex | `ANC-BED-001`, `ANC-SOM-001`, `TOOL-AUT-001`, `KB-01` | `[VERIFIED]` Physiological sigh & cold-water vagal reset | `[OPEN]` Lowers arousal to access safety plan; not standalone prevention → *Compendium Mod 9 (SPI Steps 1–2)* | `mood_function` |
| **L04** | `activation_friction` | Striatal effort freeze, anhedonia, Minimum Viable Day (MVD) floor | `ANC-BED-001`, `TOOL-ACT-001`, `MVD-L0`, `KB-01` | `[VERIFIED]` Graded Behavioral Activation & floor-win proof | `[STRONG INFERENCE]` Repairs efficacy predictions; acute intent routes to crisis care → *Compendium Mod 3* | `mood_function` |
| **L05** | `physical_metabolic` | Mitochondrial ATP floor, neuroinflammation, gut-brain axis | `TOOL-MET-001`, `ANC-MET-001`, `KB-01` | `[VERIFIED]` Hydration, electrolyte & low-friction movement substrate | `[HYPOTHESIS]` Translational biomarker research only → *Compendium Mod 5 (Hardware Reframe)* | `mood_function` |
| **L06** | `cognitive_defusion` | Broken effort/future calculator, DMN rumination, State-vs-Fate | `TOOL-COG-003`, `KB-01`, `KB-08`, `PMID:38219553` | `[VERIFIED]` Non-moral hardware defusion lowers shame loop | `[VERIFIED]` Suicide-specific **CBT-SP / DBT / ASSIP** required for repeat-attempt reduction → *Compendium Mods 1, 7, 11* | `ideation_literacy` |
| **L07** | `social_rhythm` | Thwarted belongingness, perceived burdensomeness, co-regulation | `ANC-SOC-001`, `TOOL-SOC-001`, `KB-08` | `[STRONG INFERENCE]` Social zeitgeber & body-doubling floor | `[VERIFIED]` Clinical post-discharge **Caring Contacts** (Motto/Luxton); peer pings `[HYPOTHESIS]` → *Compendium Mods 12, 16* | `attempt_prevention_evidence` |
| **L08** | `thermal_adjunct` | Thermoregulatory afferent signaling, evening bath cooling, cold shock | `TOOL-THM-001`, `KB-01` | `[STRONG INFERENCE]` Sleep-onset thermal drop & sensory grounding | `[OPEN]` Zero suicidality outcome claims; comfort/arousal adjunct only → *Compendium Mod 9 Boundary Box* | `mood_function` |
| **L09** | `biological_floor_meds` | Prescriber pharmacotherapy, TMS/ketamine literacy, priority cohorts | `TOOL-BIO-001`, `KB-01`, `KB-08`, `DOI:10.1001/jamanetworkopen.2025.3721` | `[VERIFIED]` Clinician-guided neurobiological floor | `[VERIFIED]` Separate short-horizon ideation shifts from long-term attempt outcomes & autism/perinatal/veteran/older-adult screener nuance → *Compendium Mods 13, 14, 17* | `attempt_prevention_evidence` |
| **L10** | `means_safety` | Impulse-peak transience, time/distance access friction, Papageno framing | `KB-08`, `SPC-20260814-04`, `FLAG-S4`, `PMID:38219553` | Dedicated acute life-safety & mortality barrier | `[VERIFIED]` Means-safety barriers + **Stanley-Brown SPI** + **988 / 911** crisis routing → *Compendium Mods 2, 8, 10, 15, 18* | `crisis_routing_988` |

---

## 3. Two-Axis Educational Video Schema Summary

Every clinical video and release package (`210` unified reservoir video assets; `96` master media files in `snf_video_catalog.json`) is indexed along two orthogonal axes:
- **Axis 1 (`mechanism_silo`):** `circadian_photic` | `autonomic_somatic` | `activation_friction` | `sleep_adenosine` | `physical_metabolic` | `cognitive_defusion` | `social_rhythm` | `means_safety` | `thermal_adjunct` | `biological_floor_meds`
- **Axis 2 (`endpoint_tier`):** `mood_function` (`166`) | `ideation_literacy` (`9`) | `attempt_prevention_evidence` (`1`) | `crisis_routing_988` (`34`)
