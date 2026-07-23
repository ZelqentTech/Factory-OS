import React from "react";
import {
  LayoutDashboard,
  ShoppingCart,
  Layers,
  Cpu,
  Package,
  Boxes,
  Truck,
  Users,
  Building2,
  FileText,
  DollarSign,
  ClipboardCheck,
  Wrench,
  UserCheck,
  FolderOpen,
  Settings,
  Bell,
  BarChart3,
  Calendar,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  LucideIcon,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNotifications } from "../../context/NotificationContext";
import { isModuleAllowedForRole } from "../../config/rbac";
import { BrandLogo } from "./BrandLogo";

interface SidebarProps {
  activeModule: string;
  setActiveModule: (module: string) => void;
  collapsed: boolean;
  setCollapsed: (collapsed: boolean) => void;
  onOpenCopilot: () => void;
}

interface NavItem {
  key: string;
  label: string;
  icon: LucideIcon;
  badge?: number;
  permission?: string;
}

interface NavGroup {
  category: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeModule,
  setActiveModule,
  collapsed,
  setCollapsed,
  onOpenCopilot,
}) => {
  const { currentUser } = useAuth();
  const { unreadCount } = useNotifications();

  const groups: NavGroup[] = [
    {
      category: "Command Center",
      items: [
        { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
        { key: "notifications", label: "Notifications", icon: Bell, badge: unreadCount },
        { key: "analytics", label: "Reports & Analytics", icon: BarChart3 },
      ],
    },
    {
      category: "Manufacturing Operations",
      items: [
        { key: "production-planning", label: "Production Schedule", icon: Calendar },
        { key: "work-orders", label: "Work Orders", icon: Layers },
        { key: "bom-catalog", label: "BOM Catalog", icon: Boxes },
        { key: "machines", label: "Machines & OEE", icon: Cpu },
        { key: "maintenance", label: "Preventive Maintenance", icon: Wrench },
        { key: "quality", label: "Quality Control", icon: ClipboardCheck },
      ],
    },
    {
      category: "Supply Chain & Inventory",
      items: [
        { key: "inventory", label: "Raw Materials", icon: Package },
        { key: "finished-goods", label: "Finished Goods", icon: Boxes },
        { key: "warehouses", label: "Warehouses & Racks", icon: Building2 },
        { key: "purchase", label: "Purchase & RFQs", icon: ShoppingCart },
        { key: "suppliers", label: "Suppliers Directory", icon: Users },
      ],
    },
    {
      category: "Commercial & Logistics",
      items: [
        { key: "orders", label: "Sales Orders", icon: FileText },
        { key: "customers", label: "Customer CRM", icon: Users },
        { key: "dispatch", label: "Dispatch & Logistics", icon: Truck },
      ],
    },
    {
      category: "Workforce & Finance",
      items: [
        { key: "employees", label: "Employee Directory", icon: Users },
        { key: "payroll", label: "Attendance & Payroll", icon: UserCheck },
        { key: "accounting", label: "Financial Accounting", icon: DollarSign },
      ],
    },
    {
      category: "System & Vault",
      items: [
        { key: "documents", label: "Document Vault", icon: FolderOpen },
        { key: "settings", label: "Settings & RBAC", icon: Settings },
      ],
    },
  ];

  return (
    <aside
      className={`relative flex flex-col border-r border-slate-200 dark:border-slate-800 bg-slate-900 text-slate-300 transition-all duration-300 z-30 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      {/* Brand Header */}
      <div className="flex items-center justify-between h-16 px-3 border-b border-slate-800/80 shrink-0">
        {!collapsed ? (
          <BrandLogo size="sm" showTagline={true} />
        ) : (
          <div className="mx-auto">
            <BrandLogo size="sm" showTagline={false} />
          </div>
        )}

        <button
          onClick={() => setCollapsed(!collapsed)}
          className="hidden sm:flex rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition shrink-0"
        >
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
      </div>

      {/* AI Copilot Quick Launch Bar */}
      {!collapsed && (
        <div className="p-3 border-b border-slate-800/80">
          <button
            onClick={onOpenCopilot}
            className="w-full flex items-center justify-between rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-2.5 text-white shadow-xs hover:opacity-95 transition group"
          >
            <div className="flex items-center gap-2 text-xs font-semibold">
              <Sparkles className="h-4 w-4 text-amber-300 animate-pulse" />
              <span>AI Copilot Active</span>
            </div>
            <span className="text-[10px] bg-white/20 px-1.5 py-0.5 rounded font-mono">
              ⌘J
            </span>
          </button>
        </div>
      )}

      {/* Navigation Links Stream */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-4">
        {groups
          .map((group) => ({
            ...group,
            items: group.items.filter((item) =>
              isModuleAllowedForRole(item.key, currentUser.role)
            ),
          }))
          .filter((group) => group.items.length > 0)
          .map((group, idx) => (
            <div key={idx}>
              {!collapsed && (
                <span className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-500 block mb-1">
                  {group.category}
                </span>
              )}
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeModule === item.key;
                  return (
                    <button
                      key={item.key}
                      onClick={() => setActiveModule(item.key)}
                      title={collapsed ? item.label : undefined}
                      className={`w-full flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition ${
                        isActive
                          ? "bg-blue-600 text-white font-semibold shadow-xs"
                          : "text-slate-400 hover:bg-slate-800/70 hover:text-slate-200"
                      }`}
                    >
                      <Icon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-slate-400"}`} />
                      {!collapsed && <span className="truncate flex-1 text-left">{item.label}</span>}
                      {!collapsed && item.badge !== undefined && item.badge > 0 && (
                        <span className="rounded-full bg-rose-500 text-white px-1.5 py-0.5 text-[10px] font-bold">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
      </div>

      {/* User Role Footer */}
      <div className="border-t border-slate-800/80 p-3 shrink-0">
        <div className="flex items-center gap-2.5">
          <img
            src={currentUser.avatar}
            alt={currentUser.name}
            className="h-8 w-8 rounded-full object-cover border border-slate-700 shrink-0"
          />
          {!collapsed && (
            <div className="flex flex-col truncate text-left">
              <span className="text-xs font-semibold text-white truncate">
                {currentUser.name}
              </span>
              <span className="text-[10px] text-amber-400 font-medium truncate">
                {currentUser.role}
              </span>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
};

