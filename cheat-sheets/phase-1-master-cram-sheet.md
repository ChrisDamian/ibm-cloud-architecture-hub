# IBM Master Cram Sheet — Phase One

IBM MASTER CRAM SHEET

PHASE ONE

High-yield study guide reconstructed from the courses and quiz feedback covered in this conversation

Purpose: fast revision without losing the concepts behind the answers. Score-confirmed corrections override older/public quiz copies. Provisional answers are identified when relevant.


## Phase One Course Map


| Course / Block | What to master |
| --- | --- |
| IBM Integration / CP4I | API, messaging, events, app integration, hybrid integration, DataPower |
| IBM Aspera | FASP, AoC, security, performance, pricing, competitive positioning |
| Storage Scale L2 | AI/HPC, Scale System 6000, AFM, CSI, cyber resilience, Assurance |
| Storage for Data & AI L1 | Scale, COS, Ceph, Discover, AI pipeline and personas |
| Data Platform L1 | Open/Trusted/Integrated, governance, watsonx, planning, assistants |
| Storage Expert Care L2 | Tiers, TAM, maintenance, code load, warranties, Assurance |
| IBM Fusion | Modernization, VMs/containers/AI, HCI, resilience, platform engineering |
| IBM Storage Ceph | Efficiency, resilience, security, scaling, Object Lock, STS |
| Match 360 / MDM L2 | Entity resolution, golden records, migration, MDM Publisher, personas |


## 1. IBM Integration, API Management, Messaging & Events

- IBM integration positioning: comprehensive use cases plus deployment and management choice.
- API lifecycle cue: Create, Secure, Manage, Socialize.
- API developer spending too much time on routine building/discovery -> Streamline development.
- DataPower Gateway -> enterprise API gateway / message-level throttling.
- Enterprise Messaging -> protect transactional integrity with reliable once-only delivery.
- Event Automation -> turn events into actionable insights.
- Event Processing drag-and-drop -> Apache Flink + Flink SQL jobs.
- Event Endpoint Management -> self-service catalog of event sources; Event Gateway handles decoupling, routing, traffic management and security.
- Event Streams DR -> geo-replication synchronizes clusters across geographic locations.
- IBM MQ + Event Automation -> MQ communications can be exposed/captured as enterprise events.
Q: Which API management product prevents unplanned outages with message-level throttling?

A: DataPower Gateway.

Q: What is the primary goal of Event Automation?

A: Turn events into actionable insights.

Q: Which EEM element handles routing, traffic management and security?

A: Event Gateway.

Q: What runs behind Event Processing graphical flows?

A: Apache Flink; the service constructs Flink SQL jobs.


## 2. IBM Aspera & Managed File Transfer

- FASP = Fast Adaptive and Secure Protocol. Think high-speed transfer over distance and difficult network conditions.
- Aspera challenge triad: data size, distance, network conditions.
- Aspera protocol answer -> FASP.
- Direct-to-cloud + FASP -> secure/reliable transfer across cloud environments.
- Aspera is commonly positioned as up to 100x faster than FTP in the course.
- Cryptography question -> AES-128/192/256.
- Premium Aspera on Cloud minimum transfer commitment covered -> 30 TB.
- Overage mitigation -> pre-purchase egress, storage and transfer volume.
- Large-file value proposition -> 500 GB to multi-TB files, faster/more reliable than alternatives.
- MASV course comparison -> 15 TB file-size limit.
- Aspera Enterprise confirmed course bundle -> Proxy Gateway + HTTP Gateway + client apps + file synchronization via High-Speed Transfer Servers.
Q: What does FASP do?

A: Eliminates bottlenecks by fully utilizing available bandwidth while being fair to other network traffic.

Q: How much faster than FTP?

A: 100 times (course answer).

Q: How can AoC clients avoid overages?

A: Pre-purchase egress, storage and transfer volume.

Q: What is the managed-file-transfer market answer we confirmed?

A: Fragmented due to cloud growth; Aspera differentiates through a full MFT solution.


## 3. IBM Storage Scale & Storage Scale System L2

- AI/HPC pairing: NVIDIA DGX SuperPOD + Storage Scale System 6000 -> InfiniBand.
- Fastest InfiniBand choice covered -> NDR. Memory ladder: EDR -> HDR -> NDR.
- Course-era NVMe-oF performance -> up to 310 GB/s + 13 million IOPS.
- Kubernetes dynamic provisioning -> Container Storage Interface (CSI).
- AI data bottleneck in global data platform -> Accelerate.
- AFM-DR initial Linux data trucking -> rsync.
- Quorum -> majority of quorum nodes must remain accessible.
- Free/non-production experience -> Developer Edition.
- Target opportunity -> exponential growth of unstructured data.
- Safeguarded Copy -> cyber-resilient point-in-time copies; think protect before + recover after.

