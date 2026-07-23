import React, { useState, useEffect } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { ERPDataProvider, useERPData } from "./context/ERPDataContext";
import { NotificationProvider } from "./context/NotificationContext";
import { RBACGuard } from "./components/common/RBACGuard";
import { isModuleAllowedForRole } from "./config/rbac";

import { Sidebar } from "./components/common/Sidebar";
import { Header } from "./components/common/Header";
import { GlobalSearchModal } from "./components/common/GlobalSearchModal";
import { BarcodeQrScannerModal } from "./components/common/BarcodeQrScannerModal";
import { KeyboardShortcutsModal } from "./components/common/KeyboardShortcutsModal";
import { PrintPdfModal } from "./components/common/PrintPdfModal";
import { AiCopilotDrawer } from "./components/common/AiCopilotDrawer";
import { LoginView } from "./components/auth/LoginView";

import { DashboardView } from "./components/modules/DashboardView";
import { OrdersView } from "./components/modules/OrdersView";
import { ProductionPlanningView } from "./components/modules/ProductionPlanningView";
import { WorkOrdersView } from "./components/modules/WorkOrdersView";
import { MachinesView } from "./components/modules/MachinesView";
import { PreventiveMaintenanceView } from "./components/modules/PreventiveMaintenanceView";
import { BomCatalogView } from "./components/modules/BomCatalogView";
import { RawMaterialInventoryView } from "./components/modules/RawMaterialInventoryView";
import { FinishedGoodsView } from "./components/modules/FinishedGoodsView";
import { WarehouseView } from "./components/modules/WarehouseView";
import { PurchaseManagementView } from "./components/modules/PurchaseManagementView";
import { SuppliersView } from "./components/modules/SuppliersView";
import { CustomersView } from "./components/modules/CustomersView";
import { QualityControlView } from "./components/modules/QualityControlView";
import { DispatchView } from "./components/modules/DispatchView";
import { EmployeesView } from "./components/modules/EmployeesView";
import { AttendancePayrollView } from "./components/modules/AttendancePayrollView";
import { AccountingView } from "./components/modules/AccountingView";
import { DocumentManagementView } from "./components/modules/DocumentManagementView";
import { ReportsAnalyticsView } from "./components/modules/ReportsAnalyticsView";
import { NotificationsView } from "./components/modules/NotificationsView";
import { SettingsView } from "./components/modules/SettingsView";

