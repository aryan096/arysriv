---
title: Urban Growth Center
description: Development Data Lab's research platform for comparable data on ~10,000 cities.
updated: "2026-12-15"
tags:
  - Urban Systems
  - Geospatial
  - Data Platform
  - Svelte
published: true
liveUrl: https://cities.devdatalab.org
order: 1
category: research
cover: /images/portfolio/urban-growth-center/dhaka-ddl-vs-ghsl.webp
coverAlt: The boundary explorer for Dhaka. A satellite map shows the compact DDL city boundary in purple inside the much larger GHSL Urban Centre boundary in teal, which stretches south-east to Noakhali. Panels below compare population and area.
coverCaption: "Dhaka in the boundary explorer: the DDL boundary (purple) against the much larger GHSL Urban Centre (teal)."
role: Lead the design and development of the platform, including the city and boundary explorers. Contribute to its data infrastructure.
period: Development Data Lab
outcome: A public platform with comparable indicators for 9,849 cities. It's the foundation for DDL's project in the OpenAI Economic Research Exchange.
links:
  - label: Boundary explorer
    href: https://cities.devdatalab.org/explorer-boundaries
  - label: Boundary methodology
    href: https://cities.devdatalab.org/articles/urban-boundaries-2026
---

Comparing cities starts with deciding where each one ends. Development Data Lab draws its own boundaries from satellite data on population density, night-time lights and built-up area, because administrative lines and global density thresholds give misleading answers in much of the world. The [boundary methodology article](https://cities.devdatalab.org/articles/urban-boundaries-2026) explains how they're drawn and how they compare with the alternatives.

## What I built

The methodology is the work of the DDL team. I lead the design and development of the platform that turns it, and dozens of datasets, into something people can use and check:

- **The boundary explorer.** For any city, it shows the DDL boundary next to the GHSL one, with the layers each is built from and the population and area of each. Anyone can report a city where a boundary looks wrong.
- **The city explorer.** Every indicator is shown with a comparison, against all 9,849 cities or against peers in the same country, because a number like "17,381 people per km²" means little until you can see where it sits.
- **Data infrastructure.** I contribute to the geospatial pipelines in Postgres/PostGIS that bring indicators (air pollution, congestion, population history, built-up area, business regulation) onto one consistent set of city boundaries.

<figure>
	<img src="/images/portfolio/urban-growth-center/explorer.webp" alt="The Urban Growth Center city explorer showing Dhaka's boundary on a satellite map, next to population, urban area and density figures and expandable sections for air pollution, traffic, population, urban form and business environment." loading="lazy" />
	<figcaption>The city explorer. Each figure can be compared against all cities or against peers in the same country.</figcaption>
</figure>

## Where it's going

I'm on DDL's team in the [OpenAI Economic Research Exchange](https://openai.com/economic-research-collaborators/), led by Paul Novosad and Sam Asher. Our project, _Mapping AI adoption and labor market change across 10,000 cities_, builds directly on these boundaries and data.
