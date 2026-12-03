import avatarClara from '../../assets/images/avatar_lead_clara_1796306942946.jpg';
import avatarDimas from '../../assets/images/avatar_lead_dimas_1796306943254.jpg';
import avatarNadia from '../../assets/images/avatar_lead_nadia_1796306943650.jpg';
import dashboardJson from '#lib/data/dashboard.json';
import type {
	IncidentRecord,
	IncidentSeverity,
	ServiceRecord,
	SortDirection,
	SortField,
	StatusFilter,
	TeamMember,
	ThroughputPoint,
	TimeframeRange
} from '#lib/types/operations';

export const AVATAR_MAP: Record<string, string> = {
	'tm-nadia': avatarNadia,
	'tm-dimas': avatarDimas,
	'tm-clara': avatarClara
};

export const STARTER_REGIONAL_ANALYTICS = [
	{ region: 'ap-southeast-1', serviceCount: 4, avgUptime: '99.97', avgLatency: 44 },
	{ region: 'us-east-1', serviceCount: 2, avgUptime: '99.70', avgLatency: 164 },
	{ region: 'eu-central-1', serviceCount: 1, avgUptime: '98.45', avgLatency: 310 }
];

export const STARTER_TEAM: TeamMember[] = dashboardJson.team.map((member) => ({
	...member,
	avatarUrl: AVATAR_MAP[member.id] ?? null
}));

class OperationsStore {
	services = $state<ServiceRecord[]>(dashboardJson.services as ServiceRecord[]);
	incidents = $state<IncidentRecord[]>(dashboardJson.incidents as IncidentRecord[]);
	team = $state<TeamMember[]>(
		dashboardJson.team.map((member) => ({
			...member,
			avatarUrl: AVATAR_MAP[member.id] ?? null
		}))
	);
	throughputByRange = $state<Record<TimeframeRange, ThroughputPoint[]>>(
		dashboardJson.throughputByRange as Record<TimeframeRange, ThroughputPoint[]>
	);

	timeframe = $state<TimeframeRange>('7d');
	statusFilter = $state<StatusFilter>('All');
	searchQuery = $state<string>('');
	sortField = $state<SortField>('status');
	sortDirection = $state<SortDirection>('desc');

	selectedServiceId = $state<string | null>(null);
	isIncidentModalOpen = $state<boolean>(false);
	isLoading = $state<boolean>(false);

	disconnectedNotice = $state<{
		title: string;
		routePath: string;
		instruction: string;
	} | null>(null);

	get throughputSeries(): ThroughputPoint[] {
		return this.throughputByRange[this.timeframe] ?? [];
	}

	get filteredServices(): ServiceRecord[] {
		const query = this.searchQuery.trim().toLowerCase();
		const statusOrder: Record<ServiceRecord['status'], number> = {
			Incident: 3,
			Degraded: 2,
			Nominal: 1
		};

		const filtered = this.services.filter((svc) => {
			const matchesStatus = this.statusFilter === 'All' || svc.status === this.statusFilter;
			const matchesQuery =
				query === '' ||
				svc.name.toLowerCase().includes(query) ||
				svc.squad.toLowerCase().includes(query) ||
				svc.ownerName.toLowerCase().includes(query) ||
				svc.region.toLowerCase().includes(query);
			return matchesStatus && matchesQuery;
		});

		const dir = this.sortDirection === 'asc' ? 1 : -1;

		return [...filtered].sort((a, b) => {
			if (this.sortField === 'name') {
				return a.name.localeCompare(b.name) * dir;
			}
			if (this.sortField === 'status') {
				return (statusOrder[a.status] - statusOrder[b.status]) * dir;
			}
			return (a[this.sortField] - b[this.sortField]) * dir;
		});
	}

	get selectedService(): ServiceRecord | null {
		if (!this.selectedServiceId) return null;
		return this.services.find((s) => s.id === this.selectedServiceId) ?? null;
	}

	get openIncidents(): IncidentRecord[] {
		return this.incidents.filter((inc) => inc.status === 'Open');
	}

