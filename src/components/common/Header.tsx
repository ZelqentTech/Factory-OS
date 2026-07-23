import React, { useState } from "react";
import {
  Search,
  QrCode,
  Bell,
  Sun,
  Moon,
  Sparkles,
  HelpCircle,
  User,
  Check,
  ChevronDown,
  LogOut,
  Activity,
  Radio,
  Menu,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/ThemeContext";
import { useNotifications } from "../../context/NotificationContext";
import { useERPData } from "../../context/ERPDataContext";

interface HeaderProps {
  onOpenSearch: () => void;
  onOpenScanner: () => void;
  onOpenShortcuts: () => void;
  onOpenCopilot: () => void;
  onNavigateModule: (moduleKey: string) => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenSearch,
  onOpenScanner,
  onOpenShortcuts,
  onOpenCopilot,
  onNavigateModule,
  onToggleMobileMenu,
}) => {
  const { currentUser, switchRole, allUsers, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();
  const erpData = useERPData();

  const [showRoleDropdown, setShowRoleDropdown] = useState(false);
  const [showNotifPopover, setShowNotifPopover] = useState(false);

  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-20 flex items-center justify-between px-3 sm:px-6">
      {/* Left Area: Mobile Menu + Global Search Trigger & Real-time Telemetry Status */}
      <div className="flex items-center gap-2 sm:gap-3">
        {onToggleMobileMenu && (
          <button
            onClick={onToggleMobileMenu}
            className="sm:hidden p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
            title="Toggle Menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        )}

        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs text-slate-500 dark:text-slate-400 hover:border-blue-500 hover:text-slate-900 dark:hover:text-white transition w-36 sm:w-64"
        >
          <Search className="h-3.5 w-3.5 text-slate-400 shrink-0" />
          <span className="truncate">Search everywhere...</span>
          <kbd className="hidden sm:inline-block ml-auto rounded border border-slate-200 dark:border-slate-700 bg-slate-200/60 dark:bg-slate-700/60 px-1.5 py-0.5 text-[10px] font-mono">
            ⌘K
          </kbd>
        </button>

        {/* QR Scanner Trigger */}
        <button
          onClick={onOpenScanner}
          title="Barcode & QR Scanner"
          className="hidden md:flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-300 hover:border-blue-500 transition"
        >
          <QrCode className="h-3.5 w-3.5 text-blue-500" />
          <span>Scanner</span>
        </button>

        {/* Live Telemetry Streaming Indicator */}
        <div className="hidden xl:flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-50/50 dark:bg-emerald-950/30 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          <Activity className="h-3.5 w-3.5 animate-pulse text-emerald-500" />
          <span>LIVE TELEMETRY ACTIVE</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* AI Copilot Icon */}
        <button
          onClick={onOpenCopilot}
          title="FactoryOS AI Copilot"
          className="rounded-xl border border-blue-500/30 bg-blue-50 dark:bg-blue-950/40 p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-100 transition"
        >
          <Sparkles className="h-4 w-4" />
        </button>

        {/* Theme Mode Toggle */}
        <button
          onClick={toggleTheme}
          title="Toggle Light / Dark Mode"
          className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          {theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-600" />}
        </button>

        {/* Shortcuts Guide Button */}
        <button
          onClick={onOpenShortcuts}
          title="Keyboard Shortcuts"
          className="hidden sm:flex rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
        >
          <HelpCircle className="h-4 w-4" />
        </button>

        {/* Notifications Popover */}
        <div className="relative">
          <button
            onClick={() => setShowNotifPopover(!showNotifPopover)}
            className="relative rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            <Bell className="h-4 w-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {showNotifPopover && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-50 p-3 animate-in fade-in duration-200">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2 mb-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <Radio className="h-3.5 w-3.5 text-blue-500 animate-pulse" />
                  Live System Alerts
                </span>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllAsRead}
                    className="text-[10px] text-blue-500 font-semibold hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-64 overflow-y-auto space-y-2">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-400 text-center py-4">No notifications</p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        markAsRead(n.id);
                        if (n.linkModule) onNavigateModule(n.linkModule);
                        setShowNotifPopover(false);
                      }}
                      className={`p-2 rounded-lg text-xs cursor-pointer border transition ${
                        n.read
                          ? "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800"
                          : "bg-blue-50/70 dark:bg-blue-950/40 border-blue-200 dark:border-blue-900"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-900 dark:text-white">
                          {n.title}
                        </span>
                        <span className="text-[9px] text-slate-400">{n.timestamp}</span>
                      </div>
                      <p className="text-[11px] text-slate-600 dark:text-slate-300 mt-1 line-clamp-2">
                        {n.message}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Enterprise User Profile & Role Switcher Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowRoleDropdown(!showRoleDropdown)}
            className="flex items-center gap-2 rounded-xl border border-blue-500/30 bg-blue-50/80 dark:bg-blue-950/50 px-3 py-1.5 text-xs text-blue-700 dark:text-blue-300 font-semibold hover:bg-blue-100 transition"
          >
            <User className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden lg:inline">{currentUser.name} ({currentUser.role})</span>
            <span className="lg:hidden">{currentUser.role}</span>
            <ChevronDown className="h-3.5 w-3.5 opacity-70" />
          </button>

          {showRoleDropdown && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl z-50 p-2 animate-in fade-in duration-200 max-h-96 overflow-y-auto">
              <div className="px-3 py-2 border-b border-slate-200 dark:border-slate-800 mb-1">
                <p className="text-xs font-bold text-slate-900 dark:text-white">{currentUser.name}</p>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">{currentUser.email}</p>
                <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 text-[10px] font-bold border border-blue-500/20">
                  {currentUser.role} • {currentUser.department}
                </span>
              </div>

              <div className="px-2 py-1">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold block mb-1">
                  Switch Active Role (RBAC Testing)
                </span>
                {allUsers.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => {
                      switchRole(u.role);
                      setShowRoleDropdown(false);
                    }}
                    className={`w-full flex items-center justify-between rounded-lg p-2 text-left text-xs transition ${
                      currentUser.role === u.role
                        ? "bg-blue-600 text-white font-semibold"
                        : "hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="h-5 w-5 rounded-full object-cover shrink-0"
                      />
                      <div>
                        <p className="font-medium">{u.name}</p>
                        <p className={`text-[10px] ${currentUser.role === u.role ? "text-blue-100" : "text-slate-400"}`}>
                          {u.role}
                        </p>
                      </div>
                    </div>
                    {currentUser.role === u.role && <Check className="h-3.5 w-3.5 shrink-0" />}
                  </button>
                ))}
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 mt-2 pt-2 px-1">
                <button
                  onClick={() => {
                    setShowRoleDropdown(false);
                    logout();
                  }}
                  className="w-full flex items-center justify-center gap-2 rounded-lg p-2 bg-rose-500/10 hover:bg-rose-500/20 text-rose-600 dark:text-rose-400 text-xs font-bold transition border border-rose-500/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  <span>Log Out of Session</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

