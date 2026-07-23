import { UserRole } from "../types";

export interface ModulePermission {
  moduleKey: string;
  moduleName: string;
  allowedRoles: UserRole[];
  description: string;
}

export const MODULE_PERMISSIONS: Record<string, ModulePermission> = {
  dashboard: {
    moduleKey: "dashboard",
    moduleName: "Command Center Dashboard",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Warehouse Manager",
      "Purchase Manager",
      "Sales Manager",
      "Quality Inspector",
      "Machine Operator",
      "Maintenance Engineer",
      "HR Manager",
      "Accountant",
      "Dispatch Manager",
      "Supplier",
      "Customer Portal",
    ],
    description: "Role-customized executive and operational overview dashboard.",
  },
  notifications: {
    moduleKey: "notifications",
    moduleName: "Live Alerts & Telemetry Logs",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Warehouse Manager",
      "Purchase Manager",
      "Sales Manager",
      "Quality Inspector",
      "Machine Operator",
      "Maintenance Engineer",
      "HR Manager",
      "Accountant",
      "Dispatch Manager",
      "Supplier",
      "Customer Portal",
    ],
    description: "System notifications and role-specific operational alerts.",
  },
  analytics: {
    moduleKey: "analytics",
    moduleName: "Executive Intelligence & Analytics",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Accountant",
      "Sales Manager",
      "Purchase Manager",
    ],
    description: "Plant OEE trends, scrap loss, financial roll-ups & executive reporting.",
  },
  "production-planning": {
    moduleKey: "production-planning",
    moduleName: "Production Schedule & Gantt",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Maintenance Engineer",
    ],
    description: "Master production schedule, shift capacity planning & assembly lines.",
  },
  "work-orders": {
    moduleKey: "work-orders",
    moduleName: "Shop Floor Work Orders",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Machine Operator",
      "Quality Inspector",
      "Maintenance Engineer",
    ],
    description: "Job cards, production batch tracking and stage execution.",
  },
  "bom-catalog": {
    moduleKey: "bom-catalog",
    moduleName: "BOM Catalog & Engineering",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Quality Inspector",
      "Purchase Manager",
    ],
    description: "Bill of materials, multi-level assemblies and component recipes.",
  },
  machines: {
    moduleKey: "machines",
    moduleName: "Machines & Telemetry",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Machine Operator",
      "Maintenance Engineer",
    ],
    description: "IoT sensor telemetry, OEE monitoring and machine status.",
  },
  maintenance: {
    moduleKey: "maintenance",
    moduleName: "Preventive Maintenance",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Maintenance Engineer",
      "Machine Operator",
    ],
    description: "Machine servicing logs, spare parts and breakdown tickets.",
  },
  quality: {
    moduleKey: "quality",
    moduleName: "Quality Control & QC",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Quality Inspector",
    ],
    description: "Batch inspection records, defect tracking and FTPR analytics.",
  },
  inventory: {
    moduleKey: "inventory",
    moduleName: "Raw Material Inventory",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Warehouse Manager",
      "Purchase Manager",
      "Production Manager",
    ],
    description: "Stock ledger, material reorder triggers and bin locations.",
  },
  "finished-goods": {
    moduleKey: "finished-goods",
    moduleName: "Finished Goods Inventory",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Warehouse Manager",
      "Sales Manager",
      "Dispatch Manager",
    ],
    description: "Ready-for-dispatch product stock and lot tracking.",
  },
  warehouses: {
    moduleKey: "warehouses",
    moduleName: "Warehouses & Rack Management",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Warehouse Manager",
    ],
    description: "Plant storage zones, rack occupancy and barcode binning.",
  },
  purchase: {
    moduleKey: "purchase",
    moduleName: "Purchase Management & RFQs",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Purchase Manager",
      "Accountant",
    ],
    description: "Purchase requisitions, vendor POs and material receiving.",
  },
  suppliers: {
    moduleKey: "suppliers",
    moduleName: "Suppliers Directory",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Purchase Manager",
    ],
    description: "Vendor profiles, ratings, contracts and lead-times.",
  },
  orders: {
    moduleKey: "orders",
    moduleName: "Sales Orders & CRM",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Sales Manager",
      "Accountant",
      "Customer Portal",
    ],
    description: "Customer sales orders, pricing quotes and order progress.",
  },
  customers: {
    moduleKey: "customers",
    moduleName: "Customer Directory",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Sales Manager",
    ],
    description: "Client accounts, credit limits and outstanding receivables.",
  },
  dispatch: {
    moduleKey: "dispatch",
    moduleName: "Dispatch & Logistics",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Dispatch Manager",
      "Warehouse Manager",
    ],
    description: "Shipment packing, delivery notes, fleet tracking and GATE passes.",
  },
  employees: {
    moduleKey: "employees",
    moduleName: "Employee Directory & HR",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "HR Manager",
    ],
    description: "Staff profiles, departments, skill certifications and contracts.",
  },
  payroll: {
    moduleKey: "payroll",
    moduleName: "Attendance & Payroll",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "HR Manager",
      "Accountant",
    ],
    description: "Biometric punch logs, overtime multiplier and salary payslips.",
  },
  accounting: {
    moduleKey: "accounting",
    moduleName: "Financial Accounting & General Ledger",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Accountant",
    ],
    description: "Double-entry general ledger, GST liabilities, P&L statement.",
  },
  documents: {
    moduleKey: "documents",
    moduleName: "Engineering Document Vault",
    allowedRoles: [
      "Super Admin",
      "Factory Owner",
      "General Manager",
      "Production Manager",
      "Quality Inspector",
      "Maintenance Engineer",
      "HR Manager",
      "Accountant",
    ],
    description: "CAD blueprints, machine manuals, ISO standards and contracts.",
  },
  settings: {
    moduleKey: "settings",
    moduleName: "Plant Settings & RBAC",
    allowedRoles: ["Super Admin", "Factory Owner", "General Manager"],
    description: "Factory registration, tax settings and granular security rules.",
  },
};

export const isModuleAllowedForRole = (moduleKey: string, role: UserRole): boolean => {
  if (role === "Super Admin" || role === "Factory Owner") return true;
  const permission = MODULE_PERMISSIONS[moduleKey];
  if (!permission) return true; // Default allow if unknown
  return permission.allowedRoles.includes(role);
};
