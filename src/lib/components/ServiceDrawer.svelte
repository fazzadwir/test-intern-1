<script lang="ts">
	import { opsStore } from '#lib/stores/operations.svelte';
	import { ArrowUpRight, CheckCircle2, X } from '@lucide/svelte';

	const service = $derived(opsStore.selectedService);
	const relatedIncidents = $derived.by(() => {
		if (!service) return [];
		return opsStore.incidents.filter((inc) => inc.serviceId === service.id);
	});
</script>

{#if service}
	<div class="fixed inset-0 z-50 flex justify-end">
		<button
			type="button"
			aria-label="Close service inspector"
			onclick={() => opsStore.selectService(null)}
			class="fixed inset-0 bg-backdrop transition-opacity"
		></button>

		<section
			aria-label="Service telemetry inspector"
			class="relative z-10 flex h-full w-full max-w-md flex-col border-l border-hairline bg-surface"
		>
			<div class="flex items-start justify-between gap-4 border-b border-hairline px-6 py-5">
				<div class="min-w-0">
					<p class="text-xs text-ink-muted">
						{service.squad} · {service.region}
					</p>
					<h2 class="mt-1 truncate font-display text-lg font-semibold text-ink">
						{service.name}
					</h2>
				</div>
				<button
					type="button"
					onclick={() => opsStore.selectService(null)}
					aria-label="Close panel"
					class="rounded-md p-1.5 text-ink-muted hover:bg-subtle hover:text-ink"
				>
					<X class="h-4 w-4" />
				</button>
			</div>

			<div class="flex-1 space-y-6 overflow-y-auto px-6 py-6">
				<div class="grid grid-cols-3 gap-4 border-b border-hairline pb-6">
					<div>
						<p class="text-xs text-ink-muted">Uptime</p>
						<p class="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
							{service.uptime.toFixed(2)}%
						</p>
					</div>
					<div>
						<p class="text-xs text-ink-muted">P95 Latency</p>
						<p class="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
							{service.latencyMs}ms
						</p>
					</div>
					<div>
						<p class="text-xs text-ink-muted">Error Rate</p>
						<p class="mt-1 font-mono text-lg font-semibold tabular-nums text-ink">
							{service.errorRate.toFixed(2)}%
						</p>
					</div>
				</div>

				<div>
					<h3 class="text-xs font-medium text-ink-muted">Ownership & Deploy Window</h3>
					<dl class="mt-3 space-y-2 text-sm">
						<div class="flex items-center justify-between">
							<dt class="text-ink-secondary">Service Lead</dt>
							<dd class="font-medium text-ink">{service.ownerName}</dd>
						</div>
						<div class="flex items-center justify-between">
							<dt class="text-ink-secondary">Current State</dt>
							<dd
								class="font-medium {service.status === 'Nominal'
									? 'text-nominal'
									: service.status === 'Degraded'
										? 'text-warning'
										: 'text-critical'}"
							>
								{service.status}
							</dd>
						</div>
						<div class="flex items-center justify-between">
							<dt class="text-ink-secondary">Deploys (Window)</dt>
							<dd class="font-mono tabular-nums text-ink">{service.deploys}</dd>
						</div>
						<div class="flex items-center justify-between">
							<dt class="text-ink-secondary">Last Release</dt>
							<dd class="font-mono tabular-nums text-ink">{service.lastDeployedAt}</dd>
						</div>
					</dl>
				</div>

				<div class="border-t border-hairline pt-6">
					<h3 class="text-xs font-medium text-ink-muted">Operational Notes</h3>
					<ul class="mt-3 space-y-2.5 text-sm text-ink-secondary">
						{#each service.recentNotes as note}
							<li class="border-b border-hairline pb-2.5 last:border-b-0 last:pb-0">
								{note}
							</li>
						{/each}
					</ul>
				</div>

				<div class="border-t border-hairline pt-6">
					<div class="flex items-center justify-between">
						<h3 class="text-xs font-medium text-ink-muted">Associated Incidents</h3>
						<span class="font-mono text-xs tabular-nums text-ink-muted">
							{relatedIncidents.length} total
						</span>
					</div>

					{#if relatedIncidents.length === 0}
						<p class="mt-3 text-sm text-ink-secondary">
							No active or recent incidents recorded for this service.
						</p>
					{:else}
						<div class="mt-3 space-y-3">
							{#each relatedIncidents as inc (inc.id)}
								<div class="rounded-lg border border-hairline bg-canvas p-3.5">
									<div class="flex items-center justify-between gap-2 text-xs">
										<span class="font-mono font-medium text-ink">{inc.id}</span>
										<span
											class="font-medium {inc.status === 'Resolved'
												? 'text-nominal'
												: inc.severity === 'High'
													? 'text-critical'
													: 'text-warning'}"
										>
											{inc.status} · {inc.severity}
										</span>
									</div>
									<p class="mt-1.5 text-sm font-medium text-ink">{inc.title}</p>
									<p class="mt-1 text-xs leading-relaxed text-ink-secondary">{inc.summary}</p>
									<div class="mt-3 flex items-center justify-between gap-2 border-t border-hairline pt-2.5">
										<!--
											TODO(intern - Dynamic Route Pattern B):
											Buat dynamic route `src/routes/incidents/[id]/+page.svelte`
											agar link detail insiden di bawah ini tidak mengarah ke 404.
										-->
										<a
											href="/incidents/{inc.id}"
											onclick={() => opsStore.selectService(null)}
											class="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover"
										>
											<span>Inspect Thread</span>
											<ArrowUpRight class="h-3.5 w-3.5" />
										</a>

										{#if inc.status === 'Open'}
											<button
												type="button"
												onclick={() => opsStore.resolveIncident(inc.id)}
												class="inline-flex items-center gap-1 text-xs font-medium text-nominal hover:underline"
											>
												<CheckCircle2 class="h-3.5 w-3.5" />
												<span>Mark Resolved</span>
											</button>
										{/if}
									</div>
								</div>
							{/each}
						</div>
					{/if}
				</div>
			</div>
		</section>
	</div>
{/if}
