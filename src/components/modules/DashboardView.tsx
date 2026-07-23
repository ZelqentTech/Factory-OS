import React from "react";
import { DashboardResolver } from "../dashboards/DashboardResolver";

interface DashboardViewProps {
  onNavigateModule: (moduleKey: string) => void;
  onOpenPrintModal: (docType: "Invoice" | "WorkOrder", data: any) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onNavigateModule,
  onOpenPrintModal,
}) => {
  return (
    <DashboardResolver
      onNavigateModule={onNavigateModule}
      onOpenPrintModal={onOpenPrintModal}
    />
  );
};

