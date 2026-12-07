# IBM Master Study Handbook — Expanded Question Bank

IBM MASTER STUDY HANDBOOK

Phase One - Expanded Recovery Edition

Technical Sales | Storage | Data | AI | Planning | Security

Personal study edition for Christopher Damian MuneneUpdated 12 November 2026

Purpose: consolidate the recovered IBM course topics, verified quiz corrections, working answer keys, mental models, and a reusable Q&A bank. Answers marked CONFIRMED come from graded-attempt feedback or explicit corrections. WORKING answers remain candidates until a graded result verifies them.


## How to use this handbook


| Marker | Meaning | Action |
| --- | --- | --- |
| CONFIRMED | Verified by graded quiz feedback or explicit correction | Memorize |
| WORKING | Best current answer but not yet graded | Use cautiously; verify after attempt |
| ELIMINATED | Previously selected and graded incorrect | Do not repeat |
| RECOVERED | Question/topic recovered from prior study sessions | Add graded answer when available |


## Master Topic Map


| Track | What to master |
| --- | --- |
| IBM Storage Expert Care L2 | Service tiers, setup services, Storage Insights, TAM, Storage Scale entitlements |
| IBM Fusion | OpenShift platform, application portability, persistent/stateful storage, resilience, operators, hub-and-spoke protection |
| IBM Storage Ceph | Data challenges, data services, ransomware protection, scale-out, capacity/pricing, Fusion integration |
| IBM Match 360 / MDM | Differentiators, qualification, sizing, personas, healthcare, competitors, migration |
| watsonx.data intelligence / Governance | Governance, metadata, cataloging, lineage, data literacy, open architecture |
| IBM Controller | Financial consolidation, true-application approach, finance ownership, TCO, implementation/support |
| IBM Planning Analytics | Cubes/dimensions, TurboIntegrator snippets, forecasting, calculations, synchronization |
| IBM QRadar Suite Software | Chained offenses, case closure, SIEM reference sets, ransomware log sources, X-Force demo scripts |
| watsonx Orchestrate | Skills catalog and prebuilt automation capabilities |


## 1. IBM Storage Expert Care L2

- Think in service tiers: Basic -> Advanced -> Premium.
- Separate hardware maintenance, software/support entitlements, predictive support, and TAM deliverables.
- Watch NOT INCLUDED wording: exam distractors often insert a plausible but incorrect entitlement.
Q: Can machine setup services be selected for an IBM FlashSystem 7200?

A: Machine setup services can be selected with any Expert Care tier where ServicePacs are available for an additional charge; where unavailable, Lab Services is the fallback.

Status: CONFIRMED correction

Q: What is included with the FlashSystem 7300 Advanced tier?

A: IBM Hardware Maintenance + IBM Support Line for Storage + IBM Storage Virtualize + Predictive Support with IBM Storage Insights.

Status: CONFIRMED correction

Q: What is NOT included in Storage Scale System Premium?

A: IBM Software Maintenance.

Status: CONFIRMED correction

Q: What are the TAM deliverables?

A: Welcome call + technical support plan + monthly activity reports + quarterly interlock.

Status: CONFIRMED correction

Q: What prerequisite is required to purchase IBM Fusion HCI?

A: Red Hat OpenShift.

Status: CONFIRMED correction

Q: What benefit does IBM Storage Insights Pro provide?

A: Improved capacity planning, increased storage utilization, and enhanced performance monitoring.

Status: Recovered / working


## 2. IBM Fusion

- Core idea: a unified platform across environments built around Red Hat OpenShift.
- Persistent/stateful storage preserves application data beyond individual container lifecycle.
- Use resilience, persistence, cataloging, and control as distinct service concepts.
- Hub-and-spoke protection uses a lightweight component on protected clusters.
Q: A client wants to move existing applications without rewriting them. How does Fusion support this goal?

A: Use OpenShift-based modernization and virtualization capabilities to support applications across environments without forcing a full rewrite first.

Status: Recovered concept

Q: What is a key feature of IBM Fusion architecture?

A: Unified platform across environments.

Status: Recovered / working

Q: What is storage called when data is preserved even if containers stop and restart?

A: Stateful / persistent storage.

Status: Recovered / working

Q: What persona should sellers engage around a consistent developer experience across infrastructure?

A: Platform engineering / platform team persona.

Status: Recovered / working

Q: Which Fusion data service provides data discovery, tagging, and governance?

A: Cataloging.

Status: Recovered / working

Q: In hub-and-spoke architecture, what is deployed to a cluster so it can be protected?

A: A lightweight agent.

Status: Recovered / working


## 3. IBM Storage Ceph

- Position Ceph around scalable software-defined storage and flexible data access.
- Understand file, block, and object patterns and how operational scale-out affects client conversations.
- Tie ransomware/resilience questions to protection architecture rather than generic backup claims.
Q: What storage capacity basis is used to price IBM Storage Ceph?

