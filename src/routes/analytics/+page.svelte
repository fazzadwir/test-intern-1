<script lang="ts">
	import { STARTER_REGIONAL_ANALYTICS } from '#lib/stores/operations.svelte';
	import { ArrowLeft } from '@lucide/svelte';

	const regionalSummary = STARTER_REGIONAL_ANALYTICS;
</script>

<svelte:head>
	<title>Analytics · VektorOps</title>
</svelte:head>

<div class="space-y-8">
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div>
			<h1 class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
				Service & Error Budget Analytics
			</h1>
			<p class="mt-1 text-sm text-ink-secondary">
				Starter route for regional latency distribution and SLA error budget consumption.
			</p>
		</div>

		<a
			href="/"
			class="inline-flex items-center gap-2 self-start rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink hover:bg-subtle sm:self-auto"
		>
			<ArrowLeft class="h-3.5 w-3.5" />
			<span>Back to Overview</span>
		</a>
	</div>

	<section class="rounded-xl border border-hairline bg-surface p-6">
		<h2 class="font-display text-base font-semibold text-ink">Regional Telemetry Breakdown</h2>
		<p class="mt-0.5 text-xs text-ink-muted">
			Latency and uptime distribution across active deployment regions
		</p>

		<div class="mt-5 overflow-x-auto">
			<table class="w-full border-collapse text-left text-sm">
				<thead>
					<tr class="border-b border-hairline bg-subtle text-xs font-medium text-ink-secondary">
						<th class="px-4 py-3">Region</th>
						<th class="px-4 py-3 text-right">Services</th>
						<th class="px-4 py-3 text-right">Mean Uptime</th>
						<th class="px-4 py-3 text-right">Mean P95 Latency</th>
					</tr>
				</thead>
				<tbody class="divide-y divide-hairline">
					{#each regionalSummary as row (row.region)}
						<tr>
							<td class="px-4 py-3.5 font-mono text-xs font-medium text-ink">{row.region}</td>
							<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink-secondary">
								{row.serviceCount}
							</td>
							<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-nominal">
								{row.avgUptime}%
							</td>
							<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink">
								{row.avgLatency} ms
							</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	</section>
</div>
