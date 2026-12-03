<script lang="ts">
	import '../app.css';
	import type { Snippet } from 'svelte';
	import { opsStore } from '#lib/stores/operations.svelte';
	import Sidebar from '#lib/components/Sidebar.svelte';
	import TopBar from '#lib/components/TopBar.svelte';
	import ServiceDrawer from '#lib/components/ServiceDrawer.svelte';
	import LogIncidentModal from '#lib/components/LogIncidentModal.svelte';
	import { Info, X } from '@lucide/svelte';

	/*
	 * TODO(intern - Layout & Data Loading):
	 * Saat masuk ke tahap API integration, tambahkan `+layout.ts` atau `+layout.server.ts`
	 * untuk memuat profil workspace & ringkasan global, lalu terima via `let { children, data } = $props()`.
	 */
	let { children }: { children: Snippet } = $props();
	let mobileOpen = $state(false);
</script>

<div class="flex min-h-screen bg-canvas text-ink">
	<Sidebar {mobileOpen} onCloseMobile={() => (mobileOpen = false)} />

	<div class="flex min-w-0 flex-1 flex-col">
		<TopBar onOpenMobile={() => (mobileOpen = true)} />

		{#if opsStore.disconnectedNotice}
			<div class="border-b border-hairline bg-accent-soft px-4 py-3 sm:px-8">
				<div class="mx-auto flex max-w-[1280px] items-start justify-between gap-4">
					<div class="flex items-start gap-3 text-xs sm:text-sm">
						<Info class="mt-0.5 h-4 w-4 shrink-0 text-accent" />
						<div>
							<p class="font-medium text-ink">
								Route Belum Dikoneksikan: {opsStore.disconnectedNotice.title}
								<span class="font-mono text-xs text-accent">
									({opsStore.disconnectedNotice.routePath})
								</span>
							</p>
							<p class="mt-0.5 text-xs text-ink-secondary">
								{opsStore.disconnectedNotice.instruction}
							</p>
						</div>
					</div>
					<button
						type="button"
						onclick={() => opsStore.dismissDisconnectedNotice()}
						aria-label="Dismiss route guidance"
						class="rounded-md p-1 text-ink-muted hover:bg-surface hover:text-ink"
					>
						<X class="h-4 w-4" />
					</button>
				</div>
			</div>
		{/if}

		<main class="flex-1 px-4 py-6 sm:px-8 sm:py-8">
			<div class="mx-auto max-w-[1280px]">
				{@render children()}
			</div>
		</main>
	</div>
</div>

<ServiceDrawer />
<LogIncidentModal />
