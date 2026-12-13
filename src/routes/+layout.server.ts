import { getIndexEntries } from '#lib/server/records.js';
import { getThemeFromCookies } from '#lib/theme/server.js';
import type { LayoutServerLoadEvent } from './$types';

export async function load({ cookies }: LayoutServerLoadEvent) {
	const indexEntries = await getIndexEntries();
	const theme = getThemeFromCookies(cookies);

	return {
		indexEntries,
		theme
	};
}
