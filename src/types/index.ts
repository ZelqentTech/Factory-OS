// FactoryOS 360 Enterprise ERP Types

export type UserRole =
  | "Super Admin"
  | "Factory Owner"
  | "General Manager"
  | "Production Manager"
  | "Warehouse Manager"
  | "Purchase Manager"
  | "Sales Manager"
  | "Quality Inspector"
  | "Machine Operator"
  | "Maintenance Engineer"
  | "HR Manager"
  | "Accountant"
  | "Dispatch Manager"
  | "Supplier"
  | "Customer Portal";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
  factoryId: string;
  factoryName: string;
  permissions: string[];
}

export interface FactoryProfile {
  id: string;
  name: string;
  tagline: string;
  industry: "Furniture" | "Steel" | "Plastic" | "Packaging" | "Garments" | "Food Processing" | "Electronics" | "Chemical" | "Automotive" | "Printing" | "Heavy Fabrication & Auto Components";
  address: string;
  taxRegistrationNumber: string; // GST / VAT
  phone: string;
  email: string;
  shiftsPerDay: number;
  operatingHoursPerShift: number;
  currency: string;
}

export type OrderPriority = "Low" | "Normal" | "High" | "Urgent";
export type OrderStatus =
  | "New"
  | "Planning"
  | "Production"
  | "Quality"
  | "Ready"
  | "Dispatched"
  | "Delivered"
  | "Cancelled";

export interface SalesOrderItem {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  specifications?: string;
}

export interface SalesOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  priority: OrderPriority;
  status: OrderStatus;
  orderDate: string;
  expectedDeliveryDate: string;
  items: SalesOrderItem[];
  subtotal: number;
  taxAmount: number;
  grandTotal: number;
  notes?: string;
  progressPercent: number;
  assignedWorkOrdersCount: number;
}

export interface Customer {
  id: string;
  code: string;
  name: string;
  companyName: string;
  email: string;
  phone: string;
  address: string;
  gstNumber: string;
  creditLimit: number;
  outstandingBalance: number;
  totalOrders: number;
  rating: number; // 1-5
  notes?: string;
}

export interface Supplier {
  id: string;
  code: string;
  name: string;
  contactPerson: string;
  email: string;
  phone: string;
  category: string;
  gstNumber: string;
  rating: number; // 1-5
  onTimeDeliveryRate: number; // percentage
  qualityScore: number; // percentage
  leadTimeDays: number;
  contractStatus: "Active" | "Under Review" | "Expired";
}

export interface BomItem {
  id: string;
  materialId: string;
  materialName: string;
  sku: string;
  requiredQuantity: number;
  unit: string;
  unitCost: number;
  totalCost: number;
  wastePercentage: number;
}

export interface ManufacturingStep {
  stepNumber: number;
  name: string;
  workCenter: string;
  estimatedMinutes: number;
  costPerHour: number;
}

export interface ProductBOM {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  category: string;
  version: string;
  items: BomItem[];
  steps: ManufacturingStep[];
  totalMaterialCost: number;
  totalLaborCost: number;
  estimatedManufacturingTimeMinutes: number;
  totalUnitCost: number;
  sellingPrice: number;
  marginPercent: number;
  image?: string;
}

export type MachineStatus = "Running" | "Idle" | "Maintenance" | "Breakdown";

export interface Machine {
  id: string;
  code: string;
  name: string;
  model: string;
  section: string;
  warehouseId: string;
  status: MachineStatus;
  oeePercent: number;
  availabilityPercent: number;
  performancePercent: number;
  qualityRatePercent: number;
  temperatureCelsius: number;
  vibrationMms: number;
  powerKw: number;
  rpm: number;
  operatingHoursTotal: number;
  lastMaintenanceDate: string;
  nextMaintenanceDate: string;
  operatorId?: string;
  operatorName?: string;
  qrCodeToken: string;
}

export interface PreventiveMaintenanceTask {
  id: string;
  machineId: string;
  machineName: string;
  taskTitle: string;
  frequencyDays: number;
  lastCompletedDate: string;
  nextDueDate: string;
  priority: "Low" | "Medium" | "High";
  status: "Scheduled" | "In Progress" | "Completed" | "Overdue";
  assignedTechnician: string;
  estimatedCost: number;
  checklist: { id: string; item: string; completed: boolean }[];
  sparePartsUsed?: { materialId: string; name: string; qty: number; cost: number }[];
}

export interface WorkOrder {
  id: string;
  workOrderNumber: string;
  orderId?: string;
  orderNumber?: string;
  productId: string;
  productName: string;
  sku: string;
  targetQuantity: number;
  completedQuantity: number;
  rejectedQuantity: number;
  machineId: string;
  machineName: string;
  operatorId: string;
  operatorName: string;
  startDate: string;
  targetCompletionDate: string;
  status: "Draft" | "Scheduled" | "In Production" | "Paused" | "Quality Inspection" | "Completed" | "Rejected";
  priority: OrderPriority;
  notes?: string;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: "Raw Material" | "Packaging" | "Consumable" | "Spare Part" | "Sub-Assembly";
  unit: string;
  currentStock: number;
  reservedStock: number;
  availableStock: number;
  minimumStock: number;
  maximumStock: number;
  reorderLevel: number;
  unitCost: number;
  totalValue: number;
  warehouseId: string;
  warehouseName: string;
  rackLocation: string;
  supplierName: string;
  barcode: string;
  lastRestockedDate: string;
}

