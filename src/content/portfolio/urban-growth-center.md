---
title: Urban Growth Center
description: Development Data Lab's research platform for comparable data on ~10,000 cities in low- and middle-income countries.
updated: "2026-10-02"
tags:
  - Data Platform
  - Geospatial
  - Web Development
  - Svelte
published: true
liveUrl: https://cities.devdatalab.org
order: 1
category: research
cover: /images/portfolio/urban-growth-center/explorer.webp
coverAlt: The Urban Growth Center city explorer showing Dhaka's city boundary outlined on a satellite map, next to population, urban area and density figures and expandable sections for air pollution, traffic, population, urban form and business environment.
coverCaption: The city explorer. Each city's boundary sits beside its indicators, and every figure can be compared against all 9,849 cities or against peers in the same country.
role: Led the design of the platform's data infrastructure, and am the sole designer and developer of the Svelte and TypeScript front end.
period: Development Data Lab (ongoing)
outcome: A public platform with comparable indicators for 9,849 cities, used by DDL's team in the OpenAI Economic Research Exchange.
---

## The problem

Cities are the world's economic engines, but researchers have few ways to compare them, especially in low- and middle-income countries. National statistical agencies there have historically focused on rural areas, so cities are under-measured just as they come to dominate their economies. The [Urban Growth Center](https://cities.devdatalab.org) aims to do for cities what the Penn World Tables did for national accounts: provide one comparable dataset that a generation of research can build on.

## What I built

- **The data layer.** End-to-end geospatial pipelines in Postgres/PostGIS. They take very different sources (air pollution, traffic congestion, population history, built-up area, business regulation) and attach all of them to one consistent set of city boundaries.
- **The front end.** I'm the sole owner and developer of the Svelte and TypeScript interface, which includes the city explorer, the boundary explorer and data access.

## A design choice: no number without a comparison

Saying a city has 17,381 people per km² tells you very little until you know how that compares with other cities. So the explorer treats comparison as the default rather than an extra. Every city profile has a switch at the top to compare it against all cities or against cities in the same country. The map and the profile sit side by side, so you always know which boundary a figure describes, and each can be expanded on its own when one view needs the whole screen.

<figure>
	<img src="/images/portfolio/urban-growth-center/home.webp" alt="The Urban Growth Center landing page: 'Making Cities Work: Research Infrastructure for Cities Around The World', with links to the city boundaries, city explorer and data access." loading="lazy" />
	<figcaption>The landing page frames the platform as research infrastructure and sends people straight to boundaries, the explorer or the raw data.</figcaption>
</figure>

## Where it's going

I'm on DDL's team in the [OpenAI Economic Research Exchange](https://openai.com/economic-research-collaborators/), led by Paul Novosad and Sam Asher. Our project, _Mapping AI adoption and labor market change across 10,000 cities_, builds directly on the Urban Growth Center's city data.

<!-- TODO(aryan): add one or two lines on something you learned or would do differently building the platform. -->
