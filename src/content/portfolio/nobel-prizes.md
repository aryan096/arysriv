---
title: Nobel Prizes Digital Publication
description: An interactive digital publication for Development Data Lab's research on access to opportunity among Nobel laureates.
updated: "2026-10-02"
tags:
  - Web Development
  - Data Visualization
  - Research Communication
published: true
liveUrl: https://nobel-prizes.devdatalab.org/
order: 5
category: research
cover: /images/portfolio/nobel-prizes/scatter.webp
coverAlt: A scatterplot of every Nobel Prize in physics, chemistry, medicine and economics from 1901 to 2023, with prize year on the x-axis and the laureate's father's income rank on the y-axis; most points cluster near the top.
coverCaption: The publication opens on its central finding. Every science and economics laureate from 1901–2023 is plotted by their father's income rank, and the explanation unfolds as you scroll.
role: Designed and developed the publication, as a reusable template for future DDL papers.
period: Development Data Lab, 2026
outcome: The digital edition of "Access to Opportunity in the Sciences", supported by the Cosmos Institute.
links:
  - label: Paper (PDF)
    href: https://nobel-prizes.devdatalab.org/paper/nobel_prizes.pdf
---

## The question behind the design

The research asks how much access to opportunity shapes who wins a Nobel Prize. The publication asks a second question: **what should an open scientific paper look like now?** A PDF hides most of what goes into a paper. The data, the robustness checks and the replication code all end up in appendices that hardly anyone opens.

I built the [digital edition](https://nobel-prizes.devdatalab.org/) so readers can:

1. **explore the results dynamically**, switching between measures (national income rank, education rank, global income rank) on the main figures;
2. **dig into any part of the methods** without losing their place;
3. **browse the raw data** in data and occupation explorers;
4. **replicate or remix the analysis** with an AI prompt.

## The decision: keep the appendix beside the text

One of the main changes from a PDF is where supplementary material lives. Numbered tags (A1, A2, …) in the text open the matching robustness check or appendix figure in a side panel next to the paragraph that cites it, rather than at the end of the document. Readers can check a claim right where it's made.

<figure>
	<img src="/images/portfolio/nobel-prizes/results.webp" alt="The Results section of the publication with body text on the left, an interactive Figure 2 with toggles for national income rank, education rank and global income rank, and an 'Additional Information' side panel listing appendix items A2 to A16." loading="lazy" />
	<figcaption>The Results section. Figure 2's measure toggles are in the text, and the appendix panel on the right lists every supplementary result cited on the page.</figcaption>
</figure>

## Built to be reused

DDL wanted this to be the first of many, so I built it as a reusable template for transparent, data-driven research communication across future DDL projects, not as a one-off site. The project was supported by the [Cosmos Institute](https://cosmos-institute.org/).

<!-- TODO(aryan): add one thing you learned or would change about the template. -->
