<script lang="ts">
	import { STARTER_TEAM } from '#lib/stores/operations.svelte';
	import Avatar from '#lib/components/Avatar.svelte';
	import { ArrowLeft } from '@lucide/svelte';

	const squads = ['All', 'Core Runtime', 'Edge & Auth', 'Data & Billing'] as const;
	let selectedSquad = $state<(typeof squads)[number]>('All');

	const visibleMembers = $derived(
		selectedSquad === 'All'
			? STARTER_TEAM
			: STARTER_TEAM.filter((m) => m.squad === selectedSquad)
	);
</script>

<svelte:head>
	<title>Team Directory · VektorOps</title>
</svelte:head>

<div class="space-y-8">
	<div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
		<div>
			<h1 class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
				Engineering Team Capacity
			</h1>
			<p class="mt-1 text-sm text-ink-secondary">
				Starter route displaying sprint allocation, review backlog, and on-call coverage.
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

	<div
		role="group"
		aria-label="Filter team by squad"
		class="inline-flex flex-wrap items-center gap-1 rounded-lg border border-hairline bg-subtle p-1"
	>
		{#each squads as squad (squad)}
			<button
				type="button"
				onclick={() => (selectedSquad = squad)}
				class="rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 {selectedSquad ===
				squad
					? 'bg-hover-wash text-ink'
					: 'text-ink-secondary hover:text-ink'}"
			>
				{squad}
			</button>
		{/each}
	</div>

	<div class="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
		{#each visibleMembers as member (member.id)}
			<article class="rounded-xl border border-hairline bg-surface p-5">
				<div class="flex items-start justify-between gap-3">
					<div class="flex min-w-0 items-center gap-3">
						<Avatar src={member.avatarUrl} name={member.name} initials={member.initials} size="lg" />
						<div class="min-w-0">
							<h2 class="truncate font-display text-sm font-semibold text-ink">{member.name}</h2>
							<p class="truncate text-xs text-ink-secondary">{member.role}</p>
							<p class="mt-0.5 text-xs text-ink-muted">
								{member.squad}
								{#if member.onCall}
									· <span class="font-medium text-accent">Primary On-Call</span>
								{/if}
							</p>
						</div>
					</div>
				</div>

				<div class="mt-5 space-y-2">
					<div class="flex items-center justify-between text-xs">
						<span class="text-ink-muted">Sprint Load</span>
						<span class="font-mono font-medium tabular-nums text-ink">
							{member.allocationPct}%
						</span>
					</div>
					<div class="h-1.5 w-full overflow-hidden rounded-full bg-subtle">
						<div
							class="h-full rounded-full {member.allocationPct >= 90 ? 'bg-warning' : 'bg-accent'}"
							style="width: {member.allocationPct}%"
						></div>
					</div>
				</div>

				<div
					class="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-xs text-ink-secondary"
				>
					<span class="font-mono tabular-nums">{member.weeklyDeploys} deploys / wk</span>
					<span class="font-mono tabular-nums">{member.openReviews} open PRs</span>
				</div>
			</article>
		{/each}
	</div>
</div>
