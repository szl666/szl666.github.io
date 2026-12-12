// ─────────────────────────────────────────────────────────────────────────────
// config.js — All content data for Zhilong Song's academic homepage.
// ─────────────────────────────────────────────────────────────────────────────

const USER_CONFIG = {
  name:       "Zhilong Song (\u5b8b\u5fd7\u9f99)",
  initials:   "ZS",
  role:       "Postdoctoral Fellow",
  university: "The Hong Kong University of Science and Technology",
  email:      "zhilong@ust.hk",
  photo:      "images/android-chrome-512x512.png",

  bio: `I work at the frontier where <strong class="highlight">artificial intelligence</strong> meets <strong class="highlight">materials science</strong>. A central challenge in this field is venturing beyond known structures to create entirely new ones with exceptional properties. To address this, I develop new generative models for the inverse design of novel and stable materials structures, optimization frameworks that steer generative models to explore vast property space toward desired targets, multi-agent systems that simulate working catalysts and assess whether predicted structures can be synthesized, and interpretable machine learning methods that reveal the mechanistic origins of material performance.`,

  bioExtra: `These efforts have resulted in 27 publications with an h-index of <strong id="h_index_intro" class="highlight">14</strong> and total <strong id="total_citations_bio" class="highlight">citations</strong>. Among them, 11 are first-authored — including <strong class="highlight">3 in Nature Communications</strong>, <strong class="highlight">1 in Science Bulletin</strong>, <strong class="highlight">1 in Materials Horizons</strong>, <strong class="highlight">1 in Advanced Functional Materials</strong>, and <strong class="highlight">1 in The Journal of Physical Chemistry Letters</strong> — together with four first-authored preprints and two preprints as corresponding author.`,

  bioExtra2: `This research has produced a suite of interconnected frameworks: <strong><a href="https://arxiv.org/abs/2610.32678">MateriaViva</a></strong> merges 55 databases into 14.6 million distinct crystals, each with 140 predicted properties, as a reference for measuring what forward screening has left unexplored and how new inverse-designed structures really are; <strong><a href="https://arxiv.org/abs/2507.19307">SCGEN</a></strong> generates crystal structures with inherent stability, novelty, and precise controllability; <strong><a href="https://www.nature.com/articles/s41467-024-55613-z">MAGECS</a></strong> guides generative models to efficiently explore the global chemical space toward target properties; <strong><a href="https://arxiv.org/abs/2609.01209">PRIS</a></strong> gives eight one-line, mechanism-labelled plausibility laws that say why a proposed crystal is implausible before any expensive calculation; <strong><a href="https://www.nature.com/articles/s41467-025-61778-y">CSLLM</a></strong> predicts the synthesizability of arbitrary crystal structures and recommends synthetic routes; <strong><a href="https://arxiv.org/abs/2606.05050">CatDT</a></strong> builds a self-evolving, condition-aware digital twin of a working catalyst from a bulk crystal and a single sentence; and <strong><a href="https://arxiv.org/abs/2503.06512">FormulaAgent</a></strong> distills interpretable scientific formulas from data and domain knowledge. Together, they close the loop from a unified record of known crystals through structure generation, property optimization, plausibility and synthesizability assessment, and catalytic simulation to mechanistic understanding, offering a step toward more efficient computational materials discovery.`,

  stats: [
    { value: "27",  label: "Publications", id: "stat-pubs" },
    { value: "---", label: "Citations",    id: "stat-citations" },
    { value: "---", label: "h-index",      id: "stat-hindex" },
  ],

  scholarId: "3MkXEhUAAAAJ",
  scholarStatsUrl: "https://raw.githubusercontent.com/szl666/szl666.github.io/google-scholar-stats/gs_data.json",

  links: {
    scholar:      "https://scholar.google.com/citations?user=3MkXEhUAAAAJ&hl",
    github:       "https://github.com/szl666",
    researchgate: "https://www.researchgate.net/profile/Zhilong-Song-2#/",
    orcid:        "https://orcid.org/0000-0003-3735-4366",
    steam:        "https://steamcommunity.com/id/zhilong666",
  },

  emails: [
    "zhilong@ust.hk",
    "zhilong@seu.edu.cn",
    "zhilong@email.cn",
    "songzl@szlab.ac.cn",
  ],

  // ── Honors and Awards ────────────────────────────────────────────────────
  // `detail` and `url` are optional; newest first.
  honors: [
    {
      date: "2026",
      title: "Outstanding Doctoral Award in Theoretical Chemistry, Chinese Chemical Society",
      detail: "Awarded once a year to no more than three recipients",
    },
    {
      date: "2026.10",
      title: "First Place in the Materials Science Track, 2026 Scientific Discovery Agent Challenge",
      detail: "Coupling-reaction condition optimization task; organized by Shanghai Artificial Intelligence Laboratory and Biren Technology",
      url: "https://ai4scompetition.intern-ai.org.cn/detail/material_science?tab=final",
    },
    {
      date: "2026.04",
      title: "<em>Computational Materials Science</em> Best Oral Presentation Award",
      detail: "Symposium 1 “AI for Intelligent Materials Design”, the 1st China “AI + Advanced Materials” Conference; awarded by the Elsevier journal",
    },
    {
      date: "2020.01",
      title: 'Top Prize in "HUAWEI Cup" The 16th Chinese Post-Graduate Mathematical Contest in Modeling',
      detail: "Award ratio: 1.3% (188 teams out of 14,014)",
    },
  ],

  // ── Talks ────────────────────────────────────────────────────────────────
  talks: [
    {
      date:     "2026.11",
      title:    "Invited Talk at the 10th International Forum on Materials Genome Engineering (ForMGE)",
      location: "Jinan, China",
      topic:    "Autonomous inverse materials design and scientific theory discovery",
    },
    {
      date:     "2026.10",
      title:    "Invited Talk at the 4th International Conference on New Materials for Environment and Energy (NMEE2026)",
      location: "Wuhan, China",
      topic:    "Autonomous inverse materials design and scientific theory discovery",
    },
    {
      date:     "2026.07",
      title:    "Invited Talk at the Chinese Materials Conference 2026",
      location: "Wuhan, China",
      topic:    "CatDT: Autonomous heterogeneous catalyst discovery with a self-evolving multi-agent digital twin",
      photo:    "images/cmc-2026.jpg",
    },
    {
      date:     "2026.04",
      title:    "Invited Talk at the 1st China “AI + Advanced Materials” Conference",
      location: "Nansha, Guangzhou, China",
      topic:    "Inverse design and synthesizability prediction of novel stable material structures",
      photo:    "images/ai-new-materials-2026.jpg",
    },
    {
      date:     "2025.03",
      title:    "Oral Presentation at the American Chemical Society Spring 2025 Meeting",
      location: "San Diego, USA",
      photo:    "images/7b46b29e4ff6e14fd8ecad309b504d2a.jpg",
      abstract: "https://acs.digitellinc.com/live/34/session/551145",
    },
    {
      date:     "2024.06",
      title:    "Oral Presentation at the 34th Academic Meeting of the Chinese Chemical Society",
      location: "Guangzhou, China",
      photo:    "images/f9be59b9d29bae9d60bbb2e4a898867b.jpg",
      abstract: "https://www.chemsoc.org.cn/meeting/34th/home/viewpaper.php?id=102458",
    },
  ],

  // ── Education ────────────────────────────────────────────────────────────
  education: [
    { period: "2021.09 \u2013 2025.06", degree: "Ph.D. in Physics",                       institution: "School of Physics, Southeast University, Nanjing" },
    { period: "2018.09 \u2013 2021.06", degree: "Master in Physics",                      institution: "Soochow Institute for Energy and Materials InnovationS, Soochow University, Suzhou" },
    { period: "2014.09 \u2013 2018.06", degree: "Bachelor in New Energy Science and Technology", institution: "Nanjing Tech University, Nanjing" },
    { period: "2011.09 \u2013 2014.06", degree: "High School",                            institution: "Suzhou No.10 High School, Suzhou" },
    { period: "2008.09 \u2013 2011.06", degree: "Middle School",                          institution: "Suzhou Zhenhua Middle School, Suzhou" },
  ],

  // ── Work Experience ──────────────────────────────────────────────────────
  experience: [
    { period: "2026.01 \u2013 present", role: "Postdoctoral Fellow",   institution: "Department of Chemistry, The Hong Kong University of Science and Technology, Hong Kong, China" },
    { period: "2025.06 \u2013 2026.01", role: "Junior Research Fellow", institution: "Department of Frontier Materials, Suzhou National Laboratory, Suzhou, China" },
    { period: "2024.07 \u2013 2024.09", role: "Research Intern",       institution: "Department of Frontier Basic Research, Shanghai Artificial Intelligence Laboratory, Shanghai, China" },
    { period: "2019.10 \u2013 2020.01", role: "Research Intern",       institution: "Materials Data Platform Center, National Institute for Materials Science (NIMS), Tsukuba, Japan" },
  ],

  // ── Key Research Contributions ───────────────────────────────────────────
  keyResearch: [
    {
      badge:   "arXiv: 2610.32678",
      image:   "images/materiaviva.png",
      title:   "Probing the limits of materials design via a comprehensive crystal database of 14.6 million structures with 140 properties",
      url:     "https://arxiv.org/abs/2610.32678",
      authors: "<strong>Zhilong Song</strong>, Zijun Pang, Lixue Cheng",
      abstract: "Forward screening and inverse design drive materials discovery, yet their limits remain unquantified because records of known crystal structures and properties are fragmented across databases. Consequently, forward screening leaves known crystals underexplored for new functions, whereas generative and autonomous discovery has repeatedly reported known phases or close variants as new materials. Here we match structures across 55 databases to assemble MateriaViva, a unified database of 14.6 million distinct crystals and over one billion property values. To provide the missing properties of every structure, a task we term property completion, we develop an equivariant Crystal Graph Transformer Network with state-of-the-art accuracy on nine benchmark tasks and apply 140 property-prediction models across the database. These predictions reveal the underestimated potential of forward screening, identifying tens of thousands of high-performance candidates among previously synthesized or computationally studied materials that lack recorded target-property values. Conversely, comparison with MateriaViva shows that the novelty of inverse design has been overestimated, as 55–100% of inverse-designed structures are not new. Under equal density functional theory verification budgets for bulk-modulus design, inverse design yields a higher fraction of qualifying candidates, whereas forward screening reaches the higher bulk modulus. MateriaViva thus provides a comprehensive reference for probing the limits of both paradigms, revealing unrecognized performance in known crystals and directing inverse design beyond reported structures.",
    },
    {
      badge:   "arXiv: 2609.01209 · Nat. Comput. Sci. (under review)",
      image:   "images/pris.png",
      title:   "Autonomous discovery of new structure-plausibility laws for explainable and rapid crystal diagnosis and screening",
      url:     "https://arxiv.org/abs/2609.01209",
      authors: "<strong>Zhilong Song</strong>, Heung Law, Lixue Cheng",
      abstract: "Crystal generators and tool-using agents propose structures faster than density functional theory (DFT) energy and phonon calculations or experiments can assess them. Deciding which candidates merit expensive assessment is therefore the bottleneck, yet most screens test little beyond atomic overlap and give no chemical reason for failure. Here, our agents generate, test and actively refute two million candidate laws, leaving eight Plausibility Rules for Inorganic Structures (PRIS). These laws encode five mechanisms: short-range repulsion, ionic contact and packing, electrostatic balance, bond-valence conservation and crystallographic site complexity. Experimental structures satisfy our law sets at 82–99%, but satisfy Pauling's rules 2–5 together at only 6.5%. The strictest set detects 87.9% of damaged crystal structures, whereas distance cutoffs detect only 1.6–3.2%. PRIS plausibility is linearly correlated with synthesizability, so the PRIS-derived synthesis score (PSS) explainably screens 83.7% of hard-to-synthesize structures while retaining 80.7% of experimental structures. In a property-conditioned inverse-design run, PRIS and PSS can reduce the DFT validation queue by up to 67.3% and keep 99.2% of the candidates whose DFT-validated bulk moduli reach the design target. Beyond screening, PRIS explains why GNoME remains enriched in rare low-symmetry structures and reveals how wrong-element assignments in falsified crystal reports hide behind plausible coordinates. PRIS moves screening from a pass-or-fail verdict to a chemical reason for failure, showing that autonomous agents can discover, by active refutation, physicochemical laws that guide calculations and experiments.",
    },
    {
      badge:   "arXiv: 2606.05050 · Nat. Commun. (under review)",
      image:   "images/catdt.png",
      title:   "Autonomous heterogeneous catalyst discovery with a self-evolving multi-agent digital twin",
      url:     "https://arxiv.org/abs/2606.05050",
      authors: "<strong>Zhilong Song</strong>, Zongmin Zhang, Lixue Cheng",
      abstract: "Theoretical catalysis promises rapid catalyst discovery, yet machine-learning predictions often deviate from experiment and stay confined to narrow material families for lack of a faithful, condition-aware simulator. We present CatDT (Catalysis Digital Twin), a self-evolving multi-agent system that builds an autonomous digital twin of a working catalyst. From a bulk crystal and a natural-language reaction description, eight agents and 27 tools predict facets, reconstruct surfaces, rank pathways, locate transition states, and compute kinetics in 5–30 min on one GPU. Two innovations are decisive. UniMech builds and prunes the reaction network for any reaction on any surface, finding dominant pathways at over 10³× lower cost than exhaustive enumeration. A memory-augmented reinforcement loop then automates barrier calculation, learning from each NEB success and failure to lift its success rate from 41% to 84% across 600 surfaces. Across seven benchmarks every prediction lies within 0.5–2 times experiment over four orders of magnitude. Deployed as a design engine, CatDT proposes non-precious propane-dehydrogenation catalysts that rival the platinum benchmark, including a Ni@ZrO₂ overlayer at a simulated propylene turnover frequency of 1.63 s⁻¹ and ~100% selectivity. CatDT thus demonstrates that scientific reliability comes not from raw model capability but from the engineered harness around it: deterministic tools, persistent memory, and verified self-improvement.",
    },
    {
      badge:   "Nat. Commun. 16, 1, 6530 (2025)",
      image:   "images/csllm.png",
      title:   "Accurate prediction of synthesizability and precursors of 3D crystal structures via large language models",
      url:     "https://www.nature.com/articles/s41467-025-61778-y",
      authors: "<strong>Zhilong Song</strong>, Shuaihua Lu, Minggang Ju, Qionghua Zhou, Jinlan Wang",
      abstract: "Accessing the synthesizability of crystal structures is crucial for transforming theoretical materials into real-world applications. Nevertheless, there is a significant gap between actual synthesizability and thermodynamic or kinetic stability commonly used to screen synthesizable structures. Herein, we develop the Crystal Synthesis Large Language Models (CSLLM) framework, which utilizes three specialized LLMs to predict the synthesizability of arbitrary 3D crystal structures, possible synthetic methods, and suitable precursors, respectively. We construct a comprehensive dataset including synthesizable/non-synthesizable crystal structures and develop an efficient text representation for crystal structures to fine-tune LLMs. Our Synthesizability LLM achieves state-of-the-art accuracy (98.6%), significantly outperforming traditional synthesizability screening based on thermodynamic and kinetic stability. Its outstanding generalization ability is further demonstrated in experimental structures with complexity considerably exceeding that of the training data. Furthermore, both the Method and Precursor LLMs exceed 90% accuracy in classifying possible synthetic methods and identifying solid-state synthetic precursors for common binary and ternary compounds, respectively. Leveraging CSLLM, tens of thousands of synthesizable theoretical structures are successfully identified, with their 23 key properties predicted using accurate graph neural network models.",
    },
    {
      badge:   "Nat. Commun. 16, 1, 1053 (2025)",
      image:   "images/bsa.png",
      title:   "Inverse design of promising electrocatalysts for CO\u2082 reduction via generative models and bird swarm algorithm",
      url:     "https://www.nature.com/articles/s41467-024-55613-z",
      authors: "<strong>Zhilong Song</strong>, Linfeng Fan, Shuaihua Lu, Chongyi Ling, Qionghua Zhou, Jinlan Wang",
      abstract: "Directly generating material structures with optimal properties is a long-standing goal in material design. Traditional generative models often struggle to efficiently explore the global chemical space, limiting their utility to localized space. Here, we present a framework named Material Generation with Efficient Global Chemical Space Search (MAGECS) that addresses this challenge by integrating the bird swarm algorithm and supervised graph neural networks, enabling effective navigation of generative models in the immense chemical space towards materials with target properties. Applied to the design of alloy electrocatalysts for CO\u2082 reduction (CO\u2082RR), MAGECS generates over 250,000 structures, achieving a 2.5-fold increase in high-activity structures (35%) compared to random generation. Five predicted alloys\u2014 CuAl, AlPd, Sn\u2082Pd\u2085, Sn\u2089Pd\u2087, and CuAlSe\u2082 are synthesized and characterized, with two showing around 90% Faraday efficiency for CO\u2082RR. This work highlights the potential of MAGECS to revolutionize functional material development, paving the way for fully automated, artificial intelligence-driven material design.",
    },
    {
      badge:   "arXiv: 2507.19307 · J. Am. Chem. Soc. (under review)",
      image:   "images/scgen.png",
      title:   "Physics-grounded generative design of inherently stable, novel and controllable crystal structures",
      url:     "https://arxiv.org/abs/2507.19307",
      authors: "<strong>Zhilong Song</strong>, Qionghua Zhou, Chongyi Ling, Qiang Li, Lixue Cheng, Jinlan Wang",
      abstract: "Generative inverse design is reshaping the discovery of functional crystalline materials. Yet current generative models face challenges in simultaneously achieving stability, novelty, and precise controllability in a single trained model. We address these challenges with a key physical insight: the diversity of crystals is governed by their crystallographic information (CI), namely composition, space group and lattice, whereas only a few stable atomic configurations remain once the CI is fixed. Built on this insight, we introduce SCGEN (stable and controllable crystal structure generation), a physics-grounded generative model with two components. A variational autoencoder samples diverse, physically plausible CI, and a symmetry- and Wyckoff-position-constrained optimizer locates stable atomic positions via universal machine-learning potentials. Benchmarked on roughly two million structures, SCGEN reaches state-of-the-art stability while preserving comparable novelty, and it satisfies any specified composition, space group, lattice or joint constraint with 100% success and no task-specific retraining. Applied to photocatalytic water splitting, property-guided optimization with SCGEN generates 200,000 candidate structures and identifies the top 22 stable, active and synthesizable photocatalysts. By decoupling CI generation from coordinate optimization, SCGEN establishes a physics-grounded inverse-design paradigm that yields synthesis-ready crystals on demand, rather than structures requiring post hoc repair, relaxation, or retraining.",
    },
    {
      badge:   "Sci. Bull. (accepted) · arXiv: 2503.06512",
      image:   "images/formulaagent.png",
      title:   "FormulaAgent: A Model-Agnostic Self-Optimizing Agent for Autonomous Scientific Formula Discovery",
      url:     "https://arxiv.org/abs/2503.06512",
      authors: "<strong>Zhilong Song</strong>, Qionghua Zhou, Chunjin Ren, Zhipeng Cao, Minggang Ju, Xiuyun Zhang, Chongyi Ling, Jinlan Wang",
      abstract: "Large Language Models (LLMs) have emerged as powerful tools for knowledge integration and prediction across diverse scientific disciplines. However, their ability to derive physically grounded formulas remains limited by hallucination and insufficient domain expertise integration. Here, we develop FormulaAgent, a model-agnostic agent that leverages domain knowledge for iterative self-evaluation, accumulating scored formulas as memory to drive self-optimizing discovery of scientific formulas. Ablation studies show that FormulaAgent suppresses hallucination while outperforming conventional symbolic regression in both accuracy and simplicity. We demonstrate broad applicability across 20 material properties spanning both 2D and bulk systems, with R\u00b2 values ranging from 0.72 to 0.96 while preserving full analytical interpretability. Notably, for 2D material synthesizability, the agent uncovers a compact, interpretable formula (S = \u2212HG\u00b7ER + MV + C) achieving 93% predictive accuracy, substantially outperforming thermodynamic stability-based methods (60%). By prioritizing physically informed optimization over purely data-driven fitting, this work establishes a scalable paradigm for automated discovery of compact, transferable, and physically meaningful scientific formulas.",
    },
    {
      badge:   "Acta Phys. Chim. Sin. 42, 100213 (2026)",
      image:   "images/t2mat.png",
      title:   "T2MAT (text-to-materials): A universal agent for generating material structures with goal properties from a single sentence",
      url:     "https://www.sciencedirect.com/science/article/pii/S1000681825001699",
      authors: "<strong>Zhilong Song</strong>, Shuaihua Lu, Qionghua Zhou, Jinlan Wang",
      abstract: "Artificial Intelligence-Generated Content (AIGC)\u2014content autonomously produced by AI systems without human intervention\u2014has significantly boosted efficiency across various fields. However, AIGC in material science faces challenges in efficiently discovering novel materials that surpass existing databases, while ensuring the invariance and stability of crystal structures. To address these challenges, we develop T2MAT (text-to-material), an end-to-end agent that transforms user-input text into the inverse design of novel material structures with target properties beyond existing database, enabled by comprehensive exploration of chemical space and fully automated first-principles validation. Furthermore, we propose CGTNet (Crystal Graph Transformer NETwork), a graph neural network specifically designed to capture long-range interactions, which dramatically improves the accuracy and data efficiency of property predictions and thereby strengthens the reliability of inverse design. Through these contributions, T2MAT reduces the reliance on human expertise and accelerates the discovery of high-performance functional materials, paving the way for truly autonomous material design.",
    },
    {
      badge:   "Nat. Commun. 11, 1, 3513 (2020)",
      image:   "images/miut.png",
      title:   "Simple descriptor derived from symbolic regression accelerating the discovery of new perovskite catalysts",
      url:     "http://www.nature.com/articles/s41467-020-17263-9",
      authors: 'Baicheng Weng<sup>#</sup>, <strong>Zhilong Song<sup>#</sup></strong>, Rilong Zhu, Qingyu Yan, Qingde Sun, Corey G Grice, Yanfa Yan, Wan-Jian Yin',
      abstract: "Symbolic regression (SR) is an approach of interpretable machine learning for building mathematical formulas that best fit certain datasets. In this work, SR is used to guide the design of new oxide perovskite catalysts with improved oxygen evolution reaction (OER) activities. A simple descriptor, \u03bc/t, where \u03bc and t are the octahedral and tolerance factors, respectively, is identified, which accelerates the discovery of a series of new oxide perovskite catalysts with improved OER activity. We successfully synthesise five new oxide perovskites and characterise their OER activities. Remarkably, four of them are among the oxide perovskite catalysts with the highest intrinsic activities. Our results demonstrate the potential of SR for accelerating the data-driven design and discovery of new materials with improved properties.",
    },
    {
      badge:   "Mater. Horiz. 10, 5, 1651-1660 (2023)",
      image:   "images/mtsr.png",
      title:   "Distilling universal activity descriptors for perovskite catalysts from multiple data sources via multi-task symbolic regression",
      url:     "https://pubs.rsc.org/en/content/articlehtml/2023/mh/d3mh00157a",
      authors: "<strong>Zhilong Song</strong>, Xiao Wang, Fangting Liu, Qionghua Zhou, Wan-Jian Yin, Hao Wu, Weiqiao Deng, Jinlan Wang",
      abstract: "Developing activity descriptors via data-driven machine learning (ML) methods can speed up the design of highly active and low-cost electrocatalysts. Despite the fact that a large amount of activity data for electrocatalysts is stored in the literature, data from different publications are not comparable due to different experimental or computational conditions. In this work, an interpretable ML method, multi-task symbolic regression, was adopted to learn from data in multiple experiments. A universal activity descriptor to evaluate the oxygen evolution reaction (OER) performance of oxide perovskites free of calculations or experiments was constructed and reached high accuracy and generalization ability. Utilizing this descriptor with Bayesian-optimized parameters, a series of compelling double perovskites with excellent OER activity were predicted and further evaluated using first-principles calculations. Finally, the two ML-predicted nickel-based perovskites with the best OER activity were successfully synthesized and characterized experimentally. This work opens a new way to extend machine-learning material design by utilizing multiple data sources.",
    },
    {
      badge:   "J. Phys. Chem. Lett. 14, 14, 3594-3601 (2023)",
      image:   "images/mcts.png",
      title:   "Adaptive Design of Alloys for CO\u2082 Activation and Methanation via Reinforcement Learning Monte Carlo Tree Search Algorithm",
      url:     "https://pubs.acs.org/doi/abs/10.1021/acs.jpclett.3c00242",
      authors: "<strong>Zhilong Song</strong>, Qionghua Zhou, Shuaihua Lu, Sae Dieb, Chongyi Ling, Jinlan Wang",
      abstract: "Data-driven machine learning (ML) has earned remarkable achievements in accelerating materials design, while it heavily relies on high-quality data acquisition. In this work, we develop an adaptive design framework for searching for optimal materials starting from zero data and with as few DFT calculations as possible. This framework integrates automatic density functional theory (DFT) calculations with an improved Monte Carlo tree search via reinforcement learning algorithm (MCTS-PG). As a successful example, we apply it to rapidly identify the desired alloy catalysts for CO\u2082 activation and methanation within 200 MCTS-PG steps. To this end, seven alloy surfaces with high theoretical activity and selectivity for CO\u2082 methanation are screened out and further validated by comprehensive free energy calculations. Our adaptive design framework enables the fast computational exploration of materials with desired properties via minimal DFT calculations.",
    },
  ],

  // ── Publications (full list, grouped) ────────────────────────────────────
  publications: {
    firstAuthor: [
      {
        num: 1, year: 2025,
        text: '<strong>Z. Song</strong>, S. Lu, M. Ju, et al. "Accurate prediction of synthesizability and precursors of 3D crystal structures via large language models."',
        venue: "Nature Communications",
        venueDetail: "2025, 16(1): 6530",
        url: "https://www.nature.com/articles/s41467-025-61778-y",
      },
      {
        num: 2, year: 2025,
        text: '<strong>Z. Song</strong>, L. Fan, S. Lu, et al. "Inverse design of promising alloys for electrocatalytic CO\u2082 reduction via generative graph neural networks combined with bird swarm algorithm."',
        venue: "Nature Communications",
        venueDetail: "2025, 16(1): 1053",
        url: "https://www.nature.com/articles/s41467-024-55613-z",
      },
      {
        num: 3, year: 2023,
        text: '<strong>Z. Song</strong>, X. Wang, F. Liu, et al. "Distilling universal activity descriptors for perovskite catalysts from multiple data sources via multi-task symbolic regression."',
        venue: "Materials Horizons",
        venueDetail: "2023, 10(5): 1651-1660",
        url: "https://pubs.rsc.org/en/content/articlehtml/2023/mh/d3mh00157a",
      },
      {
        num: 4, year: 2023,
        text: '<strong>Z. Song</strong>, Q. Zhou, S. Lu, et al. "Adaptive design of alloys for CO\u2082 activation and methanation via reinforcement learning Monte Carlo tree search algorithm."',
        venue: "The Journal of Physical Chemistry Letters",
        venueDetail: "2023, 14(14): 3594-3601",
        url: "https://pubs.acs.org/doi/abs/10.1021/acs.jpclett.3c00242",
      },
      {
        num: 5, year: 2026,
        text: '<strong>Z. Song</strong>, Q. Zhou, C. Ren, et al. "FormulaAgent: A Model-Agnostic Self-Optimizing Agent for Autonomous Scientific Formula Discovery."',
        venue: "Science Bulletin",
        venueDetail: "2026, accepted",
        url: "https://arxiv.org/abs/2503.06512",
        note: "arXiv:2503.06512",
      },
      {
        num: 6, year: 2026,
        text: '<strong>Z. Song</strong>, Z. Zhang, L. Cheng. "Autonomous heterogeneous catalyst discovery with a self-evolving multi-agent digital twin."',
        venue: "arXiv:2606.05050",
        venueDetail: "2026 (Under review at Nat. Commun.)",
        url: "https://arxiv.org/abs/2606.05050",
      },
      {
        num: 7, year: 2025,
        text: '<strong>Z. Song</strong>, Q. Zhou, C. Ling, et al. "Physics-grounded generative design of inherently stable, novel and controllable crystal structures."',
        venue: "arXiv:2507.19307",
        venueDetail: "2025 (Under review at J. Am. Chem. Soc.)",
        url: "https://arxiv.org/abs/2507.19307",
      },
      {
        num: 8, year: 2026,
        text: '<strong>Z. Song</strong>, H. Law, L. Cheng. "Autonomous discovery of new structure-plausibility laws for explainable and rapid crystal diagnosis and screening."',
        venue: "arXiv:2609.01209",
        venueDetail: "2026 (Under review at Nat. Comput. Sci.)",
        url: "https://arxiv.org/abs/2609.01209",
      },
      {
        num: 9, year: 2026,
        text: '<strong>Z. Song</strong>, Z. Pang, L. Cheng. "Probing the limits of materials design via a comprehensive crystal database of 14.6 million structures with 140 properties."',
        venue: "arXiv:2610.32678",
        venueDetail: "2026",
        url: "https://arxiv.org/abs/2610.32678",
      },
      {
        num: 10, year: 2026,
        text: '<strong>Z. Song</strong>, S. Lu, Q. Zhou, et al. "T2MAT (text-to-materials): A universal agent for generating material structures with goal properties from a single sentence."',
        venue: "Acta Physico-Chimica Sinica",
        venueDetail: "2026, 42(5): 100213",
        url: "https://www.sciencedirect.com/science/article/pii/S1000681825001699",
      },
      {
        num: 11, year: 2020,
        text: '<strong>Z. Song</strong>, X. Chen, F. Meng, et al. "Machine learning in materials design: Algorithm and application."',
        venue: "Chinese Physics B",
        venueDetail: "2020, 29(11): 116103",
        url: "https://iopscience.iop.org/article/10.1088/1674-1056/abc0e3",
      },
    ],
    // Papers on which I am a corresponding author but not the first author.
    correspondingAuthor: [
      {
        num: 12, year: 2026,
        text: 'X. Wu, X. Liu, M. Head-Gordon, L. Cheng<sup>*</sup>, <strong>Z. Song<sup>*</sup></strong>. "Fast reaction energetics and pathway ranking at coupled-cluster accuracy."',
        venue: "arXiv:2612.05372",
        venueDetail: "2026",
        url: "https://arxiv.org/abs/2612.05372",
        note: "Corresponding authors",
      },
      {
        num: 13, year: 2026,
        text: 'H. Ting, <strong>Z. Song<sup>*</sup></strong>, L. Cheng<sup>*</sup>. "Semantic decision models fused with crystal graphs for materials property prediction."',
        venue: "arXiv:2612.11173",
        venueDetail: "2026",
        url: "https://arxiv.org/abs/2612.11173",
        note: "Corresponding authors",
      },
    ],
    coFirstAuthor: [
      {
        num: 14, year: 2020,
        text: 'B. Weng<sup>#</sup>, <strong>Z. Song<sup>#</sup></strong>, R. Zhu, et al. "Simple descriptor derived from symbolic regression accelerating the discovery of new perovskite catalysts."',
        venue: "Nature Communications",
        venueDetail: "2020, 11(1): 3513",
        url: "http://www.nature.com/articles/s41467-020-17263-9",
        note: "Equal contribution",
      },
      {
        num: 15, year: 2024,
        text: 'M. Wu<sup>#</sup>, <strong>Z. Song<sup>#</sup></strong>, Y. Cui, et al. "Machine learning-assisted design of nitrogen-rich covalent triazine frameworks photocatalysts."',
        venue: "Advanced Functional Materials",
        venueDetail: "2024: 2413453",
        url: "https://onlinelibrary.wiley.com/doi/10.1002/adfm.202413453",
        note: "Equal contribution",
      },
    ],
    coAuthor: [
      {
        num: 16, year: 2026,
        text: 'X. Chen, <strong>Z. Song</strong>, S. Lu, et al. "Continuous discovery of novel 2D materials via dual active learning-driven generative models."',
        venue: "National Science Review",
        venueDetail: "2026: nwag101",
        url: "https://academic.oup.com/nsr/advance-article-abstract/doi/10.1093/nsr/nwag101/8475385",
      },
      {
        num: 17, year: 2020,
        text: 'Y. Su, <strong>Z. Song</strong>, W. Zhu, et al. "Visible-light photocatalytic CO\u2082 reduction using metal-organic framework derived Ni(OH)\u2082 nanocages: a synergy from multiple light reflection, static charge transfer, and oxygen vacancies."',
        venue: "ACS Catalysis",
        venueDetail: "2020, 11(1): 345-354",
        url: "https://pubs.acs.org/doi/10.1021/acscatal.0c04020",
      },
      {
        num: 18, year: 2022,
        text: 'Z. Sun, <strong>Z. Song</strong>, W.J. Yin. "Going beyond the d-band center to describe CO\u2082 activation on single-atom alloys."',
        venue: "Advanced Energy and Sustainability Research",
        venueDetail: "2022, 3(2): 2100152",
        url: "https://onlinelibrary.wiley.com/doi/10.1002/aesr.202100152",
      },
      {
        num: 19, year: 2020,
        text: 'S. Dieb, <strong>Z. Song</strong>, W.J. Yin, et al. "Optimization of depth-graded multilayer structure for x-ray optics using machine learning."',
        venue: "Journal of Applied Physics",
        venueDetail: "2020, 128(7): 074901",
        url: "http://aip.scitation.org/doi/10.1063/5.0012351",
      },
      {
        num: 20, year: 2025,
        text: 'X. Chen, <strong>Z. Song</strong>, S. Lu, et al. "AI-driven materials design: paradigm shift from small data to big data."',
        venue: "SCIENTIA SINICA Chimica",
        venueDetail: "2025, 55(6): 1648-1659",
        url: "https://doi.org/10.1360/SSC-2025-0048",
      },
      {
        num: 21, year: 2025,
        text: 'W. Lin, F. Liu, <strong>Z. Song</strong>, et al. "Feature-Extended Descriptor Construction for Prediction of Consecutive Elementary Reaction Energies in Methane Oxidation."',
        venue: "Chemistry of Materials",
        venueDetail: "2025, 37(12): 4499\u20134510",
        url: "https://pubs.acs.org/doi/abs/10.1021/acs.chemmater.5c00930",
      },
      {
        num: 22, year: 2022,
        text: 'S. Lu, Q. Zhou, X. Chen, <strong>Z. Song</strong>, et al. "Inverse design with deep generative models: next step in materials discovery."',
        venue: "National Science Review",
        venueDetail: "2022, 9(8): nwac111",
        url: "https://academic.oup.com/nsr/article/doi/10.1093/nsr/nwac111/6605930",
      },
      {
        num: 23, year: 2019,
        text: 'H. Lin, J. Mao, M. Qin, <strong>Z. Song</strong>, et al. "Single-phase alkylammonium cesium lead iodide quasi-2D perovskites for color-tunable and spectrum-stable red LED."',
        venue: "Nanoscale",
        venueDetail: "2019, 11(36): 16907-16918",
        url: "https://xlink.rsc.org/?DOI=C9NR02706H",
      },
      {
        num: 24, year: 2019,
        text: 'H.L. Zhu, H. Lin, <strong>Z. Song</strong>, et al. "Achieving high-quality Sn\u2013Pb perovskite films on complementary metal-oxide-semiconductor-compatible metal/silicon substrates for efficient imaging array."',
        venue: "ACS Nano",
        venueDetail: "2019, 13(10): 11800-11808",
        url: "https://pubs.acs.org/doi/10.1021/acsnano.9b05774",
      },
      {
        num: 25, year: 2024,
        text: 'X. Gao, Y. Wu, Y. Zhang, X. Chen, <strong>Z. Song</strong>, et al. "How the spacer influences the stability of 2D perovskites?."',
        venue: "Small Methods",
        venueDetail: "2024: 2401172",
        url: "https://onlinelibrary.wiley.com/doi/10.1002/smtd.202401172",
      },
      {
        num: 26, year: 2026,
        text: 'R. Guo, C.F. Wang, M. Ju, Y. Wu, P. Liu, Q. Zhou, S. Lu, <strong>Z. Song</strong>, et al. "Accelerating the discovery of synthesizable 2D hybrid double perovskites through human\u2013LLM collaborative descriptor engineering."',
        venue: "ACS Nano",
        venueDetail: "2026, 20(46): 32280-32290",
        url: "https://pubs.acs.org/doi/10.1021/acsnano.6c17755",
      },
    ],
    conference: [
      {
        num: 27, year: 2020,
        text: '<strong>Z. Song</strong>, X. Chen, S. Dieb, et al. "Design of thermodynamically stable perovskites using machine learning."',
        venue: "The 67th JSAP Spring Meeting 2020",
        venueDetail: "The Japan Society of Applied Physics, 2020: 3632-3632",
        url: "https://www.jstage.jst.go.jp/article/jsapmeeting/2020.1/0/2020.1_3632/_article/-char/ja/",
      },
    ],
  },

  // ── Technical Expertise ──────────────────────────────────────────────────
  expertise: [
    {
      category: "Theoretical Foundations",
      items: [
        { label: "Physics & Chemistry", desc: "Strong foundation in solid-state physics, quantum chemistry, density functional theory (DFT), and theoretical catalysis" },
        { label: "Computer Science", desc: "Deep understanding of generative models, graph neural networks (GNNs), autoregressive models, and interpretable machine learning" },
      ],
    },
    {
      category: "Programming",
      items: [
        { label: "Languages", desc: "Python, Bash/Zsh, Julia, MATLAB, and Fortran for scientific computing, workflow automation, and research software development" },
        { label: "Vibe Coding", desc: "Heavy user of Claude Code, Codex, Cursor, and OpenCode for code development" },
      ],
    },
    {
      category: "Machine Learning & Agent System",
      items: [
        { label: "Core Stack", desc: "PyTorch, TensorFlow, and the Github & Hugging Face ecosystem for model development, training, fine-tuning, and deployment" },
        { label: "Generative Modeling", desc: "GAN, VAE, diffusion, flow, and autoregressive models for crystal structure generation" },
        { label: "Agent Development", desc: "Self-evolving multi-agent system construction, zero-parameter agent reinforcement learning fine-tuning, and traditional full-parameter/LoRA/OLoRA LLM fine-tuning" },
        { label: "Interpretable ML", desc: "Symbolic regression and causal machine learning for extracting scientific formulas and mechanistic insights" },
      ],
    },
    {
      category: "Computational Materials Science",
      items: [
        { label: "First-Principles Calculations", desc: "VASP, CP2K, and Quantum ESPRESSO for structure, stability, and property calculations" },
        { label: "Machine Learning Potentials", desc: "GPUMD, DeePMD-kit, and universal machine learning potentials for atomistic simulation and force-field development" },
        { label: "Scientific Tooling", desc: "Pymatgen, ASE, and high-throughput materials workflows for data generation, screening, and analysis" },
        { label: "Research Infrastructure", desc: "Materials database construction, workflow automation, reproducible experiments, and model-serving pipelines" },
      ],
    },
  ],

  // ── Hobbies ──────────────────────────────────────────────────────────────
  hobbies: [
    {
      name: "Driving",
      icon: "car",
      description: `I'm passionate about driving and got my license right after graduating from high school. During my undergraduate years, I completed two long self-driving adventures across China:
<ul>
<li><strong>Summer 2015</strong>: ~5,500 km journey in 15 days, traversing 11 provinces across central and southern China</li>
<li><strong>Summer 2016</strong>: ~9,100 km journey in 23 days, traversing 15 provinces across northern, western, and central China</li>
</ul>
My passion for driving extends to the virtual world - I was once a sim racer with a complete racing simulator setup, including a force feedback steering wheel, shifter, handbrake, and three-pedal system. During high school, I set:
<ul>
<li><strong>7 track world records</strong> in <a href="https://en.wikipedia.org/wiki/Dirt_3" target="_blank">DiRT 3</a></li>
<li><strong>20 track world records</strong> in <a href="https://en.wikipedia.org/wiki/WRC_3:_FIA_World_Rally_Championship" target="_blank">WRC 3</a></li>
</ul>
Throughout my undergraduate years, I enjoyed racing simulators like <a href="https://assettocorsa.gg/" target="_blank">Assetto Corsa</a>, <a href="https://forza.net/" target="_blank">Forza Motorsport</a>, and <a href="https://www.iracing.com/" target="_blank">iRacing</a> for relaxation, took multiple wins and pole positions in their online races, and <strong>retired</strong> from competitive sim racing after starting my master's degree. These experiences have taught me to embrace competition fearlessly - even when facing intense competition and pressure, I maintain 100% confidence and give my all to pursue opportunities, regardless of the outcome.
<br><br>
These days I still take a go-kart out once in a while, but everyday driving on public roads no longer excites me. Performance car or not, in the city or on the highway, pushing hard is unsafe, and after a racing simulator it feels far too slow however you drive. I have become an enthusiast of autonomous driving technology instead, especially Huawei's ADS.`,
    },
    {
      name: "HarmonyOS Development",
      icon: "code",
      description: `I also enjoy building apps for HarmonyOS. I see it as a system well suited to development in the AI era: one codebase runs on PCs, tablets, phones and foldables with no device-specific adaptation. I like porting open-source libraries into HarmonyOS apps and adding the features I want, and sometimes I build apps from scratch.
<br><br>
One example is my HarmonyOS version of Orca. It brings together all the AI agent harnesses on my host machine and lets me call them remotely, and it can share files on the remote host from my phone straight to social platforms or through Huawei Share. With it, I no longer need to carry a laptop when I go out.`,
    },
    {
      name: "Cue Sports",
      icon: "cue",
      description: `I'm an amateur billiards player with a particular fondness for snooker and Chinese eight-ball:
<ul>
<li><strong>Snooker</strong>: Personal best break of 48 points</li>
<li><strong>Chinese Eight-ball</strong>: Occasional table clearances</li>
</ul>
My potting is reasonably reliable, and I can usually read the position: the line the cue ball needs to take, and where to strike it for the right screw or side. Judging the weight of the shot, the force I put into the cue ball, is what lets me down.
<br><br>
During high school and undergraduate years, I played weekly, though this reduced to at most once a month during my master's and Ph.D. studies; I have kept following professional snooker closely throughout. These sports taught me the importance of precision, strategy, and patience - qualities that serve me well in research.`,
    },
    {
      name: "Badminton",
      icon: "badminton",
      description: `I enjoy playing badminton at a recreational level. I can manage basic shots like clears, net drops, and smashes, but I can't do proper footwork and my movement speed is slow. During high school, I played frequently with friends, though this became less regular during my undergraduate years. Throughout my master's and PhD studies, I still play occasionally as a fun way to stay active and take a break from research.`,
    },
  ],
};
