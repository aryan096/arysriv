<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	let guide: HTMLDivElement | undefined = $state();

	function externalHref(href: string) {
		return { href };
	}

	// Up/down arrows move the selection bar like a TV menu, across both sections
	function handleKeydown(event: KeyboardEvent) {
		if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
		const links = Array.from(guide?.querySelectorAll<HTMLAnchorElement>('[data-entry]') ?? []);
		const current = links.findIndex((link) =>
			link.closest('[data-item]')?.contains(document.activeElement)
		);
		if (current === -1) return;
		event.preventDefault();
		const next = event.key === 'ArrowDown' ? current + 1 : current - 1;
		links[(next + links.length) % links.length].focus();
	}
</script>

<svelte:head>
	<title>Portfolio | Aryan Srivastava</title>
	<meta
		name="description"
		content="Selected research, data platforms and creative experiments by Aryan Srivastava."
	/>
	<meta property="og:title" content="Portfolio | Aryan Srivastava" />
	<meta
		property="og:description"
		content="Selected research, data platforms and creative experiments by Aryan Srivastava."
	/>
</svelte:head>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="guide" bind:this={guide} onkeydown={handleKeydown}>
	<header class="guide-header">
		<p class="byline">Aryan Srivastava</p>
		<h1>Portfolio</h1>
		<p class="intro">
			I study how digital systems shape what people know and trust, and I build the infrastructure
			and interfaces that let people produce and question evidence.
		</p>
		<p class="intro secondary">
			That runs from an <a href={resolve('/portfolio/youtube-dislikes-thesis')}>experiment on YouTube's dislike button</a>,
			to open data on <a href={resolve('/portfolio/panchayat')}>village elections</a>,
			<a href={resolve('/portfolio/urban-growth-center')}>10,000 cities</a> and
			<a href={resolve('/portfolio/pc51')}>India's historical census</a>, to
			<a href={resolve('/portfolio/nobel-prizes')}>a research paper readers can interrogate</a>.
			I'm a data scientist at Development Data Lab.
		</p>
		<div class="header-actions">
			<a class="resume-link" href={asset('/documents/resume.pdf')} target="_blank" rel="noopener noreferrer"
				>Resume <span aria-hidden="true">↗</span></a
			>
			<nav class="jump" aria-label="Sections">
				<a href="#research">Research &amp; data</a>
				<span aria-hidden="true">/</span>
				<a href="#experiments">Creative experiments</a>
			</nav>
		</div>
	</header>

	<section id="research" aria-labelledby="research-title">
		<h2 class="section-title" id="research-title">
			<span class="section-index" aria-hidden="true">01</span> Research &amp; data platforms
		</h2>

		<ol class="listings">
			{#each data.research as project (project.slug)}
				<li class="listing" data-item>
					<div class="thumb" aria-hidden="true">
						{#if project.cover}
							<img src={project.cover} alt="" loading="lazy" decoding="async" />
						{:else}
							<span class="no-signal">NO SIGNAL</span>
						{/if}
					</div>

					<div class="listing-body">
						<h3 class="listing-title">
							<a href={resolve(`/portfolio/${project.slug}`)} data-entry>{project.title}</a>
						</h3>
						<p class="listing-description">{project.description}</p>
						{#if project.role}
							<p class="listing-role"><span>Role</span> {project.role}</p>
						{/if}
						{#if project.tags && project.tags.length > 0}
							<ul class="tags" aria-label="Tags">
								{#each project.tags as tag (tag)}
									<li>{tag}</li>
								{/each}
							</ul>
						{/if}
					</div>

					<div class="actions">
						<a
							href={resolve(`/portfolio/${project.slug}`)}
							class="action case-study"
							tabindex="-1"
							aria-hidden="true"
						>
							Case study <span aria-hidden="true">▶</span>
						</a>
						{#if project.liveUrl}
							<a
								{...externalHref(project.liveUrl)}
								class="action live"
								target="_blank"
								rel="external noopener noreferrer"
								aria-label={`Live site: ${project.title} (opens in a new tab)`}
							>
								<span class="live-dot" aria-hidden="true"></span>
								Live site
							</a>
						{/if}
					</div>
				</li>
			{/each}
		</ol>
	</section>

	{#if data.creative.length > 0}
		<section id="experiments" class="experiments" aria-labelledby="experiments-title">
			<h2 class="section-title" id="experiments-title">
				<span class="section-index" aria-hidden="true">02</span> Creative experiments
			</h2>
			<p class="section-note">
				Things I build to explore an idea: simulations, procedural tools and games.
			</p>

			<ul class="cards">
				{#each data.creative as project, i (project.slug)}
					<li class="card" data-item>
						<div class="card-screen">
							{#if project.cover}
								<img
									src={project.cover}
									alt={project.coverAlt ?? `Screenshot of ${project.title}`}
									loading="lazy"
									decoding="async"
								/>
							{/if}
							<span class="card-tag" aria-hidden="true">EXP {String(i + 1).padStart(2, '0')}</span>
						</div>

						<div class="card-body">
							<h3 class="card-title">
								<a href={resolve(`/portfolio/${project.slug}`)} data-entry>{project.title}</a>
							</h3>
							<p class="card-description">{project.description}</p>
							{#if project.tags && project.tags.length > 0}
								<ul class="card-tags" aria-label="Tags">
									{#each project.tags as tag (tag)}
										<li>{tag}</li>
									{/each}
								</ul>
							{/if}
						</div>

						<div class="card-actions">
							{#if project.liveUrl}
								<a
									{...externalHref(project.liveUrl)}
									class="card-button primary"
									target="_blank"
									rel="external noopener noreferrer"
									aria-label={`Try ${project.title} (opens in a new tab)`}
								>
									▶ Try it
								</a>
							{/if}
							<a
								href={resolve(`/portfolio/${project.slug}`)}
								class="card-button"
								tabindex="-1"
								aria-hidden="true">Notes</a
							>
						</div>
					</li>
				{/each}
			</ul>
		</section>
	{/if}
</div>

<style>
	/* ---------- Header ---------- */

	.guide-header {
		margin-bottom: 2.5rem;
	}

	.byline {
		margin: 0 0 0.4rem;
		font-size: 0.8rem;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--color-text-muted);
	}

	.guide-header h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(3rem, 8vw, 4.5rem);
		line-height: 0.85;
		color: var(--color-accent-bright);
		text-shadow:
			0 0 12px color-mix(in srgb, var(--color-accent-bright) 55%, transparent),
			3px 3px 0 #2a2721;
	}

	.intro {
		margin: 1rem 0 0;
		max-width: 62ch;
		line-height: 1.7;
		color: var(--color-text);
	}

	.intro.secondary {
		margin-top: 0.6rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	.intro.secondary a {
		color: var(--color-text);
		text-shadow: none;
	}

	.header-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 1rem 1.5rem;
		margin-top: 1.4rem;
	}

	.resume-link {
		display: inline-block;
		padding: 0.05rem 0.7rem 0.1rem;
		border: 2px solid var(--color-accent-bright);
		box-shadow: 3px 3px 0 var(--color-accent-muted);
		font-family: var(--font-display);
		font-size: 1.2rem;
		letter-spacing: 1px;
		text-transform: uppercase;
		color: var(--color-accent-bright);
		text-decoration: none;
		text-shadow: none;
	}

	.resume-link:hover,
	.resume-link:focus-visible {
		background: var(--color-accent-bright);
		color: var(--color-bg);
	}

	.jump {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.6rem;
		white-space: nowrap;
		font-size: 0.8rem;
		color: var(--color-accent-muted);
	}

	.jump a {
		color: var(--color-text-muted);
		text-shadow: none;
		text-decoration-color: var(--color-accent-muted);
	}

	.jump a:hover {
		color: var(--color-accent-bright);
	}

	/* ---------- Section titles ---------- */

	section {
		scroll-margin-top: 1rem;
	}

	.section-title {
		display: flex;
		align-items: baseline;
		gap: 0.6rem;
		margin: 0 0 1rem;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: 1.75rem;
		line-height: 1;
		color: var(--color-accent-bright);
	}

	.section-index {
		font-size: 1rem;
		color: var(--color-blue);
		text-shadow: 0 0 6px color-mix(in srgb, var(--color-blue) 60%, transparent);
	}

	.experiments .section-index {
		color: var(--color-amber);
		text-shadow: 0 0 6px color-mix(in srgb, var(--color-amber) 60%, transparent);
	}

	.section-note {
		margin: -0.4rem 0 1.25rem;
		font-size: 0.875rem;
		color: var(--color-text-muted);
	}

	/* ---------- Research rows ---------- */

	.listings {
		list-style: none;
		margin: 0;
		padding: 0;
		border-top: 1px solid color-mix(in srgb, var(--color-accent-muted) 55%, transparent);
	}

	.listing {
		position: relative;
		display: grid;
		grid-template-columns: 9.5rem minmax(0, 1fr) auto;
		gap: 0.5rem 1.25rem;
		align-items: start;
		padding: 1.25rem 0.75rem 1.25rem 1.5rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color-accent-muted) 55%, transparent);
		transition: background-color 0.12s ease;
	}

	/* Selection bar: the row lights up and a cursor slides in */
	.listing::before {
		content: '▶';
		position: absolute;
		left: 0.2rem;
		top: 1.3rem;
		font-size: 0.8rem;
		color: var(--color-blue);
		text-shadow: 0 0 8px var(--color-blue);
		opacity: 0;
		transform: translateX(-6px);
		transition:
			opacity 0.12s ease,
			transform 0.12s ease;
	}

	.listing:hover,
	.listing:focus-within {
		background: color-mix(in srgb, var(--color-accent-muted) 18%, transparent);
	}

	.listing:hover::before,
	.listing:focus-within::before {
		opacity: 1;
		transform: none;
	}

	.thumb {
		aspect-ratio: 16 / 10;
		overflow: hidden;
		border: 1px solid color-mix(in srgb, var(--color-accent-muted) 70%, transparent);
		border-radius: 3px;
		background: var(--color-bg-secondary);
		display: grid;
		place-items: center;
	}

	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top left;
		display: block;
		transition: transform 0.25s ease;
	}

	.listing:hover .thumb img {
		transform: scale(1.04);
	}

	.no-signal {
		font-family: var(--font-display);
		font-size: 0.95rem;
		letter-spacing: 0.1em;
		color: var(--color-accent-muted);
	}

	.listing-body {
		min-width: 0;
	}

	.listing-title {
		margin: 0;
		font-size: 1.05rem;
		font-weight: 600;
		line-height: 1.35;
	}

	.listing-title a {
		color: var(--color-accent-bright);
		text-decoration: none;
		text-shadow: 0 0 2px var(--color-accent-bright);
	}

	.listing-title a:hover {
		background: none;
	}

	.listing-title a:focus-visible {
		outline: none;
	}

	/* Whole row opens the case study */
	.listing-title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.listing:hover .listing-title a,
	.listing:focus-within .listing-title a {
		text-shadow: 0 0 8px var(--color-accent-bright);
	}

	.listing:has(.listing-title a:focus-visible) {
		outline: 2px solid var(--color-blue);
		outline-offset: -2px;
	}

	.listing-description {
		margin: 0.35rem 0 0;
		font-size: 0.875rem;
		line-height: 1.65;
		color: var(--color-text-muted);
		max-width: 60ch;
	}

	.listing-role {
		display: -webkit-box;
		-webkit-box-orient: vertical;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		overflow: hidden;
		margin: 0.45rem 0 0;
		font-size: 0.8rem;
		line-height: 1.55;
		color: var(--color-text);
		max-width: 60ch;
	}

	.listing-role span {
		margin-right: 0.35rem;
		font-size: 0.68rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--color-blue);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0.75rem 0 0;
		padding: 0;
		list-style: none;
	}

	.tags li {
		font-size: 0.7rem;
		padding: 0.1rem 0.45rem;
		border: 1px solid color-mix(in srgb, var(--color-accent-muted) 70%, transparent);
		border-radius: 3px;
		color: color-mix(in srgb, var(--color-accent-bright) 50%, white);
	}

	.actions {
		position: relative;
		z-index: 1;
		display: grid;
		gap: 0.5rem;
		justify-items: stretch;
	}

	.action {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.35rem 0.7rem;
		font-size: 0.75rem;
		font-weight: 600;
		white-space: nowrap;
		color: var(--color-accent-bright);
		text-decoration: none;
		text-shadow: none;
		border: 1px solid var(--color-border);
		border-radius: 4px;
		background: var(--color-bg);
		transition:
			border-color 0.12s ease,
			background-color 0.12s ease,
			transform 0.08s ease;
	}

	.action:active {
		transform: translateY(1px);
	}

	.case-study span {
		font-size: 0.6rem;
	}

	.case-study:hover,
	.listing:hover .case-study {
		color: var(--color-accent-bright);
		border-color: var(--color-blue);
		background: color-mix(in srgb, var(--color-blue) 14%, var(--color-bg));
	}

	.live:hover {
		color: var(--color-accent-bright);
		border-color: var(--color-red);
		background: color-mix(in srgb, var(--color-red) 14%, var(--color-bg));
	}

	.live-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--color-red);
		box-shadow: 0 0 6px var(--color-red);
		animation: on-air 1.6s ease-in-out infinite;
	}

	@keyframes on-air {
		50% {
			opacity: 0.35;
		}
	}

	/* ---------- Creative experiments: cartridge cards ---------- */

	.experiments {
		margin-top: 3.25rem;
	}

	.cards {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 14rem), 1fr));
		gap: 1.25rem;
		margin: 0;
		padding: 0 4px 4px 0;
		list-style: none;
	}

	.card {
		--amber-dim: color-mix(in srgb, var(--color-amber) 45%, #2a2721);
		position: relative;
		display: flex;
		flex-direction: column;
		border: 2px solid var(--amber-dim);
		border-radius: 4px;
		background: var(--color-bg-secondary);
		box-shadow: 4px 4px 0 color-mix(in srgb, var(--color-amber) 22%, transparent);
		transition:
			transform 0.1s steps(2),
			box-shadow 0.1s steps(2),
			border-color 0.12s ease;
	}

	.card:hover,
	.card:focus-within {
		transform: translate(-2px, -2px);
		border-color: var(--color-amber);
		box-shadow: 6px 6px 0 color-mix(in srgb, var(--color-amber) 30%, transparent);
	}

	.card:has(.card-title a:focus-visible) {
		outline: 2px solid var(--color-amber);
		outline-offset: 3px;
	}

	.card-screen {
		position: relative;
		aspect-ratio: 16 / 10;
		overflow: hidden;
		border-bottom: 2px solid var(--amber-dim);
		background: #000;
	}

	.card-screen img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
	}

	/* Faint scanlines so the thumbnail reads as a tiny screen */
	.card-screen::after {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;
		background: repeating-linear-gradient(0deg, rgba(0, 0, 0, 0.16) 0 1px, transparent 1px 3px);
	}

	.card-tag {
		position: absolute;
		top: 0.5rem;
		left: 0.5rem;
		z-index: 1;
		padding: 0 0.4rem;
		font-family: var(--font-display);
		font-size: 0.95rem;
		letter-spacing: 0.08em;
		color: #120d03;
		background: var(--color-amber);
		border-radius: 2px;
	}

	.card-body {
		flex: 1;
		padding: 0.85rem 0.9rem 0;
	}

	.card-title {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: 1.6rem;
		line-height: 1;
	}

	.card-title a {
		color: var(--color-amber);
		text-decoration: none;
		text-shadow: 0 0 6px color-mix(in srgb, var(--color-amber) 50%, transparent);
	}

	.card-title a:hover {
		background: none;
	}

	.card-title a:focus-visible {
		outline: none;
	}

	/* Whole card opens the notes */
	.card-title a::after {
		content: '';
		position: absolute;
		inset: 0;
	}

	.card-description {
		margin: 0.45rem 0 0;
		font-size: 0.8rem;
		line-height: 1.6;
		color: var(--color-text-muted);
	}

	.card-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.3rem 0.6rem;
		margin: 0.6rem 0 0;
		padding: 0;
		list-style: none;
		font-size: 0.68rem;
		color: color-mix(in srgb, var(--color-amber) 55%, var(--color-text-muted));
	}

	.card-tags li::before {
		content: '#';
		opacity: 0.6;
	}

	.card-actions {
		position: relative;
		z-index: 1;
		display: flex;
		gap: 0.5rem;
		padding: 0.85rem 0.9rem 0.9rem;
	}

	.card-button {
		flex: 1;
		padding: 0.3rem 0.5rem;
		text-align: center;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--color-amber);
		text-decoration: none;
		text-shadow: none;
		border: 1px solid var(--amber-dim);
		border-radius: 3px;
	}

	.card-button:hover {
		color: var(--color-amber);
		border-color: var(--color-amber);
		background: color-mix(in srgb, var(--color-amber) 12%, transparent);
	}

	.card-button.primary {
		color: #120d03;
		background: var(--color-amber);
		border-color: var(--color-amber);
	}

	.card-button.primary:hover {
		color: #120d03;
		background: color-mix(in srgb, var(--color-amber) 80%, white);
	}

	@media (prefers-reduced-motion: reduce) {
		.live-dot {
			animation: none;
		}

		.card,
		.thumb img {
			transition: none;
		}
	}

	@media (max-width: 720px) {
		.listing {
			grid-template-columns: 6.5rem minmax(0, 1fr);
			padding: 1rem 0.6rem 1.1rem 1.4rem;
		}

		.listing::before {
			top: 1.05rem;
		}

		.actions {
			grid-column: 1 / -1;
			display: flex;
			flex-wrap: wrap;
		}
	}

	@media (max-width: 480px) {
		.listing {
			grid-template-columns: minmax(0, 1fr);
		}

		.thumb {
			max-width: 100%;
		}

		.action {
			flex: 1;
		}
	}
</style>