A: Usable managed capacity.

Status: Recovered / working

Q: What operational benefit lets clients use their own servers and deploy on hard drives?

A: Hardware flexibility / software-defined deployment flexibility.

Status: Recovered concept

Q: What discovery question can identify a Ceph opportunity?

A: Ask about data growth, scaling requirements, and the difficulty/cost of expanding the current storage environment.

Status: Recovered concept

Q: How is IBM Storage Ceph incorporated into IBM Fusion?

A: Ceph provides scalable software-defined storage capabilities within the broader Fusion solution.

Status: Recovered concept


## 4. IBM Match 360 / Master Data Management

- Core outcome: trusted, unified entity/customer views from disparate sources.
- Key differentiators recovered in study sessions include matching accuracy and flexibility.
- Use qualification questions to expose fragmented data, slow entity resolution, poor data quality, and weak time-to-insight.
Q: What are key market differentiators for Match 360?

A: Matching Accuracy and Flexibility.

Status: Recovered / working

Q: How is exact sizing for Match 360 performed?

A: Fill the sizing questionnaire to evaluate requirements.

Status: Recovered / working

Q: What is the first step to move an existing IBM MDM customer to Match 360?

A: Evaluate the current MDM environment with the questionnaire.

Status: Recovered / working

Q: How can MDM help a healthcare prospect?

A: Create trusted patient/member/provider views across fragmented data to improve service and analytics.

Status: Recovered concept

Q: What should you emphasize when a prospect says a previous MDM/entity-resolution project was expensive with little ROI?

A: Position faster value from flexible matching and cloud-native master-data capabilities, while tying the solution to measurable business use cases.

Status: Recovered concept


## 5. watsonx.data intelligence and Data Governance

- Data lineage: lifecycle mapping of data origins, movement, transformations, and consumption.
- Data virtualization: query disparate sources without physically moving/copying all underlying data.
- Business vocabulary and governance artifacts create standardized enterprise language.
- Open by design emphasizes interoperability and avoidance of unnecessary vendor lock-in.
- Governance tooling supports cataloging, metadata enrichment, workflow and policy enforcement.
Q: What was identified in the recovered course material as the biggest blocker for self-service data access?

A: Inadequate data literacy resulting in a lack of understanding of data.

Status: Recovered study material

Q: Which role is likely the final decision maker when the data governance team is understaffed and evaluating watsonx.data intelligence?

A: Chief Data Officer.

Status: Recovered / working

Q: What technology assists the generation and enrichment of metadata in watsonx.data intelligence?

A: IBM Large Language Models / AI-assisted metadata enrichment.

Status: Recovered / working


## 6. IBM Controller

- IBM Controller is the statutory financial consolidation and management reporting solution covered in this track.
- The recovered course frames it as a purpose-built, true-application approach to consolidation.
- Key buyer message: finance ownership, rich consolidation functionality, lower technical dependency, and lower total cost of ownership.
Q: What is the IBM solution for statutory financial consolidation and management reporting?

A: IBM Controller.

Status: Recovered / working

Q: What is the primary benefit of IBM Controller for financial consolidation?

A: Lower total cost of ownership.

Status: Recovered / working

Q: What differentiators come with the true-application approach?

A: Low total cost of ownership, quick implementation, finance ownership, and purpose-built financial consolidation.

Status: Recovered / working

Q: What feature makes core application changes quick and easy?

A: Core functionality avoids scripting/coding and changes are made through a menu-driven user interface, reducing testing burden.

Status: Recovered / working

Q: For a client struggling with disparate subsidiary data and consolidated financial statements, what would you recommend?

A: IBM Controller for automated financial consolidation and consolidated reporting.

Status: Recovered / working


## 7. IBM Planning Analytics - Current Quiz Recovery

Latest attempt result supplied: 3/5 (60%), with a required passing grade of 75%. The review did not identify which two questions were incorrect, so none of these five should yet be promoted to CONFIRMED.

Q: What dimensions were included when creating the IS Reporting cube?

A: 1_IS Account, Department, IS_m and Version.

Status: WORKING

Q: When creating the iterate_members process, what snippet was added to the Script section prolog?

A: Iterate snippet.

Status: WORKING

Q: When building a forecast, which approach was used?

A: Univariate.

Status: WORKING

Q: When creating the calculation Sedan 1.8 L, what summarization method was used?

A: Aggregate.

Status: WORKING

Q: In Revenue Plan Completed, which hierarchies were cleared from synchronization?

A: Organization and product.

Status: WORKING

Correction rule: exactly two of the five working answers above need replacement once the graded per-question review is available.


## 8. IBM QRadar Suite Software Level 3

This section preserves only what the graded attempts actually established. Candidate answers are clearly separated from confirmed answers.

Q: How many "proceed by" entries are in the chained offense generated in use case 1?

A: 2

