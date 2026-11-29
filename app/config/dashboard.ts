export type UserRole =
  | "admin"
  | "project_manager"
  | "site_engineer"
  | "finance_manager"
  | "contractor";

export type DashboardNavIconKey =
  | "overview"
  | "projects"
  | "tasks"
  | "site_reports"
  | "materials"
  | "budgets"
  | "contractors"
  | "analytics"
  | "users"
  | "settings";

export interface DashboardNavItem {
  id: DashboardNavIconKey;
  label: string;
  href: string;
  roles: UserRole[];
}

export interface RoleMetaItem {
  label: string;
  shortLabel: string;
  headline: string;
  subtitle: string;
  focusNote: string;
}

export const DEFAULT_ROLE: UserRole = "project_manager";

export const roleMeta: Record<UserRole, RoleMetaItem> = {
  admin: {
    label: "System Admin",
    shortLabel: "Admin",
    headline: "Company-Wide Intelligence & Control",
    subtitle:
      "Oversee all construction projects, users, permissions, finances, and system settings.",
    focusNote:
      "Monitor company-wide KPIs, audit budget utilization, and manage user role assignments.",
  },
  project_manager: {
    label: "Project Manager",
    shortLabel: "Manager",
    headline: "Project Operations & Delivery",
    subtitle:
      "Manage projects, task assignments, deadlines, milestones, contractors, and site reports.",
    focusNote:
      "Identify delayed tasks, track project completion rates, and review daily site engineer reports.",
  },
  site_engineer: {
    label: "Site Engineer",
    shortLabel: "Engineer",
    headline: "Field Execution & Daily Logs",
    subtitle:
      "Submit daily progress updates, site photos, delay reports, and record material usage.",
    focusNote:
      "Log daily work progress with site photographs and update material consumption against available stock.",
  },
  finance_manager: {
    label: "Finance Manager",
    shortLabel: "Finance",
    headline: "Project Budgets & Cost Control",
    subtitle:
      "Manage project budgets, expense categories, actual vs. estimated costs, and overrun alerts.",
    focusNote:
      "Track budget utilization percentages, record expenses, and flag potential budget overruns early.",
  },
  contractor: {
    label: "Site Contractor",
    shortLabel: "Contractor",
    headline: "Assigned Work & Material Requests",
    subtitle:
      "View assigned projects and tasks, update progress, and submit material requests.",
    focusNote:
      "Complete assigned tasks before deadlines, upload work progress reports, and request required materials.",
  },
};

export const dashboardNavItems: DashboardNavItem[] = [
  {
    id: "overview",
    label: "Overview",
    href: "/dashboard",
    roles: [
      "admin",
      "project_manager",
      "site_engineer",
      "finance_manager",
      "contractor",
    ],
  },
  {
    id: "projects",
    label: "Projects",
    href: "/dashboard/projects",
    roles: [
      "admin",
      "project_manager",
      "site_engineer",
      "finance_manager",
      "contractor",
    ],
  },
  {
    id: "tasks",
    label: "Tasks & Kanban",
    href: "/dashboard/tasks",
    roles: ["admin", "project_manager", "site_engineer", "contractor"],
  },
  {
    id: "site_reports",
    label: "Site Progress",
    href: "/dashboard/site-reports",
    roles: ["admin", "project_manager", "site_engineer", "contractor"],
  },
  {
    id: "materials",
    label: "Materials",
    href: "/dashboard/materials",
    roles: ["admin", "project_manager", "site_engineer", "contractor"],
  },
  {
    id: "budgets",
    label: "Budgets & Expenses",
    href: "/dashboard/finances",
    roles: ["admin", "project_manager", "finance_manager"],
  },
  {
    id: "contractors",
    label: "Contractors",
    href: "/dashboard/contractors",
    roles: ["admin", "project_manager"],
  },
  {
    id: "analytics",
    label: "Reports & Analytics",
    href: "/dashboard/analytics",
    roles: ["admin", "project_manager", "finance_manager"],
  },
  {
    id: "users",
    label: "User Management",
    href: "/dashboard/users",
    roles: ["admin"],
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    roles: [
      "admin",
      "project_manager",
      "site_engineer",
      "finance_manager",
      "contractor",
    ],
  },
];

export function getNavForRole(role: UserRole): DashboardNavItem[] {
  return dashboardNavItems.filter((item) => item.roles.includes(role));
}

export function isRouteAllowedForRole(role: UserRole, pathname: string): boolean {
  const matched = dashboardNavItems.find(
    (item) =>
      pathname === item.href ||
      (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))
  );

  if (!matched) {
    return true;
  }

  return matched.roles.includes(role);
}

// Header Breadcrumbs-এর জন্য বর্তমান পেজের নাম বের করার হেল্পার
export function getActiveDashboardItem(
  pathname?: string
): DashboardNavItem | undefined {
  if (!pathname) return undefined;

  return [...dashboardNavItems]
    .filter(
      (item) =>
        pathname === item.href ||
        (item.href !== "/dashboard" && pathname.startsWith(`${item.href}/`))
    )
    .sort((a, b) => b.href.length - a.href.length)[0];
}

export const dashboardPermissions = {
  canCreateProject: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager",
  canAssignTasks: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager",
  canUpdateTasks: (role: UserRole): boolean =>
    role === "admin" ||
    role === "project_manager" ||
    role === "site_engineer" ||
    role === "contractor",
  canSubmitSiteReports: (role: UserRole): boolean =>
    role === "admin" ||
    role === "project_manager" ||
    role === "site_engineer" ||
    role === "contractor",
  canRecordMaterialUsage: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager" || role === "site_engineer",
  canRequestMaterials: (role: UserRole): boolean =>
    role === "admin" ||
    role === "project_manager" ||
    role === "site_engineer" ||
    role === "contractor",
  canViewFinances: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager" || role === "finance_manager",
  canManageFinances: (role: UserRole): boolean =>
    role === "admin" || role === "finance_manager",
  canManageContractors: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager",
  canViewAnalytics: (role: UserRole): boolean =>
    role === "admin" || role === "project_manager" || role === "finance_manager",
  canManageUsers: (role: UserRole): boolean => role === "admin",
  canEditSystemSettings: (role: UserRole): boolean => role === "admin",
} as const;