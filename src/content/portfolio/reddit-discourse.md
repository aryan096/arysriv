---
title: "Anecdotes vs. Generalizations: A Decade of Reddit Discourse"
description: Machine-learning analysis of how people argued about marijuana legalization on Reddit from 2008 to 2019, at the level of individual clauses.
updated: "2026-12-15"
tags:
  - Computational Social Science
  - NLP
  - Cognitive Science
published: true
order: 7
category: research
cover: /images/portfolio/reddit/specific-clauses.webp
coverAlt: A line chart of the monthly proportion of specific clauses in Reddit marijuana discussions, rising from about 0.35 to 0.37 in 2008 to around 0.40 to 0.41 from 2014 onward.
coverCaption: Share of clauses classified as specific rather than generic, by month, from 2008 to 2019. From my clause-level analysis of the corpus.
role: Research assistant in a joint Sloman Lab (Cognitive Science) and Brown AI Lab project. I built clause-level transformer classifiers and ran the clause-level analysis.
period: Brown University, 2021
outcome: A conference paper at the 2021 Research Society on Marijuana meeting and a poster at CogSci 2021, with Babak Hemmatian, Nathaniel Goodman, Jonathan Lee, Carsten Eickhoff and Steven Sloman.
links:
  - label: Paper
    href: https://www.researchgate.net/publication/358932633_Anecdotes_Ushered_in_Marijuana_Legalization_A_Machine_Learning-aided_Big_Data_Analysis_of_Reddit_Discourse_2008-2019
  - label: Analysis code
    href: https://github.com/aryan096/clause-level-analysis
---

## The question

Public opinion on marijuana legalization in the United States shifted dramatically over the 2010s. How did people actually argue about it? In particular, did they persuade with **anecdotes** ("my aunt's pain finally eased after she tried it") or with **generalizations** ("cannabis helps people with chronic pain")? Cognitive science suggests that the two persuade differently, and a decade of Reddit gave us a way to watch them at scale.

_The two example sentences above are illustrations, not quotes from the corpus._

## What I did

The project's corpus covered Reddit discussion of marijuana from 2008 to 2019: more than 300 million words. My part was the linguistic layer:

- **Clause-level classification.** I built transformer classifiers that label individual clauses, for example as *specific* (about particular people and events, the building blocks of anecdotes) or *generic* (claims about kinds of things in general). Working at the clause level matters because a single comment often mixes both, such as a personal story used to support a general claim.
- **Analysis over time.** I tracked how the mix of clause types changed over the decade, overall and by topic, and against inferred attitude and persuasive intent.

## What we found

The share of specific clauses rose from around 35–37% in 2008 to around 40–41% from 2014 onward, a period that overlaps with the first states legalizing recreational use.

## Why it connects to my later work

The project is about *how* people reason in public, not just what they conclude. Working on it with Babak Hemmatian, as part of his doctoral research, is what led me to my [honors thesis](/portfolio/youtube-dislikes-thesis) on how a platform's interface shapes what people trust.

<!-- TODO(aryan): add the CogSci 2021 poster image, one interesting or ambiguous classification from the real data, and verify the findings paragraph against the paper. -->
