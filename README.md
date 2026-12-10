<p align="center">
  <img src="assets/img/krishok_ai_logo.png" alt="Krishok AI by Birikkhi" height="90">
</p>

<h3 align="center">Safe vegetables, ordered before harvest.</h3>

<p align="center">
  An AIoT field probe and app by <b>Birikkhi Agri Tech</b>, Bangladesh.<br>
  Selected for the <b>Bangladesh Innovates pavilion at CES 2027</b> (Las Vegas, 6–9 January 2027) · Innovation 13 of 16
</p>

<p align="center">
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/"><b>🌐 Document room</b></a> ·
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/lab/"><b>🧪 Virtual Field Lab (live demo)</b></a> ·
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/story/"><b>📜 The story (scroll page)</b></a> ·
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/#film"><b>🎬 90-second video</b></a> ·
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/#probe-film"><b>🛰️ 3D probe film</b></a> ·
  <a href="docs/Krishok_AI_Project_Brief_v6.pdf"><b>📄 Project brief</b></a> ·
  <a href="https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/usa/"><b>🇺🇸 For US farms</b></a>
</p>

![Krishok AI Virtual Field Lab](photos/Virtual_Field_Lab_overview.png)

---

## The problem

Families in Bangladesh cannot tell whether their vegetables were picked too soon after spraying, and good food is lost between the field and the table.