### Locked Storage Scale corrections


| Area | Current course answer |
| --- | --- |
| Storage Assurance | Protect, Detect, Respond, Recover, Governance, Identify |
| Fast time to value | Minutes/hours vs. days/weeks |
| Sustainability | Double SLC flash density + reduced network ports/cabling + consolidated capacity enclosure |

Q: Which phase(s) of the cyber journey does Safeguarded Copy matter in?

A: Pre-attack and post-attack.

Q: What does quorum mean in this course?

A: Majority rule.


## 4. IBM Storage for Data & AI L1

- Data Access Services -> connect applications to data.
- Data Resiliency Service -> NIST-aligned cyber hygiene, detection, response and recovery.
- AI pipeline: Ingest -> Organize -> Analyze -> Train -> Inference.
- Storage Discover -> analyze, optimize, improve data governance; also risk, data quality and regulatory compliance.
- Ceph ransomware -> Object Lock / immutable backup.
- AI personas -> Business Leader + Data Scientist + IT Infrastructure Lead.
- Storage Scale AI/Big Data benefits -> performance + ease of management + optimized data economics + robustness.
- IBM Storage for AI NVIDIA server family -> NVIDIA DGX.
- COS for AI -> scalability + economics + discoverability + accessibility.
- Storage for Data & AI portfolio -> Storage Scale/System + Cloud Object Storage + Ceph + Discover.
- Main AI adoption motive -> unlock data value + competitive advantage.
- Top storage challenges -> scalability + performance.

## 5. IBM Data Platform L1

- IBM Data Platform core positioning -> Open + Trusted + Integrated.
- Integrated Governance Program -> register, assess and provide visibility into AI models, data and business processes.
- Trust governance pair -> organizational governance + automated model lifecycle governance.
- IGP value -> trusted data pipelines + AI oversight + regulatory alignment.
- watsonx.ai -> Granite + selected open-source + third-party model flexibility.
- Data intelligence: Sharing manages data products; Governance handles metadata enrichment/catalogs; Lineage tracks data movement.
- Business impact of trust -> holistic AI ethics + integrated governance + return on AI ethics investments + trusted/transparent solutions.
- Fit-for-purpose model course example -> Granite 13B and potential up-to-$41K/month savings.
- Planning Analytics -> cross-functional planning: finance, sales, marketing, supply chain, workforce and more.
- watsonx Orchestrate -> prebuilt skills catalog for business automation.
Q: Why IBM Data Platform?

A: Open lets clients run AI where needed; Trusted supports governance/security; Integrated allows AI to be embedded across use cases.


## 6. IBM Storage Expert Care L2

- Standard tier hierarchy -> Basic, Advanced, Premium; some products have product-specific tier differences.
- 24x7 hardware/software maintenance -> Advanced or Premium for FlashSystem question set.
- Premium clue -> dedicated TAM + enhanced response + Remote Code Load.
- Onsite Code Load -> optional Premium feature code for additional charge.
- New FlashSystem Expert Care proposal -> eConfig.
- Storage Assurance Perpetual new hardware durations -> 4 or 8 years.
- DS8000 R9.3 base warranty -> 1 year.
- Diamondback base warranty -> 1 year, 9x5, next-business-day onsite limited hardware maintenance.
- Fusion HCI Expert Care tiers -> Basic + Premium.
- Unsupported hardware question -> SAN Volume Controller (SVC).

### Locked Expert Care corrections


| Q | Locked answer |
| --- | --- |
| Q1 Machine setup | Any Expert Care tier where ServicePacs are available, additional charge; Lab Services fallback |
| Q3 Advanced | Hardware Maintenance + Support Line for Storage + Storage Virtualize + Predictive Support with Storage Insights |
| Q6 Scale System Premium NOT included | IBM Software Maintenance |
| Q10 TAM deliverables | Welcome call + technical support plan + monthly activity reports + quarterly interlock |
| Q16 Fusion HCI/OpenShift | OpenShift is a prerequisite to purchase with Fusion HCI |


## 7. IBM Fusion

