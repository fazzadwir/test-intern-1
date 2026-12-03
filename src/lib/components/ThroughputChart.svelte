<script lang="ts">
	import type { ThroughputPoint } from '#lib/types/operations';

	interface Props {
		series: ThroughputPoint[];
	}

	let { series }: Props = $props();
	let hoveredIndex = $state<number | null>(null);

	const maxDeploys = $derived(Math.max(...series.map((d) => d.deploys), 10));
	const chartHeight = 176;
	const chartWidth = 560;
	const padLeft = 36;
	const padRight = 16;
	const padTop = 16;
	const padBottom = 28;
	const plotWidth = chartWidth - padLeft - padRight;
	const plotHeight = chartHeight - padTop - padBottom;

	const gridSteps = $derived([0, 0.25, 0.5, 0.75, 1].map((ratio) => Math.round(maxDeploys * ratio)));

	function barX(index: number): number {
		const slot = plotWidth / Math.max(series.length, 1);
		return padLeft + index * slot + slot * 0.22;
	}

	function barWidth(): number {
		const slot = plotWidth / Math.max(series.length, 1);
		return Math.max(slot * 0.56, 16);
	}

	function barHeight(value: number): number {
		return Math.max((value / maxDeploys) * plotHeight, 4);
	}

	function barY(value: number): number {
		return padTop + plotHeight - barHeight(value);
	}
</script>

{#if series.length === 0}
	<div
		class="flex h-[200px] flex-col items-center justify-center rounded-lg border border-dashed border-hairline bg-canvas px-4 text-center"
	>
		<p class="text-sm font-medium text-ink">No throughput data loaded</p>
		<p class="mt-1 text-xs text-ink-muted">
			Connect the dashboard dataset to render release cadence and incident trends.
		</p>
	</div>
{:else}
	<div class="relative">
		{#if hoveredIndex !== null && series[hoveredIndex]}
			{@const active = series[hoveredIndex]}
			<div
				class="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-hairline bg-subtle px-3 py-2 text-xs"
			>
				<span class="font-medium text-ink">{active.label} Window</span>
				<div class="flex items-center gap-4 font-mono tabular-nums text-ink-secondary">
					<span>{active.deploys} deploys</span>
					<span>·</span>
					<span>{active.incidents} incidents</span>
					<span>·</span>
					<span class="text-nominal">{active.successRate.toFixed(1)}% success</span>
				</div>
			</div>
		{:else}
			<div
				class="mb-3 flex items-center justify-between gap-2 rounded-lg border border-hairline bg-subtle px-3 py-2 text-xs text-ink-muted"
			>
				<span>Hover any bar to inspect daily release counts and incident rate</span>
				<span class="font-mono tabular-nums text-ink-secondary">
					Peak: {maxDeploys} deploys
				</span>
			</div>
		{/if}

		<svg
			viewBox="0 0 {chartWidth} {chartHeight}"
			class="w-full overflow-visible"
			role="img"
			aria-label="Deployment throughput bar chart"
		>
			{#each gridSteps as tick}
				{@const y = padTop + plotHeight - (tick / maxDeploys) * plotHeight}
				<line
					x1={padLeft}
					y1={y}
					x2={chartWidth - padRight}
					y2={y}
					stroke="var(--color-chart-grid)"
					stroke-width="1"
				/>
				<text
					x={padLeft - 8}
					y={y + 4}
					text-anchor="end"
					fill="var(--color-text-muted)"
					font-family="var(--font-mono)"
					font-size="10"
				>
					{tick}
				</text>
			{/each}

			{#each series as point, idx}
				{@const x = barX(idx)}
				{@const w = barWidth()}
				{@const h = barHeight(point.deploys)}
				{@const y = barY(point.deploys)}
				{@const isHovered = hoveredIndex === idx}

				<g
					role="button"
					tabindex="0"
					aria-label="{point.label}: {point.deploys} deploys, {point.incidents} incidents"
					onmouseenter={() => (hoveredIndex = idx)}
					onmouseleave={() => (hoveredIndex = null)}
					onfocus={() => (hoveredIndex = idx)}
					onblur={() => (hoveredIndex = null)}
					class="cursor-pointer outline-none"
				>
					<rect
						{x}
						y={padTop}
						width={w}
						height={plotHeight}
						rx="4"
						fill={isHovered ? 'var(--color-bg-subtle)' : 'transparent'}
					/>
					<rect
						{x}
						{y}
						width={w}
						height={h}
						rx="4"
						fill={isHovered ? 'var(--color-accent-hover)' : 'var(--color-chart-primary)'}
						class="transition-opacity duration-150"
					/>
					{#if point.incidents > 0}
						<rect
							{x}
							y={padTop + plotHeight - 5}
							width={w}
							height="5"
							rx="2"
							fill="var(--color-status-critical)"
						/>
					{/if}
					<text
						x={x + w / 2}
						y={chartHeight - 6}
						text-anchor="middle"
						fill={isHovered ? 'var(--color-text-primary)' : 'var(--color-text-muted)'}
						font-family="var(--font-mono)"
						font-size="11"
					>
						{point.label}
					</text>
				</g>
			{/each}
		</svg>
	</div>
{/if}