| | |
|---|---|
| **29%** of vegetable samples carried pesticide residue; 73% of those were above safe limits | [Toxicology Reports, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10497734) |
| **27.4%** of vegetable samples were positive for organophosphates; 89.2% of those exceeded Codex limits | [Heliyon, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8035496) |
| **25–35%** of fruit is lost after harvest, and under 40% of what a family pays reaches the farmer | [BINA, via TBS](https://www.tbsnews.net/node/329314); [ADB](https://www.adb.org/publications/dysfunctional-horticulture-value-chains-bangladesh) |

Nobody records when a field was sprayed or checks the harvest before it is sold.

## The solution

**Demand first, harvest second, nothing sold before it is cleared.** Families order the night before. Farmers pick only what was ordered, from fields that are cleared to harvest. Every pack carries a QR code that shows its field.

### The Safe-Harvest Lock

No field sensor can measure pesticide residue on its own, so the lock uses three layers:

| Layer | What it does |
|---|---|
| **1 · Record** | The farmer logs every spray with a photo of the label. The app finds the product's waiting period and locks the field until it passes. Banned products are refused. |
| **2 · Detect** | A spray witness on the probe (a VOC gas sensor and a leaf-wetness sensor) flags a probable spray that nobody logged, and puts the field on HOLD. *Experimental; under validation.* |
| **3 · Verify** | Every lot is screened at the hub before sale, with laboratory tests on a sample and on every positive result. |

A field moves through five states: **CLEAR → HOLD → LOCKED → READY → RELEASED**. Only fields in CLEAR or READY can go on a pick list.

<p align="center"><img src="photos/Safe_Harvest_Lock_demo_screen.png" alt="Safe-Harvest Lock in the Virtual Field Lab" width="90%"></p>

## Features

- **Seven field measurements:** soil moisture, temperature, EC and pH; air temperature and humidity; light
- **20 vegetables** by season, from tomato, brinjal and cauliflower to beans, gourds and leafy greens
- **AI camera:** 6 photos a day; the first models check tomato and brinjal and answer "uncertain" when unsure
- **Bangla voice alerts** for farmers, including those without a smartphone
- **Ordering before harvest** with pick lists and prices agreed in advance
- **Traceability:** a QR code on every pack shows the field, its sprays, the lock dates and the screen result
- **Data you can trust:** readings keep their real capture time, are stored when the network drops and are sent once

## Working today vs. planned

| Part | Status |
|---|---|
| Virtual Field Lab (simulator) | ✅ **Working software**, on synthetic data |
| Krishok AI app | ✅ **Clickable prototype**, on demo data |
| KFP-3 field probe | 📐 **Design and specification (Rev G)**; not built |
| CES table-top demo unit | ⏳ **Being built** for CES 2027 |
| Safe-Harvest Lock spray witness | 🧪 **Experimental**; field tests S1–S3 planned |
| Tomato and brinjal AI models | ⏳ **Planned**; no accuracy figure yet |
| Field pilot (Narsingdi, Sitakunda, Bhola) | ⏳ **Planned** |

Progress, test methods and results are tracked in **[EVIDENCE.md](EVIDENCE.md)**.

## Technology

| Part | Technology |
|---|---|
| **KFP-3 field probe** (design) | ESP32-S3 controller · RS485 Modbus soil probe · air and light sensors · AI camera with on-board neural processor · LTE Cat-1 (4G) and GPS · 2 × 10 W solar wings and a 128 Wh LiFePO4 battery · 5 W speaker · tamper alarms |
| **CES demo unit** | The same sensor types on a table-top stand, mains powered, with a live dashboard on a laptop |
| **Krishok AI app** | Clickable prototype: ordering, field view, pick lists, the lock and a Bangla voice assistant |
| **Virtual Field Lab** | A single HTML file with plain JavaScript and no dependencies; runs offline in any browser |

<p align="center">
  <img src="photos/KFP-3_probe_render.png" alt="KFP-3 concept render" width="45%">
  <img src="photos/Krishok_AI_app_prototype_home.png" alt="Krishok AI app prototype" width="52%">
</p>
<p align="center"><sub>Left: KFP-3 concept render (values on screen are illustrative). Right: Krishok AI app prototype (demo data).</sub></p>

## Try it

**Online (nothing to install):** open the [document room](https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/) or go straight to the [Virtual Field Lab](https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/lab/).

### Demo guide (2 minutes)

1. **★ Run CES demo story** plays the whole booth demo by itself.
2. Or drive it yourself. Press **Unlogged spray (mist + vapour)**: the spray witness sees a wet leaf and a VOC rise in daytime, and the field goes on **HOLD**.
3. **Log spray (label photo):** the field becomes **LOCKED**, with a countdown to the end of the waiting period.
4. **+1 day** until the field is **READY**, then **Pick lot into sealed crates** and **Hub screen: pass**. The buyer's QR record fills in.
5. Try **Rain / dew**: the leaf is wet but the VOC is normal, so the field is *not* held.
6. Watch the **Bangla alert** panel change at each step.

Everything in the lab is synthetic. Nothing is connected to real equipment.

**Offline:** click **Code → Download ZIP**, unzip it, and open `index.html` (or `lab/index.html`) in Chrome, Edge or Firefox. No server or build step is needed.

## For US farms

Krishok AI started in Bangladesh, and the probe is designed for US vegetable and fruit farms too. The [USA page](https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/usa/) explains it for US growers: a timed record of every spray, a countdown of the label's pre-harvest interval (PHI) and restricted-entry interval (REI), and flags for likely spray or drift events that nobody logged (experimental). It has no field lock or hold. Nothing is running in the US yet: we test first in Bangladesh in 2027 and are looking for US farms, extension services and universities to run field tests with us later.

Take-away files: the [US flyer](docs/Krishok_AI_US_Farms_Flyer.pdf) (2 pages) and the [US station card](docs/Krishok_AI_Station_Card_A5_US.pdf) (A5).

## What is in this repository

| Path | What it is |
|---|---|
| `index.html` | Document room (published with GitHub Pages) |
| `video/Krishok_AI_CES2027_film.mp4` | 90-second CES 2027 film (MP4, 720p, 13 MB), English narration with English and Bangla subtitles |
| `video/Krishok_AI_KFP-3_probe_3D_RevG.mp4` | 36-second 3D film of the KFP-3 Rev G probe design, part by part (MP4, 720p, 5 MB); a render, not a built unit |
| `usa/index.html` | Page for US vegetable and fruit farms (the USA tab) |
| `story/index.html` | The story, as a scroll page |
| `lab/index.html` | Virtual Field Lab: sensors, AI camera, spray witness, the Safe-Harvest Lock, hub screening and the buyer's QR record, using clearly labelled synthetic data |
| `docs/Krishok_AI_Project_Brief_v6.pdf` | Project brief, version 6 (11 pages, December 2026) |
| `docs/Krishok_AI_Prototype_Summary_v6.pdf` | One-page prototype plan, version 6 |
| `docs/Krishok_AI_CES2027_Product_Information_v6.pdf` | CES 2027 product information sheet, version 6 (2 pages) |
| `docs/Krishok_AI_US_Farms_Flyer.pdf` | Flyer for US vegetable and fruit farms (2 pages, 10 December 2026) |
| `docs/Krishok_AI_Station_Card_A5_US.pdf` | CES station card for US visitors (A5), with a QR code to the USA page |
| `docs/Krishok_AI_Station_Card_A5.pdf` | CES station card (A5), Bangladesh pilot |
| `EVIDENCE.md` | Evidence log: milestones, test plan, measured results and what is not yet verified |
| `photos/` | Concept render, drawing, screenshots and logos |
| `assets/` | Fonts and images used by the document room |

## Status

**Built today:** Birikkhi Agri Tech is a registered proprietorship (the private limited company is in process); the KFP-3 Rev G probe design and engineering specification, the Krishok AI app prototype and the Virtual Field Lab.
**At CES 2027:** a table-top demonstration unit built from industrial sensors.
**Not yet:** no field unit is installed. Field figures are design targets, to be measured.

Krishok AI never describes produce as "pesticide-free", and the probe does not detect pesticides. No accuracy or detection figure is published until it is measured in the field.

## Roadmap

| Stage | What | When |
|---|---|---|
| 0 | CES demo unit | Before CES 2027 |
| Pilot | Paid safe-box pilot: 20 vegetables from farmers in Narsingdi, Sitakunda and Bhola for families in Dhaka and Chattogram | January to March 2027 |
| 1 | 3 solar test probes, one each in Narsingdi, Sitakunda and Bhola | After the first investment tranche |
| 2 | KFP-3 build with our manufacturing partner, using the test-probe lessons | After Stage 1 passes |
| 3 | 20 field probes: 8 Narsingdi, 6 Sitakunda, 6 Bhola | By about May 2027 |

Later: super shops, retail and restaurants, export, a platform for other farms and data services, once the safe box works.

## Investors and partners

The investor deck, the Safe-Harvest Lock technical specification and the detailed budget are shared on request under a short NDA. Use the **Request the materials** button in the [document room](https://smabdullahfaraby.github.io/krishok-ai---birikkhi-agri-tech-/#investors).

## Sources

- Pesticide residue in Bangladeshi vegetables, systematic review: [Khatun et al., Toxicology Reports, 2023](https://pmc.ncbi.nlm.nih.gov/articles/PMC10497734)
- Organophosphate residues in vegetables: [Heliyon, 2021](https://pmc.ncbi.nlm.nih.gov/articles/PMC8035496)
- Chlorpyrifos in cauliflower, cabbage and eggplant: [Foods, 2024 (BUET)](https://pmc.ncbi.nlm.nih.gov/articles/PMC11171951)
- Post-harvest losses of fruit: [BINA research, reported by The Business Standard](https://www.tbsnews.net/node/329314)
- Farmers' share of the consumer price: [ADB, Dysfunctional Horticulture Value Chains in Bangladesh](https://www.adb.org/publications/dysfunctional-horticulture-value-chains-bangladesh)
- Rapid enzyme (acetylcholinesterase) screening of vegetables: [PMC, 2015](https://pmc.ncbi.nlm.nih.gov/articles/PMC4553890)
- Willingness to pay for pesticide-free vegetables: [Mim et al., Discover Agriculture, 2025](https://link.springer.com/article/10.1007/s44279-025-00290-9) (Dhaka and Rajshahi) and [Yeasmin et al., Research in Agriculture, Livestock and Fisheries, 2024](https://www.banglajol.info/index.php/RALF/article/view/73087) (Dhaka, Khulna and Mymensingh). About 9 in 10 say they would pay more, but only about 1 in 5 would pay a 20% premium.

## Contact

**S.M. Abdullah**, Founder & CEO, Birikkhi Agri Tech
birikkhiagritech@gmail.com · smabdullahfaraby@gmail.com · +880 1711 939 214 · +880 1676 916 533 · www.birikkhiagri.tech

## Copyright

© 2026 S.M. Abdullah / Birikkhi Agri Tech. All rights reserved. Published for viewing only; see [`LICENSE.md`](LICENSE.md). Some documents were prepared with the help of AI tools.