- Primary value -> simplify and accelerate modernization.
- Existing VM apps without rewrite -> lift-and-shift onto OpenShift.
- Modernization paths -> lift-and-shift, modernize, optimize; client modernizes at their own pace.
- Hybrid story -> existing VMs + containers + AI can coexist.
- Five pillars covered -> Compute, Storage, Network, AI, DevOps.
- First strategic audience -> CIOs and business leaders.
- Platform Engineering -> custom resources + common storage classes; consistent developer experience.
- Self-service IT -> teams provision resources on demand; main benefit is improved operational efficiency.
- DIY comparison -> enterprise-ready architecture in-a-box.
- Architecture -> unified platform across environments.
- Fusion + OpenShift -> containerization + innovation + lower overhead + future-ready IT.
- Fusion HCI setup course answer -> turnkey, about a day.
- Minimum HCI size -> 6 nodes: 3 control + 3 worker.
- Strict business-unit cluster separation -> OpenShift Hosted Control Planes.

### Fusion resilience

- RPO as close to zero -> Metro DR (synchronous replication).
- Fusion resilience portfolio -> Multi-AZ replication + snapshots + backup + Regional DR + Metro DR.
- Multi-cluster centralized backup -> hub-and-spoke.
- Protected spoke cluster -> lightweight agent.
- Application-aware backup coordination -> Recipes.
- Data survives container restart -> stateful/persistent storage.
- Persistence storage operator -> automated provisioning/de-provisioning of file, block, raw block and object storage.
- Discovery + tagging + governance -> Cataloging.

## 8. IBM Storage Ceph

- Ceph = open-source, software-defined, unified block + file + object storage.
- Data services focus on infrastructure and application needs.
- Three course service categories -> Data Efficiency + Data Resilience + Data Security.
- Consolidate unstructured data + performance on one platform -> Data Efficiency.
- Protection against physical/logical failure -> Data Resilience.
- Opportunity qualification -> ask about data growth and how the client plans to manage growth challenges.
- Ransomware protection -> S3 Object Lock / immutable backup.
- Scale-out -> on-demand horizontal scaling + autonomic rebalancing.
- Traditional infrastructure limitation challenge -> Sustainability and costs.
- Data at rest -> stored data; remember Rest=Stored, Transit=Moving, Use=Processing.
- Pricing -> raw physical capacity.
- Own/commodity server + HDD deployment benefit -> CapEx efficiency.
- Fusion Data Foundation/OpenShift Data Foundation -> internally powered by Ceph + Rook operator.
- watsonx.data authentication/role governance -> Security Token Service (STS).

## 9. IBM Match 360 L2

- Master data -> core business nouns/entities: customers, suppliers, partners, products, materials and more.
- Fragmented data across locations -> data silos.
- Course statistic -> 80% of data is unstructured.
- Primary data-quality challenges -> Duplication, Inaccuracy, Ambiguity, Inconsistency.
- Match 360 market differentiator -> Matching Accuracy and Flexibility.
- Comparators -> Phonetics, Synonyms, Abbreviation, Proximity.
- Explainable matching differentiator -> show why entities matched and support review/remediation workflows.
- Existing IBM MDM migration first step -> evaluate current MDM environment with questionnaire.
- Exact sizing -> questionnaire based on number of records processed + transactions per second.
- AE/SE evaluation -> set up Match 360, run hybrid and evaluate quickly.
- MDM Publisher -> publish trusted InfoSphere MDM data/models toward Match 360 migration/augmentation.
- Downstream consumers of matched/linked data -> Analytics and AI systems.
- Healthcare MDM -> pull patient data together for treatment and health analytics.
- Qualification clue -> multiple cloud platforms + siloed data.
- ROI objection confirmed -> trusted 360-degree view + Lite evaluation.

### Match 360 score-confirmed core


| Item | Confirmed answer |
| --- | --- |
| Data explosion issue | Data silos |
| Comparators | Phonetics, Synonyms, Abbreviation, Proximity |
| Master data | Customers, suppliers, partners, products, materials, etc. |
| Differentiator | Matching Accuracy and Flexibility |
| Unstructured data | 80% |
| SAP course weakness | Complex setup processes and weak lineage capabilities |
| Migration first step | Evaluate current MDM environment with questionnaire |
| Hybrid evaluation | Set up Match 360, run hybrid, evaluate quickly |
| Downstream products | Analytics and AI systems |
| ROI objection | Trusted 360-degree view + Lite service |
| MDM Publisher | Publish AE/SE data/models to Match 360 |


### Provisional / retest items

- Augmented knowledge question: prior answer was wrong; revised course hypothesis was online engagement + hyper-personalization + privacy compliance + fraud.
- Large-bank hyper-personalization: household/retention answer was wrong; revised hypothesis is comprehensive customer data in milliseconds.
- Cloud-provider MDM objection: ML-assisted/self-service answer was wrong; revised hypothesis is that Match 360 in Cloud Pak for Data provides the required capabilities.
- Decision-maker personas: Data Science Managers + VPs Marketing/Sales was wrong; revised hypothesis is Executives + Business Analyst Managers + Data Science Managers.

