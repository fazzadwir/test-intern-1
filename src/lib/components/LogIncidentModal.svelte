<script lang="ts">
	import { opsStore } from '#lib/stores/operations.svelte';
	import type { IncidentSeverity } from '#lib/types/operations';
	import { X } from '@lucide/svelte';

	let title = $state('');
	let serviceId = $state(opsStore.services[0]?.id ?? 'svc-gateway');
	let severity = $state<IncidentSeverity>('Medium');
	let assignee = $state(opsStore.team[0]?.name ?? 'Nadia Kusuma');
	let summary = $state('');
	let errorMessage = $state('');

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (opsStore.services.length === 0) {
			errorMessage = 'Load dashboard service data from JSON first before logging an incident.';
			return;
		}
		if (title.trim().length < 5) {
			errorMessage = 'Provide a descriptive incident title (at least 5 characters).';
			return;
		}
		opsStore.logIncident({
			title,
			serviceId: serviceId || opsStore.services[0].id,
			severity,
			assignee: assignee || (opsStore.team[0]?.name ?? 'Unassigned'),
			summary
		});
		title = '';
		summary = '';
		errorMessage = '';
	}
</script>

{#if opsStore.isIncidentModalOpen}
	<div class="fixed inset-0 z-50 flex items-center justify-center p-4">
		<button
			type="button"
			aria-label="Close modal"
			onclick={() => opsStore.closeIncidentModal()}
			class="fixed inset-0 bg-backdrop"
		></button>

		<div
			role="dialog"
			aria-modal="true"
			aria-labelledby="log-incident-heading"
			class="relative z-10 w-full max-w-lg rounded-xl border border-hairline bg-surface p-6"
		>
			<div class="flex items-start justify-between gap-4 border-b border-hairline pb-4">
				<div>
					<h2 id="log-incident-heading" class="font-display text-lg font-semibold text-ink">
						Log Operational Incident
					</h2>
					<p class="mt-1 text-xs text-ink-muted">
						Updates reactive Svelte 5 state across KPI counters and the service matrix.
					</p>
				</div>
				<button
					type="button"
					onclick={() => opsStore.closeIncidentModal()}
					aria-label="Close modal"
					class="rounded-md p-1.5 text-ink-muted hover:bg-subtle hover:text-ink"
				>
					<X class="h-4 w-4" />
				</button>
			</div>

			<form onsubmit={handleSubmit} class="mt-5 space-y-4">
				{#if errorMessage}
					<p class="rounded-lg border border-critical bg-critical-soft px-3 py-2 text-xs text-critical">
						{errorMessage}
					</p>
				{/if}

				<div>
					<label for="inc-title" class="block text-xs font-medium text-ink-secondary">
						Incident Summary Title
					</label>
					<input
						id="inc-title"
						type="text"
						bind:value={title}
						placeholder="e.g. Elevated 502 responses on Jakarta edge gateway"
						class="mt-1.5 w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
					/>
				</div>

				<div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div>
						<label for="inc-service" class="block text-xs font-medium text-ink-secondary">
							Affected Service
						</label>
						<select
							id="inc-service"
							bind:value={serviceId}
							class="mt-1.5 w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink"
						>
							{#each opsStore.services as svc (svc.id)}
								<option value={svc.id}>{svc.name}</option>
							{/each}
						</select>
					</div>

					<div>
						<label for="inc-severity" class="block text-xs font-medium text-ink-secondary">
							Severity Level
						</label>
						<select
							id="inc-severity"
							bind:value={severity}
							class="mt-1.5 w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink"
						>
							<option value="High">High (Marks Incident)</option>
							<option value="Medium">Medium (Marks Degraded)</option>
							<option value="Low">Low (Marks Degraded)</option>
						</select>
					</div>
				</div>

				<div>
					<label for="inc-assignee" class="block text-xs font-medium text-ink-secondary">
						Incident Responder
					</label>
					<select
						id="inc-assignee"
						bind:value={assignee}
						class="mt-1.5 w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink"
					>
						{#each opsStore.team as member (member.id)}
							<option value={member.name}>{member.name} ({member.squad})</option>
						{/each}
					</select>
				</div>

				<div>
					<label for="inc-notes" class="block text-xs font-medium text-ink-secondary">
						Initial Impact Notes
					</label>
					<textarea
						id="inc-notes"
						rows="3"
						bind:value={summary}
						placeholder="Observed symptoms, affected region, or mitigation steps..."
						class="mt-1.5 w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink placeholder:text-ink-muted"
					></textarea>
				</div>

				<div class="flex items-center justify-end gap-3 border-t border-hairline pt-4">
					<button
						type="button"
						onclick={() => opsStore.closeIncidentModal()}
						class="rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-medium text-ink-secondary hover:bg-subtle hover:text-ink"
					>
						Cancel
					</button>
					<button
						type="submit"
						class="rounded-lg bg-accent px-4 py-2 text-xs font-medium text-accent-contrast hover:bg-accent-hover"
					>
						Submit Incident
					</button>
				</div>
			</form>
		</div>
	</div>
{/if}
