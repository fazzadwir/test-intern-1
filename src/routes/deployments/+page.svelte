<script lang="ts">
	import { opsStore } from '#lib/stores/operations.svelte';
	import { CheckCircle2, GitCommitHorizontal, RotateCcw, Search } from '@lucide/svelte';

	interface DeploymentEntry {
		id: string;
		serviceName: string;
		squad: string;
		region: string;
		commitSha: string;
		author: string;
		deployedAt: string;
		durationSec: number;
		status: 'Succeeded' | 'Rolled Back';
	}

	const regions = ['All', 'ap-southeast-1', 'us-east-1', 'eu-central-1'] as const;
	let selectedRegion = $state<(typeof regions)[number]>('All');
	let searchQuery = $state('');

	const deployments = $derived.by<DeploymentEntry[]>(() => {
		const commits = ['8f3a1c2', '4d91b7e', 'c209f11', '7a44e8b', '19de503', 'f02a74c', '6b11c9d', '3e87a40'];
		return opsStore.services.map((svc, idx) => ({
			id: `DEP-${920 - idx}`,
			serviceName: svc.name,
			squad: svc.squad,
			region: svc.region,
			commitSha: commits[idx % commits.length],
			author: svc.ownerName,
			deployedAt: svc.lastDeployedAt,
			durationSec: 42 + idx * 9,
			status: svc.status === 'Incident' ? 'Rolled Back' : 'Succeeded'
		}));
	});

	const filteredDeployments = $derived.by(() => {
		const q = searchQuery.trim().toLowerCase();
		return deployments.filter((dep) => {
			const matchesRegion = selectedRegion === 'All' || dep.region === selectedRegion;
			const matchesQuery =
				q === '' ||
				dep.serviceName.toLowerCase().includes(q) ||
				dep.author.toLowerCase().includes(q) ||
				dep.commitSha.toLowerCase().includes(q);
			return matchesRegion && matchesQuery;
		});
	});
</script>

<svelte:head>
	<title>Deployments · VektorOps</title>
</svelte:head>

<div class="space-y-8">
	<div>
		<h1 class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
			Deployment History
		</h1>
		<p class="mt-1 text-sm text-ink-secondary">
			Production release stream across services, regions, and commit snapshots.
		</p>
	</div>

	<section class="rounded-xl border border-hairline bg-surface">
		<div
			class="flex flex-col justify-between gap-4 border-b border-hairline px-6 py-5 lg:flex-row lg:items-center"
		>
			<div class="relative">
				<Search
					class="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ink-muted"
				/>
				<input
					type="search"
					bind:value={searchQuery}
					placeholder="Search service, author, or commit..."
					aria-label="Search deployments"
					class="h-9 w-full rounded-lg border border-hairline bg-canvas pr-3 pl-8 text-xs text-ink placeholder:text-ink-muted sm:w-72"
				/>
			</div>

			<div
				role="group"
				aria-label="Filter deployments by region"
				class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-subtle p-1"
			>
				{#each regions as region (region)}
					<button
						type="button"
						onclick={() => (selectedRegion = region)}
						class="rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 {selectedRegion ===
						region
							? 'bg-hover-wash text-ink'
							: 'text-ink-secondary hover:text-ink'}"
					>
						{region}
					</button>
				{/each}
			</div>
		</div>

		{#if filteredDeployments.length === 0}
			<div class="px-6 py-12 text-center">
				<p class="text-sm font-medium text-ink">No deployments match your filter</p>
				<button
					type="button"
					onclick={() => {
						searchQuery = '';
						selectedRegion = 'All';
					}}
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
							<th class="px-6 py-3">Release ID</th>
							<th class="px-4 py-3">Service</th>
							<th class="px-4 py-3">Commit</th>
							<th class="px-4 py-3">Author · Region</th>
							<th class="px-4 py-3">Outcome</th>
							<th class="px-4 py-3 text-right">Duration</th>
							<th class="px-6 py-3 text-right">Deployed</th>
						</tr>
					</thead>
					<tbody class="divide-y divide-hairline">
						{#each filteredDeployments as dep (dep.id)}
							<tr class="transition-colors hover:bg-subtle">
								<td class="px-6 py-3.5 font-mono text-xs font-medium text-ink">{dep.id}</td>
								<td class="px-4 py-3.5">
									<div class="font-medium text-ink">{dep.serviceName}</div>
									<div class="text-xs text-ink-muted">{dep.squad}</div>
								</td>
								<td class="px-4 py-3.5 font-mono text-xs text-accent">
									<span class="inline-flex items-center gap-1.5">
										<GitCommitHorizontal class="h-3.5 w-3.5" />
										<span>{dep.commitSha}</span>
									</span>
								</td>
								<td class="px-4 py-3.5 text-xs text-ink-secondary whitespace-nowrap">
									<span>{dep.author}</span>
									<span class="mx-1 text-ink-muted" aria-hidden="true">·</span>
									<span class="font-mono text-ink-muted">{dep.region}</span>
								</td>
								<td class="px-4 py-3.5 whitespace-nowrap">
									{#if dep.status === 'Succeeded'}
										<span class="inline-flex items-center gap-1.5 text-xs font-medium text-nominal">
											<CheckCircle2 class="h-3.5 w-3.5 shrink-0" />
											<span>Succeeded</span>
										</span>
									{:else}
										<span class="inline-flex items-center gap-1.5 text-xs font-medium text-warning">
											<RotateCcw class="h-3.5 w-3.5 shrink-0" />
											<span>Rolled Back</span>
										</span>
									{/if}
								</td>
								<td class="px-4 py-3.5 text-right font-mono text-xs tabular-nums text-ink">
									{dep.durationSec}s
								</td>
								<td class="px-6 py-3.5 text-right font-mono text-xs tabular-nums text-ink-muted whitespace-nowrap">
									{dep.deployedAt}
								</td>
							</tr>
						{/each}
					</tbody>
				</table>
			</div>
		{/if}
	</section>
</div>
