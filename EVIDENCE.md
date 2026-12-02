# Krishok AI · Evidence log

This page separates **what has been built and measured** from **what is designed or estimated**. Every claim about the prototype moves from "planned" to "done" only when its evidence is linked here: a date, the test method, the raw data and who checked it.

*Last updated: 1 December 2026*

**Status key:** ✅ done · 🔄 in progress · ⏳ planned

---

## 1. Milestones

| Date | Milestone | Status | Evidence |
|---|---|---|---|
| Nov 2026 | KFP-3 probe design and engineering specification (Rev G, spray witness built in) | ✅ Design only | Summary in the [project brief](docs/Krishok_AI_Project_Brief_v6.pdf) and [product sheet](docs/Krishok_AI_CES2027_Product_Information_v6.pdf); full blueprint shared under NDA |
| Nov 2026 | Krishok AI app: clickable prototype with demo data | ✅ Prototype | [Screenshot](photos/Krishok_AI_app_prototype_home.png) |
| Nov 2026 | Virtual Field Lab v5: software simulator of the system and the Safe-Harvest Lock | ✅ Working software (synthetic data) | [`lab/index.html`](lab/index.html) |
| Target: before 6 Jan 2027 | **Stage 0:** CES table-top demo unit | ⏳ | Will add photos, video and test results C1–C2 |
| Jan–Mar 2027 | Paid safe-box pilot: 20 vegetables from Narsingdi, Sitakunda and Bhola for families in Dhaka and Chattogram | ⏳ | Will add weekly results (P1–P5) |
| After Tranche 1 | **Stage 1:** 3 solar test probes, one each in Narsingdi, Sitakunda and Bhola | ⏳ | Will add test results C3–C4, S1–S4, salt-mist T12, power log |
| After Stage 1 passes | **Stage 2:** KFP-3 build with our manufacturing partner | ⏳ | |
| By about May 2027 | **Stage 3:** 20 field probes (8 Narsingdi, 6 Sitakunda, 6 Bhola) | ⏳ | |

## 2. Test plan

Each test has a method and a pass rule written **before** the test is run.

### Prototype checkpoints

| ID | What is tested | Method | Passes when | Status |
|---|---|---|---|---|
| C1 | All 7 readings and the camera are live | Record raw sensor frames and scaled values with timestamps | All 7 values with units and time; a fresh photo with its own ID | ⏳ |
| C2 | Honest AI and no data loss | Unclear photo test; cut the network and restore it | "Uncertain" on unclear photos; no record lost or doubled | ⏳ |
| C3 | 4G, GPS and solar power in the field | Outdoor GPS fix; 48–72 h battery-side power log | Position acquired; daily energy use measured | ⏳ |
| C4 | End to end | Full test run, signed test record, demo video | All tests above pass; open issues listed | ⏳ |
| A1 | Reading completeness | Compare expected and received 15-minute records | At least 95% received over the test period | ⏳ |
| A2 | Scheduled photos | 24-hour photo log | 6 photos a day, result within 5 minutes | ⏳ |
| A3 | Security | Network scan | No open ports on the internet | ⏳ |

### Safe-Harvest Lock

| ID | What is tested | Method | Passes when | Status |
|---|---|---|---|---|
| S1 | Spray-witness signal | Controlled spraying of plain water and a common liquid insecticide at 1, 3 and 10 m, by the agronomist with protective equipment | Detection distance and the water-vs-insecticide signal are recorded | ⏳ |
| S2 | False alarms | 14 days in a field with no spraying (dew, rain, smoke, traffic) | False alarms counted; rule tuned to an agreed rate | ⏳ |
| S3 | Real sprays | Real farmer sprays, each witnessed and logged by the field team | Share of real sprays detected is measured | ⏳ |
| S4 | Lock logic | HOLD, LOCKED, READY and RELEASED run on 20 real lots | No lot from a field in HOLD or LOCKED reaches a pick list | ⏳ |
| S5 | Hub screen vs laboratory | Rapid enzyme screen and laboratory test (GC-MS or LC-MS) on the same lots | Agreement between screen and lab is known | ⏳ |

### AI model

| ID | What is tested | Method | Passes when | Status |
|---|---|---|---|---|
| M1 | Tomato and brinjal crop-health models | Photos with farmer consent, labelled by the agronomist; held-out plants never used for training | Per-class recall and the false-alarm rate are reported, signed by the agronomist | ⏳ |

### Paid pilot

| ID | Measure | Method | Status |
|---|---|---|---|
| P1 | Repeat orders | Families ordering week by week | ⏳ |
| P2 | Real premium paid | Price paid against the market price | ⏳ |
| P3 | Cost to win a family | Money spent per new family | ⏳ |
| P4 | Lots passing the screen | Screened, passed, held, sent to the lab | ⏳ |
| P5 | Farmer income | Agreed price against the local bazar price | ⏳ |

## 3. Measured results

**None yet.** Nothing has been measured on hardware or in a field. Each result will be added here with its date, method, a link to the raw data (in `evidence/data/`), photos, and who checked it.

## 4. Design targets and estimates (not measured)

| Figure | Type |
|---|---|
| About 25 days without sun for the KFP-3 probe | Design target |
| 6 photos a day; readings every 15 minutes | Design setting |
| About 6 hours from harvest to door | Pilot target |
| +25% for farmers over the local bazar price | Pilot target |
| 100% of lots screened before sale | Operating rule |
| Enclosure designed for IP66 | Design target, not tested |

## 5. Not yet verified

- Whether the VOC and leaf-wetness spray witness detects real sprays in the field, and how often it gives false alarms
- The accuracy of the tomato and brinjal crop-health models
- Battery life without sun, and the probe's power use
- 4G coverage and data reliability at the sites in Narsingdi, Sitakunda and Bhola
- How the probe stands up to salt air and storms at the coastal sites (Sitakunda and Bhola)
- How well the rapid enzyme screen agrees with laboratory results
- Whether families in Dhaka and Chattogram pay the premium and keep ordering
