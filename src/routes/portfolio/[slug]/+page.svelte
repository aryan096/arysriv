<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { formatDate } from '$lib/portfolio';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const updated = $derived(formatDate(data.meta.updated));

	function externalHref(href: string) {
		return { href };
	}
</script>

<svelte:head>
	<title>{data.meta.title} | Aryan Srivastava</title>
	<meta name="description" content={data.meta.description} />
	<meta property="og:title" content={`${data.meta.title} | Aryan Srivastava`} />
	<meta property="og:description" content={data.meta.description} />
</svelte:head>

<article>
	<div class="topline">
		<a href={resolve('/portfolio')} class="back-link">
			<span aria-hidden="true">◀</span> Portfolio
		</a>
		<p class="byline">
			Aryan Srivastava
			<span aria-hidden="true">·</span>
			<a href={asset('/documents/resume.pdf')} target="_blank" rel="noopener noreferrer">Resume</a>
		</p>
	</div>

	<header class="project-header">
		<h1>{data.meta.title}</h1>
		<p class="summary">{data.meta.description}</p>

		<div class="meta">
			{#if updated}
				<span>Last updated <time datetime={data.meta.updated}>{updated}</time></span>
			{/if}
			{#if data.meta.tags && data.meta.tags.length > 0}
				<ul class="tags" aria-label="Tags">
					{#each data.meta.tags as tag (tag)}
						<li>{tag}</li>
					{/each}
				</ul>
			{/if}
		</div>

		{#if data.meta.role || data.meta.period || data.meta.outcome}
			<dl class="facts">
				{#if data.meta.role}
					<div>
						<dt>My role</dt>
						<dd>{data.meta.role}</dd>
					</div>
				{/if}
				{#if data.meta.period}
					<div>
						<dt>Context</dt>
						<dd>{data.meta.period}</dd>
					</div>
				{/if}
				{#if data.meta.outcome}
					<div>
						<dt>Outcome</dt>
						<dd>{data.meta.outcome}</dd>
					</div>
				{/if}
			</dl>
		{/if}

		{#if data.meta.liveUrl || data.meta.links?.length}
			<div class="header-links">
				{#if data.meta.liveUrl}
					<a
						{...externalHref(data.meta.liveUrl)}
						class="live-link"
						target="_blank"
						rel="external noopener noreferrer"
					>
						<span class="live-dot" aria-hidden="true"></span>
						Open live site
					</a>
				{/if}
				{#each data.meta.links ?? [] as link (link.href)}
					<a
						{...externalHref(link.href)}
						class="live-link secondary"
						target="_blank"
						rel="noopener noreferrer"
					>
						{link.label} <span aria-hidden="true">↗</span>
					</a>
				{/each}
			</div>
		{/if}
	</header>

	{#if data.meta.cover}
		<figure class="cover">
			<img
				src={data.meta.cover}
				alt={data.meta.coverAlt ?? `Screenshot of ${data.meta.title}`}
				decoding="async"
			/>
			{#if data.meta.coverCaption}
				<figcaption>{data.meta.coverCaption}</figcaption>
			{/if}
		</figure>
	{/if}

	<div class="prose prose-invert max-w-none">
		<data.content />
	</div>
</article>

<style>
	.topline {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		align-items: baseline;
		gap: 0.5rem 1rem;
	}

	.byline {
		margin: 0;
		font-size: 0.8rem;
		color: var(--color-text-muted);
	}

	.byline a {
		color: var(--color-text-muted);
		text-shadow: none;
	}

	.byline a:hover {
		color: var(--color-accent-bright);
	}

	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.85rem;
		color: var(--color-text-muted);
		text-decoration: none;
		text-shadow: none;
	}

	.back-link span {
		font-size: 0.7rem;
		transition: transform 0.12s ease;
	}

	.back-link:hover {
		color: var(--color-accent-bright);
		background: none;
	}

	.back-link:hover span {
		transform: translateX(-3px);
	}

	.project-header {
		margin: 1.75rem 0 2rem;
		padding-bottom: 1.75rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color-accent-muted) 55%, transparent);
	}

	h1 {
		margin: 0;
		font-family: var(--font-display);
		font-weight: 400;
		font-size: clamp(2.1rem, 7vw, 3.75rem);
		line-height: 0.95;
		color: var(--color-accent-bright);
		text-shadow:
			0 0 12px color-mix(in srgb, var(--color-accent-bright) 55%, transparent),
			3px 3px 0 #2a2721;
		text-wrap: balance;
	}

	.summary {
		margin: 1rem 0 0;
		max-width: 60ch;
		line-height: 1.7;
		color: var(--color-text);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1rem;
		margin-top: 1.25rem;
		font-size: 0.8rem;
		color: var(--color-text-muted);
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem;
		margin: 0;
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

	.facts {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 12rem), 1fr));
		gap: 0.75rem 1.5rem;
		margin: 1.5rem 0 0;
		padding: 0.9rem 1rem;
		border: 1px solid color-mix(in srgb, var(--color-accent-muted) 60%, transparent);
		border-left: 3px solid var(--color-blue);
		border-radius: 4px;
		background: color-mix(in srgb, var(--color-bg-secondary) 80%, transparent);
	}

	.facts dt {
		font-size: 0.68rem;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--color-blue);
	}

	.facts dd {
		margin: 0.25rem 0 0;
		font-size: 0.85rem;
		line-height: 1.55;
		color: var(--color-text);
	}

	.header-links {
		display: flex;
		flex-wrap: wrap;
		gap: 0.6rem;
		margin-top: 1.5rem;
	}

	.live-link.secondary:hover {
		border-color: var(--color-blue);
		background: color-mix(in srgb, var(--color-blue) 14%, transparent);
	}

	.cover {
		margin: 0 0 2.25rem;
	}

	.cover img {
		display: block;
		width: 100%;
		height: auto;
		border: 1px solid color-mix(in srgb, var(--color-accent-muted) 60%, transparent);
		border-radius: 6px;
	}

	.cover figcaption {
		margin-top: 0.6rem;
		font-size: 0.8rem;
		line-height: 1.55;
		color: var(--color-text-muted);
	}

	.live-link {
		display: inline-flex;
		align-items: center;
		gap: 0.55rem;
		padding: 0.5rem 0.9rem;
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--color-accent-bright);
		text-decoration: none;
		text-shadow: none;
		border: 1px solid var(--color-border);
		border-radius: 4px;
		transition:
			border-color 0.12s ease,
			background-color 0.12s ease,
			transform 0.08s ease;
	}

	.live-link:hover {
		color: var(--color-accent-bright);
		border-color: var(--color-red);
		background: color-mix(in srgb, var(--color-red) 14%, transparent);
	}

	.live-link:active {
		transform: translateY(1px);
	}

	.live-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--color-red);
		box-shadow: 0 0 6px var(--color-red);
	}
</style>
