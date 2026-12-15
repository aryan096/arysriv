---
title: Uttar Pradesh Panchayat Elections Data
description: A geolocated, village-level dataset of Gram Panchayat election candidates in India's most populous state, built from scraped election records.
updated: "2026-12-15"
tags:
  - Civic Data
  - Social Science
  - Geospatial
  - Python
published: true
order: 6
category: research
cover: /images/portfolio/panchayat/village-map.webp
coverAlt: A dot map of Uttar Pradesh made of 55,800 points, one for each geocoded gram panchayat, tracing the outline of the state.
coverCaption: Every geocoded gram panchayat in the dataset, drawn from its coordinates in master.csv. The state's outline emerges from the villages alone.
role: Wrote the scrapers for the UP State Election Commission website, matched candidates across the 2015 and 2021 elections, and geocoded the villages. Co-authored with Aarushi Kalra and Saket Tiwari.
period: Brown University, 2021 – 2022
outcome: An open dataset and SocArXiv preprint (4,600+ preprint downloads on OSF) that other researchers have built on. A related paper won Brown's CSA Undergraduate Paper Prize.
links:
  - label: Code and data (GitHub)
    href: https://github.com/aryan096/Uttar-Pradesh-2015-2021-Panchayat-Candidates
  - label: Preprint (SocArXiv)
    href: https://osf.io/preprints/socarxiv/d6w2h_v1
---

## The question

Gram Panchayats, the village councils, are the tier of government closest to most Indians, and many of their seats are reserved for women and for Scheduled Castes and Tribes. Studying who wins these seats, and what changes when they do, requires data that links candidates to the villages they stand in. For Uttar Pradesh, the results existed only as pages on the State Election Commission's website.

As an undergraduate research assistant with Brown's Center for Contemporary South Asia and Department of Economics, I built that dataset.

## What's in it

| | |
| --- | --- |
| Gram panchayats | 56,462 |
| Districts | 75 |
| Elections | 2015 and 2021 |
| Winners (both years) | name, father's or husband's name, caste category, education, gender |
| 2021 runners-up | name and vote share, alongside the winner's vote share |
| Geocoded | 55,800 panchayats with coordinates |

The work ran in three steps: scrape each election's results, match the same gram panchayat across 2015 and 2021, then transliterate the Hindi place names and geocode each village.

## Evidence it was useful: a request I hadn't anticipated

The most telling result came after release. In [issue #2](https://github.com/aryan096/Uttar-Pradesh-2015-2021-Panchayat-Candidates/issues/2), a researcher who was studying incumbency asked for a variable we had dropped: whether each seat was *reserved*. They wanted to see what happens when a gram panchayat switches between an open and a reserved seat, since some incumbents can no longer run. I explained that the 2021 reservation status had been removed during processing because our own project didn't need it, shared the 2021 reservation data so they could merge it in, and asked them to send back the merged file so everyone using the repository could have it.

The dataset was being used for a question we hadn't anticipated, and what we had left out mattered as much as what we had included.

## What I'd do differently

- **Keep every source variable.** Dropping reservation status saved a column and cost another researcher a detour. Keeping raw fields by default would have avoided it.
- **Geocode more carefully.** Villages were geocoded by searching transliterated names, and 55,800 panchayats resolved to only about 32,000 distinct points. Many small villages landed on the nearest town. Matching against an official village directory with census codes would give each village its own location and make the data joinable to other sources.

## Related research

The dataset supported _Hate at Scale: Elections, Leader Identity and Hate Speech in Rural Uttar Pradesh_ (with Aarushi Kalra and Saket Tiwari). It used a regression discontinuity design around the April 2021 village council elections to ask whether engagement with anti-minority content changed where a Muslim candidate narrowly won. My contribution was training multilingual transformer models to detect hate speech in Hindi social media posts. The paper won the [CSA Undergraduate Paper Prize](https://saxena.watson.brown.edu/students/prizes/prize-recipients) from what is now Brown's Saxena Center for Contemporary South Asia. It is a working paper and isn't publicly circulated.
