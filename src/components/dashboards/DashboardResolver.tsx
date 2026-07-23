import React from "react";
import { useAuth } from "../../context/AuthContext";
import { ExecutiveDashboard } from "./ExecutiveDashboard";
import { OperatorDashboard } from "./OperatorDashboard";
import { WarehouseDashboard } from "./WarehouseDashboard";
import { SalesDashboard } from "./SalesDashboard";
import { QualityDashboard } from "./QualityDashboard";
import { HRFinanceDashboard } from "./HRFinanceDashboard";
import { MaintenanceDashboard } from "./MaintenanceDashboard";

interface DashboardResolverProps {
  onNavigateModule: (moduleKey: string) => void;
  onOpenPrintModal: (docType: "Invoice" | "WorkOrder", data: any) => void;
}

/**
  DashboardResolver maps the current logged-in user's role to its dedicated,
  specialized dashboard interface (e.g. Machine Status & Shift for Operators,
  Storage & Rack for Warehouse Managers, Financial Ledger for HR/Finance, etc.)
 */
export const DashboardResolver: React.FC<DashboardResolverProps> = ({
  onNavigateModule,
  onOpenPrintModal,
}) => {
  const { currentUser } = useAuth();

  switch (currentUser.role) {
    case "Machine Operator":
      return <OperatorDashboard onNavigateModule={onNavigateModule} />;

    case "Warehouse Manager":
      return <WarehouseDashboard onNavigateModule={onNavigateModule} />;

    case "Sales Manager":
    case "Customer Portal":
      return <SalesDashboard onNavigateModule={onNavigateModule} />;

    case "Quality Inspector":
      return <QualityDashboard onNavigateModule={onNavigateModule} />;

    case "HR Manager":
    case "Accountant":
      return <HRFinanceDashboard onNavigateModule={onNavigateModule} />;

    case "Maintenance Engineer":
      return <MaintenanceDashboard onNavigateModule={onNavigateModule} />;

    case "Super Admin":
    case "Factory Owner":
    case "General Manager":
    case "Production Manager":
    case "Purchase Manager":
    case "Dispatch Manager":
    default:
      return (
        <ExecutiveDashboard
          onNavigateModule={onNavigateModule}
          onOpenPrintModal={onOpenPrintModal}
        />
      );
  }
};
