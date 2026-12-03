<script lang="ts">
	import { page } from '$app/state';
	import { opsStore } from '#lib/stores/operations.svelte';
	import {
		Activity,
		BarChart3,
		GitBranch,
		LayoutGrid,
		Settings,
		Users,
		X
	} from '@lucide/svelte';

	interface Props {
		mobileOpen: boolean;
		onCloseMobile: () => void;
	}

	let { mobileOpen, onCloseMobile }: Props = $props();

	const currentPath = $derived(page.url.pathname);

	function handlePatternAClick(event: MouseEvent, title: string, routePath: string) {
		event.preventDefault();
		opsStore.showDisconnectedNotice(
			title,
			routePath,
			`File route untuk "${routePath}" sudah tersedia di proyek. Hubungkan atribut href pada Sidebar.svelte ke "${routePath}" dan hapus handler placeholder ini.`
		);
		onCloseMobile();
	}
</script>

{#if mobileOpen}
	<button
		type="button"
		aria-label="Close navigation menu"
		onclick={onCloseMobile}
		class="fixed inset-0 z-40 bg-backdrop lg:hidden"
	></button>
{/if}

<aside
	class="fixed inset-y-0 left-0 z-50 flex w-[260px] flex-col border-r border-hairline bg-surface transition-transform duration-150 lg:static lg:translate-x-0 {mobileOpen
		? 'translate-x-0'
		: '-translate-x-full'}"
>
	<!-- Brand Zone: Clean single-element wordmark -->
	<div class="flex h-16 items-center justify-between border-b border-hairline px-6">
		<a
			href="/"
			onclick={onCloseMobile}
			class="font-display text-lg font-bold tracking-tight text-ink whitespace-nowrap shrink-0"
		>
			VektorOps
		</a>
		<button
			type="button"
			onclick={onCloseMobile}
			aria-label="Close sidebar"
			class="rounded-md p-1.5 text-ink-muted hover:bg-subtle hover:text-ink lg:hidden"
		>
			<X class="h-4 w-4" />
		</button>
	</div>

	<nav aria-label="Primary workspace navigation" class="flex-1 space-y-6 px-4 py-6">
		<div>
			<p class="px-3 text-xs font-medium text-ink-muted">Operations</p>
			<ul class="mt-2 space-y-1">
				<!-- WIRED ROUTE: Overview (/) -->
				<li>
					<a
						href="/"
						onclick={onCloseMobile}
						class="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap {currentPath ===
						'/'
							? 'bg-accent-soft text-accent'
							: 'text-ink-secondary hover:bg-subtle hover:text-ink'}"
					>
						<LayoutGrid class="h-4 w-4 shrink-0" />
						<span>Overview</span>
					</a>
				</li>

				<!--
					TODO(intern - Pattern A: Route File Exists, Link Unwired):
					Halaman starter sudah ada di `src/routes/analytics/+page.svelte`.
					Ubah `href="#todo-analytics"` menjadi `href="/analytics"` dan hapus `onclick` blocker di bawah
					agar link ini menavigasi menggunakan SvelteKit client-side routing.
				-->
				<li>
					<a
						href="#todo-analytics"
						onclick={(e) => handlePatternAClick(e, 'Analytics', '/analytics')}
						class="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap {currentPath ===
						'/analytics'
							? 'bg-accent-soft text-accent'
							: 'text-ink-secondary hover:bg-subtle hover:text-ink'}"
					>
						<span class="flex items-center gap-3">
							<BarChart3 class="h-4 w-4 shrink-0" />
							<span>Analytics</span>
						</span>
						<span class="font-mono text-[11px] text-ink-muted">TODO</span>
					</a>
				</li>

				<!--
					TODO(intern - Pattern A: Route File Exists, Link Unwired):
					Halaman starter sudah ada di `src/routes/team/+page.svelte`.
					Hubungkan `href="/team"` dan pastikan active state bekerja saat URL berada di `/team`.
				-->
				<li>
					<a
						href="#todo-team"
						onclick={(e) => handlePatternAClick(e, 'Team Capacity', '/team')}
						class="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap {currentPath ===
						'/team'
							? 'bg-accent-soft text-accent'
							: 'text-ink-secondary hover:bg-subtle hover:text-ink'}"
					>
						<span class="flex items-center gap-3">
							<Users class="h-4 w-4 shrink-0" />
							<span>Team</span>
						</span>
						<span class="font-mono text-[11px] text-ink-muted">TODO</span>
					</a>
				</li>
			</ul>
		</div>

		<div>
			<p class="px-3 text-xs font-medium text-ink-muted">Platform</p>
			<ul class="mt-2 space-y-1">
				<!--
					TODO(intern - Pattern B: Link Wired, Route File Missing):
					Link ini sudah mengarah ke `/deployments`, namun file `src/routes/deployments/+page.svelte`
					belum dibuat. Buat file route tersebut lengkap dengan data deployment & filter status.
				-->
				<li>
					<a
						href="/deployments"
						onclick={onCloseMobile}
						class="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap {currentPath ===
						'/deployments'
							? 'bg-accent-soft text-accent'
							: 'text-ink-secondary hover:bg-subtle hover:text-ink'}"
					>
						<span class="flex items-center gap-3">
							<GitBranch class="h-4 w-4 shrink-0" />
							<span>Deployments</span>
						</span>
						<span class="font-mono text-[11px] text-ink-muted">404</span>
					</a>
				</li>

				<!--
					TODO(intern - Pattern B: Link Wired, Route File Missing):
					Link ini mengarah ke `/settings`, namun file `src/routes/settings/+page.svelte`
					belum dibuat. Buat halaman Settings untuk mengelola preferensi workspace & notifikasi.
				-->
				<li>
					<a
						href="/settings"
						onclick={onCloseMobile}
						class="flex items-center justify-between gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors whitespace-nowrap {currentPath ===
						'/settings'
							? 'bg-accent-soft text-accent'
							: 'text-ink-secondary hover:bg-subtle hover:text-ink'}"
					>
						<span class="flex items-center gap-3">
							<Settings class="h-4 w-4 shrink-0" />
							<span>Settings</span>
						</span>
						<span class="font-mono text-[11px] text-ink-muted">404</span>
					</a>
				</li>
			</ul>
		</div>
	</nav>

	<div class="border-t border-hairline px-6 py-4">
		<div class="flex items-center gap-2.5 text-xs text-ink-secondary">
			<Activity class="h-3.5 w-3.5 shrink-0 text-accent" />
			<span>Core Platform · Pre-API Mode</span>
		</div>
	</div>
</aside>