## 10. IBM Master Data Management L2

- MDM belongs to / participates in the Data Fabric architecture in the course framing.
- MDM audience -> decision makers and users; common executive decision-maker -> Chief Data Officer.
- Golden record -> single, trusted, comprehensive record produced through matching/survivorship.
- MDM capabilities underpin a 360-degree view of a business noun/entity.
- Existing InfoSphere investment + broader data-fabric services -> Match 360 on Cloud Pak for Data.
- Match 360 course definition -> Cloud Pak for Data service/cartridge with intelligent matching algorithm capabilities.
- Financial-services risk use case -> AML + KYC.
- IBM vs Informatica course positioning -> data governance/quality + IBM ecosystem/data-fabric integration.
- IBM vs TIBCO EBX course positioning -> Match 360 matching capabilities.
- MDM modernization statement -> InfoSphere MDM V14 continues support while modern AI/data-fabric innovation is associated with Match 360.

### Canonical MDM flow

Source systems → Extract → Transform/common format → Cleanse & standardize → Load → Match/entity resolution → Steward review for uncertain matches → Survivorship → Golden Record / 360° view → Analytics & AI


## 11. Cross-Course Rapid Association Map


| Clue | Answer / association |
| --- | --- |
| API throttling | DataPower Gateway |
| Exactly-once transactional integrity | Enterprise Messaging / IBM MQ |
| Event insight | Event Automation |
| Aspera protocol | FASP |
| Kubernetes storage | CSI |
| GPU storage acceleration | GPUDirect Storage |
| RPO ≈ 0 | Metro DR |
| Cyber point-in-time copy | Safeguarded Copy |
| Ceph ransomware | Object Lock |
| Ceph scale-out | Horizontal scale + autonomic rebalance |
| Ceph pricing | Raw physical capacity |
| Match 360 sizing | Records + TPS questionnaire |
| MDM single truth | Golden Record |
| Financial MDM risk | AML + KYC |
| Data quality | Duplication + Inaccuracy + Ambiguity + Inconsistency |
| AI storage challenge | Scalability + Performance |
| IBM Data Platform | Open + Trusted + Integrated |
| Storage Assurance durations | 4 or 8 years |


## 12. Numbers & Phrases Worth Memorizing

- 80% -> unstructured data (course figure).
- 310 GB/s + 13M IOPS -> Storage Scale System 6000 NVMe-oF course-era performance.
- 30 TB -> Aspera on Cloud Premium minimum transfer commitment.
- 100x -> Aspera vs traditional FTP course claim.
- AES-128/192/256 -> Aspera cryptography.
- 6 nodes = 3 control + 3 worker -> minimum Fusion HCI configuration covered.
- 4 or 8 years -> Storage Assurance Perpetual new-hardware durations.
- 1 year -> DS8000 R9.3 base warranty and Diamondback hardware warranty context.
- Minutes/hours vs days/weeks -> corrected Storage Scale fast-time-to-value phrase.

## 13. Exam Trap List

- If the question says NOT, slow down and reverse the selection logic.
- Do not confuse capability with outcome: e.g., matching is the capability; hyper-personalization is an outcome.
- Do not confuse practitioner personas (data steward/scientist/analyst) with decision makers (such as CDO/executive managers).
- Do not mix product-specific Expert Care tiers with the generic Basic/Advanced/Premium hierarchy.
- Do not replace course-confirmed wording with newer public product wording when the quiz has already scored the course answer.
- Distinguish backup, snapshots, Regional DR and Metro DR. RPO near zero points to Metro DR.
- Distinguish Ceph service categories: Efficiency, Resilience, Security.
- Distinguish Access vs Accelerate: application-to-data connection is Access; bottleneck/speed is Accelerate.

## 14. 5-Minute Final Review

- Integration: API Connect/DataPower, MQ, Event Automation, App Integration.
- Aspera: FASP, speed over distance, 100x course claim, AES-128/192/256, 30 TB Premium.
- Storage Scale: InfiniBand/NDR, 310/13, CSI, AFM/rsync, Quorum=majority, Safeguarded Copy.
- Data & AI: Scale + COS + Ceph + Discover; AI challenge = scale + performance.
- Fusion: modernize at your pace; AI + VMs + containers; Metro DR; hub-and-spoke; recipes.
- Ceph: block/file/object; ERS; horizontal scale; Object Lock; raw capacity; STS.
- Match 360: accurate/flexible matching; PSAP comparators; questionnaire; MDM Publisher; 360 view.
- MDM: data fabric, golden record, CDO, AML/KYC, survivorship.
- Expert Care: B/A/P, TAM, eConfig, onsite code load extra charge, 4/8-year Assurance.