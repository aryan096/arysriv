---
title: Census District Handbook Archive
description: An online archival and digitization project for Indian Census District Census Handbooks from 1951-2011.
updated: "2026-11-06"
tags:
  - Data Platform
  - Archive
  - Web Development
published: true
liveUrl: https://census.devdatalab.org/district-handbooks-archive/
order: 2
category: research
cover: /images/portfolio/district-handbooks-archive/explore-1951.webp
coverAlt: The archive's Explore view for the 1951 Census, with a list of states on the left and a map of India on the right, coloured by whether each district's handbook is complete, partial or missing.
coverCaption: "Explore view for 1951: 309 districts, 260 with no known gaps, 27 with partial gaps and 22 with no handbook found yet. The map makes the holes in the record as visible as what's there."
role: Co-lead, with Arun Ramesh. The archive grew out of my 1951 Census extraction work, scaled up to every census from 1951 to 2011.
period: Development Data Lab, 2026
outcome: 2 million pages of District Census Handbooks, published by Development Data Lab.
---

<script>
	import Tweet from '$lib/components/Tweet.svelte';
</script>

## Why an archive

District Census Handbooks record the population, literacy, work and amenities of every village and town in India. Extracted and linked, they would make it possible to study how India's villages and towns have changed over six decades. But no complete collection existed, and many books, Parts and Volumes are still missing. Development Data Lab's goal is to extract their tables, harmonise the measures and link places across censuses back to 1951, connecting them to the 1991–2011 data in the [SHRUG](https://www.devdatalab.org/shrug).

The archive is the first step: one place that brings the handbooks from every census together. Arun Ramesh and I lead it at Development Data Lab, with Ayesha Ahmed, Taha Ibrahim Siddiqui, Hari Krishna Vetharenian and Rohit Joseph.

## Designed around the gaps

The archive could have been a plain list of PDFs. Instead it's organised around coverage. For each census year, a map and a state-by-state list show which districts have a complete handbook, which have gaps, and which have none at all. This makes the archive useful in two ways: researchers can see right away what data exists for their region, and anyone holding a missing volume can see that it's needed and [contribute it](https://census.devdatalab.org/district-handbooks-archive/contribute/).

<figure>
	<img src="/images/portfolio/district-handbooks-archive/about.webp" alt="The archive's About page describing three stages: collect the handbooks (in progress), digitise village and town tables, and harmonise and link across censuses (both planned)." loading="lazy" />
	<figcaption>The roadmap on the About page: collect, then digitise, then harmonise and link.</figcaption>
</figure>

## Where it came from

The archive grew out of my work [digitizing the 1951 Census](/portfolio/pc51), where we built an LLM-based pipeline to extract data from 50,000 pages of historical census tables. The archive applies the same approach to 2 million pages.

## Launch

<Tweet url="https://x.com/paulnovosad/status/2119793839032656358" label="View the launch thread by Paul Novosad on X" />
