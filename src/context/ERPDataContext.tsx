import React, { createContext, useContext, useState, useEffect } from "react";
import {
  SalesOrder,
  WorkOrder,
  Machine,
  InventoryItem,
  FinishedGoodItem,
  PurchaseRequest,
  PurchaseOrder,
  QualityRecord,
  Customer,
  Supplier,
  ProductBOM,
  Employee,
  AttendanceRecord,
  PayrollRecord,
  AccountingTransaction,
  ERPDocument,
  AuditLog,
  StockMovement,
  DispatchRecord,
  PreventiveMaintenanceTask,
  Warehouse,
} from "../types";
import {
  MOCK_ORDERS,
  MOCK_WORK_ORDERS,
  MOCK_MACHINES,
  MOCK_INVENTORY,
  MOCK_FINISHED_GOODS,
  MOCK_PURCHASE_REQUESTS,
  MOCK_PURCHASE_ORDERS,
  MOCK_QUALITY_RECORDS,
  MOCK_CUSTOMERS,
  MOCK_SUPPLIERS,
  MOCK_PRODUCTS_BOM,
  MOCK_EMPLOYEES,
  MOCK_ATTENDANCE,
  MOCK_PAYROLL,
  MOCK_TRANSACTIONS,
  MOCK_DOCUMENTS,
  MOCK_AUDIT_LOGS,
  MOCK_STOCK_MOVEMENTS,
  MOCK_DISPATCH_RECORDS,
  MOCK_PREVENTIVE_MAINTENANCE,
  MOCK_WAREHOUSES,
} from "../data/mockData";
import { useNotifications } from "./NotificationContext";
import { useAuth } from "./AuthContext";

interface ERPDataContextType {
  orders: SalesOrder[];
  workOrders: WorkOrder[];
  machines: Machine[];
  inventory: InventoryItem[];
  finishedGoods: FinishedGoodItem[];
  purchaseRequests: PurchaseRequest[];
  purchaseOrders: PurchaseOrder[];
  qualityRecords: QualityRecord[];
  customers: Customer[];
  suppliers: Supplier[];
  boms: ProductBOM[];
  employees: Employee[];
  attendance: AttendanceRecord[];
  payroll: PayrollRecord[];
  transactions: AccountingTransaction[];
  documents: ERPDocument[];
  auditLogs: AuditLog[];
  stockMovements: StockMovement[];
  dispatchRecords: DispatchRecord[];
  pmTasks: PreventiveMaintenanceTask[];
  warehouses: Warehouse[];

  // Mutative Actions
  addOrder: (order: Omit<SalesOrder, "id" | "orderNumber" | "progressPercent">) => void;
  updateOrderStatus: (orderId: string, status: SalesOrder["status"]) => void;
  
  createWorkOrder: (wo: Omit<WorkOrder, "id" | "workOrderNumber">) => void;
  updateWorkOrderProgress: (woId: string, completed: number, rejected: number, status?: WorkOrder["status"]) => void;

  updateMachineStatus: (machineId: string, status: Machine["status"]) => void;
  
  addInventoryItem: (item: Omit<InventoryItem, "id" | "totalValue" | "availableStock">) => void;
  adjustStock: (itemId: string, changeQty: number, type: StockMovement["type"], location: string, refNum: string) => void;

  addPurchaseRequest: (pr: Omit<PurchaseRequest, "id" | "prNumber">) => void;
  addPurchaseOrder: (po: Omit<PurchaseOrder, "id" | "poNumber">) => void;

  logQualityRecord: (qc: Omit<QualityRecord, "id" | "qcNumber" | "passRatePercent">) => void;
  
  addCustomer: (cust: Omit<Customer, "id" | "code">) => void;
  addSupplier: (supp: Omit<Supplier, "id" | "code">) => void;
  addBom: (bom: Omit<ProductBOM, "id">) => void;
  
  addEmployee: (emp: Omit<Employee, "id" | "employeeCode">) => void;
  markAttendance: (record: Omit<AttendanceRecord, "id">) => void;
  
  addTransaction: (txn: Omit<AccountingTransaction, "id" | "txnNumber">) => void;
  uploadDocument: (doc: Omit<ERPDocument, "id" | "uploadDate">) => void;

  resetToDemoData: () => void;
}

const ERPDataContext = createContext<ERPDataContextType | undefined>(undefined);

