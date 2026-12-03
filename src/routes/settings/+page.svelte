<script lang="ts">
	import { opsStore } from '#lib/stores/operations.svelte';
	import type { TimeframeRange } from '#lib/types/operations';
	import { CheckCircle2 } from '@lucide/svelte';

	let workspaceName = $state('Core Platform');
	let slaTarget = $state('99.90');
	let latencyThresholdMs = $state(150);
	let defaultTimeframe = $state<TimeframeRange>('7d');
	let autoEscalateHighSeverity = $state(true);
	let savedNotice = $state('');

	function handleSave(event: SubmitEvent) {
		event.preventDefault();
		opsStore.timeframe = defaultTimeframe;
		savedNotice = `Settings saved for ${workspaceName} (SLA ${slaTarget}% · P95 alert ${latencyThresholdMs}ms).`;
	}

	function handleReset() {
		workspaceName = 'Core Platform';
		slaTarget = '99.90';
		latencyThresholdMs = 150;
		defaultTimeframe = '7d';
		autoEscalateHighSeverity = true;
		savedNotice = '';
	}
</script>

<svelte:head>
	<title>Settings · VektorOps</title>
</svelte:head>

<div class="max-w-2xl space-y-8">
	<div>
		<h1 class="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
			Workspace Settings
		</h1>
		<p class="mt-1 text-sm text-ink-secondary">
			Configure operational alert thresholds, SLA targets, and default dashboard preferences.
		</p>
	</div>

	<form onsubmit={handleSave} class="space-y-6 rounded-xl border border-hairline bg-surface p-6">
		{#if savedNotice}
			<div
				class="flex items-center gap-2.5 rounded-lg border border-nominal bg-nominal-soft px-4 py-3 text-xs text-nominal"
			>
				<CheckCircle2 class="h-4 w-4 shrink-0" />
				<span>{savedNotice}</span>
			</div>
		{/if}

		<div>
			<label for="ws-name" class="block text-xs font-medium text-ink-secondary">
				Workspace Name
			</label>
			<input
				id="ws-name"
				type="text"
				bind:value={workspaceName}
				class="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
			/>
		</div>

		<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
			<div>
				<label for="sla-target" class="block text-xs font-medium text-ink-secondary">
					Uptime SLA Target (%)
				</label>
				<input
					id="sla-target"
					type="text"
					bind:value={slaTarget}
					class="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-sm tabular-nums text-ink"
				/>
			</div>

			<div>
				<label for="latency-threshold" class="block text-xs font-medium text-ink-secondary">
					P95 Latency Warning Threshold (ms)
				</label>
				<input
					id="latency-threshold"
					type="number"
					min="20"
					max="2000"
					bind:value={latencyThresholdMs}
					class="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3 py-2 font-mono text-sm tabular-nums text-ink"
				/>
			</div>
		</div>

		<div>
			<label for="default-tf" class="block text-xs font-medium text-ink-secondary">
				Default Overview Timeframe
			</label>
			<select
				id="default-tf"
				bind:value={defaultTimeframe}
				class="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3 py-2 text-sm text-ink"
			>
				<option value="7d">7 Days</option>
				<option value="14d">14 Days</option>
				<option value="30d">30 Days</option>
			</select>
		</div>

		<div class="flex items-center justify-between gap-4 border-t border-hairline pt-4">
			<div>
				<p class="text-sm font-medium text-ink">Auto-escalate High Severity Incidents</p>
				<p class="text-xs text-ink-muted">
					Notify primary squad on-call lead immediately when an incident is logged.
				</p>
			</div>
			<input
				type="checkbox"
				aria-label="Auto-escalate High Severity Incidents"
				bind:checked={autoEscalateHighSeverity}
				class="h-4 w-4 accent-accent"
			/>
		</div>

		<div class="flex items-center justify-end gap-3 border-t border-hairline pt-4">
			<button
				type="button"
				onclick={handleReset}
				class="rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
			>
				Reset Defaults
			</button>
			<button
				type="submit"
				class="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
			>
				Save Preferences
			</button>
		</div>
	</form>
</div>
