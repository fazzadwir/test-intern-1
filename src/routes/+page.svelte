<script lang="ts">
	import { opsStore } from '#lib/stores/operations.svelte';
	import type { SortField, StatusFilter, TimeframeRange } from '#lib/types/operations';
	import Avatar from '#lib/components/Avatar.svelte';
	import ThroughputChart from '#lib/components/ThroughputChart.svelte';
	import {
		AlertCircle,
		AlertTriangle,
		ArrowDownUp,
		ArrowRight,
		CheckCircle2,
		Search
	} from '@lucide/svelte';

	const timeframes: { value: TimeframeRange; label: string }[] = [
		{ value: '7d', label: '7 Days' },
		{ value: '14d', label: '14 Days' },
		{ value: '30d', label: '30 Days' }
	];

	const statusTabs: StatusFilter[] = ['All', 'Nominal', 'Degraded', 'Incident'];

	const topLeads = $derived(opsStore.team.slice(0, 3));

	function handleSort(field: SortField) {
		opsStore.toggleSort(field);
	}

	function handlePatternATeamShortcut(event: MouseEvent) {
		event.preventDefault();
		opsStore.showDisconnectedNotice(
			'Team Roster',
			'/team',
			'Halaman roster tim sudah tersedia di proyek. Sambungkan tautan ini menggunakan routing SvelteKit.'
		);
	}

	function handlePatternAAnalyticsShortcut(event: MouseEvent) {
		event.preventDefault();
		opsStore.showDisconnectedNotice(
			'Deep Analytics',
			'/analytics',
			'Halaman analytics sudah tersedia di proyek. Sambungkan tautan ini menggunakan routing SvelteKit.'
		);
	}
</script>

<svelte:head>
	<title>Overview · VektorOps</title>
</svelte:head>

