---
title: Urban Growth Center
description: Development Data Lab's research platform for comparable data on ~10,000 cities, starting from a hard question. Where does a city end?
updated: "2026-12-15"
tags:
  - Urban Systems
  - Geospatial
  - Data Platform
  - Svelte
published: true
liveUrl: https://cities.devdatalab.org
order: 2
category: research
cover: /images/portfolio/urban-growth-center/dhaka-ddl-vs-ghsl.webp
coverAlt: The boundary explorer for Dhaka. A satellite map shows the compact DDL city boundary in purple inside the much larger GHSL Urban Centre boundary in teal, which stretches south-east to Noakhali. Panels below compare population and area.
coverCaption: "Dhaka in the boundary explorer. The DDL boundary (purple) covers 27.5 million people over 1,585 km². The GHSL Urban Centre (teal) covers 37.3 million over 6,611 km², because it merges Dhaka with Cumilla, Noakhali and other towns hours away."
role: Led the design of the platform's data infrastructure (end-to-end geospatial pipelines in Postgres/PostGIS) and am the sole designer and developer of its Svelte/TypeScript front end, including the city explorer and boundary explorer.
period: Development Data Lab
outcome: A public platform with comparable indicators for 9,849 cities. It's the foundation for DDL's project in the OpenAI Economic Research Exchange.
links:
  - label: Boundary explorer
    href: https://cities.devdatalab.org/explorer-boundaries
  - label: Boundary methodology
    href: https://cities.devdatalab.org/articles/urban-boundaries-2026
---

## The question: where does a city end?

To compare cities, you first have to decide what a city is. Official administrative boundaries don't help much. Dhaka's take in farmland and miss dense urban areas that are part of the city in practice, and they mean something different in every country. The standard global alternative, the GHSL Urban Centre Database, uses a fixed population-density threshold. That works in Europe and North America but breaks down where rural areas are themselves densely populated.

| Dhaka | DDL boundary | GHSL Urban Centre |
| --- | --- | --- |
| Population | 27.5 million | 37.3 million |
| Area | 1,585 km² | 6,611 km² |

GHSL's version of Dhaka is four times larger because it merges the city with towns such as Noakhali, which is four hours away by car, along with the dense farmland in between. Any measure averaged over that area (pollution, congestion, density) describes a place nobody lives in.

## How the boundaries are drawn

DDL's boundaries aim to capture the *economic* city: the contiguous built-up area whose residents benefit from being connected to its core. The method combines three satellite-derived signals:

- **population density** (WorldPop), which on its own also picks up dense rural areas;
- **night-time lights** (VIIRS), which can miss unelectrified settlements or pick up isolated industrial sites;
- **built-up area** (GHSL), which picks up scattered construction on the urban fringe.

Each signal alone produces false positives, so a cell counts as urban only when **at least two of the three** agree.

**The trade-off.** A single global threshold would be simple and fully automatic, but "bright" and "dense" mean different things in Manhattan and in rural Bangladesh. So the population threshold stays at the global standard of 1,500 people/km², while the night-light and built-up thresholds are calibrated country by country, using how bright and built-up each country's densest places are. In a few countries the result was still clearly wrong and the thresholds were tuned by hand. The method gave up being purely algorithmic in exchange for boundaries that match how cities actually work.

## What I built

The methodology is the work of the DDL team. My part was turning it and dozens of datasets into a platform people can use and check:

- **Data pipelines.** End-to-end geospatial pipelines in Postgres/PostGIS that bring indicators (air pollution, congestion, population history, built-up area, business regulation) onto one consistent set of city boundaries.
- **The boundary explorer.** For any city, it shows the DDL boundary next to the GHSL one, with population-density, night-light and built-up overlays and the population and area of each. Each boundary can be inspected against the evidence it's built from, and anyone can report a city where it looks wrong.
- **The city explorer.** Every indicator is shown with a comparison, against all 9,849 cities or against peers in the same country, because a number like "17,381 people per km²" means little until you can see where it sits.

<figure>
	<img src="/images/portfolio/urban-growth-center/explorer.webp" alt="The Urban Growth Center city explorer showing Dhaka's boundary on a satellite map, next to population, urban area and density figures and expandable sections for air pollution, traffic, population, urban form and business environment." loading="lazy" />
	<figcaption>The city explorer. Each figure can be compared against all cities or against peers in the same country.</figcaption>
</figure>

## Limitations

The boundaries are a single snapshot in time. That suits measuring growth, since it separates more people living in a place from a city simply drawing a bigger line, but it can't show how cities sprawl. Not every one of the thousands of cities has been checked by hand, so the boundary explorer doubles as an error-reporting tool, and boundaries can be fixed city by city.

## Where it's going

I'm on DDL's team in the [OpenAI Economic Research Exchange](https://openai.com/economic-research-collaborators/), led by Paul Novosad and Sam Asher. Our project, _Mapping AI adoption and labor market change across 10,000 cities_, builds directly on these boundaries and data.

<!-- TODO(aryan): clarify your own role in the boundary methodology (vs. the platform), and add an early prototype next to the released interface if you have one. -->
