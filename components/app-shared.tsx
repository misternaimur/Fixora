import type { ReactNode } from "react";
import {
	LayoutGridIcon,
	Building2Icon,
	KanbanSquareIcon,
	HardHatIcon,
	PackageIcon,
	WalletIcon,
	BriefcaseIcon,
	BarChart3Icon,
	UsersIcon,
	SettingsIcon,
	HelpCircleIcon,
	ActivityIcon,
} from "lucide-react";

export type UserRole =
	| "admin"
	| "project_manager"
	| "site_engineer"
	| "finance_manager"
	| "contractor";

export type SidebarNavItem = {
	title: string;
	path?: string;
	icon?: ReactNode;
	roles?: UserRole[];
	subItems?: SidebarNavItem[];
};

export type SidebarNavGroup = {
	label?: string;
	items: SidebarNavItem[];
};

export const navGroups: SidebarNavGroup[] = [
	{
		items: [
			{
				title: "Overview",
				path: "/dashboard",
				icon: <LayoutGridIcon />,
				roles: [
					"admin",
					"project_manager",
					"site_engineer",
					"finance_manager",
					"contractor",
				],
			},
		],
	},
	{
		label: "Project Operations",
		items: [
			{
				title: "Projects",
				path: "/dashboard/projects",
				icon: <Building2Icon />,
				roles: [
					"admin",
					"project_manager",
					"site_engineer",
					"finance_manager",
					"contractor",
				],
				subItems: [
					{
						title: "All Projects",
						path: "/dashboard/projects",
						roles: [
							"admin",
							"project_manager",
							"site_engineer",
							"finance_manager",
							"contractor",
						],
					},
					{
						title: "Create Project",
						path: "/dashboard/projects/create",
						roles: ["admin", "project_manager"],
					},
					{
						title: "Project Timeline",
						path: "/dashboard/projects/timeline",
						roles: ["admin", "project_manager", "site_engineer"],
					},
				],
			},
			{
				title: "Tasks & Board",
				path: "/dashboard/tasks",
				icon: <KanbanSquareIcon />,
				roles: ["admin", "project_manager", "site_engineer", "contractor"],
				subItems: [
					{
						title: "Task List",
						path: "/dashboard/tasks",
						roles: ["admin", "project_manager", "site_engineer", "contractor"],
					},
					{
						title: "Kanban Board",
						path: "/dashboard/tasks/kanban",
						roles: ["admin", "project_manager", "site_engineer", "contractor"],
					},
				],
			},
			{
				title: "Site Progress",
				path: "/dashboard/site-reports",
				icon: <HardHatIcon />,
				roles: ["admin", "project_manager", "site_engineer", "contractor"],
			},
		],
	},
	{
		label: "Resources & Finance",
		items: [
			{
				title: "Materials & Stock",
				path: "/dashboard/materials",
				icon: <PackageIcon />,
				roles: ["admin", "project_manager", "site_engineer", "contractor"],
				subItems: [
					{
						title: "Inventory Stock",
						path: "/dashboard/materials",
						roles: ["admin", "project_manager", "site_engineer", "contractor"],
					},
					{
						title: "Material Requests",
						path: "/dashboard/materials/requests",
						roles: ["admin", "project_manager", "site_engineer", "contractor"],
					},
					{
						title: "Usage Logs",
						path: "/dashboard/materials/usage",
						roles: ["admin", "project_manager", "site_engineer"],
					},
				],
			},
			{
				title: "Budget & Expenses",
				path: "/dashboard/finances/budgets",
				icon: <WalletIcon />,
				roles: ["admin", "project_manager", "finance_manager"],
				subItems: [
					{
						title: "Project Budgets",
						path: "/dashboard/finances/budgets",
						roles: ["admin", "project_manager", "finance_manager"],
					},
					{
						title: "Expense Records",
						path: "/dashboard/finances/expenses",
						roles: ["admin", "project_manager", "finance_manager"],
					},
				],
			},
			{
				title: "Contractors",
				path: "/dashboard/contractors",
				icon: <BriefcaseIcon />,
				roles: ["admin", "project_manager"],
			},
		],
	},
	{
		label: "Intelligence & Admin",
		items: [
			{
				title: "Reports & Analytics",
				path: "/dashboard/analytics",
				icon: <BarChart3Icon />,
				roles: ["admin", "project_manager", "finance_manager"],
			},
			{
				title: "User Management",
				path: "/dashboard/users",
				icon: <UsersIcon />,
				roles: ["admin"],
			},
			{
				title: "Settings",
				path: "/dashboard/settings/profile",
				icon: <SettingsIcon />,
				roles: [
					"admin",
					"project_manager",
					"site_engineer",
					"finance_manager",
					"contractor",
				],
				subItems: [
					{
						title: "Profile Settings",
						path: "/dashboard/settings/profile",
						roles: [
							"admin",
							"project_manager",
							"site_engineer",
							"finance_manager",
							"contractor",
						],
					},
					{
						title: "Company & System",
						path: "/dashboard/settings/company",
						roles: ["admin"],
					},
				],
			},
		],
	},
];

export const footerNavLinks: SidebarNavItem[] = [
	{
		title: "Help & Docs",
		path: "/dashboard/help",
		icon: <HelpCircleIcon />,
		roles: [
			"admin",
			"project_manager",
			"site_engineer",
			"finance_manager",
			"contractor",
		],
	},
	{
		title: "Activity Logs",
		path: "/dashboard/activity-logs",
		icon: <ActivityIcon />,
		roles: ["admin", "project_manager"],
	},
];

export function getNavGroupsByRole(role: UserRole): SidebarNavGroup[] {
	return navGroups
		.map((group) => ({
			...group,
			items: group.items
				.filter((item) => !item.roles || item.roles.includes(role))
				.map((item) => ({
					...item,
					subItems: item.subItems?.filter(
						(sub) => !sub.roles || sub.roles.includes(role)
					),
				})),
		}))
		.filter((group) => group.items.length > 0);
}

export function getFooterLinksByRole(role: UserRole): SidebarNavItem[] {
	return footerNavLinks.filter(
		(item) => !item.roles || item.roles.includes(role)
	);
}

export const navLinks: SidebarNavItem[] = [
	...navGroups.flatMap((group) =>
		group.items.flatMap((item) =>
			item.subItems?.length ? [item, ...item.subItems] : [item]
		)
	),
	...footerNavLinks,
];