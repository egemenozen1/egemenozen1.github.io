---
title: "Genomics Study Intelligence"
category: "Research software / bulk RNA-seq"
thesis: "Before a p-value, ask whether the design can answer the question: a confounded comparison gets a blocking finding and no numbers at all."
summary: "A research-use-only workspace for bulk RNA-seq. It validates a count matrix and its sample sheet, checks whether the experimental design can answer the comparison, and only then runs established statistics (PyDESeq2), with quality control, PCA, enrichment and a reproducibility record. Every finding names its evidence and basis. The public demo shows precomputed results of real public studies; nothing is computed in the browser."
year: "2026"
role: "Scientific design, statistics validation and full-stack build, with AI-assisted development"
status: "Public demo with precomputed results · private source"
liveUrl: "https://gsi-demo-55n.pages.dev/"
order: 4
flagship: true
disciplines: ["Genetics & Bioengineering", "Data Analytics", "AI Engineering"]
technologies: ["Python", "PyDESeq2", "SciPy", "FastAPI", "React", "TypeScript", "R (DESeq2, goseq, variancePartition) for cross-checks", "Playwright", "Cloudflare Pages"]
evidence:
  - state: verified
    text: "344 backend tests pass with local R on Windows, including golden regression values and reference comparisons with R DESeq2 1.46.0 (significant-gene Jaccard 0.92 to 1.00 on pasilla, airway and synthetic data, no sign disagreements). The demo's browser journeys pass in Chrome, Firefox and WebKit, desktop and mobile (December 2026)."
  - state: verified
    text: "Pre-registered calibration of the optional mixed model (dream) in simulation: between-subject comparisons fail with 3, 4 and 6 subjects per group, so GSI labels them experimental below 9; a pre-registered check on public macrophage data (Alasoo et al. 2018, 84 donors) confirmed the failure at 4."
  - state: live
    text: "The public demo is a static site on Cloudflare Pages with four precomputed analyses of the public pasilla and airway studies and one synthetic confounded design. No upload, no account, no API key; a strict Content Security Policy."
  - state: by-design
    text: "Invalid designs produce a blocking finding and no differential-expression numbers. Statistics come from established libraries; GSI does not re-implement DESeq2."
  - state: limit
    text: "Research use only, not for clinical or diagnostic decisions. Results are reproducible within one platform; on macOS arm64 PyDESeq2 differs at about 1e-5 and borderline calls can change. An optional AI copilot is off by default and not in the demo; small real-model checks found failures and did not judge usefulness."
  - state: private
    text: "The source and the full workspace (uploads, saved studies, literature evidence, optional R methods) are private and run locally."
cover: "../../assets/work/gsi-de.png"
coverAlt: "Differential-expression stage of the GSI demo on the pasilla study: 530 genes higher and 530 lower in treated than untreated at a false discovery rate of 0.1, a volcano plot and a p-value histogram."
coverCaption: "Pasilla knock-down, differential expression. Precomputed public demo."
---
## The problem

Most RNA-seq tools will compute a fold change for any two groups you give them. If every treated sample was sequenced in one run and every control in another, the numbers still look convincing — but treatment and batch can no longer be separated. Researchers often find this out after the figures are made.

Genomics Study Intelligence is built for wet-lab and bioinformatics researchers who want that answer first: can this design answer the question it asks?

## How it works

1. **Validate** the count matrix and sample sheet: integer counts, matching sample IDs, duplicated or empty libraries.
2. **Assess the design** before any statistics: rank and estimability of the model, confounding of the comparison with technical variables, replication per group, nested or repeated subjects.
3. **Explore** with design-blind variance-stabilised counts: size factors, PCA and which recorded variables line up with each component, sample distances, and a descriptive quality-control view (library sizes, normalisation, clustering, model diagnostics). Nothing is excluded automatically.
4. **Test** with PyDESeq2 (Wald test, likelihood-ratio test for time courses and splines, fold-change shrinkage) only when no blocking finding exists.
5. **Interpret** with Reactome and Gene Ontology over-representation and pre-ranked GSEA, cross-checked against goatools, base R and R fgsea, and a study summary that says what the results do not show.
6. **Record** provenance: input checksums, versions, a reproducibility package and a research report.

![Overview of the pasilla study in the demo: the verdict “Treated vs untreated can be estimated, with 2 caveats”, findings grouped into blocking, limiting and exploratory, and the analysis stages.](../../assets/work/gsi-overview.png)

## Design first

The synthetic example puts every knockout sample in one sequencing run and every wild type in the other. GSI stops there: a blocking finding names the confounding, and no differential-expression table is produced.

![A synthetic confounded design in the demo: “This design cannot answer knockout vs wildtype”, with one blocking finding and differential expression marked not run.](../../assets/work/gsi-blocked.png)

## Exploration and quality control

![PCA of the pasilla samples with the table of recorded variables explained by each principal component: the technical variable “type” lines up with PC2 (η² 0.89).](../../assets/work/gsi-pca.png)

![Descriptive quality control: library sizes differ 2.6-fold, normalised expression is centred, and a per-sample table of reads, detected genes, size factors and closest sample.](../../assets/work/gsi-quality.png)

## Validation

- **Against R.** DESeq2 results are compared with R DESeq2 1.46.0 on the bundled public data; enrichment with goatools, base R and fgsea; the optional length correction with goseq.
- **Against known truth.** Simulation studies with pre-registered criteria for type I error, false discovery rate and interval coverage. Where a method failed them, GSI says so in the result instead of hiding it.
- **Against real data.** Random splits of real donors of a public study (Alasoo et al. 2018) as a null check. An unexpected sex-linked signal in that dataset was investigated and reported as unexplained, not smoothed over.
- **Across platforms.** Windows (full suite with R), Linux x86_64 and macOS arm64 (backend without R). The remaining cross-platform differences are documented.

## Where three fields meet

Genetics & Bioengineering supplies the questions — replication, controls, confounding, what a fold change can mean biologically. Data Analytics supplies the statistics and their validation. AI Engineering shows in how the system is built and governed: an agent-assisted development process with tests as gates, and an optional research copilot designed to cite only the study's own results (off by default, with only small checks on real models so far).

## The demo and the real application

The [public demo](https://gsi-demo-55n.pages.dev/) serves analyses that the unchanged research engine computed in advance; it labels them as precomputed and refuses any configuration that was not precomputed. The full workspace runs locally: your own files, saved studies and comparisons, literature evidence, optional R methods (mixed models, length-corrected GO) and reproducibility packages.

![The demo on a 390 px phone screen: example study and model selection above the result.](../../assets/work/gsi-mobile.png)

## Try it in two minutes

1. **Pasilla**: read the verdict and its two caveats before looking at any p-value.
2. **Confounded design**: the demo refuses to produce a differential-expression table and says why.
3. Back on **Pasilla**: open differential expression, then the provenance record.

## Limits and next steps

Research use only; no clinical claims. Bulk RNA-seq counts only (no alignment, single-cell or proteomics). Mixed models need local R and are labelled experimental below 9 subjects per group. The literature search uses one source (Europe PMC). Next: interviews with researchers on the verdict and finding wording, a screen-reader and colour-contrast audit, and a reproduction on a second machine.
