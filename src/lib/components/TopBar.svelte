<script lang="ts">
	import { page } from '$app/state';
	import { opsStore } from '#lib/stores/operations.svelte';
	import { Menu, Plus, RefreshCw } from '@lucide/svelte';

	interface Props {
		onOpenMobile: () => void;
	}

	let { onOpenMobile }: Props = $props();

	const pageLabel = $derived.by(() => {
		const path = page.url.pathname;
		if (path === '/') return 'Overview';
		if (path.startsWith('/analytics')) return 'Analytics';
		if (path.startsWith('/team')) return 'Team';
		if (path.startsWith('/deployments')) return 'Deployments';
		if (path.startsWith('/settings')) return 'Settings';
		if (path.startsWith('/incidents')) return 'Incident Detail';
		return 'Route Missing';
	});
</script>

<header
	class="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-hairline bg-surface px-4 sm:px-8"
>
	<div class="flex min-w-0 items-center gap-3">
		<button
			type="button"
			onclick={onOpenMobile}
			aria-label="Open navigation menu"
			class="rounded-md p-2 text-ink-secondary hover:bg-subtle hover:text-ink lg:hidden"
		>
			<Menu class="h-4 w-4" />
		</button>
		<div class="flex min-w-0 items-center gap-2 text-sm">
			<a href="/" class="text-ink-muted hover:text-ink transition-colors whitespace-nowrap shrink-0">
				Workspace
			</a>
			<span class="text-ink-muted" aria-hidden="true">/</span>
			<span class="truncate font-medium text-ink">{pageLabel}</span>
		</div>
	</div>

	<div class="flex items-center gap-3 shrink-0">
		<button
			type="button"
			onclick={() => opsStore.simulateRefresh()}
			aria-label="Refresh operational data"
			class="inline-flex h-9 items-center gap-2 rounded-lg border border-hairline bg-surface px-3 text-xs font-medium text-ink-secondary transition-colors hover:bg-subtle hover:text-ink whitespace-nowrap shrink-0"
		>
			<RefreshCw class="h-3.5 w-3.5 {opsStore.isLoading ? 'animate-spin' : ''}" />
			<span class="hidden sm:inline">Refresh</span>
		</button>

		<button
			type="button"
			onclick={() => opsStore.openIncidentModal()}
			class="inline-flex h-9 items-center gap-2 rounded-lg bg-accent px-4 text-xs font-medium text-accent-contrast transition-colors hover:bg-accent-hover whitespace-nowrap shrink-0"
		>
			<Plus class="h-3.5 w-3.5" />
			<span>Log Incident</span>
		</button>
	</div>
</header>