	get kpis() {
		if (this.services.length === 0) {
			return {
				avgUptime: '—',
				avgLatency: null as number | null,
				totalDeploys: 0,
				openIncidentCount: 0,
				avgAllocation: 0
			};
		}

		const avgUptime =
			this.services.reduce((acc, s) => acc + s.uptime, 0) / this.services.length;
		const avgLatency = Math.round(
			this.services.reduce((acc, s) => acc + s.latencyMs, 0) / this.services.length
		);
		const totalDeploys = this.throughputSeries.reduce((acc, p) => acc + p.deploys, 0);
		const openIncidentCount = this.openIncidents.length;
		const avgAllocation =
			this.team.length > 0
				? Math.round(
						this.team.reduce((acc, m) => acc + m.allocationPct, 0) / this.team.length
					)
				: 0;

		return {
			avgUptime: avgUptime.toFixed(2),
			avgLatency,
			totalDeploys,
			openIncidentCount,
			avgAllocation
		};
	}

	toggleSort(field: SortField) {
		if (this.sortField === field) {
			this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
		} else {
			this.sortField = field;
			this.sortDirection = field === 'name' ? 'asc' : 'desc';
		}
	}

	resetFilters() {
		this.searchQuery = '';
		this.statusFilter = 'All';
	}

	selectService(id: string | null) {
		this.selectedServiceId = id;
	}

	openIncidentModal() {
		this.isIncidentModalOpen = true;
	}

	closeIncidentModal() {
		this.isIncidentModalOpen = false;
	}

	logIncident(input: {
		title: string;
		serviceId: string;
		severity: IncidentSeverity;
		assignee: string;
		summary: string;
	}) {
		const targetService = this.services.find((s) => s.id === input.serviceId);
		if (!targetService) return;

		const nextNum = 409 + this.incidents.length - dashboardJson.incidents.length;
		const newIncident: IncidentRecord = {
			id: `INC-${nextNum}`,
			title: input.title.trim(),
			serviceId: targetService.id,
			serviceName: targetService.name,
			severity: input.severity,
			assignee: input.assignee,
			openedAt: 'Just now',
			status: 'Open',
			summary: input.summary.trim() || 'Logged manually from operational overview console.'
		};

		this.incidents = [newIncident, ...this.incidents];

		this.services = this.services.map((svc) => {
			if (svc.id !== targetService.id) return svc;
			const nextStatus = input.severity === 'High' ? 'Incident' : 'Degraded';
			return {
				...svc,
				status: svc.status === 'Incident' ? 'Incident' : nextStatus,
				recentNotes: [`[${newIncident.id}] ${newIncident.title}`, ...svc.recentNotes]
			};
		});

		this.isIncidentModalOpen = false;
	}

	resolveIncident(incidentId: string) {
		const target = this.incidents.find((i) => i.id === incidentId);
		if (!target) return;

		this.incidents = this.incidents.map((inc) =>
			inc.id === incidentId ? { ...inc, status: 'Resolved' } : inc
		);

		const remainingOpenForService = this.incidents.filter(
			(inc) => inc.serviceId === target.serviceId && inc.status === 'Open'
		);

		if (remainingOpenForService.length === 0) {
			this.services = this.services.map((svc) =>
				svc.id === target.serviceId ? { ...svc, status: 'Nominal' } : svc
			);
		}
	}

	reopenIncident(incidentId: string) {
		const target = this.incidents.find((i) => i.id === incidentId);
		if (!target) return;

		this.incidents = this.incidents.map((inc) =>
			inc.id === incidentId ? { ...inc, status: 'Open' } : inc
		);

		this.services = this.services.map((svc) => {
			if (svc.id !== target.serviceId) return svc;
			return {
				...svc,
				status: target.severity === 'High' ? 'Incident' : 'Degraded'
			};
		});
	}

	simulateRefresh() {
		this.isLoading = true;
		setTimeout(() => {
			this.isLoading = false;
		}, 450);
	}

	showDisconnectedNotice(title: string, routePath: string, instruction: string) {
		this.disconnectedNotice = { title, routePath, instruction };
	}

	dismissDisconnectedNotice() {
		this.disconnectedNotice = null;
	}
}

export const opsStore = new OperationsStore();
