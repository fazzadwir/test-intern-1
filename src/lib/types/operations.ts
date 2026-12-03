export type ServiceStatus = 'Nominal' | 'Degraded' | 'Incident';
export type StatusFilter = 'All' | ServiceStatus;
export type TimeframeRange = '7d' | '14d' | '30d';
export type IncidentSeverity = 'High' | 'Medium' | 'Low';
export type SortField = 'name' | 'uptime' | 'latencyMs' | 'deploys' | 'status';
export type SortDirection = 'asc' | 'desc';

export interface ServiceRecord {
	id: string;
	name: string;
	squad: string;
	ownerName: string;
	ownerId: string;
	region: string;
	uptime: number;
	latencyMs: number;
	deploys: number;
	errorRate: number;
	status: ServiceStatus;
	lastDeployedAt: string;
	recentNotes: string[];
}

export interface IncidentRecord {
	id: string;
	title: string;
	serviceId: string;
	serviceName: string;
	severity: IncidentSeverity;
	assignee: string;
	openedAt: string;
	status: 'Open' | 'Resolved';
	summary: string;
}

export interface ThroughputPoint {
	label: string;
	deploys: number;
	incidents: number;
	successRate: number;
}

export interface TeamMember {
	id: string;
	name: string;
	role: string;
	squad: string;
	avatarUrl: string | null;
	initials: string;
	allocationPct: number;
	openReviews: number;
	onCall: boolean;
	weeklyDeploys: number;
}