Status: CONFIRMED by graded attempt

Q: What case attribute must be updated before closing the case?

A: Resolution

Status: CONFIRMED by graded attempt

Q: What SIEM reference set is used to add the hash value from the artifacts?

A: Malware as a Service_MD5

Status: CONFIRMED by graded attempt

Q: What custom script replaces the malicious IP with another IP with a different X-Force risk score?

A: changeIP.sh

Status: WORKING | changeXFE.sh was graded incorrect; changeIP.sh is not yet confirmed

Q: What three SIEM log sources contribute to the Ransomware case?

A: VPN; QRadar EDR; IPS.

Status: WORKING | VPN + Sysmon + QRadar EDR and VPN + QRadar EDR + AppHost were graded incorrect


### QRadar eliminated answers

- Custom script: changeXFE.sh - ELIMINATED by graded attempt.
- Ransomware sources: VPN; Sysmon; QRadar EDR - ELIMINATED.
- Ransomware sources: VPN; QRadar EDR; AppHost - ELIMINATED.
- Earlier Maze_MD5 and Incident disposal selections were also disproven before Resolution and Malware as a Service_MD5 were confirmed.

## 9. watsonx Orchestrate

Q: Does watsonx Orchestrate include prebuilt automation capabilities?

A: Yes. The recovered quiz answer describes a Skills Catalog with thousands of prebuilt skills for areas such as HR, finance, procurement, and sales.

Status: Recovered / working


## 10. Expanded Recovered Question Bank - Rapid Review


| Track | Question trigger | Answer / recall | Status |
| --- | --- | --- | --- |
| Storage Expert Care | Machine setup service rule? | Any tier where ServicePacs are available, additional charge; Lab Services fallback. | CONFIRMED |
| Storage Expert Care | Advanced tier bundle? | Hardware Maintenance + Support Line for Storage + Storage Virtualize + Predictive Support with Storage Insights. | CONFIRMED |
| Storage Expert Care | TAM deliverables? | Welcome call + technical support plan + monthly activity reports + quarterly interlock. | CONFIRMED |
| Fusion | Architecture keyword? | Unified platform across environments. | WORKING |
| Fusion | Persistent container data type? | Stateful / persistent. | WORKING |
| Fusion | Discovery/tagging/governance service? | Cataloging. | WORKING |
| Ceph | Pricing capacity? | Usable managed capacity. | WORKING |
| Match 360 | Differentiator? | Matching Accuracy and Flexibility. | WORKING |
| Match 360 | Exact sizing? | Sizing questionnaire. | WORKING |
| Governance | Largest self-service blocker? | Inadequate data literacy. | RECOVERED |
| Controller | Statutory consolidation solution? | IBM Controller. | WORKING |
| Controller | Primary benefit? | Lower total cost of ownership. | WORKING |
| Planning Analytics | Forecast approach? | Univariate. | WORKING - 3/5 set |
| Planning Analytics | Summarization for Sedan 1.8 L? | Aggregate. | WORKING - 3/5 set |
| QRadar | Proceed-by count? | 2 | CONFIRMED |
| QRadar | Case closure attribute? | Resolution | CONFIRMED |
| QRadar | Artifact-hash reference set? | Malware as a Service_MD5 | CONFIRMED |
| QRadar | IP-change script? | changeIP.sh | WORKING |
| QRadar | Ransomware sources? | VPN + QRadar EDR + IPS | WORKING |
| Orchestrate | Prebuilt automation? | Skills Catalog with prebuilt skills. | RECOVERED |


## 11. Master Cram Sheet

- Storage Expert Care: setup service rule -> Advanced bundle -> exclusions -> TAM cadence.
- Fusion: OpenShift -> unified environments -> stateful persistence -> resilience -> cataloging -> lightweight hub/spoke agent.
- Ceph: scalable software-defined storage -> flexible file/block/object services -> usable managed capacity.
- Match 360: trusted entity view -> matching accuracy/flexibility -> questionnaire-led sizing/migration.
- Governance: lineage + catalog + metadata + vocabulary + automation + data literacy.
- Controller: statutory consolidation -> finance-owned -> purpose-built -> lower TCO -> menu-driven core changes.
- Planning Analytics: cube dimensions -> TI snippets -> forecasting -> calculation summarization -> synchronization.
- QRadar VERIFIED chain: 2 -> Resolution -> Malware as a Service_MD5.
- QRadar pending: changeIP.sh; VPN + QRadar EDR + IPS.

## 12. Update Protocol for Future Attempts

- After every attempt, capture the final score and the Correct/Incorrect marker for each question.
- Promote an answer to CONFIRMED only when the graded review supports it.
- Move a failed selection to ELIMINATED so it is never repeated.
- When only an overall score is visible, preserve the whole set as WORKING because the score alone does not reveal which individual answers failed.
- For each product, keep both a conceptual study section and an exact wording question bank.