const MainLayout: React.FC = () => {
  const { currentUser } = useAuth();
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Modals state
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isScannerOpen, setIsScannerOpen] = useState<boolean>(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [isCopilotOpen, setIsCopilotOpen] = useState<boolean>(false);
  const [printModalData, setPrintModalData] = useState<{
    isOpen: boolean;
    docType: "Invoice" | "WorkOrder";
    data: any;
  }>({
    isOpen: false,
    docType: "Invoice",
    data: null,
  });

  // Global Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K => Search
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
      // Cmd/Ctrl + B => Scanner
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "b") {
        e.preventDefault();
        setIsScannerOpen((prev) => !prev);
      }
      // Cmd/Ctrl + J => Copilot
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "j") {
        e.preventDefault();
        setIsCopilotOpen((prev) => !prev);
      }
      // Shift + ? => Shortcuts
      if (e.key === "?" && !["INPUT", "TEXTAREA", "SELECT"].includes((e.target as HTMLElement)?.tagName)) {
        e.preventDefault();
        setIsShortcutsOpen(true);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleOpenPrintModal = (docType: "Invoice" | "WorkOrder", data: any) => {
    setPrintModalData({
      isOpen: true,
      docType,
      data,
    });
  };

  const renderActiveModule = () => {
    switch (activeModule) {
      case "dashboard":
        return <DashboardView onNavigateModule={setActiveModule} onOpenPrintModal={handleOpenPrintModal} />;
      case "orders":
        return <OrdersView onOpenPrintModal={handleOpenPrintModal} />;
      case "production-planning":
        return <ProductionPlanningView />;
      case "work-orders":
        return <WorkOrdersView />;
      case "machines":
        return <MachinesView />;
      case "maintenance":
        return <PreventiveMaintenanceView />;
      case "bom-catalog":
        return <BomCatalogView />;
      case "inventory":
        return <RawMaterialInventoryView />;
      case "finished-goods":
        return <FinishedGoodsView />;
      case "warehouses":
        return <WarehouseView />;
      case "purchase":
        return <PurchaseManagementView />;
      case "suppliers":
        return <SuppliersView />;
      case "customers":
        return <CustomersView />;
      case "quality":
        return <QualityControlView />;
      case "dispatch":
        return <DispatchView />;
      case "employees":
        return <EmployeesView />;
      case "payroll":
        return <AttendancePayrollView />;
      case "accounting":
        return <AccountingView />;
      case "documents":
        return <DocumentManagementView />;
      case "analytics":
        return <ReportsAnalyticsView />;
      case "notifications":
        return <NotificationsView />;
      case "settings":
        return <SettingsView />;
      default:
        return <DashboardView onNavigateModule={setActiveModule} onOpenPrintModal={handleOpenPrintModal} />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans antialiased">
      {/* Desktop Sidebar Navigation */}
      <div className="hidden sm:flex shrink-0">
        <Sidebar
          activeModule={activeModule}
          setActiveModule={(mod) => {
            setActiveModule(mod);
            setIsMobileMenuOpen(false);
          }}
          collapsed={sidebarCollapsed}
          setCollapsed={setSidebarCollapsed}
          onOpenCopilot={() => setIsCopilotOpen(true)}
        />
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 sm:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="relative flex-1 max-w-xs w-full bg-slate-900 h-full shadow-2xl z-10 flex flex-col">
            <Sidebar
              activeModule={activeModule}
              setActiveModule={(mod) => {
                setActiveModule(mod);
                setIsMobileMenuOpen(false);
              }}
              collapsed={false}
              setCollapsed={() => setIsMobileMenuOpen(false)}
              onOpenCopilot={() => {
                setIsCopilotOpen(true);
                setIsMobileMenuOpen(false);
              }}
            />
          </div>
        </div>
      )}

      {/* Main App Layout Content */}
      <div className="flex flex-1 flex-col overflow-hidden min-w-0">
        <Header
          onOpenSearch={() => setIsSearchOpen(true)}
          onOpenScanner={() => setIsScannerOpen(true)}
          onOpenShortcuts={() => setIsShortcutsOpen(true)}
          onOpenCopilot={() => setIsCopilotOpen(true)}
          onNavigateModule={setActiveModule}
          onToggleMobileMenu={() => setIsMobileMenuOpen((prev) => !prev)}
        />

        {/* Scrollable View Container */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="mx-auto max-w-7xl">
            <RBACGuard moduleKey={activeModule} onNavigateHome={() => setActiveModule("dashboard")}>
              {renderActiveModule()}
            </RBACGuard>
          </div>
        </main>
      </div>

      {/* Global Overlays & Modals */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateModule={setActiveModule}
      />

      <BarcodeQrScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onScanSuccess={(code) => {
          setIsScannerOpen(false);
          setActiveModule("inventory");
        }}
      />

      <KeyboardShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <AiCopilotDrawer
        isOpen={isCopilotOpen}
        onClose={() => setIsCopilotOpen(false)}
      />

      {printModalData.isOpen && (
        <PrintPdfModal
          isOpen={printModalData.isOpen}
          onClose={() => setPrintModalData((prev) => ({ ...prev, isOpen: false }))}
          docType={printModalData.docType}
          data={printModalData.data}
        />
      )}
    </div>
  );
};

const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <LoginView />;
  }

  return <MainLayout />;
};

export function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <NotificationProvider>
          <ERPDataProvider>
            <AppContent />
          </ERPDataProvider>
        </NotificationProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