<div class="space-y-8">
	<!-- Page Header + Timeframe Control -->
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div>
			<h1 class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
				Operations Overview
			</h1>
			<p class="mt-1 text-sm text-ink-secondary">
				Platform service reliability, release throughput, and engineering squad capacity.
			</p>
		</div>

		<div
			role="group"
			aria-label="Select metric timeframe"
			class="inline-flex items-center gap-1 self-start rounded-lg border border-hairline bg-subtle p-1 sm:self-auto"
		>
			{#each timeframes as tf (tf.value)}
				<button
					type="button"
					onclick={() => (opsStore.timeframe = tf.value)}
					class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 {opsStore.timeframe ===
					tf.value
						? 'bg-hover-wash text-ink'
						: 'text-ink-secondary hover:text-ink'}"
				>
					{tf.label}
				</button>
			{/each}
		</div>
	</div>

	<!-- 4-Column KPI Strip -->
	<section aria-label="Key operational indicators" class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
		<div class="rounded-xl border border-hairline bg-surface p-5">
			<p class="text-xs font-medium text-ink-muted">Mean Service Uptime</p>
			<p class="mt-2 font-mono text-2xl font-semibold tabular-nums text-ink">
				{opsStore.kpis.avgUptime === '—' ? '—' : `${opsStore.kpis.avgUptime}%`}
			</p>
			<p class="mt-2 text-xs {opsStore.services.length > 0 ? 'text-nominal' : 'text-ink-muted'}">
				{opsStore.services.length > 0 ? 'Nominal · 99.90% SLA target' : 'Awaiting dataset'}
			</p>
		</div>

		<div class="rounded-xl border border-hairline bg-surface p-5">
			<p class="text-xs font-medium text-ink-muted">Mean P95 Latency</p>
			<p class="mt-2 font-mono text-2xl font-semibold tabular-nums text-ink">
				{opsStore.kpis.avgLatency === null ? '—' : `${opsStore.kpis.avgLatency} ms`}
			</p>
			<p class="mt-2 text-xs text-ink-secondary">
				{opsStore.services.length > 0
					? `Across ${opsStore.services.length} production services`
					: 'No services loaded'}
			</p>
		</div>

		<div class="rounded-xl border border-hairline bg-surface p-5">
			<p class="text-xs font-medium text-ink-muted">Window Deployments</p>
			<p class="mt-2 font-mono text-2xl font-semibold tabular-nums text-ink">
				{opsStore.throughputSeries.length > 0 ? opsStore.kpis.totalDeploys : '—'}
			</p>
			<p class="mt-2 text-xs text-ink-secondary">Last {opsStore.timeframe} release cadence</p>
		</div>

		<div class="rounded-xl border border-hairline bg-surface p-5">
			<p class="text-xs font-medium text-ink-muted">Open Incidents</p>
			<p class="mt-2 font-mono text-2xl font-semibold tabular-nums text-ink">
				{opsStore.services.length > 0 ? opsStore.kpis.openIncidentCount : '—'}
			</p>
			<p
				class="mt-2 text-xs {opsStore.services.length === 0
					? 'text-ink-muted'
					: opsStore.kpis.openIncidentCount > 0
						? 'text-critical'
						: 'text-nominal'}"
			>
				{opsStore.services.length === 0
					? 'No incident feed connected'
					: opsStore.kpis.openIncidentCount > 0
						? 'Attention required · inspect table below'
						: 'All systems nominal'}
			</p>
		</div>
	</section>

	<!-- Middle Asymmetric Grid: Throughput Chart (8 cols) + Squad Capacity (4 cols) -->
	<section class="grid grid-cols-1 gap-6 lg:grid-cols-12">
		<div class="rounded-xl border border-hairline bg-surface p-6 lg:col-span-8">
			<div class="mb-4 flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 class="font-display text-base font-semibold text-ink">
						Deployment Throughput & Reliability
					</h2>
					<p class="mt-0.5 text-xs text-ink-muted">
						Daily production releases compared against incident occurrences
					</p>
				</div>

				<!-- TODO(intern): Hubungkan shortcut ini ke route analytics -->
				<a
					href="#todo-analytics"
					onclick={handlePatternAAnalyticsShortcut}
					class="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover whitespace-nowrap shrink-0"
				>
					<span>Open Analytics</span>
					<ArrowRight class="h-3.5 w-3.5" />
				</a>
			</div>

			<ThroughputChart series={opsStore.throughputSeries} />
		</div>

		<div class="flex flex-col justify-between rounded-xl border border-hairline bg-surface p-6 lg:col-span-4">
			<div>
				<div class="flex items-center justify-between gap-2">
					<h2 class="font-display text-base font-semibold text-ink">Squad Capacity</h2>
					<span class="font-mono text-xs tabular-nums text-ink-muted">
						{opsStore.team.length > 0 ? `${opsStore.kpis.avgAllocation}% avg load` : '—'}
					</span>
				</div>
				<p class="mt-0.5 text-xs text-ink-muted">Active engineering leads on current sprint</p>

				{#if topLeads.length === 0}
					<div
						class="mt-5 flex h-[156px] items-center justify-center rounded-lg border border-dashed border-hairline bg-canvas px-4 text-center"
					>
						<p class="text-xs text-ink-muted">No squad capacity data loaded yet.</p>
					</div>
				{:else}
					<div class="mt-5 divide-y divide-hairline">
						{#each topLeads as lead (lead.id)}
							<div class="py-3.5 first:pt-0 last:pb-0">
								<div class="flex items-center justify-between gap-3">
									<div class="flex min-w-0 items-center gap-3">
										<Avatar src={lead.avatarUrl} name={lead.name} initials={lead.initials} />
										<div class="min-w-0">
											<p class="truncate text-sm font-medium text-ink">{lead.name}</p>
											<p class="truncate text-xs text-ink-muted">
												{lead.squad} · {lead.openReviews} reviews
											</p>
										</div>
									</div>
									<span class="font-mono text-xs font-medium tabular-nums text-ink">
										{lead.allocationPct}%
									</span>
								</div>

								<div class="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-subtle">
									<div
										class="h-full rounded-full {lead.allocationPct >= 90
											? 'bg-warning'
											: 'bg-accent'}"
										style="width: {lead.allocationPct}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				{/if}
			</div>

			<div class="mt-6 border-t border-hairline pt-4">
				<!-- TODO(intern): Hubungkan shortcut ini ke route team -->
				<a
					href="#todo-team"
					onclick={handlePatternATeamShortcut}
					class="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent-hover"
				>
					<span>View Full Roster ({opsStore.team.length} engineers)</span>
					<ArrowRight class="h-3.5 w-3.5" />
				</a>
			</div>
		</div>
	</section>

	<!-- Full-Width Service Operations Table -->
	<section class="rounded-xl border border-hairline bg-surface">
		<div
			class="flex flex-col justify-between gap-4 border-b border-hairline px-6 py-5 lg:flex-row lg:items-center"
		>
			<div>
				<h2 class="font-display text-base font-semibold text-ink">Service Operations Matrix</h2>
				<p class="mt-0.5 text-xs text-ink-muted">
					Select any service row to inspect operational notes and active incidents
				</p>
			</div>

			<div class="flex flex-col gap-3 sm:flex-row sm:items-center">
				<div class="relative">
					<Search
						class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
					/>
					<input
						type="search"
						bind:value={opsStore.searchQuery}
						placeholder="Filter service, squad, or lead..."
						aria-label="Filter services"
						class="h-9 w-full rounded-lg border border-hairline bg-canvas pr-3 pl-8 text-xs text-ink placeholder:text-ink-muted sm:w-60"
					/>
				</div>

				<div
					role="group"
					aria-label="Filter services by status"
					class="inline-flex items-center gap-1 rounded-lg border border-hairline bg-subtle p-1"
				>
					{#each statusTabs as tab (tab)}
						<button
							type="button"
							onclick={() => (opsStore.statusFilter = tab)}
							class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 {opsStore.statusFilter ===
							tab
								? 'bg-hover-wash text-ink'
								: 'text-ink-secondary hover:text-ink'}"
						>
							{tab}
						</button>
					{/each}
				</div>
			</div>
		</div>

		{#if opsStore.isLoading}
			<div class="divide-y divide-hairline px-6 py-2">
				{#each Array.from({ length: 5 }) as _, i (i)}
					<div class="flex h-12 items-center justify-between gap-4 animate-pulse">
						<div class="h-3.5 w-44 rounded bg-subtle"></div>
						<div class="h-3.5 w-20 rounded bg-subtle"></div>
						<div class="h-3.5 w-16 rounded bg-subtle"></div>
						<div class="h-3.5 w-16 rounded bg-subtle"></div>
					</div>
				{/each}
			</div>
		{:else if opsStore.services.length === 0}
			<div class="px-6 py-12 text-center">
				<p class="text-sm font-medium text-ink">No service telemetry data loaded</p>
				<p class="mt-1 text-xs text-ink-muted">
					Populate the dashboard store from the JSON dataset to display service health metrics.
				</p>
			</div>
		{:else if opsStore.filteredServices.length === 0}
			<div class="px-6 py-12 text-center">
				<p class="text-sm font-medium text-ink">No services match your active filters</p>
				<p class="mt-1 text-xs text-ink-muted">
					Adjust your search query or clear the status filter to inspect all services.
				</p>
				<button
					type="button"
					onclick={() => opsStore.resetFilters()}
					class="mt-4 inline-flex items-center rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle"
				>
					Reset Filters
				</button>
			</div>
		{:else}
			<div class="overflow-x-auto">
				<table class="w-full border-collapse text-left text-sm">
					<thead>
						<tr class="border-b border-hairline bg-subtle text-xs font-medium text-ink-secondary">
							<th class="px-6 py-3">
								<button
									type="button"
									onclick={() => handleSort('name')}
									class="inline-flex items-center gap-1.5 hover:text-ink"
								>
									<span>Service</span>
									<ArrowDownUp class="h-3 w-3" />
								</button>
							</th>
							<th class="px-4 py-3">
								<button
									type="button"
									onclick={() => handleSort('status')}
									class="inline-flex items-center gap-1.5 hover:text-ink"
								>
									<span>State</span>
									<ArrowDownUp class="h-3 w-3" />
								</button>
							</th>
							<th class="px-4 py-3">Lead · Region</th>
							<th class="px-4 py-3 text-right">
								<button
									type="button"
									onclick={() => handleSort('uptime')}
									class="inline-flex items-center justify-end gap-1.5 hover:text-ink"
								>
									<span>Uptime</span>
									<ArrowDownUp class="h-3 w-3" />
								</button>
							</th>
							<th class="px-4 py-3 text-right">
								<button
									type="button"
									onclick={() => handleSort('latencyMs')}
									class="inline-flex items-center justify-end gap-1.5 hover:text-ink"
								>
									<span>P95 Latency</span>
									<ArrowDownUp class="h-3 w-3" />
								</button>
							</th>
							<th class="px-4 py-3 text-right">
								<button
									type="button"
									onclick={() => handleSort('deploys')}
									class="inline-flex items-center justify-end gap-1.5 hover:text-ink"
								>
									<span>Deploys</span>
									<ArrowDownUp class="h-3 w-3" />
								</button>
							</th>
							<th class="px-6 py-3 text-right">Last Release</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-hairline">
						{#each opsStore.filteredServices as svc (svc.id)}
							<tr
								onclick={() => opsStore.selectService(svc.id)}
								class="cursor-pointer transition-colors hover:bg-subtle"
							>
								<td class="px-6 py-3.5">
									<div class="font-medium text-ink">{svc.name}</div>
									<div class="text-xs text-ink-muted">{svc.squad}</div>
								</td>
								<td class="px-4 py-3.5 whitespace-nowrap">
									{#if svc.status === 'Nominal'}
										<span class="inline-flex items-center gap-1.5 text-xs font-medium text-nominal">
											<CheckCircle2 class="h-3.5 w-3.5 shrink-0" />
											<span>Nominal</span>
										</span>
									{:else if svc.status === 'Degraded'}
										<span class="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
											<AlertTriangle class="h-3.5 w-3.5 shrink-0" />
											<span>Degraded</span>
										</span>
									{:else}
										<span class="inline-flex items-center gap-1.5 text-xs font-medium text-critical">
											<AlertCircle class="h-3.5 w-3.5 shrink-0" />
											<span>Incident</span>
										</span>
									{/if}
								</td>
								<td class="px-4 py-3.5 text-xs text-ink-secondary whitespace-nowrap">
									<span>{svc.ownerName}</span>
									<span class="mx-1 text-ink-muted" aria-hidden="true">·</span>
									<span class="font-mono text-ink-muted">{svc.region}</span>
								</td>
								<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink">
									{svc.uptime.toFixed(2)}%
								</td>
								<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink">
									{svc.latencyMs} ms
								</td>
								<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink">
									{svc.deploys}
								</td>
								<td class="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-ink-muted whitespace-nowrap">
									{svc.lastDeployedAt}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</section>
</div>
