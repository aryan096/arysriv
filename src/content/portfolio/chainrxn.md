---
title: Chain Rxn
description: A real-time multiplayer strategy game where one well-placed orb can set off a board-wide chain reaction.
updated: "2026-02-03"
tags:
  - Game Design
  - Multiplayer
  - SvelteKit
published: true
liveUrl: https://chainrxn.arysriv.com/
order: 3
category: creative
cover: /images/portfolio/chainrxn/rules.webp
coverAlt: The Chain Rxn start screen with a How to Play panel listing six rules (goal, turns, critical mass, chain reaction, capture and victory) above Create Game and Join Game buttons.
coverCaption: Six rules, one of which (explosions propagate) makes the whole game.
---

[Chain Rxn](https://chainrxn.arysriv.com/) is a multiplayer game built end to end in SvelteKit. Players take turns placing orbs in empty cells or cells of their own colour. Each cell has a critical mass that depends on its position: 2 in a corner, 3 on an edge, 4 everywhere else. When a cell goes over its limit it explodes into its neighbours and converts any opponent orbs it hits. Explosions can trigger further explosions, so a single move can flip the whole board. The last player with orbs on the board wins.

## What I built

I designed and implemented the multiplayer loop, client interactions and real-time state updates. Players create or join a game, choose the grid size and number of players, and play on a shared game state. The project is partly a test of how far SvelteKit can be pushed for real-time, game-like experiences in the browser.
