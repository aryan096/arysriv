import type { PageLoad } from './$types';
import { getProjectsByCategory } from '$lib/portfolio';

export const load: PageLoad = () => {
	return getProjectsByCategory();
};