export const ERPDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { addNotification } = useNotifications();
  const { currentUser } = useAuth();

  const loadInitial = <T,>(key: string, fallback: T): T => {
    const saved = localStorage.getItem(`factoryos_${key}`);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return fallback;
      }
    }
    return fallback;
  };

  const [orders, setOrders] = useState<SalesOrder[]>(() => loadInitial("orders", MOCK_ORDERS));
  const [workOrders, setWorkOrders] = useState<WorkOrder[]>(() => loadInitial("workOrders", MOCK_WORK_ORDERS));
  const [machines, setMachines] = useState<Machine[]>(() => loadInitial("machines", MOCK_MACHINES));
  const [inventory, setInventory] = useState<InventoryItem[]>(() => loadInitial("inventory", MOCK_INVENTORY));
  const [finishedGoods] = useState<FinishedGoodItem[]>(MOCK_FINISHED_GOODS);
  const [purchaseRequests, setPurchaseRequests] = useState<PurchaseRequest[]>(() => loadInitial("prs", MOCK_PURCHASE_REQUESTS));
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(() => loadInitial("pos", MOCK_PURCHASE_ORDERS));
  const [qualityRecords, setQualityRecords] = useState<QualityRecord[]>(() => loadInitial("qc", MOCK_QUALITY_RECORDS));
  const [customers, setCustomers] = useState<Customer[]>(() => loadInitial("customers", MOCK_CUSTOMERS));
  const [suppliers, setSuppliers] = useState<Supplier[]>(() => loadInitial("suppliers", MOCK_SUPPLIERS));
  const [boms, setBoms] = useState<ProductBOM[]>(() => loadInitial("boms", MOCK_PRODUCTS_BOM));
  const [employees, setEmployees] = useState<Employee[]>(() => loadInitial("employees", MOCK_EMPLOYEES));
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(() => loadInitial("attendance", MOCK_ATTENDANCE));
  const [payroll] = useState<PayrollRecord[]>(MOCK_PAYROLL);
  const [transactions, setTransactions] = useState<AccountingTransaction[]>(() => loadInitial("transactions", MOCK_TRANSACTIONS));
  const [documents, setDocuments] = useState<ERPDocument[]>(() => loadInitial("documents", MOCK_DOCUMENTS));
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>(() => loadInitial("audit", MOCK_AUDIT_LOGS));
  const [stockMovements, setStockMovements] = useState<StockMovement[]>(() => loadInitial("stock_mov", MOCK_STOCK_MOVEMENTS));
  const [dispatchRecords] = useState<DispatchRecord[]>(MOCK_DISPATCH_RECORDS);
  const [pmTasks] = useState<PreventiveMaintenanceTask[]>(MOCK_PREVENTIVE_MAINTENANCE);
  const [warehouses] = useState<Warehouse[]>(MOCK_WAREHOUSES);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem("factoryos_orders", JSON.stringify(orders));
    localStorage.setItem("factoryos_workOrders", JSON.stringify(workOrders));
    localStorage.setItem("factoryos_machines", JSON.stringify(machines));
    localStorage.setItem("factoryos_inventory", JSON.stringify(inventory));
    localStorage.setItem("factoryos_prs", JSON.stringify(purchaseRequests));
    localStorage.setItem("factoryos_pos", JSON.stringify(purchaseOrders));
    localStorage.setItem("factoryos_qc", JSON.stringify(qualityRecords));
    localStorage.setItem("factoryos_audit", JSON.stringify(auditLogs));
    localStorage.setItem("factoryos_stock_mov", JSON.stringify(stockMovements));
  }, [orders, workOrders, machines, inventory, purchaseRequests, purchaseOrders, qualityRecords, auditLogs, stockMovements]);

  // Real-Time Telemetry Engine Simulation (5-second intervals)
  useEffect(() => {
    const telemetryInterval = setInterval(() => {
      // 1. Simulate real-time machine sensors (thermal, vibration, part count)
      setMachines((prevMachines) =>
        prevMachines.map((m) => {
          if (m.status === "Running") {
            const tempDelta = (Math.random() - 0.48) * 0.8;
            const newTemp = Math.round((m.temperatureCelsius + tempDelta) * 10) / 10;
            const vibDelta = (Math.random() - 0.5) * 0.04;
            const newVib = Math.max(0.2, Math.round((m.vibrationG + vibDelta) * 100) / 100);
            const addedParts = Math.floor(Math.random() * 2) + 1;

            return {
              ...m,
              temperatureCelsius: Math.min(65, Math.max(30, newTemp)),
              vibrationG: newVib,
              partsProducedCount: m.partsProducedCount + addedParts,
              lastMaintenanceDate: new Date().toISOString().split("T")[0],
            };
          }
          return m;
        })
      );

      // 2. Simulate active work order production progress increment
      setWorkOrders((prevWO) =>
        prevWO.map((wo) => {
          if (wo.status === "In Production" && wo.producedQuantity < wo.targetQuantity) {
            const addQty = Math.min(1, wo.targetQuantity - wo.producedQuantity);
            const newProduced = wo.producedQuantity + addQty;
            const isCompleted = newProduced >= wo.targetQuantity;

            return {
              ...wo,
              producedQuantity: newProduced,
              status: isCompleted ? "Completed" : "In Production",
              completionPercent: Math.min(100, Math.round((newProduced / wo.targetQuantity) * 100)),
            };
          }
          return wo;
        })
      );
    }, 5000);

    return () => clearInterval(telemetryInterval);
  }, []);

  const logAudit = (action: string, module: string, details: string) => {
    const newLog: AuditLog = {
      id: `LOG-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
      userName: currentUser.name,
      userRole: currentUser.role,
      action,
      module,
      ipAddress: "127.0.0.1",
      details,
    };
    setAuditLogs((prev) => [newLog, ...prev]);
  };

  const addOrder = (orderData: Omit<SalesOrder, "id" | "orderNumber" | "progressPercent">) => {
    const newId = `ORD-${Math.floor(100 + Math.random() * 900)}`;
    const newNum = `ORD-2026-${Math.floor(900 + Math.random() * 99)}`;
    const newOrder: SalesOrder = {
      ...orderData,
      id: newId,
      orderNumber: newNum,
      progressPercent: 0,
      assignedWorkOrdersCount: 0,
    };
    setOrders((prev) => [newOrder, ...prev]);
    addNotification({
      title: "New Order Created",
      message: `Sales Order ${newNum} placed by ${orderData.customerName} ($${orderData.grandTotal.toLocaleString()}).`,
      type: "Info",
      category: "Production",
      linkModule: "orders",
    });
    logAudit("CREATE_SALES_ORDER", "Commercial", `Created order ${newNum} for ${orderData.customerName}`);
  };

  const updateOrderStatus = (orderId: string, status: SalesOrder["status"]) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
    logAudit("UPDATE_ORDER_STATUS", "Commercial", `Order ${orderId} moved to status: ${status}`);
  };

  const createWorkOrder = (woData: Omit<WorkOrder, "id" | "workOrderNumber">) => {
    const woNum = `WO-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newWO: WorkOrder = {
      ...woData,
      id: woNum,
      workOrderNumber: woNum,
    };
    setWorkOrders((prev) => [newWO, ...prev]);
    addNotification({
      title: "Work Order Scheduled",
      message: `${woNum} assigned to machine ${woData.machineName} (${woData.targetQuantity} units target).`,
      type: "Info",
      category: "Production",
      linkModule: "work-orders",
    });
    logAudit("CREATE_WORK_ORDER", "Production", `Scheduled Work Order ${woNum} for product ${woData.productName}`);
  };

  const updateWorkOrderProgress = (
    woId: string,
    completed: number,
    rejected: number,
    status?: WorkOrder["status"]
  ) => {
    setWorkOrders((prev) =>
      prev.map((wo) => {
        if (wo.id === woId) {
          const newCompleted = Math.min(wo.targetQuantity, wo.completedQuantity + completed);
          const newRejected = wo.rejectedQuantity + rejected;
          const isDone = newCompleted >= wo.targetQuantity;
          const nextStatus = status || (isDone ? "Completed" : "In Production");
          return {
            ...wo,
            completedQuantity: newCompleted,
            rejectedQuantity: newRejected,
            status: nextStatus,
          };
        }
        return wo;
      })
    );
    logAudit("UPDATE_WORK_ORDER", "Production", `Updated WO ${woId}: +${completed} completed, +${rejected} rejected.`);
  };

  const updateMachineStatus = (machineId: string, status: Machine["status"]) => {
    setMachines((prev) =>
      prev.map((m) => (m.id === machineId ? { ...m, status } : m))
    );
    if (status === "Breakdown") {
      addNotification({
        title: "CRITICAL: Machine Breakdown",
        message: `Machine ID ${machineId} reported emergency stop breakdown! Maintenance team alerted.`,
        type: "Critical",
        category: "Machine",
        linkModule: "machines",
      });
    }
    logAudit("MACHINE_STATUS_CHANGE", "Plant", `Machine ${machineId} status changed to ${status}`);
  };

  const addInventoryItem = (itemData: Omit<InventoryItem, "id" | "totalValue" | "availableStock">) => {
    const id = `MAT-${Math.floor(100 + Math.random() * 900)}`;
    const availableStock = itemData.currentStock - itemData.reservedStock;
    const totalValue = itemData.currentStock * itemData.unitCost;
    const newItem: InventoryItem = {
      ...itemData,
      id,
      availableStock,
      totalValue,
    };
    setInventory((prev) => [newItem, ...prev]);
    logAudit("ADD_INVENTORY_ITEM", "Warehouse", `Added SKU ${itemData.sku} (${itemData.name})`);
  };

  const adjustStock = (
    itemId: string,
    changeQty: number,
    type: StockMovement["type"],
    location: string,
    refNum: string
  ) => {
    let itemName = "";
    setInventory((prev) =>
      prev.map((item) => {
        if (item.id === itemId) {
          itemName = item.name;
          const newQty = Math.max(0, item.currentStock + changeQty);
          const newAvail = Math.max(0, newQty - item.reservedStock);
          const newTotalVal = newQty * item.unitCost;

          if (newAvail <= item.reorderLevel) {
            addNotification({
              title: "Stock Reorder Warning",
              message: `${item.name} stock level (${newAvail} ${item.unit}) dropped below threshold (${item.reorderLevel}).`,
              type: "Warning",
              category: "Inventory",
              linkModule: "inventory",
            });
          }

          return {
            ...item,
            currentStock: newQty,
            availableStock: newAvail,
            totalValue: newTotalVal,
          };
        }
        return item;
      })
    );

    const mov: StockMovement = {
      id: `SM-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString().replace("T", " ").slice(0, 16),
      itemId,
      itemName,
      type,
      quantity: changeQty,
      fromLocation: changeQty < 0 ? location : "External Supplier / Receipt",
      toLocation: changeQty > 0 ? location : "Production / Issue",
      performedBy: currentUser.name,
      referenceNumber: refNum,
    };
    setStockMovements((prev) => [mov, ...prev]);
    logAudit("STOCK_ADJUSTMENT", "Warehouse", `Adjusted stock for ${itemId} by ${changeQty} (${type})`);
  };

  const addPurchaseRequest = (prData: Omit<PurchaseRequest, "id" | "prNumber">) => {
    const num = `PR-2026-${Math.floor(10 + Math.random() * 90)}`;
    const newPR: PurchaseRequest = {
      ...prData,
      id: num,
      prNumber: num,
    };
    setPurchaseRequests((prev) => [newPR, ...prev]);
    logAudit("CREATE_PURCHASE_REQUEST", "Procurement", `Created Purchase Request ${num}`);
  };

  const addPurchaseOrder = (poData: Omit<PurchaseOrder, "id" | "poNumber">) => {
    const num = `PO-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newPO: PurchaseOrder = {
      ...poData,
      id: num,
      poNumber: num,
    };
    setPurchaseOrders((prev) => [newPO, ...prev]);
    logAudit("CREATE_PURCHASE_ORDER", "Procurement", `Issued Purchase Order ${num} to ${poData.supplierName}`);
  };

  const logQualityRecord = (qcData: Omit<QualityRecord, "id" | "qcNumber" | "passRatePercent">) => {
    const num = `QC-2026-${Math.floor(100 + Math.random() * 900)}`;
    const passRate =
      qcData.inspectedQuantity > 0
        ? Math.round((qcData.passedQuantity / qcData.inspectedQuantity) * 100)
        : 100;

    const newQC: QualityRecord = {
      ...qcData,
      id: num,
      qcNumber: num,
      passRatePercent: passRate,
    };
    setQualityRecords((prev) => [newQC, ...prev]);

    if (qcData.rejectedQuantity > 0) {
      addNotification({
        title: "Quality Non-Conformance Logged",
        message: `${qcData.rejectedQuantity} units failed inspection for ${qcData.productName} (${qcData.defectType || "General Defect"}).`,
        type: "Warning",
        category: "Quality",
        linkModule: "quality",
      });
    }
    logAudit("LOG_QUALITY_INSPECTION", "Quality", `Logged QC inspection ${num}: Pass Rate ${passRate}%`);
  };

  const addCustomer = (custData: Omit<Customer, "id" | "code">) => {
    const code = `C-${Math.floor(1000 + Math.random() * 9000)}`;
    const newCust: Customer = {
      ...custData,
      id: `CUST-${Date.now().toString().slice(-4)}`,
      code,
    };
    setCustomers((prev) => [newCust, ...prev]);
    logAudit("ADD_CUSTOMER", "CRM", `Registered customer ${custData.name}`);
  };

  const addSupplier = (suppData: Omit<Supplier, "id" | "code">) => {
    const code = `S-${Math.floor(100 + Math.random() * 900)}`;
    const newSupp: Supplier = {
      ...suppData,
      id: `SUPP-${Date.now().toString().slice(-4)}`,
      code,
    };
    setSuppliers((prev) => [newSupp, ...prev]);
    logAudit("ADD_SUPPLIER", "Procurement", `Registered supplier ${suppData.name}`);
  };

  const addBom = (bomData: Omit<ProductBOM, "id">) => {
    const newBom: ProductBOM = {
      ...bomData,
      id: `PROD-${Math.floor(100 + Math.random() * 900)}`,
    };
    setBoms((prev) => [newBom, ...prev]);
    logAudit("ADD_BOM", "Engineering", `Created BOM for ${bomData.productName}`);
  };

  const addEmployee = (empData: Omit<Employee, "id" | "employeeCode">) => {
    const code = `EMP-${Math.floor(100 + Math.random() * 900)}`;
    const newEmp: Employee = {
      ...empData,
      id: `EMP-${Date.now().toString().slice(-4)}`,
      employeeCode: code,
    };
    setEmployees((prev) => [newEmp, ...prev]);
    logAudit("ADD_EMPLOYEE", "HR", `Registered employee ${empData.name}`);
  };

  const markAttendance = (attData: Omit<AttendanceRecord, "id">) => {
    const newAtt: AttendanceRecord = {
      ...attData,
      id: `ATT-${Math.floor(1000 + Math.random() * 9000)}`,
    };
    setAttendance((prev) => [newAtt, ...prev]);
    logAudit("MARK_ATTENDANCE", "HR", `Marked attendance for ${attData.employeeName}`);
  };

  const addTransaction = (txnData: Omit<AccountingTransaction, "id" | "txnNumber">) => {
    const num = `TXN-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTxn: AccountingTransaction = {
      ...txnData,
      id: num,
      txnNumber: num,
    };
    setTransactions((prev) => [newTxn, ...prev]);
    logAudit("ADD_TRANSACTION", "Finance", `Recorded ${txnData.type} transaction: $${txnData.amount}`);
  };

  const uploadDocument = (docData: Omit<ERPDocument, "id" | "uploadDate">) => {
    const newDoc: ERPDocument = {
      ...docData,
      id: `DOC-${Math.floor(100 + Math.random() * 900)}`,
      uploadDate: new Date().toISOString().slice(0, 10),
    };
    setDocuments((prev) => [newDoc, ...prev]);
    logAudit("UPLOAD_DOCUMENT", "EDM", `Uploaded document ${docData.title}`);
  };

  const resetToDemoData = () => {
    setOrders(MOCK_ORDERS);
    setWorkOrders(MOCK_WORK_ORDERS);
    setMachines(MOCK_MACHINES);
    setInventory(MOCK_INVENTORY);
    setPurchaseRequests(MOCK_PURCHASE_REQUESTS);
    setPurchaseOrders(MOCK_PURCHASE_ORDERS);
    setQualityRecords(MOCK_QUALITY_RECORDS);
    setCustomers(MOCK_CUSTOMERS);
    setSuppliers(MOCK_SUPPLIERS);
    setBoms(MOCK_PRODUCTS_BOM);
    setEmployees(MOCK_EMPLOYEES);
    setAttendance(MOCK_ATTENDANCE);
    setTransactions(MOCK_TRANSACTIONS);
    setDocuments(MOCK_DOCUMENTS);
    setAuditLogs(MOCK_AUDIT_LOGS);
    setStockMovements(MOCK_STOCK_MOVEMENTS);
    localStorage.clear();
  };

  return (
    <ERPDataContext.Provider
      value={{
        orders,
        workOrders,
        machines,
        inventory,
        finishedGoods,
        purchaseRequests,
        purchaseOrders,
        qualityRecords,
        customers,
        suppliers,
        boms,
        employees,
        attendance,
        payroll,
        transactions,
        documents,
        auditLogs,
        stockMovements,
        dispatchRecords,
        pmTasks,
        warehouses,

        addOrder,
        updateOrderStatus,
        createWorkOrder,
        updateWorkOrderProgress,
        updateMachineStatus,
        addInventoryItem,
        adjustStock,
        addPurchaseRequest,
        addPurchaseOrder,
        logQualityRecord,
        addCustomer,
        addSupplier,
        addBom,
        addEmployee,
        markAttendance,
        addTransaction,
        uploadDocument,
        resetToDemoData,
      }}
    >
      {children}
    </ERPDataContext.Provider>
  );
};

export const useERPData = () => {
  const context = useContext(ERPDataContext);
  if (!context) {
    throw new Error("useERPData must be used within an ERPDataProvider");
  }
  return context;
};
