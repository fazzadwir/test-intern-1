<script lang="ts">
	import { page } from '$app/state';
	import { ArrowLeft, FolderPlus } from '@lucide/svelte';

	const missingPath = $derived(page.url.pathname);

	const suggestedRouteFile = $derived.by(() => {
		if (missingPath === '/deployments') return 'src/routes/deployments/+page.svelte';
		if (missingPath === '/settings') return 'src/routes/settings/+page.svelte';
		if (missingPath.startsWith('/incidents/')) return 'src/routes/incidents/[id]/+page.svelte';
		return `src/routes${missingPath === '/' ? '' : missingPath}/+page.svelte`;
	});
</script>

<svelte:head>
	<title>{page.status} · VektorOps</title>
</svelte:head>

<div class="mx-auto max-w-xl rounded-xl border border-hairline bg-surface p-8">
	<div class="flex items-center gap-3 text-ink-muted">
		<FolderPlus class="h-5 w-5 text-accent" />
		<span class="font-mono text-xs font-medium tabular-nums">
			HTTP {page.status} · {missingPath}
		</span>
	</div>

	<h1 class="mt-4 font-display text-2xl font-semibold text-ink">
		Route Not Implemented Yet
	</h1>

	<p class="mt-2 text-sm leading-relaxed text-ink-secondary">
		Link navigasi menuju <span class="font-mono text-ink">{missingPath}</span> sengaja sudah
		dipasang sebagai bagian dari studi kasus intern, namun file SvelteKit route target belum dibuat.
	</p>

	<div class="mt-6 rounded-lg border border-hairline bg-canvas p-4">
		<p class="text-xs font-medium text-ink-muted">Intern Task — Create SvelteKit Route File</p>
		<p class="mt-1.5 font-mono text-xs text-accent">{suggestedRouteFile}</p>
		<p class="mt-2 text-xs text-ink-secondary">
			Gunakan CSS variables dari <span class="font-mono">src/app.css</span> dan Svelte 5 Runes
			(<span class="font-mono">$state</span> / <span class="font-mono">$derived</span>) saat
			membangun halaman ini.
		</p>
	</div>

	<div class="mt-6 flex items-center gap-3">
		<a
			href="/"
			class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
		>
			<ArrowLeft class="h-3.5 w-3.5" />
			<span>Return to Overview</span>
		</a>
	</div>
</div>
