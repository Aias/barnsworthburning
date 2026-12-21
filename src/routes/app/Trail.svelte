<script lang="ts">
	import { classnames } from '#helpers/classnames.js';
	import type { TrailSegment as TrailSegmentData } from '#lib/trail.svelte.js';
	import { setContext } from 'svelte';
	import type { HTMLOlAttributes } from 'svelte/elements';
	import TrailSegment from './TrailSegment.svelte';

	interface TrailProps extends HTMLOlAttributes {
		segments: TrailSegmentData[];
	}
	let { segments, ...restProps }: TrailProps = $props();

	setContext('openRecordIds', () => segments.map((segment) => segment.entityId));
</script>

<ol {...restProps} class={[restProps.class, 'trail']}>
	{#each segments as segment (segment.entityId)}
		<li class={classnames('segment', 'chromatic', segment.color)}>
			<hr class="segment-separator" />
			<div class="segment-contents">
				<TrailSegment {segment} />
			</div>
		</li>
	{/each}
</ol>

<style>
	.trail {
		height: 100%;
		display: flex;
		flex-direction: row;
		flex-wrap: wrap;
	}

	.segment {
		flex: 0 0 auto;
		width: var(--segment-width);
		height: 100%;
		display: flex;
		flex-direction: row;
		background-color: var(--background);
	}

	.segment-contents,
	.segment-separator {
		height: 100%;
	}

	.segment-contents {
		flex: 1;
		padding: 1rem;
		overflow-y: auto;
	}

	.segment-separator {
		position: sticky;
		inset-inline-start: 0;
		inset-block: 0;
		border-inline-end: 1px solid var(--edge);
		border-block: none;
		padding: 0;
		margin: 0;
		width: 0;
		z-index: 1;
	}
</style>