export interface FinishedGoodItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  unit: string;
  currentStock: number;
  reservedForOrders: number;
  readyForDispatch: number;
  damagedStock: number;
  sellingPrice: number;
  warehouseName: string;
  rackLocation: string;
}

export interface Warehouse {
  id: string;
  code: string;
  name: string;
  location: string;
  totalRacks: number;
  usedCapacityPercent: number;
  managerName: string;
  type: "Raw Materials" | "Finished Goods" | "General";
}

export interface StockMovement {
  id: string;
  date: string;
  itemId: string;
  itemName: string;
  type: "GRN Receive" | "Production Issue" | "Transfer" | "Adjustment" | "Dispatch";
  quantity: number;
  fromLocation: string;
  toLocation: string;
  performedBy: string;
  referenceNumber: string;
}

export interface PurchaseRequest {
  id: string;
  prNumber: string;
  requestDate: string;
  requestedBy: string;
  department: string;
  items: { materialId: string; name: string; qty: number; unit: string; estCost: number }[];
  totalEstCost: number;
  status: "Pending Approval" | "Approved" | "Converted to PO" | "Rejected";
  priority: OrderPriority;
}

export interface PurchaseOrder {
  id: string;
  poNumber: string;
  supplierId: string;
  supplierName: string;
  orderDate: string;
  expectedDeliveryDate: string;
  items: { materialId: string; name: string; qty: number; unitPrice: number; total: number }[];
  subtotal: number;
  tax: number;
  grandTotal: number;
  status: "Issued" | "Partially Received" | "Fully Received" | "Invoiced" | "Cancelled";
  paymentStatus: "Unpaid" | "Partial" | "Paid";
}

export interface QualityRecord {
  id: string;
  qcNumber: string;
  date: string;
  workOrderId?: string;
  productId: string;
  productName: string;
  inspectorName: string;
  inspectedQuantity: number;
  passedQuantity: number;
  rejectedQuantity: number;
  reworkQuantity: number;
  defectType?: "Dimensional Off" | "Surface Scratch" | "Color Deviation" | "Weld Defect" | "Assembly Error" | "Material Impurity";
  passRatePercent: number;
  status: "Passed" | "Conditional Pass" | "Rejected" | "Pending Rework";
  notes?: string;
}

export interface DispatchRecord {
  id: string;
  dispatchNumber: string;
  orderId: string;
  orderNumber: string;
  customerName: string;
  dispatchDate: string;
  shippingPartner: string;
  vehicleNumber: string;
  driverPhone: string;
  trackingNumber: string;
  status: "Packing" | "In Transit" | "Delivered" | "Delayed";
  deliveryAddress: string;
  proofOfDeliverySignedBy?: string;
}

export interface Employee {
  id: string;
  employeeCode: string;
  name: string;
  email: string;
  department: string;
  designation: string;
  shift: "Morning (06:00-14:00)" | "Evening (14:00-22:00)" | "Night (22:00-06:00)";
  hourlyRate: number;
  monthlyBaseSalary: number;
  status: "Active" | "On Leave" | "Terminated";
  joinedDate: string;
  phone: string;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  date: string;
  shift: string;
  checkInTime: string;
  checkOutTime?: string;
  status: "Present" | "Late" | "Absent" | "Half Day" | "On Leave";
  overtimeHours: number;
}

export interface PayrollRecord {
  id: string;
  monthYear: string; // e.g. "2026-07"
  employeeId: string;
  employeeName: string;
  baseSalary: number;
  overtimePay: number;
  allowances: number;
  deductions: number;
  netPay: number;
  paymentStatus: "Draft" | "Approved" | "Paid";
  paymentDate?: string;
}

export interface AccountingTransaction {
  id: string;
  txnNumber: string;
  date: string;
  type: "Income" | "Expense";
  category: "Sales Revenue" | "Raw Material Purchase" | "Payroll" | "Electricity & Power" | "Machine Maintenance" | "Logistics & Freight" | "Tax GST";
  amount: number;
  paymentMethod: "Bank Transfer" | "UPI" | "Credit" | "Cheque";
  referenceNumber: string;
  notes?: string;
}

export interface ERPDocument {
  id: string;
  title: string;
  category: "Engineering Drawings" | "Machine Manuals" | "Customer Invoices" | "ISO SOPs" | "Purchase Contracts" | "Employee Documents";
  fileName: string;
  fileSizeMb: number;
  uploadDate: string;
  uploadedBy: string;
  version: string;
  fileUrl?: string;
}

export interface ERPNotification {
  id: string;
  timestamp: string;
  title: string;
  message: string;
  type: "Critical" | "Warning" | "Info" | "Success";
  category: "Production" | "Machine" | "Inventory" | "Quality" | "Payment";
  read: boolean;
  linkModule?: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userName: string;
  userRole: UserRole;
  action: string;
  module: string;
  ipAddress: string;
  details: string;
}
