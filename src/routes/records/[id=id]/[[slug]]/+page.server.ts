import { getCacheHeaders } from '#helpers/cache.js';
import { recordPath } from '#lib/records.js';
import { getRecordPage } from '#lib/server/records.js';
import { error, redirect } from '@sveltejs/kit';
import type { PageServerLoadEvent } from './$types';

export async function load({ params, setHeaders, url }: PageServerLoadEvent) {
	const recordPage = await getRecordPage(params.id);
	if (!recordPage) error(404, 'Not found.');

	const canonical = recordPath(recordPage.record);
	const requested = params.slug ? `/records/${params.id}/${params.slug}` : `/records/${params.id}`;
	if (requested !== canonical) redirect(301, canonical + url.search);

	setHeaders(getCacheHeaders('entity'));
	return recordPage;
}
