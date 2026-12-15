---
title: "Honors Thesis: Do Dislikes Shape What We Trust?"
description: An experiment on how YouTube's like/dislike ratio changes credibility judgments of political videos for liberals, moderates and conservatives.
updated: "2026-12-15"
tags:
  - HCI
  - Cognitive Science
  - Experiment Design
  - Political Communication
published: true
order: 5
category: research
cover: /images/portfolio/thesis/survey-with-dislikes.webp
coverAlt: Survey screen showing two mock YouTube listings, a Newsmax video and a John Oliver video, each with view counts and a green and red like/dislike bar, beside a five-point political bias scale.
coverCaption: "The experiment's interface. Participants rated each video's trustworthiness and political bias from the listing alone. Thumbnails are flat colour blocks, so the only cues are the title, channel, views and, in this condition, the like/dislike bar."
role: Sole author. Designed the study, built the survey interface, ran it on MTurk and analysed the data. Advised by Prof. Chen Sun (Computer Science) and Prof. Steven Sloman (Cognitive Science), and mentored by Babak Hemmatian and Aarushi Kalra.
period: 2022 · Brown University
outcome: Honors thesis for the B.S. in Computer Science. Showed that dislike counts measurably shift trust and bias ratings, differently for each political group.
links:
  - label: Read the thesis (PDF)
    href: /documents/srivastava-honors-thesis.pdf
---

> **Note:** This work is not peer reviewed and likely contains errors. It documents work I did during my senior year at Brown.

_Rethinking Low-Level Affordances of Social Media Platforms: The Role of Dislikes in Influencing Credibility Judgments of Political Content on YouTube_

## The question

In 2021 YouTube hid public dislike counts, and with them the green and red ratio bar under every video. The company said it was to protect creators from "dislike attacks", but it offered no evidence about what the change would do to viewers. For years that bar had been one of the few signals people had about whether a video was any good, and for news it also signalled whether *people like me* approved of it.

<figure>
	<img src="/images/portfolio/thesis/dislike-bar.webp" alt="The old YouTube ratio bar: 9,017,298 views, 26,519 likes and 423,640 dislikes, shown as a mostly red bar." loading="lazy" />
	<figcaption>The affordance that disappeared: a view count, plus a ratio bar anyone could read at a glance.</figcaption>
</figure>

I wanted to know whether this small piece of interface does real cognitive work. **Does seeing the like/dislike ratio change how much people trust a political video, and how biased they think it is? Does that differ between liberals, moderates and conservatives?**

## The design decision that mattered

The difficulty was isolating one interface element from everything people already believe about a news source. I built two surveys that were identical except for one thing: whether the dislike count and ratio bar were shown. Each participant saw only one of them. Three factors were fully crossed to pick eight real channels:

| Source | Leaning | Type | Dislike ratio |
| --- | --- | --- | --- |
| Newsmax | Conservative | Mainstream | High |
| Fox News | Conservative | Mainstream | Low |
| Ben Shapiro | Conservative | Independent | High |
| Steven Crowder | Conservative | Independent | Low |
| BBC | Liberal | Mainstream | High |
| CNN | Liberal | Mainstream | Low |
| John Oliver | Liberal | Independent | High |
| Trevor Noah | Liberal | Independent | Low |

Every video was about the same topic, inflation, and used a real title from that channel. That way, differences came from the source and the engagement signals rather than the subject. View counts were varied between about 70K and 1.2M so participants wouldn't guess what was being tested, and likes and dislikes were set to roughly 5% or 25–30% dislikes.

<figure>
	<img src="/images/portfolio/thesis/survey-without-dislikes.webp" alt="The same survey screen without the dislike count: The Daily Show and Ben Shapiro listings show a like count and a plain DISLIKE label." loading="lazy" />
	<figcaption>The control condition. The dislike button is still there, as it is on YouTube today, but the count and ratio bar are gone.</figcaption>
</figure>

## What I found

After filtering out bots and inattentive responses (more on that below), I analysed 143 responses to the survey with dislikes and 154 to the survey without them.

- **People work with the signal.** Participants took significantly longer when dislikes were visible: a mean of 301 seconds against 242. The extra information was being read and weighed, not ignored.
- **The same bar means different things to different people.** For conservatives, a high dislike ratio on a liberal-leaning video lowered trust and raised perceived liberal bias. On a conservative-leaning video it *lowered* perceived conservative bias, consistent with reading heavy disliking as a sign that political opponents were piling on.
- **Liberals** shown dislikes trusted liberal mainstream sources and conservative independent channels less. **Moderates** saw less conservative bias in conservative-leaning videos whether the ratio was high or low.

<figure>
	<img src="/images/portfolio/thesis/trust-heatmap.webp" alt="Heatmap of mean trust ratings by conservatives, liberals and moderates, with and without dislikes, for conservative and liberal leaning videos with high and low dislike ratios." loading="lazy" />
	<figcaption>Mean trust ratings on a scale from −2 (untrustworthy) to 2 (trustworthy). Compare each group's "Dislikes" and "No Dislikes" columns to see where the ratio bar moved judgments.</figcaption>
</figure>

The takeaway is that a ratio bar isn't a neutral quality signal. It interacts with partisan identity, and removing it changes credibility judgments in ways the platform never measured. Different kinds of video probably need different affordances. A dislike ratio is clearly useful on a tutorial or a lecture, but on news it may feed belief echoes.

## What I'd do differently

- **Recruit somewhere other than MTurk.** I collected 250 responses per survey, but bots and inauthentic answers left me with fewer than 300 usable ones across both. A panel with stronger quality controls would have given the subgroup analyses much more statistical power.
- **Use more sources per cell.** With one channel standing in for each combination of factors, "mainstream vs. independent" partly means "CNN vs. John Oliver". Several channels per category would separate the effect of the category from the effect of a particular brand.
- **Get closer to real browsing.** Asking people to rate trust out loud is not the same as the quick, unconscious judgments made while scrolling. A next version would measure behaviour, such as what people click and watch, inside a realistic feed.
