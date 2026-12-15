---
title: Nobel Prizes Digital Publication
description: An interactive edition of a research paper where readers can change the measures behind a chart, inspect every observation, and replicate the analysis.
updated: "2026-12-15"
tags:
  - Interaction Design
  - Research Communication
  - Data Visualization
published: true
liveUrl: https://nobel-prizes.devdatalab.org/
order: 4
category: research
cover: /images/portfolio/nobel-prizes/scatter.webp
coverAlt: A scatterplot of every Nobel Prize in physics, chemistry, medicine and economics from 1901 to 2023, with prize year on the x-axis and the laureate's father's income rank on the y-axis; most points cluster near the top.
coverCaption: The publication opens on its central finding. Every science and economics laureate from 1901–2023 is plotted by their father's income rank, and the explanation unfolds as you scroll.
role: Designer and developer of the publication. The site credits its design to me. The research is by the paper's authors.
period: Development Data Lab, 2026
outcome: The digital edition of "Access to Opportunity in the Sciences", supported by the Cosmos Institute. It's built as a template for future DDL papers.
links:
  - label: Paper (PDF)
    href: https://nobel-prizes.devdatalab.org/paper/nobel_prizes.pdf
---

## The question behind the design

The paper asks how much family background determines who wins a Nobel Prize. The publication asks a second question: **what should an open scientific paper look like now?** A PDF asks readers to take its tables on trust. The coding decisions, the individual observations and the replication code are all hidden in appendices or not published at all.

I designed the [digital edition](https://nobel-prizes.devdatalab.org/) around three things a skeptical reader wants to do.

## 1. Change the assumptions behind a chart

There's more than one reasonable way to measure a laureate's background. Rather than choosing one, the key results figure lets readers switch the measure (national income rank, education rank, global income rank) and watch the trend redraw. A reader who doubts one measure can check whether the result survives under another.

Robustness checks live beside the text. Numbered tags (A1, A2, …) open the matching appendix figure in a side panel next to the paragraph that cites it, so readers can check a claim where it's made instead of scrolling to an appendix.

<figure>
	<img src="/images/portfolio/nobel-prizes/results.webp" alt="The Results section with body text on the left, an interactive Figure 2 with toggles for national income rank, education rank and global income rank, and an 'Additional Information' side panel listing appendix items A2 to A16." loading="lazy" />
	<figcaption>Figure 2's measure toggles sit in the text, and every appendix result cited on the page is one click away in the side panel.</figcaption>
</figure>

## 2. Inspect individual observations, and disagree with them

The whole analysis rests on one hand-coded field: each laureate's father's occupation. The Raw Data Explorer shows all 735 laureates next to an independent replication of that coding by Gemini with grounded web search, and every row expands to show the model's sources and reasoning.

Take Lord Rayleigh (Physics, 1904). The researchers recorded his father's occupation as **Baron**, and Gemini says **Farmer**. Expand the row and you can see why: the sources describe a landowner who managed a large estate, and the model picked the occupation stated most explicitly. Neither answer is simply wrong. It's a judgment call, and the interface shows the disagreement instead of hiding it.

<figure>
	<img src="/images/portfolio/nobel-prizes/raw-data-rayleigh.webp" alt="The Raw Data Explorer with Lord Rayleigh's row expanded: father's occupation is Baron in the researchers' coding and Farmer in Gemini's, with nine linked sources and a paragraph of occupation reasoning." loading="lazy" />
	<figcaption>Disagreement as a feature. The human coding and the model's coding sit side by side, with the model's sources and reasoning one click away.</figcaption>
</figure>

## 3. Replicate or extend it

The data, an occupation explorer, extended results and a "replicate or remix with AI" guide are linked from every page, along with the referee comments and the authors' responses. The paper's review history is part of the publication, not hidden behind it.

## Built to be reused

DDL wanted this to be the first of many such publications, so I built it as a reusable template for transparent, data-driven research communication rather than a one-off site. The project was supported by the [Cosmos Institute](https://cosmos-institute.org/).

<!-- TODO(aryan): add one design decision in your own words — e.g. how you made these interactions intuitive, or something you tried and dropped — and consider a 45–60s screen recording of the publication here. -->
