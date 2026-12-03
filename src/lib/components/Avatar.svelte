<script lang="ts">
	interface Props {
		src: string | null;
		name: string;
		initials: string;
		size?: 'sm' | 'md' | 'lg';
	}

	let { src, name, initials, size = 'md' }: Props = $props();
	let imageFailed = $state(false);

	const sizeClass = $derived(
		size === 'sm' ? 'h-7 w-7 text-[11px]' : size === 'lg' ? 'h-11 w-11 text-sm' : 'h-9 w-9 text-xs'
	);
</script>

{#if src && !imageFailed}
	<img
		{src}
		alt={name}
		referrerpolicy="no-referrer"
		onerror={() => (imageFailed = true)}
		class="{sizeClass} shrink-0 rounded-full border border-hairline object-cover bg-subtle"
	/>
{:else}
	<div
		aria-label={name}
		class="{sizeClass} flex shrink-0 items-center justify-center rounded-full border border-hairline bg-subtle font-medium text-ink-secondary"
	>
		{initials}
	</div>
{/if}
