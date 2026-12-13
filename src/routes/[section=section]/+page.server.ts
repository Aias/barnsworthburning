import { getCacheHeaders } from '#helpers/cache.js';
import { sectionByPath } from '#lib/records.js';
import { listArtifactCards, listRecordGroups } from '#lib/server/records.js';
import { error } from '@sveltejs/kit';
import type { PageServerLoadEvent } from './$types';

export async function load({ params, setHeaders }: PageServerLoadEvent) {
	const section = sectionByPath(params.section);
	if (!section) error(404, 'Not found.');

	setHeaders(getCacheHeaders('entityList'));

	if (section.type === 'artifact') {
		return { section, cards: await listArtifactCards(), groups: undefined };
	}
	return { section, cards: undefined, groups: await listRecordGroups(section.type) };
}
