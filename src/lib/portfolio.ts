export interface ProjectMeta {
	title: string;
	description: string;
	/** Last-updated date (YYYY-MM-DD), shown on the project page */
	updated?: string;
	tags: string[];
	published: boolean;
	/** Pinned projects sort above the rest, regardless of date */
	pinned?: boolean;
	/** Manual rank within the list (lower = higher up); unranked projects fall back to date */
	order?: number;
	liveUrl?: string;
	/** 'creative' projects get their own card grid on the portfolio page */
	category?: 'research' | 'creative';
	/** Hero image shown at the top of the case study and as the listing thumbnail */
	cover?: string;
	coverAlt?: string;
	coverCaption?: string;
	/** One line on what I personally did */
	role?: string;
	/** When the work happened, e.g. "2023 – present" */
	period?: string;
	/** One line of evidence that it worked */
	outcome?: string;
	/** Extra action links shown beside the live site (papers, talks, data) */
	links?: { label: string; href: string }[];
}

export interface Project extends ProjectMeta {
	slug: string;
}

const projectFiles = import.meta.glob<{ metadata: ProjectMeta }>('/src/content/portfolio/*.md', {
	eager: true
});

function slugFromPath(path: string) {
	return path.split('/').pop()?.replace('.md', '') ?? '';
}

function getDateValue(date?: string) {
	if (!date) return Number.NEGATIVE_INFINITY;

	const value = new Date(date).getTime();
	return Number.isNaN(value) ? Number.NEGATIVE_INFINITY : value;
}

export function getProjects(): Project[] {
	return Object.entries(projectFiles)
		.map(([path, file]) => ({ ...file.metadata, slug: slugFromPath(path) }))
		.filter((project) => project.published)
		.sort(
			(a, b) =>
				Number(!!b.pinned) - Number(!!a.pinned) ||
				(a.order ?? Number.POSITIVE_INFINITY) - (b.order ?? Number.POSITIVE_INFINITY) ||
				getDateValue(b.updated) - getDateValue(a.updated)
		);
}

export function getProjectsByCategory() {
	const projects = getProjects();
	return {
		research: projects.filter((project) => project.category !== 'creative'),
		creative: projects.filter((project) => project.category === 'creative')
	};
}

export function getProjectSlugs() {
	return Object.keys(projectFiles).map(slugFromPath);
}

export function formatDate(date: string | undefined) {
	if (!date) return null;

	const value = new Date(`${date}T00:00:00`);
	if (Number.isNaN(value.getTime())) return null;

	return value.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
