<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	interface TextInputProps extends HTMLInputAttributes {
		type: 'text' | 'search';
		inline?: boolean;
	}

	let { type, inline = false, value = $bindable(), ...restProps }: TextInputProps = $props();
</script>

<input {type} bind:value {...restProps} class={[restProps.class, { inline }]} />
