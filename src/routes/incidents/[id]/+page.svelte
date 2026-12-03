<script lang="ts">
	import { page } from '$app/state';
	import { opsStore } from '#lib/stores/operations.svelte';
	import { ArrowLeft, CheckCircle2, RotateCcw } from '@lucide/svelte';

	const incidentId = $derived(page.params.id);
	const incident = $derived(opsStore.incidents.find((inc) => inc.id === incidentId) ?? null);
</script>

<svelte:head>
	<title>{incident ? `${incident.id} · VektorOps` : 'Incident Not Found · VektorOps'}</title>
</svelte:head>

<div class="max-w-2xl space-y-6">
	<a
		href="/"
		class="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-3.5 py-2 text-xs font-medium text-ink hover:bg-subtle"
	>
		<ArrowLeft class="h-3.5 w-3.5" />
		<span>Back to Overview</span>
	</a>

	{#if !incident}
		<div class="rounded-xl border border-hairline bg-surface p-8">
			<p class="font-mono text-xs text-ink-muted">{incidentId}</p>
			<h1 class="mt-2 font-display text-xl font-semibold text-ink">Incident Not Found</h1>
			<p class="mt-2 text-sm text-ink-secondary">
				No incident record matches the requested identifier in the current workspace state.
			</p>
		</div>
	{:else}
		<article class="rounded-xl border border-hairline bg-surface p-6">
			<div class="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
				<div class="flex items-center gap-2 text-xs">
					<span class="font-mono font-semibold text-ink">{incident.id}</span>
					<span class="text-ink-muted" aria-hidden="true">·</span>
					<span class="text-ink-secondary">{incident.serviceName}</span>
					<span class="text-ink-muted" aria-hidden="true">·</span>
					<span class="font-mono text-ink-muted">{incident.openedAt}</span>
				</div>

				<span
					class="text-xs font-medium {incident.status === 'Resolved'
						? 'text-nominal'
						: incident.severity === 'High'
							? 'text-critical'
							: 'text-warning'}"
				>
					{incident.status} · {incident.severity} Severity
				</span>
			</div>

			<h1 class="mt-4 font-display text-xl font-semibold text-ink">{incident.title}</h1>
			<p class="mt-3 text-sm leading-relaxed text-ink-secondary">{incident.summary}</p>

			<dl class="mt-6 grid grid-cols-2 gap-4 border-t border-hairline pt-4 text-xs">
				<div>
					<dt class="text-ink-muted">Assigned Responder</dt>
					<dd class="mt-1 font-medium text-ink">{incident.assignee}</dd>
				</div>
				<div>
					<dt class="text-ink-muted">Affected Service ID</dt>
					<dd class="mt-1 font-mono text-ink">{incident.serviceId}</dd>
				</div>
			</dl>

			<div class="mt-6 flex items-center justify-end border-t border-hairline pt-4">
				{#if incident.status === 'Open'}
					<button
						type="button"
						onclick={() => opsStore.resolveIncident(incident.id)}
						class="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
					>
						<CheckCircle2 class="h-3.5 w-3.5" />
						<span>Mark Incident Resolved</span>
					</button>
				{:else}
					<button
						type="button"
						onclick={() => opsStore.reopenIncident(incident.id)}
						class="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle"
					>
						<RotateCcw class="h-3.5 w-3.5" />
						<span>Reopen Incident</span>
					</button>
				{/if}
			</div>
		</article>
	{/if}
</div>
